"use client";

import { useAuthContext } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { ArrowLeft } from "lucide-react";

export default function Settings() {
  const { user, logout, loading } = useAuthContext();
  const router = useRouter();

  const [profile, setProfile] = useState({ name: "", email: "" });
  const [passwords, setPasswords] = useState({ oldPassword: "", newPassword: "" });

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }

    if (user) {
      setProfile({ name: user?.name || "", email: user?.email || "" });
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-lg font-semibold">Loading settings...</p>
      </div>
    );
  }

  if (!user) return null;

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    console.log("PROFILE UPDATE PAYLOAD:", profile);
    alert("Profile update API coming soon");
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    console.log("PASSWORD CHANGE PAYLOAD:", passwords);
    alert("Password update API coming soon");
  };

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      {/* Back Button */}
      <button
        className="flex items-center gap-2 text-gray-600 font-medium hover:text-black mb-6"
        onClick={() => router.push("/dashboard")}
      >
        <ArrowLeft size={18} /> Back to Dashboard
      </button>

      <h1 className="text-4xl font-bold mb-8">Settings</h1>

      {/* Profile Section */}
      <form
        onSubmit={handleProfileUpdate}
        className="bg-white p-6 rounded-xl shadow-sm border mb-10 space-y-4 max-w-xl"
      >
        <h2 className="text-xl font-semibold">Profile Information</h2>

        <input
          type="text"
          value={profile.name}
          onChange={(e) => setProfile({ ...profile, name: e.target.value })}
          className="w-full border px-4 py-3 rounded-md"
          placeholder="Full name"
        />

        <input
          type="email"
          value={profile.email}
          disabled
          className="w-full border px-4 py-3 rounded-md bg-gray-100 text-gray-500 cursor-not-allowed"
        />

        <button
          type="submit"
          className="bg-black text-white font-semibold px-6 py-3 rounded-md hover:opacity-80 w-full"
        >
          Save Changes
        </button>
      </form>

      {/* Change Password */}
      <form
        onSubmit={handlePasswordChange}
        className="bg-white p-6 rounded-xl shadow-sm border mb-10 space-y-4 max-w-xl"
      >
        <h2 className="text-xl font-semibold">Change Password</h2>

        <input
          type="password"
          placeholder="Current password"
          value={passwords.oldPassword}
          onChange={(e) => setPasswords({ ...passwords, oldPassword: e.target.value })}
          className="w-full border px-4 py-3 rounded-md"
          required
        />

        <input
          type="password"
          placeholder="New password"
          value={passwords.newPassword}
          onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
          className="w-full border px-4 py-3 rounded-md"
          required
        />

        <button
          type="submit"
          className="bg-black text-white font-semibold px-6 py-3 rounded-md hover:opacity-80 w-full"
        >
          Update Password
        </button>
      </form>

      {/* About Section */}
      <div className="bg-white p-6 rounded-xl shadow-sm border max-w-xl mb-10">
        <h2 className="text-xl font-semibold mb-3">About This Application</h2>
        <p className="text-gray-600 leading-relaxed">
          This scalable task management system is designed to deliver real-time
          productivity insights with secure authentication, dynamic dashboards,
          and modular micro-components suitable for enterprise deployment.
        </p>
        <p className="text-gray-600 mt-2 text-sm">
          Version: <strong>v1.0.0</strong> · Built with Next.js 14, Tailwind, and MongoDB.
        </p>
      </div>

      {/* Logout Button */}
      <button
        onClick={logout}
        className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:opacity-80"
      >
        Logout
      </button>
    </div>
  );
}
