import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {
  FaBookmark,
  FaClock,
  FaRegBookmark,
  FaUtensils,
} from "react-icons/fa";
import StarRating from "../common/StarRating";
import RecipeDetailModal from "../RecipeModal/RecipeDetailModal";
import { useFavorites } from "../../providers/FavoritesContext";

const RecipeCard = ({ recipe, chefId, chefName }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const [modalOpen, setModalOpen] = useState(false);

  const {
    recipeId,
    name,
    ingredients = [],
    cooking_method,
    rating,
    category,
    difficulty,
    prep_time,
    cook_time,
  } = recipe;

  const resolvedChefId = chefId || recipe.chefId || "";
  const resolvedChefName = chefName || recipe.chefName || "";
  const saved = isFavorite(recipeId);
  const totalTime = (Number(prep_time) || 0) + (Number(cook_time) || 0);

  const handleToggleFavorite = () => {
    const added = toggleFavorite(recipe, {
      chefId: resolvedChefId,
      chefName: resolvedChefName,
    });
    toast.success(
      added
        ? `Added "${name}" to Saved Cookbook!`
        : `Removed "${name}" from Saved Cookbook`
    );
  };

  return (
    <>
      <article className="card w-full h-full bg-base-200 border border-base-300 text-base-content shadow-md hover:shadow-xl transition-shadow duration-200">
        <div className="card-body flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {category && (
                  <span className="badge badge-outline badge-sm">
                    {category}
                  </span>
                )}
                {difficulty && (
                  <span
                    className={`badge badge-sm font-semibold ${
                      difficulty === "Master"
                        ? "badge-secondary"
                        : difficulty === "Medium"
                          ? "badge-warning"
                          : "badge-success"
                    }`}
                  >
                    {difficulty}
                  </span>
                )}
              </div>
              {totalTime > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-base-content/70">
                  <FaClock aria-hidden="true" />
                  {totalTime} min
                </span>
              )}
            </div>

            <div>
              <h3 className="font-extrabold text-xl sm:text-2xl">{name}</h3>
              {resolvedChefName && (
                <p className="text-xs text-base-content/70 mt-0.5">
                  By{" "}
                  {resolvedChefId ? (
                    <Link
                      to={`/chef/${resolvedChefId}`}
                      className="font-semibold underline hover:text-accent"
                    >
                      {resolvedChefName}
                    </Link>
                  ) : (
                    <span className="font-semibold">{resolvedChefName}</span>
                  )}
                </p>
              )}
            </div>

            <div>
              <p className="text-sm font-bold text-accent mb-1">Ingredients</p>
              <ul className="list-disc list-inside space-y-0.5 text-sm text-base-content/80">
                {ingredients.slice(0, 4).map((ingredient, index) => (
                  <li key={index} className="truncate">
                    {ingredient}
                  </li>
                ))}
                {ingredients.length > 4 && (
                  <li className="text-xs italic text-base-content/60 list-none">
                    +{ingredients.length - 4} more ingredients
                  </li>
                )}
              </ul>
            </div>

            <p className="text-sm leading-relaxed text-base-content/75 line-clamp-2">
              {cooking_method}
            </p>
          </div>

          <div className="pt-4 border-t border-base-300 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-base">
              <span className="font-bold">{rating}</span>
              <StarRating rating={rating} />
            </div>

            <div className="inline-flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleFavorite}
                aria-label={
                  saved
                    ? `Remove ${name} from saved cookbook`
                    : `Save ${name} to cookbook`
                }
                aria-pressed={saved}
                className="btn btn-ghost btn-sm btn-circle cursor-pointer"
              >
                {saved ? (
                  <FaBookmark className="text-accent text-lg" aria-hidden="true" />
                ) : (
                  <FaRegBookmark className="text-lg" aria-hidden="true" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="btn btn-primary btn-sm gap-1.5 cursor-pointer"
              >
                <FaUtensils className="text-xs" aria-hidden="true" />
                Cook Mode
              </button>
            </div>
          </div>
        </div>
      </article>

      {modalOpen && (
        <RecipeDetailModal
          recipe={recipe}
          chefId={resolvedChefId}
          chefName={resolvedChefName}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  );
};

export default RecipeCard;
