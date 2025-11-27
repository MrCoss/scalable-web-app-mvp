"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { useAuthContext } from "../../context/AuthContext";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import TaskTable from "../../components/TaskTable";
import CardStats from "../../components/CardStats";
import TaskModal from "../../components/TaskModal";

import { getTasks, deleteTask } from "../../services/taskService";

export default function DashboardPage() {
  const { user, loading } = useAuthContext();
  const router = useRouter();

  const [tasks, setTasks] = useState([]);

  const load = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.warn("TASK LOAD ERROR:", err.response?.data || err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      load();
    } catch (err) {
      console.warn("DELETE TASK ERROR:", err.response?.data || err);
    }
  };

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
      return;
    }

    if (!loading && user) {
      load();
    }
  }, [user, loading]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <p className="text-xl font-semibold tracking-wide">Validating session…</p>
      </div>
    );
  }

  if (!user) return null;

  const total = tasks.length;
  const inProgress = tasks.filter((t) => t.status === "In Progress").length;
  const completed = tasks.filter((t) => t.status === "Completed").length;

  return (
    <section className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <main className="flex-1 px-8 py-6">
        <Navbar />

        {/* Title Section */}
        <div className="mt-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-gray-600 mt-1">Monitor tasks and productivity metrics</p>
        </div>

        {/* Stats Section */}
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-3">
          <CardStats title="Total Tasks" value={total} />
          <CardStats title="In Progress" value={inProgress} />
          <CardStats title="Completed" value={completed} />
        </div>

        {/* Tasks + Add Button */}
        <div className="mt-10 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-900">Task List</h2>
          <TaskModal refresh={load} />
        </div>

        {/* Table Container */}
        <div className="mt-4 bg-white rounded-xl shadow-sm border">
          <TaskTable tasks={tasks} refresh={handleDelete} />
        </div>
      </main>
    </section>
  );
}
