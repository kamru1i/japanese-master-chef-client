import { FaAngleRight } from "react-icons/fa";
import NavBar from "../../pages/shared/Navbar/NavBar";

const BannerForHome = () => {
  const handleExploreChefs = () => {
    document
      .getElementById("chefs-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="relative min-h-[82vh] bg-center bg-no-repeat bg-cover flex flex-col"
      style={{ backgroundImage: "url('/banner-bg.jpg')" }}
    >
      <div className="flex-1 px-6 lg:px-24 xl:px-40 pt-10 pb-20 bg-black/60 text-white flex flex-col">
        <NavBar variant="dark" />
        <div className="my-auto max-w-3xl">
          <p className="uppercase tracking-[0.2em] text-sm font-semibold text-amber-400 mb-4">
            Authentic Culinary Craftsmanship
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
            The Art of Japanese Cuisine.
          </h1>
          <p className="font-normal text-lg sm:text-xl text-gray-200 leading-relaxed mb-10">
            Explore celebrated Japanese master chefs, time-honored sushi and
            kaiseki techniques, and curated signature recipes crafted with
            seasonal precision.
          </p>
          <button
            type="button"
            onClick={handleExploreChefs}
            className="px-6 py-3.5 bg-white text-gray-900 text-lg font-semibold rounded-lg border border-white hover:bg-transparent hover:text-white inline-flex items-center gap-2 transition-colors duration-150 cursor-pointer"
          >
            Explore Chefs &amp; Recipes
            <FaAngleRight className="text-xl" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BannerForHome;
