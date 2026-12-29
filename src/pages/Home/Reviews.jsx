import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { FaRegStar, FaStar } from "react-icons/fa";
import toast from "react-hot-toast";
import StarRating from "../../components/common/StarRating";
import { fetchJson, postJson } from "../../config/api";
import { AuthContext } from "../../providers/AuthContext";

const CHEF_OPTIONS = [
  "Takashi Saito",
  "Yoshihiro Murata",
  "Nobu Matsuhisa",
  "Masaharu Morimoto",
  "Jiro Ono",
  "Yoshihiro Narisawa",
];

const Reviews = () => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [chefName, setChefName] = useState(CHEF_OPTIONS[0]);
  const [designation, setDesignation] = useState("Food Enthusiast");
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchJson("/reviews", { signal: controller.signal })
      .then((data) => {
        setReviews(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError("Unable to load reviews right now.");
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const handleSubmitReview = async (event) => {
    event.preventDefault();
    if (!comment.trim() || comment.trim().length < 10) {
      toast.error("Please write at least 10 characters for your review.");
      return;
    }

    setSubmitting(true);
    try {
      const created = await postJson("/reviews", {
        name: user?.displayName || "Guest Diner",
        designation: designation.trim() || "Food Enthusiast",
        chefName,
        review: comment.trim(),
        rating,
      });
      setReviews((prev) => [created, ...prev]);
      setComment("");
      setRating(5);
      toast.success("Thank you! Your dining review has been published.");
    } catch (err) {
      toast.error(err.message || "Unable to submit review right now.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="text-center mt-24 lg:mt-32">
      <h2 className="text-center font-extrabold text-3xl lg:text-5xl">
        Client Reviews
      </h2>
      <hr className="border-t-2 border-base-300 w-28 mx-auto mt-4" />
      <p className="text-lg mt-6 max-w-2xl mx-auto text-center text-base-content/75 mb-14">
        Hear what culinary critics, bloggers, and diners have to say about our
        featured Japanese master chefs.
      </p>

      {loading ? (
        <div className="max-w-3xl mx-auto h-56 rounded-3xl skeleton-shimmer" />
      ) : error ? (
        <p className="text-error font-medium">{error}</p>
      ) : (
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 4500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          navigation={true}
          modules={[Autoplay, Pagination, Navigation]}
          className="pb-12"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              <div className="max-w-3xl mx-auto space-y-4 border border-base-300 p-8 sm:p-10 rounded-3xl bg-base-100 shadow-lg">
                {review.chefName && (
                  <span className="badge badge-outline badge-sm font-semibold">
                    Chef {review.chefName}
                  </span>
                )}
                <div>
                  <h3 className="text-2xl font-bold mb-1">{review.name}</h3>
                  <p className="text-sm sm:text-base text-base-content/70">
                    {review.designation}
                  </p>
                </div>
                <p className="leading-relaxed text-base-content/85">
                  &ldquo;{review.review}&rdquo;
                </p>
                <div className="inline-flex items-center gap-2 text-lg">
                  <StarRating rating={review.rating} />
                  <span className="font-semibold">({review.rating})</span>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      )}

      <div className="max-w-2xl mx-auto mt-12 p-6 sm:p-8 rounded-2xl border border-base-300 bg-base-200 text-left shadow-md">
        <h3 className="text-2xl font-extrabold mb-1">
          Share Your Dining Review
        </h3>
        <p className="text-sm text-base-content/70 mb-5">
          Reviews are validated by Zod and sent to the Express 5 API (with
          optional MongoDB Atlas persistence).
        </p>

        {user ? (
          <form onSubmit={handleSubmitReview} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5 text-sm font-semibold">
                Master Chef
                <select
                  value={chefName}
                  onChange={(e) => setChefName(e.target.value)}
                  className="select select-bordered bg-base-100"
                >
                  {CHEF_OPTIONS.map((chef) => (
                    <option key={chef} value={chef}>
                      {chef}
                    </option>
                  ))}
                </select>
              </label>
              <label className="flex flex-col gap-1.5 text-sm font-semibold">
                Your Role / Title
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  maxLength={80}
                  className="input input-bordered bg-base-100"
                  placeholder="Food Enthusiast"
                />
              </label>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold">Your Rating:</span>
              <div className="inline-flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setRating(value)}
                    aria-label={`Rate ${value} star${value > 1 ? "s" : ""}`}
                    className="text-2xl text-warning cursor-pointer hover:scale-110 transition-transform"
                  >
                    {value <= rating ? (
                      <FaStar aria-hidden="true" />
                    ) : (
                      <FaRegStar aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>
              <span className="text-sm font-bold">{rating}.0</span>
            </div>

            <label className="flex flex-col gap-1.5 text-sm font-semibold">
              Your Review
              <textarea
                required
                minLength={10}
                maxLength={1000}
                rows={3}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your impression of the chef's craftsmanship and flavors..."
                className="textarea textarea-bordered bg-base-100"
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary cursor-pointer"
            >
              {submitting ? "Publishing..." : "Publish Review"}
            </button>
          </form>
        ) : (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-base-100 border border-base-300 rounded-xl p-4">
            <p className="text-sm text-base-content/80">
              Sign in (or use our <strong>1-Click Demo Reviewer</strong> login)
              to post your own dining review live!
            </p>
            <Link to="/login" className="btn btn-primary btn-sm shrink-0">
              Sign In to Review
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default Reviews;
