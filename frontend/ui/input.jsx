export default function Input({ className = "", ...props }) {
  return (
    <input
      className={`border w-full px-4 py-3 rounded-md focus:ring-2 focus:ring-black outline-none ${className}`}
      {...props}
    />
  );
}
