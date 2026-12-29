import { createContext, useContext } from "react";

export const FavoritesContext = createContext({
  favorites: [],
  favoriteCount: 0,
  isFavorite: () => false,
  toggleFavorite: () => false,
  removeFavorite: () => {},
  clearFavorites: () => {},
});

export const useFavorites = () => useContext(FavoritesContext);
