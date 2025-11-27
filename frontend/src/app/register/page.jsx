"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, form);
      router.push("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen p-6">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-3xl font-bold text-center">Create Account</h2>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            value={form.name}
            placeholder="Full Name"
            className="w-full border px-4 py-3 rounded-md"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            value={form.email}
            placeholder="Email"
            className="w-full border px-4 py-3 rounded-md"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            value={form.password}
            placeholder="Password"
            className="w-full border px-4 py-3 rounded-md"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-md font-semibold hover:opacity-80"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <a href="/login" className="underline">
            Login
          </a>
        </p>
      </div>
    </main>
  );
}
