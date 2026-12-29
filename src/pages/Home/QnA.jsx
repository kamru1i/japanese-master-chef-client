import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const QnA = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const [subscribedEmail, setSubscribedEmail] = useState("");

  const onSubmit = (data) => {
    const email = data.email?.trim();
    if (!email) return;
    setSubscribedEmail(email);
    toast.success("Subscribed! Welcome to our culinary newsletter.");
    reset();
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
          className="flex-1 text-base px-4 py-2.5 rounded-full bg-transparent outline-none focus:ring-2 focus:ring-primary/30"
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
          className="px-6 py-2.5 cursor-pointer bg-black text-white rounded-full text-base font-semibold hover:bg-gray-800 transition-colors"
          type="submit"
        >
          Subscribe
        </button>
      </form>

      {errors.email && (
        <p className="text-center text-error text-sm mt-3">
          {errors.email.message}
        </p>
      )}

      {subscribedEmail && (
        <div className="text-center mt-4 space-y-1">
          <p className="text-sm text-success font-medium">
            Thank you for subscribing with {subscribedEmail}!
          </p>
          <button
            type="button"
            onClick={() => setSubscribedEmail("")}
            className="text-xs underline text-base-content/70 hover:text-base-content cursor-pointer"
          >
            Subscribe another email
          </button>
        </div>
      )}
    </section>
  );
};

export default QnA;
