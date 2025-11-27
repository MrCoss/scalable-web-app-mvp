export default function CardStats({ title, value }) {
  return (
    <div className="p-6 bg-white shadow-sm border rounded-xl">
      <p className="text-sm text-gray-600">{title}</p>
      <h3 className="text-3xl font-bold mt-2">{value}</h3>
    </div>
  );
}
