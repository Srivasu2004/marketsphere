import { Router } from "express";
import { pool } from "../../db";
import { authenticate, AuthRequest } from "../../middleware/auth";
const router = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res, next) => {
  try {
    const result = await pool.query("SELECT * FROM orders WHERE customer_id=$1 ORDER BY created_at DESC", [req.user!.id]);
    res.json({ orders: result.rows });
  } catch (e) { next(e); }
});

// Creates an order using server-side prices and row locks; no client-submitted total is accepted.
router.post("/", async (req: AuthRequest, res, next) => {
  const client = await pool.connect();
  try {
    const address = req.body.shippingAddress;
    if (!address || typeof address !== "object" || !address.line1 || !address.postalCode) {
      return res.status(400).json({ error: "A valid shippingAddress is required" });
    }
    await client.query("BEGIN");
    const cart = await client.query("SELECT id FROM carts WHERE user_id=$1", [req.user!.id]);
    if (!cart.rows[0]) throw new Error("Cart is empty");
    const items = await client.query(
      `SELECT ci.variant_id,ci.quantity,v.sku,p.name,p.seller_id,COALESCE(v.price,p.price)::numeric AS price,
              i.quantity AS stock,i.reserved
       FROM cart_items ci JOIN product_variants v ON v.id=ci.variant_id
       JOIN products p ON p.id=v.product_id JOIN inventory i ON i.variant_id=v.id
       WHERE ci.cart_id=$1 FOR UPDATE OF i`, [cart.rows[0].id]);
    if (!items.rows.length) throw new Error("Cart is empty");
    let subtotal = 0;
    for (const item of items.rows) {
      if (Number(item.stock) - Number(item.reserved) < Number(item.quantity)) throw new Error(`Insufficient stock for ${item.name}`);
      subtotal += Number(item.price) * Number(item.quantity);
    }
    const order = await client.query(
      `INSERT INTO orders(customer_id,subtotal,total,shipping_address)
       VALUES($1,$2,$2,$3) RETURNING *`, [req.user!.id,subtotal,JSON.stringify(address)]);
    for (const item of items.rows) {
      const lineTotal = Number(item.price) * Number(item.quantity);
      await client.query("UPDATE inventory SET reserved=reserved+$2,updated_at=NOW() WHERE variant_id=$1", [item.variant_id,item.quantity]);
      await client.query(
        `INSERT INTO order_items(order_id,seller_id,variant_id,product_name,sku,unit_price,quantity,line_total)
         VALUES($1,$2,$3,$4,$5,$6,$7,$8)`,
        [order.rows[0].id,item.seller_id,item.variant_id,item.name,item.sku,item.price,item.quantity,lineTotal]);
    }
    await client.query("INSERT INTO payments(order_id,amount,provider,status) VALUES($1,$2,'mock','pending')", [order.rows[0].id,subtotal]);
    await client.query("DELETE FROM cart_items WHERE cart_id=$1", [cart.rows[0].id]);
    await client.query("COMMIT");
    res.status(201).json({ order: order.rows[0], message: "Order created; payment is pending" });
  } catch (e) { await client.query("ROLLBACK"); next(e); }
  finally { client.release(); }
});
export default router;
