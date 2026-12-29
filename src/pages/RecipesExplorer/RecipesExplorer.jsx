import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FaChevronLeft, FaChevronRight, FaSearch, FaTimes } from "react-icons/fa";
import NavBar from "../shared/Navbar/NavBar";
import RecipeCard from "../../components/RecipeCard/RecipeCard";
import { RecipeGridSkeleton } from "../../components/common/SkeletonCards";
import { fetchJson } from "../../config/api";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const DIFFICULTIES = ["all", "Easy", "Medium", "Master"];
const PAGE_LIMIT = 6;

const RecipesExplorer = () => {
  useDocumentTitle("Recipes Explorer");
  const [searchParams, setSearchParams] = useSearchParams();

  const [queryInput, setQueryInput] = useState(searchParams.get("q") || "");
  const [debouncedQuery, setDebouncedQuery] = useState(
    searchParams.get("q") || ""
  );
  const [ingredientInput, setIngredientInput] = useState(
    searchParams.get("ingredient") || ""
  );
  const [debouncedIngredient, setDebouncedIngredient] = useState(
    searchParams.get("ingredient") || ""
  );
  const [category, setCategory] = useState(searchParams.get("category") || "all");
  const [difficulty, setDifficulty] = useState(
    searchParams.get("difficulty") || "all"
  );
  const [sort, setSort] = useState(searchParams.get("sort") || "rating");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(queryInput.trim());
      setDebouncedIngredient(ingredientInput.trim());
    }, 280);
    return () => clearTimeout(timer);
  }, [queryInput, ingredientInput]);

  useEffect(() => {
    const next = new URLSearchParams();
    if (debouncedQuery) next.set("q", debouncedQuery);
    if (debouncedIngredient) next.set("ingredient", debouncedIngredient);
    if (category !== "all") next.set("category", category);
    if (difficulty !== "all") next.set("difficulty", difficulty);
    if (sort !== "rating") next.set("sort", sort);
    if (page > 1) next.set("page", String(page));
    setSearchParams(next, { replace: true });
  }, [
    debouncedQuery,
    debouncedIngredient,
    category,
    difficulty,
    sort,
    page,
    setSearchParams,
  ]);

  const requestPath = useMemo(() => {
    const params = new URLSearchParams();
    if (debouncedQuery) params.set("q", debouncedQuery);
    if (debouncedIngredient) params.set("ingredient", debouncedIngredient);
    if (category !== "all") params.set("category", category);
    if (difficulty !== "all") params.set("difficulty", difficulty);
    if (sort) params.set("sort", sort);
    params.set("page", String(page));
    params.set("limit", String(PAGE_LIMIT));
    return `/recipes?${params.toString()}`;
  }, [debouncedQuery, debouncedIngredient, category, difficulty, sort, page]);

  const [state, setState] = useState({
    path: "",
    recipes: [],
    categories: [],
    pagination: { total: 0, page: 1, limit: PAGE_LIMIT, totalPages: 1 },
    error: "",
  });

  useEffect(() => {
    const controller = new AbortController();
    fetchJson(requestPath, { signal: controller.signal })
      .then((data) => {
        setState({
          path: requestPath,
          recipes: Array.isArray(data?.recipes) ? data.recipes : [],
          categories: Array.isArray(data?.categories) ? data.categories : [],
          pagination: data?.pagination || {
            total: 0,
            page: 1,
            limit: PAGE_LIMIT,
            totalPages: 1,
          },
          error: "",
        });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState((prev) => ({
          ...prev,
          path: requestPath,
          recipes: [],
          error: err.message || "Failed to load recipes.",
        }));
      });

    return () => controller.abort();
  }, [requestPath]);

  const loading = state.path !== requestPath;
  const { recipes, categories, pagination, error } = state;
  const hasFilters = Boolean(
    queryInput.trim() ||
      ingredientInput.trim() ||
      category !== "all" ||
      difficulty !== "all" ||
      sort !== "rating"
  );

  const resetAll = () => {
    setQueryInput("");
    setDebouncedQuery("");
    setIngredientInput("");
    setDebouncedIngredient("");
    setCategory("all");
    setDifficulty("all");
    setSort("rating");
    setPage(1);
  };

  return (
    <div className="px-6 lg:px-24 xl:px-40 pt-10 pb-24">
      <NavBar variant="light" />

      <div className="text-center max-w-3xl mx-auto mb-10">
        <h1 className="font-extrabold text-3xl sm:text-5xl">
          Recipes Explorer
        </h1>
        <p className="text-base sm:text-lg text-base-content/75 mt-4">
          Browse all signature Japanese recipes across our 6 master chefs —
          filter by ingredient, category, difficulty, or cooking time, and open
          <strong> Cook Mode</strong> anytime.
        </p>
      </div>

      <div className="bg-base-200 border border-base-300 rounded-2xl p-5 sm:p-6 mb-10 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="relative">
            <FaSearch
              className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/50"
              aria-hidden="true"
            />
            <input
              type="search"
              value={queryInput}
              onChange={(e) => {
                setQueryInput(e.target.value);
                setPage(1);
              }}
              placeholder="Search dish or chef..."
              aria-label="Search recipes"
              className="input input-bordered w-full pl-11 pr-8 bg-base-100"
            />
            {queryInput && (
              <button
                type="button"
                onClick={() => {
                  setQueryInput("");
                  setPage(1);
                }}
                aria-label="Clear search"
                className="btn btn-ghost btn-xs btn-circle absolute right-2 top-1/2 -translate-y-1/2"
              >
                <FaTimes aria-hidden="true" />
              </button>
            )}
          </div>

          <input
            type="text"
            value={ingredientInput}
            onChange={(e) => {
              setIngredientInput(e.target.value);
              setPage(1);
            }}
            placeholder="Filter ingredient (e.g. miso, tuna)"
            aria-label="Filter by ingredient"
            className="input input-bordered w-full bg-base-100"
          />

          <select
            value={difficulty}
            onChange={(e) => {
              setDifficulty(e.target.value);
              setPage(1);
            }}
            aria-label="Filter by difficulty"
            className="select select-bordered w-full bg-base-100"
          >
            {DIFFICULTIES.map((level) => (
              <option key={level} value={level}>
                {level === "all" ? "All Difficulties" : level}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            aria-label="Sort recipes"
            className="select select-bordered w-full bg-base-100"
          >
            <option value="rating">Top Rated</option>
            <option value="quickest">Quickest First</option>
            <option value="name">Name (A–Z)</option>
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setCategory("all");
                setPage(1);
              }}
              className={`btn btn-sm rounded-full ${
                category === "all"
                  ? "btn-primary"
                  : "btn-ghost bg-base-100 border border-base-300"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
                }}
                className={`btn btn-sm rounded-full ${
                  category === cat
                    ? "btn-primary"
                    : "btn-ghost bg-base-100 border border-base-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={resetAll}
              className="btn btn-link btn-sm text-secondary no-underline hover:underline"
            >
              Reset All
            </button>
          )}
        </div>
      </div>

      {!loading && !error && (
        <p className="text-sm text-base-content/70 mb-6">
          Showing <strong>{recipes.length}</strong> of{" "}
          <strong>{pagination.total}</strong> recipe
          {pagination.total === 1 ? "" : "s"}
        </p>
      )}

      {loading ? (
        <RecipeGridSkeleton count={6} />
      ) : error ? (
        <div className="text-center py-16 space-y-4">
          <p className="text-error font-medium">{error}</p>
          <button
            type="button"
            onClick={resetAll}
            className="btn btn-primary btn-sm"
          >
            Reset Filters
          </button>
        </div>
      ) : recipes.length === 0 ? (
        <div className="text-center py-16 bg-base-200 border border-base-300 rounded-2xl space-y-4">
          <p className="text-xl font-bold">No matching recipes found</p>
          <p className="text-base-content/70">
            Try removing an ingredient filter or switching categories.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="btn btn-primary btn-sm"
          >
            Show All Recipes
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {recipes.map((recipe) => (
              <RecipeCard
                key={recipe.recipeId}
                recipe={recipe}
                chefId={recipe.chefId}
                chefName={recipe.chefName}
              />
            ))}
          </div>

          {pagination.totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 mt-12">
              <button
                type="button"
                disabled={pagination.page <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="btn btn-sm btn-outline gap-1"
              >
                <FaChevronLeft aria-hidden="true" />
                Prev
              </button>

              {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map(
                (num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      setPage(num);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className={`btn btn-sm ${
                      pagination.page === num ? "btn-primary" : "btn-ghost"
                    }`}
                  >
                    {num}
                  </button>
                )
              )}

              <button
                type="button"
                disabled={pagination.page >= pagination.totalPages}
                onClick={() => {
                  setPage((p) => Math.min(pagination.totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="btn btn-sm btn-outline gap-1"
              >
                Next
                <FaChevronRight aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default RecipesExplorer;
