"use client";

import Link from "next/link";

export default function StorePage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <Link href="/seller" className="text-blue-600">
        ← Back to Seller Workspace
      </Link>

      <h1 className="mt-8 text-3xl font-bold">
        Store Profile
      </h1>

      <p className="mt-2 text-gray-500">
        Manage your marketplace store information.
      </p>

      <div className="mt-8 rounded-xl border bg-white p-6">
        <form className="space-y-5">
          <div>
            <label className="block font-medium">Store Name</label>
            <input
              className="mt-2 w-full rounded-lg border p-3"
              placeholder="Enter store name"
            />
          </div>

          <div>
            <label className="block font-medium">Business Email</label>
            <input
              type="email"
              className="mt-2 w-full rounded-lg border p-3"
              placeholder="Enter business email"
            />
          </div>

          <div>
            <label className="block font-medium">Store Description</label>
            <textarea
              className="mt-2 w-full rounded-lg border p-3"
              placeholder="Describe your store"
              rows={4}
            />
          </div>

          <button
            type="button"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white"
          >
            Save Store Profile
          </button>
        </form>
      </div>
    </main>
  );
}