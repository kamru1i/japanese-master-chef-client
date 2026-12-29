import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaClock,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhoneAlt,
} from "react-icons/fa";
import toast from "react-hot-toast";
import studioPhoto from "../../assets/food-gallery/food06.jpg";
import { postJson } from "../../config/api";

const CONTACT_DETAILS = [
  {
    icon: FaMapMarkerAlt,
    label: "Tokyo Culinary Studio",
    value: "302-1055, Higashiteragata, Tama-shi, Tokyo",
  },
  {
    icon: FaClock,
    label: "Studio Hours (JST)",
    value: "Tuesday – Sunday · 11:00 AM – 9:00 PM",
  },
  {
    icon: FaPhoneAlt,
    label: "Direct Concierge",
    value: "+81 42 000 0000",
  },
  {
    icon: FaEnvelope,
    label: "Email Inquiries",
    value: "japanese@masterchef.com",
  },
];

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

      <div className="flex flex-col lg:flex-row justify-between items-stretch gap-8">
        <div className="w-full lg:w-1/2 flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-200 text-base-content shadow-lg">
          <div className="relative h-56 sm:h-64 overflow-hidden shrink-0">
            <img
              loading="lazy"
              decoding="async"
              src={studioPhoto}
              alt="Japanese kaiseki dining table presentation"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-8 text-white">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-amber-400 mb-2">
                Tokyo Culinary Studio
              </p>
              <h3 className="text-2xl sm:text-3xl font-extrabold leading-tight">
                Private Omakase &amp; Culinary Inquiries
              </h3>
            </div>
          </div>

          <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
            <p className="text-base-content/80 leading-relaxed">
              Reach out for private chef workshops, seasonal menu
              collaborations, media features, or authentic washoku dining
              partnerships across Tokyo and worldwide.
            </p>

            <ul className="space-y-4">
              {CONTACT_DETAILS.map(({ icon: Icon, label, value }) => (
                <li key={label} className="flex items-start gap-3.5">
                  <span className="w-10 h-10 rounded-xl bg-accent/15 text-accent flex items-center justify-center shrink-0 mt-0.5">
                    <Icon className="text-base" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-wider font-semibold text-base-content/60">
                      {label}
                    </p>
                    <p className="text-sm sm:text-base font-semibold">
                      {value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-4 border-t border-base-300">
              <span className="badge badge-outline badge-sm font-medium">
                24h Response
              </span>
              <span className="badge badge-outline badge-sm font-medium">
                Tokyo &amp; Global Inquiries
              </span>
              <span className="badge badge-accent badge-sm font-semibold">
                Verified API Form
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full lg:w-1/2 p-6 sm:p-10 rounded-2xl border border-base-300 bg-base-100 shadow-lg flex flex-col justify-between gap-5"
        >
          <div className="space-y-5">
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
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-primary w-full sm:w-auto sm:self-start px-8 cursor-pointer"
          >
            {submitting ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactUs;
