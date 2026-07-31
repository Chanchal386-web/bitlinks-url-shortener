import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-purple-100 px-6">
      <h1 className="text-7xl font-bold text-purple-700">404</h1>

      <h2 className="text-3xl font-bold mt-4">
        Page Not Found
      </h2>

      <p className="text-gray-600 mt-2 text-center max-w-md">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>

      <Link href="/">
        <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-bold">
          Go Back Home
        </button>
      </Link>
    </div>
  );
}