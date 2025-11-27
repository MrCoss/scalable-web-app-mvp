"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();
  const { setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, form);
      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
      router.push("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <main className="flex items-center justify-center min-h-screen p-6">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-3xl font-bold text-center">Welcome Back</h2>

        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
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
            className="w-full bg-black text-white py-3 rounded-md font-semibold hover:opacity-80 duration-200"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          New here? <a href="/register" className="underline">Create account</a>
        </p>
      </div>
    </main>
  );
}
