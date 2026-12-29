import { useState } from "react";
import { LottieLight } from "lottie-react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import contactUs from "../../assets/contact-us.json";
import { postJson } from "../../config/api";

const ContactUs = () => {
  const { register, handleSubmit, reset } = useForm();
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setSubmitting(true);
    try {
      const result = await postJson("/contact", {
        name: data.name?.trim(),
        email: data.email?.trim(),
        number: data.number?.trim(),
        message: data.message?.trim(),
      });
      toast.success(
        result.message || "Message sent! We'll contact you soon."
      );
      reset();
    } catch (err) {
      toast.error(err.message || "Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-24 lg:mt-32">
      <h2 className="text-center font-extrabold text-3xl lg:text-5xl">
        Contact Us
      </h2>
      <hr className="border-t-2 border-base-300 w-24 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
        Let&apos;s connect and celebrate Japanese culinary excellence with
        fellow enthusiasts who share our passion.
      </p>

      <div className="flex flex-col lg:flex-row justify-between items-center gap-10">
        <div className="w-full max-w-md lg:w-1/2">
          <LottieLight
            src={contactUs}
            loop={true}
            autoplay={true}
            className="w-full h-80 sm:h-96"
          />
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full lg:w-1/2 p-6 sm:p-10 rounded-2xl border border-base-300 bg-base-100 shadow-lg space-y-5"
        >
          <label className="flex flex-col gap-2 text-base font-medium">
            Your Name
            <input
              required
              minLength={2}
              {...register("name")}
              className="input input-bordered w-full bg-base-100"
              type="text"
              placeholder="Enter your name"
            />
          </label>
          <label className="flex flex-col gap-2 text-base font-medium">
            Your Email
            <input
              required
              {...register("email")}
              className="input input-bordered w-full bg-base-100"
              type="email"
              placeholder="Enter your email"
            />
          </label>
          <label className="flex flex-col gap-2 text-base font-medium">
            Phone Number
            <input
              required
              minLength={5}
              {...register("number")}
              className="input input-bordered w-full bg-base-100"
              type="tel"
              placeholder="+81 00 0000 0000"
            />
          </label>
          <label className="flex flex-col gap-2 text-base font-medium">
            Your Message
            <textarea
              required
              minLength={10}
              {...register("message")}
              className="textarea textarea-bordered w-full bg-base-100"
              placeholder="Enter your message (at least 10 characters)"
              rows="4"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary w-full sm:w-auto px-8 cursor-pointer"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
