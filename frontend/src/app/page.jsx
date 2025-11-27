export default function HomePage() {
  return (
    <main className="flex items-center justify-center min-h-screen bg-white">
      <div className="text-center max-w-xl">
        <h1 className="text-4xl font-extrabold tracking-tight">
          Scalable Web Application
        </h1>
        <p className="text-gray-600 mt-4">
          Professional full-stack solution with secure authentication and dashboard.
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="/login"
            className="px-6 py-3 bg-black text-white rounded-md font-semibold hover:opacity-85 duration-200"
          >
            Login
          </a>
          <a
            href="/register"
            className="px-6 py-3 border border-black text-black rounded-md font-semibold hover:bg-black hover:text-white duration-200"
          >
            Register
          </a>
        </div>
      </div>
    </main>
  );
}
