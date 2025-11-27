"use client";

import { useContext } from "react";
import { useRouter } from "next/navigation";
import { AuthProvider } from "../context/AuthContext";
import { useAuthContext } from "../context/AuthContext";

export const useAuth = () => {
  const ctx = useAuthContext();
  const router = useRouter();

  if (!ctx) {
    return console.error("useAuth must be used within <AuthProvider>");
  }

  return {
    ...ctx,
    requireAuth() {
      if (!ctx.user) router.push("/login");
    }
  };
};
