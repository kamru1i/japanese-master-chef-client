import { createContext, useContext } from "react";

export const ThemeContext = createContext({
  theme: "mytheme",
  isDark: false,
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
