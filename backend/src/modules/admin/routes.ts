import { Router } from "express";
import { pool } from "../../db";
import { authenticate, allowRoles } from "../../middleware/auth";
const router = Router();
router.get("/summary", authenticate, allowRoles("marketplace_admin"), async (_req,res,next) => {
  try {
    const [users,products,orders,revenue] = await Promise.all([
      pool.query("SELECT COUNT(*)::int AS count FROM users"),
      pool.query("SELECT COUNT(*)::int AS count FROM products WHERE is_active=true"),
      pool.query("SELECT COUNT(*)::int AS count FROM orders"),
      pool.query("SELECT COALESCE(SUM(total),0)::numeric AS total FROM orders WHERE payment_status='paid'")
    ]);
    res.json({ users: users.rows[0].count, products: products.rows[0].count, orders: orders.rows[0].count, paidRevenue: revenue.rows[0].total });
  } catch (e) { next(e); }
});
export default router;
