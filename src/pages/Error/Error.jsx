import { Link, useNavigate } from "react-router-dom";
import NavBar from "../shared/Navbar/NavBar";
import Footer from "../shared/Footer/Footer";

const Error = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-base-100 text-base-content">
      <main className="flex-1 px-6 lg:px-24 xl:px-40 pt-10 pb-24 text-center">
        <NavBar variant="light" />
        <img
          className="h-64 sm:h-80 rounded-2xl w-full max-w-xl mx-auto object-cover mb-8 shadow-md"
          src="/error-image.jpg"
          alt="Page not found illustration"
        />

        <h1 className="font-extrabold text-5xl sm:text-7xl text-base-content/70 mb-3">
          Error 404
        </h1>
        <p className="font-semibold text-xl sm:text-2xl text-base-content/60 mb-8">
          Page not found
        </p>

        <div className="inline-flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-5 py-2.5 bg-gray-900 text-white border border-gray-900 font-semibold rounded-lg hover:bg-transparent hover:text-gray-900 transition-colors cursor-pointer"
          >
            Go Back
          </button>
          <Link
            to="/"
            className="px-5 py-2.5 bg-base-100 text-gray-900 border border-gray-900 font-semibold rounded-lg hover:bg-gray-900 hover:text-white transition-colors"
          >
            Go Home
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Error;
