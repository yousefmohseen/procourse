import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
      
      <h1 className="text-7xl font-bold text-purple-700 mb-4">
        404
      </h1>

      <h2 className="text-2xl font-semibold mb-3">
        Page Not Found
      </h2>

      <p className="text-gray-600 max-w-md mb-8">
        The page you are looking for doesn’t exist or has been moved.
        Let’s get you back on track.
      </p>

      <Link
        to="/"
        className="px-6 py-3 rounded-xl bg-gradient-to-r from-purple-700 to-indigo-500 text-white font-medium hover:opacity-90 transition"
      >
        Back to Home
      </Link>

    </section>
  );
};

export default NotFound;
