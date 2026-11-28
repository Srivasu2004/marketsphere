
import { Router } from "express";
import { z } from "zod";
import { pool } from "../../db";
import {
  authenticate,
  allowRoles,
  AuthRequest,
} from "../../middleware/auth";

const router = Router();

// GET all active products
router.get("/", async (req, res, next) => {
  try {
    const q = String(req.query.q || "");

    const result = await pool.query(
      `SELECT
        p.id,
        p.name,
        p.slug,
        p.description,
        p.price,
        p.currency,
        COALESCE(SUM(i.quantity - i.reserved), 0)::int
          AS available_stock
       FROM products p
       LEFT JOIN product_variants v ON v.product_id = p.id
       LEFT JOIN inventory i ON i.variant_id = v.id
       WHERE p.is_active = true
       AND ($1 = '' OR p.name ILIKE '%' || $1 || '%')
       GROUP BY p.id
       ORDER BY p.created_at DESC
       LIMIT 50`,
      [q]
    );

    res.json({ items: result.rows });
  } catch (error) {
    next(error);
  }
});

// POST create product
router.post(
  "/",
  authenticate,
  allowRoles("seller", "marketplace_admin"),
  async (req: AuthRequest, res, next) => {
    try {
      const input = z.object({
        name: z.string().min(2),
        slug: z.string().min(2).regex(/^[a-z0-9-]+$/),
        description: z.string().optional(),
        price: z.number().nonnegative(),
        currency: z.string().length(3).default("INR"),
      }).parse(req.body);

      const result = await pool.query(
        `INSERT INTO products
        (seller_id, name, slug, description, price, currency)
        VALUES ($1, $2, $3, $4, $5, $6)
        RETURNING *`,
        [
          req.user!.id,
          input.name,
          input.slug,
          input.description || "",
          input.price,
          input.currency,
        ]
      );

      res.status(201).json({
        message: "Product created successfully",
        product: result.rows[0],
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;
