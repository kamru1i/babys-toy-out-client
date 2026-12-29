import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import Swal from "sweetalert2";
import StarRating from "../../../components/StarRating";
import { formatPrice } from "../../../config/api";
import { handleToyImageError, resolveToyImage } from "../../../config/toyImages";
import { ShopContext } from "../../../Providers/ShopContext";

const CategoryCard = ({ toy }) => {
  const { _id, image, productName, price, rating, subCategory, availableQuantity } = toy;
  const { addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);
  const wished = isInWishlist(_id);
  const outOfStock = Number(availableQuantity || 0) <= 0;

  const handleAddToCart = () => {
    addToCart(toy, 1);
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Added to cart",
      showConfirmButton: false,
      timer: 1400,
    });
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(toy);
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: added ? "success" : "info",
      title: added ? "Saved to wishlist" : "Removed from wishlist",
      showConfirmButton: false,
      timer: 1200,
    });
  };

  return (
    <div className="card bg-base-100 border border-base-300 shadow-sm hover:shadow-lg transition-shadow w-full relative overflow-hidden">
      <button
        type="button"
        onClick={handleToggleWishlist}
        aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
        className="btn btn-circle btn-sm bg-base-100/90 border border-base-300 hover:border-rose-400 absolute top-3 right-3 z-10 cursor-pointer"
      >
        {wished ? (
          <FaHeart className="text-rose-500" aria-hidden="true" />
        ) : (
          <FaRegHeart className="text-base-content/70" aria-hidden="true" />
        )}
      </button>

      <figure className="bg-white p-5">
        <img
          loading="lazy"
          className="h-56 w-full object-contain hover:scale-105 transition-transform duration-300"
          src={resolveToyImage(image)}
          onError={handleToyImageError}
          alt={productName || "LEGO toy"}
        />
      </figure>

      <div className="card-body items-center text-center p-5 gap-2">
        <span className="badge badge-outline badge-sm">{subCategory}</span>
        <h3 className="font-bold text-lg leading-snug line-clamp-2 min-h-[3.25rem]">
          {productName}
        </h3>
        <p className="text-2xl font-extrabold text-[#F79837]">
          {formatPrice(price)}
        </p>
        <div className="text-sm flex items-center gap-1.5 justify-center">
          <StarRating value={rating} className="text-base" />
          <span className="font-semibold opacity-80">({rating})</span>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 w-full mt-3">
          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAddToCart}
            className="btn btn-sm flex-1 bg-[#F79837] text-white border-[#F79837] hover:bg-[#e58524] hover:border-[#e58524] disabled:opacity-50"
          >
            <FaShoppingCart aria-hidden="true" />
            {outOfStock ? "Out of Stock" : "Add"}
          </button>
          <Link
            to={`/toy/${_id}`}
            className="btn btn-sm btn-outline flex-1 border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837]"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CategoryCard;
