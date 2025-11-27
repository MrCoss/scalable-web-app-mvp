"use client";

import { useAuthContext } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getTasks } from "../../services/taskService";

export default function Home() {
  const { user, loading } = useAuthContext();
  const router = useRouter();
  const [recent, setRecent] = useState([]);

  const loadRecentTasks = async () => {
    try {
      const data = await getTasks();
      setRecent(data.slice(0, 3));
    } catch (e) {
      console.warn("Recent tasks error:", e.response?.data || e);
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }
    if (user) loadRecentTasks();
  }, [user, loading]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <p className="text-xl font-semibold">Loading Home…</p>
      </div>
    );
  }

  return (
    <div className="p-8 min-h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-gray-900">Welcome, {user?.name}</h1>
      <p className="text-gray-600 mt-2 text-lg">Your personal productivity command center</p>

      {/* Quick Navigation */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        <button
          className="bg-black text-white p-5 rounded-xl font-semibold hover:opacity-80"
          onClick={() => router.push("/dashboard")}
        >
          Go to Dashboard
        </button>

        <button
          className="border p-5 rounded-xl font-semibold hover:bg-gray-100"
          onClick={() => router.push("/dashboard")}
        >
          View Tasks
        </button>

        <button
          className="border p-5 rounded-xl font-semibold hover:bg-gray-100"
          onClick={() => router.push("/settings")}
        >
          Settings
        </button>
      </div>

      {/* Recent Tasks */}
      <h2 className="text-2xl font-semibold mt-12">Recent Activity</h2>

      {recent.length === 0 ? (
        <p className="text-gray-600 mt-3">No recent tasks yet. Start creating tasks.</p>
      ) : (
        <div className="mt-4 space-y-3">
          {recent.map((task) => (
            <div key={task._id} className="p-4 bg-white rounded-xl border shadow-sm flex justify-between">
              <span className="font-medium">{task.title}</span>
              <span className="text-sm text-gray-600">{task.status}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
