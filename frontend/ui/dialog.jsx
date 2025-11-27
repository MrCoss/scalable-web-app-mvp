"use client";

export default function Dialog({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 transition">
      <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-xl">
        {children}

        <button
          onClick={onClose}
          className="w-full mt-4 border py-3 rounded-md font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}
