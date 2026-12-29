import { useState } from "react";
import toast from "react-hot-toast";
import { FaBookmark, FaRegBookmark } from "react-icons/fa";
import StarRating from "../common/StarRating";

const FAVORITES_KEY = "jmc_favorite_recipes";

function readFavorites() {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeFavorites(ids) {
  try {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

const RecipeCard = ({ recipe }) => {
  const { recipeId, name, ingredients = [], cooking_method, rating } = recipe;
  const [isFavorite, setIsFavorite] = useState(() =>
    readFavorites().includes(recipeId)
  );

  const handleToggleFavorite = () => {
    const current = readFavorites();
    if (current.includes(recipeId)) {
      const updated = current.filter((item) => item !== recipeId);
      writeFavorites(updated);
      setIsFavorite(false);
      toast.success(`Removed "${name}" from favorites`);
    } else {
      writeFavorites([...current, recipeId]);
      setIsFavorite(true);
      toast.success(`Added "${name}" to favorites!`);
    }
  };

  return (
    <article className="card w-full h-full bg-gray-900 text-white shadow-xl">
      <div className="card-body flex flex-col justify-between gap-4">
        <div className="space-y-4">
          <h3 className="font-extrabold text-2xl">{name}</h3>
          <div>
            <p className="text-base font-semibold text-amber-400 mb-2">
              Ingredients
            </p>
            <ul className="list-disc list-inside space-y-1 text-gray-300">
              {ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-base font-semibold text-amber-400 mb-1">
              Cooking Method
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-gray-300">
              {cooking_method}
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-gray-700 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 text-lg">
            <span className="font-bold">{rating}</span>
            <StarRating rating={rating} />
          </div>
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-label={
              isFavorite
                ? `Remove ${name} from favorites`
                : `Add ${name} to favorites`
            }
            aria-pressed={isFavorite}
            className="text-2xl p-2 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            {isFavorite ? (
              <FaBookmark className="text-amber-400" aria-hidden="true" />
            ) : (
              <FaRegBookmark aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};

export default RecipeCard;
