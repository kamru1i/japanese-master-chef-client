import { useEffect, useMemo, useState } from "react";
import { FaSearch, FaTimes } from "react-icons/fa";
import ChefCard from "../../components/ChefCard/ChefCard";
import BannerForHome from "../../layouts/BannerForHome/BannerForHome";
import { ChefGridSkeleton } from "../../components/common/SkeletonCards";
import { fetchJson } from "../../config/api";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import AboutUs from "../AboutUs/AboutUs";
import News from "../News/News";
import Recipes from "./Recipes";
import Reviews from "./Reviews";
import MobileApp from "./MobileApp";
import QnA from "./QnA";
import OurTeam from "./OurTeam";
import FoodGallery from "./FoodGallery";
import ContactUs from "./ContactUs";

const SPECIALTIES = [
  { label: "All Specialties", value: "all" },
  { label: "Sushi", value: "sushi" },
  { label: "Kaiseki", value: "kaiseki" },
  { label: "Fusion", value: "fusion" },
  { label: "Satoyama", value: "satoyama" },
];

const SORT_OPTIONS = [
  { label: "Default Order", value: "" },
  { label: "Most Liked", value: "likes" },
  { label: "Most Experienced", value: "experience" },
  { label: "Most Recipes", value: "recipes" },
  { label: "Highest Rated", value: "rating" },
];

const Home = () => {
  useDocumentTitle("Home");

  const [searchInput, setSearchInput] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [specialty, setSpecialty] = useState("all");
  const [sort, setSort] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchInput.trim());
    }, 280);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const requestKey = useMemo(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (specialty !== "all") params.set("specialty", specialty);
    if (sort) params.set("sort", sort);
    const qs = params.toString();
    return `/allChefData${qs ? `?${qs}` : ""}#${attempt}`;
  }, [debouncedQuery, specialty, sort, attempt]);

  const [state, setState] = useState({
    key: "",
    chefs: [],
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    const apiPath = requestKey.split("#")[0];

    fetchJson(apiPath, { signal: controller.signal })
      .then((data) => {
        setState({
          key: requestKey,
          chefs: Array.isArray(data?.chefs) ? data.chefs : [],
          error: "",
        });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({
          key: requestKey,
          chefs: [],
          error: err.message || "Unable to load chefs right now.",
        });
      });

    return () => controller.abort();
  }, [requestKey]);

  const loading = state.key !== requestKey;
  const chefs = loading ? [] : state.chefs;
  const error = loading ? "" : state.error;
  const hasFilters = Boolean(searchInput.trim() || specialty !== "all" || sort);

  const resetFilters = () => {
    setSearchInput("");
    setDebouncedQuery("");
    setSpecialty("all");
    setSort("");
  };

  return (
    <div>
      <BannerForHome />
      <Recipes />
      <FoodGallery />

      <div className="px-6 lg:px-24 xl:px-40 my-24 lg:my-32">
        <section id="chefs-section" className="scroll-mt-10">
          <h2 className="font-extrabold text-3xl lg:text-5xl text-center">
            Chefs Category
          </h2>
          <hr className="border-t-2 border-base-300 w-28 mx-auto mt-4" />
          <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-10">
            Search, filter by culinary specialty, or sort legendary Japanese
            master chefs by likes, experience, recipes, or ratings.
          </p>

          <div className="bg-base-200 border border-base-300 rounded-2xl p-4 sm:p-6 mb-10 space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <FaSearch
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search chefs, regions, dishes, or ingredients..."
                  aria-label="Search master chefs"
                  className="input input-bordered w-full pl-11 pr-10 bg-base-100"
                />
                {searchInput && (
                  <button
                    type="button"
                    onClick={() => setSearchInput("")}
                    aria-label="Clear search"
                    className="btn btn-ghost btn-xs btn-circle absolute right-2 top-1/2 -translate-y-1/2"
                  >
                    <FaTimes aria-hidden="true" />
                  </button>
                )}
              </div>

              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort chefs"
                className="select select-bordered bg-base-100 md:w-56"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {SPECIALTIES.map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setSpecialty(item.value)}
                    className={`btn btn-sm rounded-full ${
                      specialty === item.value
                        ? "btn-primary"
                        : "btn-ghost bg-base-100 border border-base-300"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {hasFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn btn-link btn-sm text-secondary no-underline hover:underline"
                >
                  Reset Filters
                </button>
              )}
            </div>
          </div>

          {loading ? (
            <ChefGridSkeleton count={6} />
          ) : error ? (
            <div className="text-center py-12 space-y-4">
              <p className="text-error font-medium">{error}</p>
              <button
                type="button"
                onClick={() => setAttempt((prev) => prev + 1)}
                className="btn btn-primary"
              >
                Retry
              </button>
            </div>
          ) : chefs.length === 0 ? (
            <div className="text-center py-16 bg-base-200 rounded-2xl border border-base-300 space-y-4">
              <p className="text-xl font-bold">No chefs matched your search</p>
              <p className="text-base-content/70">
                Try clearing your filters or searching another dish or region.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="btn btn-primary btn-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {chefs.map((chef) => (
                <ChefCard key={chef.chefId} chef={chef} />
              ))}
            </div>
          )}
        </section>

        <AboutUs />
        <News />
        <Reviews />
        <MobileApp />
        <QnA />
        <OurTeam />
        <ContactUs />
      </div>
    </div>
  );
};

export default Home;
