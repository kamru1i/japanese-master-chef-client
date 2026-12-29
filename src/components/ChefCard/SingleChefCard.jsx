import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BannerForChef from "../../layouts/BannerForChef/BannerForChef";
import RecipeCard from "../RecipeCard/RecipeCard";
import { RecipeGridSkeleton } from "../common/SkeletonCards";
import { fetchJson } from "../../config/api";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const SingleChefCard = () => {
  const { id } = useParams();
  const [state, setState] = useState({
    id: null,
    chef: null,
    error: "",
    notFound: false,
  });

  useEffect(() => {
    const controller = new AbortController();

    fetchJson(`/allChefData/${encodeURIComponent(id)}`, {
      signal: controller.signal,
    })
      .then((data) => {
        setState({ id, chef: data, error: "", notFound: false });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        if (err.status === 404) {
          setState({ id, chef: null, error: "", notFound: true });
        } else {
          setState({
            id,
            chef: null,
            error: err.message || "Failed to load chef details.",
            notFound: false,
          });
        }
      });

    return () => controller.abort();
  }, [id]);

  const loading = state.id !== id;
  const chef = loading ? null : state.chef;
  const error = loading ? "" : state.error;
  const notFound = loading ? false : state.notFound;
  const recipes = Array.isArray(chef?.recipes) ? chef.recipes : [];

  useDocumentTitle(chef?.name || "Master Chef Profile");

  return (
    <div className="pb-24">
      <BannerForChef data={chef} />

      <section className="px-6 lg:px-24 xl:px-40 mt-16">
        {loading ? (
          <RecipeGridSkeleton count={3} />
        ) : notFound ? (
          <div className="text-center py-20 space-y-5">
            <h2 className="text-3xl font-extrabold">Chef Not Found</h2>
            <p className="text-base-content/70">
              We couldn&apos;t find a master chef matching this profile.
            </p>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        ) : error ? (
          <div className="text-center py-20 space-y-5">
            <p className="text-error font-medium">{error}</p>
            <Link to="/" className="btn btn-primary">
              Back to Home
            </Link>
          </div>
        ) : (
          <>
            <h2 className="font-extrabold text-3xl lg:text-5xl text-center">
              Chef&apos;s Best Recipes
            </h2>
            <p className="text-center text-base-content/70 mt-3 mb-12">
              Click <strong>Cook Mode</strong> on any dish for serving-size
              scaling, checklists, sharing, and PDF export.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recipes.map((recipe) => (
                <RecipeCard
                  key={recipe.recipeId}
                  recipe={recipe}
                  chefId={chef.chefId}
                  chefName={chef.name}
                />
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default SingleChefCard;
