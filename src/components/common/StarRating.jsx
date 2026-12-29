import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

const StarRating = ({ rating = 0, max = 5, className = "" }) => {
  const numericRating = Number(rating);
  const safeRating = Number.isFinite(numericRating)
    ? Math.max(0, Math.min(max, numericRating))
    : 0;

  return (
    <span
      className={`inline-flex items-center gap-0.5 text-warning ${className}`}
      role="img"
      aria-label={`Rating ${safeRating} out of ${max}`}
    >
      {Array.from({ length: max }, (_, index) => {
        const starValue = index + 1;
        if (safeRating >= starValue - 0.25) {
          return <FaStar key={starValue} aria-hidden="true" />;
        }
        if (safeRating >= starValue - 0.75) {
          return <FaStarHalfAlt key={starValue} aria-hidden="true" />;
        }
        return <FaRegStar key={starValue} aria-hidden="true" />;
      })}
    </span>
  );
};

export default StarRating;
