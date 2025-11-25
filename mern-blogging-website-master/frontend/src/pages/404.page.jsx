import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
    <h1 className="text-7xl font-extrabold text-purple-700 mb-4">404</h1>
    <p className="text-2xl text-gray-700 mb-6">Oops! The page you're looking for doesn't exist.</p>
    <Link to="/" className="btn-dark px-8 py-3 text-lg rounded-full">Go Home</Link>
    <div className="mt-10">
      <img src="/src/imgs/404.png" alt="Not found" className="w-64 mx-auto opacity-80" />
    </div>
  </div>
);

export default NotFoundPage;
