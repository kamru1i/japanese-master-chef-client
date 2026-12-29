import { Link } from "react-router-dom";
import { FaAngleRight, FaChevronDown, FaUtensils } from "react-icons/fa";
import NavBar from "../../pages/shared/Navbar/NavBar";

const BannerForHome = () => {
  const handleExploreChefs = () => {
    document
      .getElementById("chefs-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-screen bg-center bg-no-repeat bg-cover flex flex-col"
      style={{ backgroundImage: "url('/banner-bg.jpg')" }}
    >
      <div className="flex-1 min-h-screen px-6 lg:px-24 xl:px-40 pt-10 pb-10 bg-black/65 text-white flex flex-col justify-between">
        <NavBar variant="dark" />

        <div className="my-auto max-w-3xl py-8">
          <p className="uppercase tracking-[0.2em] text-sm font-semibold text-amber-400 mb-4">
            Authentic Culinary Craftsmanship
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
            The Art of Japanese Cuisine.
          </h1>
          <p className="font-normal text-lg sm:text-xl text-gray-200 leading-relaxed mb-10">
            Explore celebrated Japanese master chefs, interactive cooking mode
            with serving-size scaling, seasonal kaiseki techniques, and a
            curated cookbook you can export to PDF.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleExploreChefs}
              className="px-6 py-3.5 bg-white text-gray-900 text-base sm:text-lg font-semibold rounded-lg border border-white hover:bg-transparent hover:text-white inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
            >
              Explore Master Chefs
              <FaAngleRight className="text-xl" aria-hidden="true" />
            </button>
            <Link
              to="/recipes"
              className="px-6 py-3.5 bg-amber-500 text-gray-950 text-base sm:text-lg font-semibold rounded-lg border border-amber-500 hover:bg-transparent hover:text-amber-400 inline-flex items-center gap-2 transition-colors duration-150"
            >
              <FaUtensils aria-hidden="true" />
              Browse All Recipes
            </Link>
          </div>
        </div>

        <div className="flex justify-center pt-4">
          <button
            type="button"
            onClick={handleExploreChefs}
            aria-label="Scroll to explore chefs and recipes"
            className="inline-flex flex-col items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-white/75 hover:text-amber-400 transition-colors cursor-pointer"
          >
            <span>Scroll to explore</span>
            <FaChevronDown className="text-sm animate-bounce" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BannerForHome;
