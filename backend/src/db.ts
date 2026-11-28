import "dotenv/config";
import { Pool } from "pg";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing from .env");
}

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("connect", () => {
  console.log("PostgreSQL connected successfully!");
});

pool.on("error", (err) => {
  console.error("PostgreSQL error:", err.message);
});

// Test database connection
pool.query("SELECT NOW()")
  .then((result) => {
    console.log("Database test successful:", result.rows[0]);
  })
  .catch((err) => {
    console.error("Database connection failed:", err.message);
  });