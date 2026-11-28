import { Router } from "express";
import { z } from "zod";
import { pool } from "../../db";
import { authenticate, AuthRequest } from "../../middleware/auth";
const router = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res, next) => {
  try {
    const result = await pool.query(
      `SELECT ci.variant_id,ci.quantity,p.name,v.sku,COALESCE(v.price,p.price) AS unit_price
       FROM carts c JOIN cart_items ci ON ci.cart_id=c.id
       JOIN product_variants v ON v.id=ci.variant_id JOIN products p ON p.id=v.product_id
       WHERE c.user_id=$1`, [req.user!.id]);
    res.json({ items: result.rows });
  } catch (e) { next(e); }
});

router.post("/items", async (req: AuthRequest, res, next) => {
  const client = await pool.connect();
  try {
    const input = z.object({ variantId: z.string().uuid(), quantity: z.number().int().min(1).max(50) }).parse(req.body);
    await client.query("BEGIN");
    const cart = await client.query(
      "INSERT INTO carts(user_id) VALUES($1) ON CONFLICT(user_id) DO UPDATE SET updated_at=NOW() RETURNING id",
      [req.user!.id]);
    const stock = await client.query(
      "SELECT i.quantity-i.reserved AS available FROM inventory i WHERE i.variant_id=$1 FOR UPDATE",
      [input.variantId]);
    if (!stock.rows[0] || stock.rows[0].available < input.quantity) throw new Error("Insufficient stock");
    await client.query(
      `INSERT INTO cart_items(cart_id,variant_id,quantity) VALUES($1,$2,$3)
       ON CONFLICT(cart_id,variant_id) DO UPDATE SET quantity=cart_items.quantity+EXCLUDED.quantity`,
      [cart.rows[0].id,input.variantId,input.quantity]);
    await client.query("COMMIT");
    res.status(201).json({ message: "Cart updated" });
  } catch (e) { await client.query("ROLLBACK"); next(e); }
  finally { client.release(); }
});
export default router;
