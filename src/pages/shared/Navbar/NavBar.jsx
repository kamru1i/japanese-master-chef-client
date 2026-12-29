import { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { HiUserCircle } from "react-icons/hi";
import toast from "react-hot-toast";
import { AuthContext } from "../../../providers/AuthContext";

const NavBar = ({ variant = "light" }) => {
  const { user, logOut } = useContext(AuthContext);
  const [imgError, setImgError] = useState(false);

  const isDark = variant === "dark";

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
      "transition-colors duration-150 px-2 py-1 rounded",
      isActive
        ? isDark
          ? "text-amber-400 underline underline-offset-4"
          : "text-secondary underline underline-offset-4"
        : isDark
          ? "text-white/90 hover:text-white"
          : "text-base-content/80 hover:text-base-content",
    ].join(" ");

  const actionBtnClass = isDark
    ? "px-4 py-1.5 text-base font-semibold bg-white text-gray-900 border border-white rounded-lg hover:bg-transparent hover:text-white transition-colors duration-150"
    : "px-4 py-1.5 text-base font-semibold bg-gray-900 text-white border border-gray-900 rounded-lg hover:bg-transparent hover:text-gray-900 transition-colors duration-150";

  return (
    <header>
      <nav
        aria-label="Primary navigation"
        className="text-lg font-semibold flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
      >
        <Link
          to="/"
          className={`font-extrabold text-2xl lg:text-3xl tracking-tight ${
            isDark ? "text-white" : "text-base-content"
          }`}
        >
          Japanese Master Chef
        </Link>

        <div className="flex flex-wrap items-center gap-4">
          <NavLink className={navLinkClass} to="/" end>
            Home
          </NavLink>
          <NavLink className={navLinkClass} to="/blog">
            Blog
          </NavLink>
          {user ? (
            <div className="inline-flex items-center gap-3">
              {user.photoURL && !imgError ? (
                <img
                  title={user.displayName || user.email || "Account"}
                  className="w-10 h-10 rounded-full object-cover border border-base-300"
                  src={user.photoURL}
                  alt={user.displayName || "User avatar"}
                  onError={() => setImgError(true)}
                />
              ) : (
                <HiUserCircle
                  title={user.displayName || user.email || "Account"}
                  className={`text-4xl ${isDark ? "text-white" : "text-base-content"}`}
                  aria-hidden="true"
                />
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
            <div className="inline-flex items-center gap-2">
              <HiUserCircle
                className={`text-4xl ${isDark ? "text-white" : "text-base-content"}`}
                aria-hidden="true"
              />
              <Link to="/login" className={actionBtnClass}>
                Login
              </Link>
            </div>
          )}
        </div>
      </nav>
      <hr
        className={`mt-6 mb-10 lg:mb-16 border-t ${
          isDark ? "border-white/20" : "border-base-300"
        }`}
      />
    </header>
  );
};

export default NavBar;
