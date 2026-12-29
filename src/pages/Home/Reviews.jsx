import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import StarRating from "../../components/common/StarRating";
import { fetchJson } from "../../config/api";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        <LoadingSpinner label="Loading reviews..." />
      ) : error ? (
        <p className="text-error font-medium">{error}</p>
      ) : (
        <Swiper
          spaceBetween={30}
          centeredSlides={true}
          autoplay={{
            delay: 4000,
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
              <div className="max-w-3xl mx-auto space-y-5 border border-base-300 p-8 sm:p-10 rounded-3xl bg-base-100 shadow-lg">
                <div>
                  <h3 className="text-2xl font-bold mb-1">{review.name}</h3>
                  <p className="text-base text-base-content/70">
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
    </section>
  );
};

export default Reviews;
