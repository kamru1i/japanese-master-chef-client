import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import router from "./routes/Routes.jsx";
import AuthProviders from "./providers/AuthProviders";
import ThemeProvider from "./providers/ThemeProvider";
import FavoritesProvider from "./providers/FavoritesProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider>
      <AuthProviders>
        <FavoritesProvider>
          <RouterProvider router={router} />
        </FavoritesProvider>
      </AuthProviders>
    </ThemeProvider>
  </React.StrictMode>
);
