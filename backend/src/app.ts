
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import authRoutes from "./modules/auth/routes";
import productRoutes from "./modules/products/routes";
import cartRoutes from "./modules/cart/routes";
import orderRoutes from "./modules/orders/routes";
import adminRoutes from "./modules/admin/routes";

export const app = express();

app.use(helmet());

app.use(cors({
  origin: process.env.FRONTEND_ORIGIN?.split(",") || true
}));

app.use(express.json({ limit: "1mb" }));

app.use(rateLimit({
  windowMs: 60_000,
  limit: 120
}));

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    service: "marketsphere-api"
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/admin", adminRoutes);

app.use((err: any, _req: any, res: any, _next: any) => {
  if (err?.name === "ZodError") {
    return res.status(400).json({
      error: "Validation failed",
      details: err.issues
    });
  }

  if (err?.code === "23505") {
    return res.status(409).json({
      error: "A record with this value already exists"
    });
  }

  return res.status(400).json({
    error: err?.message || "Request failed"
  });
});
