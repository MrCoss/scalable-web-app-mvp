"use client";

import { useAuth } from "../hooks/useAuth";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <header className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border">
      <h2 className="text-xl font-semibold">Dashboard</h2>

      <div className="flex items-center gap-4">
        <span className="font-medium">{user?.name}</span>

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-black text-white rounded-md text-sm font-medium hover:opacity-80 transition"
        >
          Logout
        </button>
      </div>
    </header>
  );
}
