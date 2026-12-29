import { useCallback, useEffect, useMemo, useState } from "react";
import { FavoritesContext } from "./FavoritesContext";

const STORAGE_KEY = "jmc_favorite_recipes_v2";

function loadFavorites() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item) => item && typeof item.recipeId === "string")
      : [];
  } catch {
    return [];
  }
}

const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(loadFavorites);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favorites]);

  const isFavorite = useCallback(
    (recipeId) => favorites.some((item) => item.recipeId === recipeId),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (recipe, meta = {}) => {
      if (!recipe?.recipeId) return false;
      const exists = favorites.some((item) => item.recipeId === recipe.recipeId);
      if (exists) {
        setFavorites((prev) =>
          prev.filter((item) => item.recipeId !== recipe.recipeId)
        );
        return false;
      }
      const entry = {
        ...recipe,
        chefId: meta.chefId || recipe.chefId || "",
        chefName: meta.chefName || recipe.chefName || "",
        savedAt: new Date().toISOString(),
      };
      setFavorites((prev) => [entry, ...prev]);
      return true;
    },
    [favorites]
  );

  const removeFavorite = useCallback((recipeId) => {
    setFavorites((prev) => prev.filter((item) => item.recipeId !== recipeId));
  }, []);

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  const value = useMemo(
    () => ({
      favorites,
      favoriteCount: favorites.length,
      isFavorite,
      toggleFavorite,
      removeFavorite,
      clearFavorites,
    }),
    [favorites, isFavorite, toggleFavorite, removeFavorite, clearFavorites]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
};

export default FavoritesProvider;
