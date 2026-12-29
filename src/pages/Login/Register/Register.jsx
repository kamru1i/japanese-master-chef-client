import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import NavBar from "../../shared/Navbar/NavBar";
import { AuthContext } from "../../../providers/AuthContext";

function isValidHttpUrl(value) {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

const Register = () => {
  const { createUser, updateUserProfile } = useContext(AuthContext);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async (event) => {
    event.preventDefault();
    setError("");
    const form = event.target;

    const name = form.name.value.trim();
    const photo = form.photo.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    if (!name) {
      setError("Please enter your name.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (!isValidHttpUrl(photo)) {
      setError("Photo URL must start with http:// or https://.");
      return;
    }

    setSubmitting(true);
    try {
      await createUser(email, password);
      await updateUserProfile(name, photo);
      form.reset();
      toast.success("Account created successfully!");
      navigate("/", { replace: true });
    } catch (err) {
      const code = err?.code || "";
      if (code === "auth/email-already-in-use") {
        setError("An account with this email already exists.");
      } else if (code === "auth/weak-password") {
        setError("Password must be at least 6 characters.");
      } else {
        setError(err?.message || "Registration failed. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="px-6 lg:px-24 xl:px-40 pt-10 pb-24">
      <NavBar variant="light" />
      <div className="max-w-lg mx-auto text-center">
        <form
          onSubmit={handleRegister}
          className="card border border-base-300 bg-base-100 shadow-xl p-6 sm:p-10 space-y-5"
        >
          <h1 className="font-extrabold text-3xl sm:text-4xl mb-2">
            Please Register
          </h1>

          <label className="text-start flex flex-col gap-2 font-medium">
            Your Name
            <input
              className="border border-base-300 px-4 py-3.5 rounded-xl bg-base-100 focus:outline-none focus:ring-2 focus:ring-primary/30"
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="Enter name"
            />
          </label>

          <label className="text-start flex flex-col gap-2 font-medium">
            Your Photo URL (optional)
            <input
              className="border border-base-300 px-4 py-3.5 rounded-xl bg-base-100 focus:outline-none focus:ring-2 focus:ring-primary/30"
              type="url"
              name="photo"
              placeholder="https://example.com/avatar.jpg"
            />
          </label>

          <label className="text-start flex flex-col gap-2 font-medium">
            Your Email
            <input
              className="border border-base-300 px-4 py-3.5 rounded-xl bg-base-100 focus:outline-none focus:ring-2 focus:ring-primary/30"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Enter email"
            />
          </label>

          <label className="text-start flex flex-col gap-2 font-medium">
            Password
            <input
              className="border border-base-300 px-4 py-3.5 rounded-xl bg-base-100 focus:outline-none focus:ring-2 focus:ring-primary/30"
              type="password"
              name="password"
              required
              minLength={6}
              autoComplete="new-password"
              placeholder="Minimum 6 characters"
            />
          </label>

          {error && (
            <p className="text-left text-sm font-semibold text-error" role="alert">
              {error}
            </p>
          )}

          <button
            disabled={submitting}
            className="w-full py-3.5 text-white text-lg font-semibold rounded-xl bg-gray-900 border border-gray-900 hover:bg-transparent hover:text-gray-900 transition-colors disabled:opacity-60 cursor-pointer"
            type="submit"
          >
            {submitting ? "Creating account..." : "Register"}
          </button>

          <p className="pt-2 text-base-content/80">
            Already have an account?{" "}
            <Link className="underline font-semibold" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
