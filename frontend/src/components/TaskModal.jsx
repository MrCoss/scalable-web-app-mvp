"use client";

import { useState } from "react";
import { createTask } from "../services/taskService";

export default function TaskModal({ refresh }) {
  const [open, setOpen] = useState(false);
  const [task, setTask] = useState({ title: "", description: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTask(task);
    refresh();
    setTask({ title: "", description: "" });
    setOpen(false);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="px-5 py-3 bg-black text-white font-semibold rounded-lg hover:opacity-80"
      >
        + New Task
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl w-full max-w-md space-y-4 shadow-xl"
          >
            <h2 className="text-2xl font-semibold">Create Task</h2>

            <input
              type="text"
              placeholder="Title"
              value={task.title}
              className="w-full border px-4 py-3 rounded-md"
              onChange={(e) => setTask({ ...task, title: e.target.value })}
              required
            />

            <textarea
              placeholder="Description"
              value={task.description}
              className="w-full border px-4 py-3 rounded-md"
              onChange={(e) => setTask({ ...task, description: e.target.value })}
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-md font-medium hover:opacity-80"
            >
              Save
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-full border py-3 rounded-md font-medium mt-2"
            >
              Cancel
            </button>
          </form>
        </div>
      )}
    </>
  );
}
