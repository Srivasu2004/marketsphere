import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export type Role = "customer" | "seller" | "warehouse_operator" | "support_agent" | "marketplace_admin";
export interface AuthRequest extends Request { user?: { id: string; role: Role } }

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return res.status(401).json({ error: "Authentication required" });
  try {
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET || "dev-only-secret") as { id: string; role: Role };
    next();
  } catch { return res.status(401).json({ error: "Invalid or expired token" }); }
}
export const allowRoles = (...roles: Role[]) => (req: AuthRequest, res: Response, next: NextFunction) => {
  if (!req.user || !roles.includes(req.user.role)) return res.status(403).json({ error: "Insufficient permissions" });
  next();
};
