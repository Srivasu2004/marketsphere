
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            password,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Enrollment failed");
      }

      setMessage("Seller enrollment successful! Redirecting to login...");

      setTimeout(() => {
        router.push("/login");
      }, 1200);

    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Unable to register"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto mt-12 max-w-md rounded-xl border bg-white p-8 shadow-sm">

      <h1 className="mb-2 text-2xl font-bold">
        Seller Enrollment
      </h1>

      <p className="mb-6 text-sm text-gray-500">
        Create your MarketSphere seller account.
      </p>

      <form onSubmit={submit} className="space-y-4">

        <label className="block text-sm font-medium">
          Full Name
          <input
            className="mt-1 w-full rounded-lg border p-3"
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <label className="block text-sm font-medium">
          Email Address
          <input
            className="mt-1 w-full rounded-lg border p-3"
            type="email"
            placeholder="seller@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </label>

        <label className="block text-sm font-medium">
          Password
          <input
            className="mt-1 w-full rounded-lg border p-3"
            type="password"
            placeholder="Minimum 8 characters"
            minLength={8}
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </label>

        <label className="block text-sm font-medium">
          Confirm Password
          <input
            className="mt-1 w-full rounded-lg border p-3"
            type="password"
            placeholder="Confirm your password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Create Seller Account"}
        </button>

      </form>

      <p className="mt-4 text-sm text-gray-600">
        {message}
      </p>

      <p className="mt-6 text-center text-sm">
        Already have an account?{" "}
        <Link
          href="/login"
          className="font-semibold text-blue-600 underline"
        >
          Sign in
        </Link>
      </p>

      <Link href="/" className="mt-5 block text-center text-sm underline">
        Back to Marketplace
      </Link>

    </main>
  );
}
