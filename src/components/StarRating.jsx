import { FaRegStar, FaStar, FaStarHalfAlt } from "react-icons/fa";

const StarRating = ({ value = 0, className = "" }) => {
  const numericRating = Math.max(0, Math.min(5, Number.parseFloat(value) || 0));

  return (
    <span
      className={`inline-flex items-center gap-0.5 ${className}`}
      aria-label={`Rated ${numericRating} out of 5`}
      role="img"
    >
      {[1, 2, 3, 4, 5].map((starIndex) => {
        if (numericRating >= starIndex) {
          return <FaStar key={starIndex} className="text-warning" />;
        }
        if (numericRating >= starIndex - 0.5) {
          return <FaStarHalfAlt key={starIndex} className="text-warning" />;
        }
        return <FaRegStar key={starIndex} className="text-warning" />;
      })}
    </span>
  );
};

export default StarRating;
