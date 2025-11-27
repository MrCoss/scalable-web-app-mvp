"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Settings, LogOut } from "lucide-react";
import { useAuthContext } from "../context/AuthContext";

export default function Sidebar() {
  const path = usePathname();
  const { logout } = useAuthContext();

  const navItems = [
    { label: "Home", href: "/home", icon: <Home size={18} /> },
    { label: "Dashboard", href: "/dashboard", icon: <LayoutGrid size={18} /> },
    { label: "Settings", href: "/settings", icon: <Settings size={18} /> },
  ];

  return (
    <aside className="w-64 bg-white border-r min-h-screen p-6">
      <h1 className="text-2xl font-bold mb-8">Task Manager</h1>

      <nav className="space-y-2">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium ${
              path === item.href
                ? "bg-black text-white"
                : "text-gray-700 hover:bg-gray-100"
            }`}
          >
            {item.icon} {item.label}
          </Link>
        ))}
      </nav>

      <button
        onClick={logout}
        className="mt-10 flex items-center gap-3 text-red-600 px-4 py-3 rounded-lg hover:bg-red-50 font-semibold"
      >
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );
}
