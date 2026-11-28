
"use client";

import Link from "next/link";
import { useState } from "react";

export default function StorePage() {
  const [form, setForm] = useState({
    storeName: "",
    businessEmail: "",
    phone: "",
    category: "",
    address: "",
    description: "",
  });

  const [message, setMessage] = useState("");

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Frontend validation only. API integration comes next.
    setMessage("Store profile details are ready. Backend integration is required to save them.");
  }

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">

        <Link
          href="/seller"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to Seller Workspace
        </Link>

        <div className="mt-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Store Profile
          </h1>

          <p className="mt-2 text-gray-500">
            Set up and manage your MarketSphere seller store.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border bg-white p-8 shadow-sm">

          <div className="mb-8 border-b pb-5">
            <h2 className="text-xl font-semibold text-gray-900">
              Business Information
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter your store details below.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Store Name *
              </label>

              <input
                name="storeName"
                value={form.storeName}
                onChange={handleChange}
                required
                placeholder="Enter your store name"
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Business Email *
                </label>

                <input
                  type="email"
                  name="businessEmail"
                  value={form.businessEmail}
                  onChange={handleChange}
                  required
                  placeholder="business@example.com"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
                />
              </div>

            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Business Category *
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-gray-300 bg-white p-3 outline-none focus:border-blue-500"
              >
                <option value="">Select category</option>
                <option value="electronics">Electronics</option>
                <option value="fashion">Fashion</option>
                <option value="home">Home & Furniture</option>
                <option value="beauty">Beauty & Personal Care</option>
                <option value="grocery">Grocery</option>
                <option value="sports">Sports & Fitness</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Business Address
              </label>

              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                rows={3}
                placeholder="Enter your complete business address"
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Store Description
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={4}
                placeholder="Tell customers about your store..."
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500"
              />
            </div>

            {message && (
              <div className="rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
                {message}
              </div>
            )}

            <div className="flex flex-wrap gap-4 border-t pt-6">

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-7 py-3 font-semibold text-white transition hover:bg-blue-700"
              >
                Save Store Profile
              </button>

              <Link
                href="/seller"
                className="rounded-lg border border-gray-300 px-7 py-3 font-medium text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </Link>

            </div>

          </form>
        </div>

        <p className="mt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} MarketSphere Seller Portal
        </p>

      </div>
    </main>
  );
}
