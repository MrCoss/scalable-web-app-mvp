"use client";

export default function TaskTable({ tasks, refresh }) {
  return (
    <div className="mt-6">
      {tasks.length === 0 ? (
        <p className="text-center text-gray-500">No tasks found. Create a new one.</p>
      ) : (
        <table className="w-full border border-gray-200 rounded-lg">
          <tbody>
            {tasks.map((task) => (
              <tr key={task._id} className="border">
                <td className="p-3 border">{task.title}</td>
                <td className="p-3 border">{task.status}</td>
                <td className="p-3 border text-center">
                  <button
                    className="text-red-600 hover:underline"
                    onClick={() => refresh(task._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
