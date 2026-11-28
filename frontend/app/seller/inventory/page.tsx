"use client";

import Link from "next/link";

export default function InventoryPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <Link href="/seller" className="text-blue-600">
        ← Back to Seller Workspace
      </Link>

      <h1 className="mt-8 text-3xl font-bold">
        Inventory Management
      </h1>

      <p className="mt-2 text-gray-500">
        Monitor and manage your product stock.
      </p>

      <div className="mt-8 rounded-xl border bg-white p-6">
        <h2 className="text-xl font-semibold">
          Update Stock
        </h2>

        <div className="mt-5 space-y-4">
          <input
            className="w-full rounded-lg border p-3"
            placeholder="Product SKU"
          />

          <input
            type="number"
            min="0"
            className="w-full rounded-lg border p-3"
            placeholder="Available Quantity"
          />

          <button
            type="button"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            Update Inventory
          </button>
        </div>
      </div>
    </main>
  );
}