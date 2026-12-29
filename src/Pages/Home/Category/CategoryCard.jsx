import { Link } from "react-router-dom";
import StarRating from "../../../components/StarRating";
import { formatPrice } from "../../../config/api";

const CategoryCard = ({ toy }) => {
  const { _id, image, productName, price, rating } = toy;

  return (
    <div className="card w-full glass">
      <figure>
        <img
          className="p-6 h-72 w-full object-contain rounded bg-white"
          src={image}
          alt={productName || "LEGO toy"}
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="font-extrabold text-2xl lg:text-3xl">{productName}</h2>
        <p className="text-xl font-semibold">Price: {formatPrice(price)}</p>
        <div className="text-lg font-semibold flex items-center gap-2 justify-center">
          <span>Rating:</span>
          <StarRating value={rating} className="text-xl" />
          <span className="text-xl font-semibold">({rating})</span>
        </div>
        <Link
          to={`/toy/${_id}`}
          className="inline-block mt-2 px-5 py-3 text-lg font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default CategoryCard;
