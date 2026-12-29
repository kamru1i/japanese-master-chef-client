import { useCallback, useEffect, useMemo, useState } from "react";
import { ThemeContext } from "./ThemeContext";

const STORAGE_KEY = "jmc_theme";
const LIGHT_THEME = "mytheme";
const DARK_THEME = "mytheme-dark";

function readInitialTheme() {
  if (typeof window === "undefined") return LIGHT_THEME;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === DARK_THEME
      ? DARK_THEME
      : LIGHT_THEME;
  } catch {
    return LIGHT_THEME;
  }
}

const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(readInitialTheme);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.setAttribute("data-theme", theme);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === DARK_THEME ? LIGHT_THEME : DARK_THEME));
  }, []);

  const value = useMemo(
    () => ({
      theme,
      isDark: theme === DARK_THEME,
      toggleTheme,
    }),
    [theme, toggleTheme]
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

export default ThemeProvider;
