import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { pool } from "../../db";

const router = Router();
const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum(["customer", "seller"]).default("customer")
});

router.post("/register", async (req, res, next) => {
  try {
    const input = registerSchema.parse(req.body);
    const hash = await bcrypt.hash(input.password, 12);
    const result = await pool.query(
      "INSERT INTO users(name,email,password_hash,role) VALUES($1,$2,$3,$4) RETURNING id,name,email,role",
      [input.name, input.email.toLowerCase(), hash, input.role]
    );
    const user = result.rows[0];
    if (input.role === "seller") {
      await pool.query("INSERT INTO seller_profiles(user_id,store_name) VALUES($1,$2)", [user.id, `${input.name}'s Store`]);
    }
    res.status(201).json({ user });
  } catch (e) { next(e); }
});

router.post("/login", async (req, res, next) => {
  try {
    const input = z.object({ email: z.string().email(), password: z.string() }).parse(req.body);
    const result = await pool.query("SELECT id,name,email,password_hash,role FROM users WHERE email=$1 AND is_active=true", [input.email.toLowerCase()]);
    const user = result.rows[0];
    if (!user || !(await bcrypt.compare(input.password, user.password_hash))) return res.status(401).json({ error: "Invalid email or password" });
    const secret = process.env.JWT_SECRET;

if (!secret) {
  throw new Error("JWT_SECRET is missing from environment variables");
}

const token = jwt.sign(
  {
    id: user.id,
    role: user.role
  },
  secret,
  {
    expiresIn: "7d"
  }
);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (e) { next(e); }
});
export default router;
