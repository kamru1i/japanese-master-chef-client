import { useContext, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaGithub, FaUserShield } from "react-icons/fa";
import { Link, useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import NavBar from "../../shared/Navbar/NavBar";
import { AuthContext } from "../../../providers/AuthContext";
import { useDocumentTitle } from "../../../hooks/useDocumentTitle";

function getSafeRedirect(location) {
  const from = location.state?.from?.pathname;
  if (typeof from === "string" && from.startsWith("/") && !from.startsWith("//")) {
    return from;
  }
  return "/";
}

function getFriendlyAuthError(error) {
  const code = error?.code || "";
  if (code === "auth/invalid-credential" || code === "auth/wrong-password") {
    return "Invalid email or password. Please try again.";
  }
  if (code === "auth/user-not-found") {
    return "No account found with this email.";
  }
  if (code === "auth/popup-closed-by-user") {
    return "Sign-in popup was closed before completing.";
  }
  if (code === "auth/too-many-requests") {
    return "Too many attempts. Please wait a moment and try again.";
  }
  return error?.message || "Authentication failed. Please try again.";
}

const Login = () => {
  useDocumentTitle("Login");
  const { signIn, signInGoogle, signInGitHub, signInAsDemo } =
    useContext(AuthContext);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const redirectTo = getSafeRedirect(location);

  const handleDemoLogin = async () => {
    setError("");
    await signInAsDemo();
    toast.success("Signed in as Demo Reviewer!");
    navigate(redirectTo, { replace: true });
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    const form = event.target;
    const email = form.email.value.trim();
    const password = form.password.value;

    setSubmitting(true);
    try {
      await signIn(email, password);
      form.reset();
      toast.success("Welcome back!");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginGoogle = async () => {
    setError("");
    setSubmitting(true);
    try {
      await signInGoogle();
      toast.success("Signed in with Google!");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleGitHubLogin = async () => {
    setError("");
    setSubmitting(true);
    try {
      await signInGitHub();
      toast.success("Signed in with GitHub!");
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getFriendlyAuthError(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-6 lg:px-24 xl:px-40 pt-10 pb-24">
      <NavBar variant="light" />
      <div className="max-w-lg mx-auto text-center space-y-6">
        <div className="rounded-2xl border border-accent/40 bg-accent/10 p-5 text-left space-y-3">
          <div className="flex items-center gap-2 font-bold text-base-content">
            <FaUserShield className="text-accent text-lg" aria-hidden="true" />
            <span>Quick Tour for Recruiters &amp; Reviewers</span>
          </div>
          <p className="text-sm text-base-content/80">
            Preview protected chef recipe pages and post dining reviews
            immediately — no registration required.
          </p>
          <button
            type="button"
            onClick={handleDemoLogin}
            className="btn btn-accent w-full font-bold cursor-pointer"
          >
            Try Demo Reviewer Account (1-Click)
          </button>
        </div>

        <form
          onSubmit={handleLogin}
          className="card border border-base-300 bg-base-100 shadow-xl p-6 sm:p-10 space-y-5"
        >
          <h1 className="font-extrabold text-3xl sm:text-4xl mb-1">
            Please Login
          </h1>

          <label className="text-start flex flex-col gap-2 font-medium">
            Your Email
            <input
              className="input input-bordered w-full bg-base-100"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Enter email"
            />
          </label>

          <label className="text-start flex flex-col gap-2 font-medium">
            Your Password
            <input
              className="input input-bordered w-full bg-base-100"
              type="password"
              name="password"
              required
              autoComplete="current-password"
              placeholder="Password"
            />
          </label>

          {error && (
            <p className="text-left text-sm font-semibold text-error" role="alert">
              {error}
            </p>
          )}

          <button
            disabled={submitting}
            className="btn btn-primary w-full text-base cursor-pointer"
            type="submit"
          >
            {submitting ? "Signing in..." : "Login"}
          </button>

          <div className="divider text-xs text-base-content/60">OR</div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3">
            <button
              type="button"
              disabled={submitting}
              onClick={handleLoginGoogle}
              className="btn btn-outline flex-1 gap-2 cursor-pointer"
            >
              <FcGoogle className="text-xl" aria-hidden="true" />
              Google
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={handleGitHubLogin}
              className="btn btn-outline flex-1 gap-2 cursor-pointer"
            >
              <FaGithub className="text-xl" aria-hidden="true" />
              GitHub
            </button>
          </div>

          <p className="pt-2 text-base-content/80">
            Don&apos;t have an account?{" "}
            <Link className="underline font-semibold" to="/register">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
