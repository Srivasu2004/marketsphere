
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Product {
  id: number;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  available_stock: number;
}

export default function ProductsPage() {
  const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function fetchProducts() {
    try {
      const response = await fetch(`${API_URL}/api/products`);

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();
      setProducts(data.items || []);
    } catch (error) {
      setMessage("Could not load products. Check your API server.");
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  function createSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  async function addProduct() {
    setMessage("");

    if (name.trim().length < 2 || !price || Number(price) < 0) {
      setMessage("Enter a valid product name and price.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      setMessage("Please login as a seller first.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/api/products`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: name.trim(),
          slug: createSlug(name),
          price: Number(price),
          description,
          currency: "INR",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to add product");
      }

      setMessage("Product added successfully!");

      setName("");
      setPrice("");
      setDescription("");

      await fetchProducts();
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-5xl p-8">
      <Link href="/seller" className="text-blue-600">
        ← Back to Seller Workspace
      </Link>

      <h1 className="mt-8 text-3xl font-bold">
        Products & SKUs
      </h1>

      <p className="mt-2 text-gray-500">
        Manage your product catalog.
      </p>

      <div className="mt-8 rounded-xl border bg-white p-6">
        <h2 className="text-xl font-semibold">
          Add New Product
        </h2>

        <div className="mt-5 space-y-4">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border p-3"
            placeholder="Product Name"
          />

          <input
            type="number"
            min="0"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="w-full rounded-lg border p-3"
            placeholder="Price (INR)"
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full rounded-lg border p-3"
            placeholder="Product Description"
          />

          <button
            type="button"
            onClick={addProduct}
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 text-white disabled:opacity-50"
          >
            {loading ? "Adding..." : "Add Product"}
          </button>

          {message && (
            <p className="text-sm text-blue-600">
              {message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-10">
        <h2 className="mb-5 text-2xl font-bold">
          Your Products
        </h2>

        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="rounded-xl border bg-white p-5"
            >
              <h3 className="text-lg font-semibold">
                {product.name}
              </h3>

              <p className="mt-1 text-gray-500">
                {product.description}
              </p>

              <p className="mt-2 font-semibold text-green-700">
                {product.currency} {Number(product.price).toFixed(2)}
              </p>

              <p className="text-sm text-gray-500">
                Available Stock: {product.available_stock}
              </p>
            </div>
          ))}

          {products.length === 0 && (
            <p className="text-gray-500">
              No products available yet.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
