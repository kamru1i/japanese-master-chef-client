import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { postJson } from "../../config/api";

const QnA = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [statusMessage, setStatusMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data) => {
    const email = data.email?.trim();
    if (!email) return;
    setSubmitting(true);
    setStatusMessage("");
    try {
      const result = await postJson("/newsletter", { email });
      setStatusMessage(
        result.message || "Subscribed! Welcome to our culinary newsletter."
      );
      toast.success(
        result.alreadySubscribed
          ? "This email is already subscribed."
          : "Subscribed! Welcome to our culinary newsletter."
      );
      if (!result.alreadySubscribed) reset();
    } catch (err) {
      toast.error(err.message || "Subscription failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-24 lg:mt-32">
      <h2 className="text-center font-extrabold text-3xl lg:text-5xl">
        Newsletter Subscription
      </h2>
      <hr className="border-t-2 border-base-300 w-32 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-12">
        Stay connected with the vibrant world of Japanese culinary delights by
        subscribing to our Japanese Master Chef newsletter.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border border-base-300 px-4 py-3 sm:px-6 bg-base-100 shadow-lg rounded-2xl sm:rounded-full max-w-xl mx-auto"
        noValidate
      >
        <input
          className="flex-1 text-base px-4 py-2.5 rounded-full bg-transparent outline-none focus:ring-2 focus:ring-accent/40"
          type="email"
          aria-label="Email address"
          placeholder="yourname@email.com"
          {...register("email", {
            required: "Please enter an email address.",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Please enter a valid email address.",
            },
          })}
        />
        <button
          disabled={submitting}
          className="btn btn-primary rounded-full px-6 cursor-pointer"
          type="submit"
        >
          {submitting ? "Saving..." : "Subscribe"}
        </button>
      </form>

      {errors.email && (
        <p className="text-center text-error text-sm mt-3">
          {errors.email.message}
        </p>
      )}

      {statusMessage && (
        <p className="text-center text-sm text-success font-medium mt-4">
          {statusMessage}
        </p>
      )}
    </section>
  );
};

export default QnA;
