export function Table({ children }) {
  return (
    <table className="min-w-full bg-white border rounded-xl shadow-sm mt-4">
      {children}
    </table>
  );
}

export function THead({ children }) {
  return (
    <thead>
      <tr className="bg-gray-100 text-left">{children}</tr>
    </thead>
  );
}

export function TRow({ children }) {
  return <tr className="border-t">{children}</tr>;
}

export function TCell({ children }) {
  return <td className="p-4">{children}</td>;
}

export function THeadCell({ children }) {
  return <th className="p-4 font-semibold">{children}</th>;
}
