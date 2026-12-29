import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiUserCircle } from "react-icons/hi";
import { FaBookmark, FaMoon, FaSun } from "react-icons/fa";
import toast from "react-hot-toast";
import { AuthContext } from "../../../providers/AuthContext";
import { useTheme } from "../../../providers/ThemeContext";
import { useFavorites } from "../../../providers/FavoritesContext";

const NavBar = ({ variant = "light" }) => {
  const { user, logOut } = useContext(AuthContext);
  const { isDark, toggleTheme } = useTheme();
  const { favoriteCount } = useFavorites();
  const [imgError, setImgError] = useState(false);

  const isDarkSurface = variant === "dark";

  const handleLogOut = async () => {
    try {
      await logOut();
      toast.success("Logged out successfully");
    } catch {
      toast.error("Failed to log out. Please try again.");
    }
  };

  const navLinkClass = ({ isActive }) =>
    [
      "transition-colors duration-150 px-2 py-1 rounded inline-flex items-center gap-1.5",
      isActive
        ? isDarkSurface
          ? "text-amber-400 underline underline-offset-4"
          : "text-secondary underline underline-offset-4"
        : isDarkSurface
          ? "text-white/90 hover:text-white"
          : "text-base-content/80 hover:text-base-content",
    ].join(" ");

  const actionBtnClass = isDarkSurface
    ? "px-4 py-1.5 text-sm sm:text-base font-semibold bg-white text-gray-900 border border-white rounded-lg hover:bg-transparent hover:text-white transition-colors duration-150 cursor-pointer"
    : "px-4 py-1.5 text-sm sm:text-base font-semibold bg-primary text-primary-content border border-primary rounded-lg hover:bg-transparent hover:text-base-content transition-colors duration-150 cursor-pointer";

  const themeBtnClass = isDarkSurface
    ? "p-2 rounded-lg text-white hover:bg-white/15 transition-colors cursor-pointer"
    : "p-2 rounded-lg text-base-content hover:bg-base-200 transition-colors cursor-pointer";

  return (
    <header>
      <nav
        aria-label="Primary navigation"
        className="text-base sm:text-lg font-semibold flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
      >
        <Link
          to="/"
          className={`font-extrabold text-2xl lg:text-3xl tracking-tight ${
            isDarkSurface ? "text-white" : "text-base-content"
          }`}
        >
          Japanese Master Chef
        </Link>

        <div className="flex flex-wrap items-center gap-3 sm:gap-5">
          <NavLink className={navLinkClass} to="/" end>
            Home
          </NavLink>
          <NavLink className={navLinkClass} to="/recipes">
            Recipes
          </NavLink>
          <NavLink className={navLinkClass} to="/favorites">
            <FaBookmark className="text-sm" aria-hidden="true" />
            <span>Saved</span>
            {favoriteCount > 0 && (
              <span className="badge badge-sm badge-accent font-bold">
                {favoriteCount}
              </span>
            )}
          </NavLink>
          <NavLink className={navLinkClass} to="/blog">
            Blog
          </NavLink>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            className={themeBtnClass}
          >
            {isDark ? (
              <FaSun className="text-lg text-amber-400" aria-hidden="true" />
            ) : (
              <FaMoon className="text-lg" aria-hidden="true" />
            )}
          </button>

          {user ? (
            <div className="inline-flex items-center gap-2.5">
              {user.photoURL && !imgError ? (
                <img
                  title={user.displayName || user.email || "Account"}
                  className="w-9 h-9 rounded-full object-cover border border-base-300"
                  src={user.photoURL}
                  alt={user.displayName || "User avatar"}
                  onError={() => setImgError(true)}
                />
              ) : (
                <HiUserCircle
                  title={user.displayName || user.email || "Account"}
                  className={`text-3xl ${isDarkSurface ? "text-white" : "text-base-content"}`}
                  aria-hidden="true"
                />
              )}
              {user.isDemo && (
                <span className="badge badge-sm badge-warning font-bold">
                  Demo
                </span>
              )}
              <button
                type="button"
                onClick={handleLogOut}
                className={actionBtnClass}
              >
                Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className={actionBtnClass}>
              Login
            </Link>
          )}
        </div>
      </nav>
      <hr
        className={`mt-6 mb-10 lg:mb-14 border-t ${
          isDarkSurface ? "border-white/20" : "border-base-300"
        }`}
      />
    </header>
  );
};

export default NavBar;
