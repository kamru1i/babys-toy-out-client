import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaShoppingCart, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";
import { ShopContext } from "../../Providers/ShopContext";
import { formatPrice } from "../../config/api";
import { handleToyImageError, resolveToyImage } from "../../config/toyImages";
import StarRating from "../../components/StarRating";

const Wishlist = () => {
  useTitle("Wishlist");
  const { wishlist, addToCart, removeFromWishlist } = useContext(ShopContext);

  const handleMoveToCart = (toy) => {
    addToCart(toy, 1);
    removeFromWishlist(toy._id);
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Moved to cart",
      showConfirmButton: false,
      timer: 1400,
    });
  };

  if (wishlist.length === 0) {
    return (
      <div className="my-20 px-7 lg:px-16 text-center space-y-5">
        <FaHeart className="h-16 w-16 mx-auto text-rose-400 opacity-40" aria-hidden="true" />
        <h2 className="text-3xl font-bold">
          Your <span className="text-[#F79837]">Wishlist</span> is Empty
        </h2>
        <p className="opacity-70 text-lg">
          Tap the heart icon on any LEGO set to save it for later.
        </p>
        <Link
          to="/allToys"
          className="btn bg-[#F79837] text-white border-[#F79837]"
        >
          Discover Toys
        </Link>
      </div>
    );
  }

  return (
    <div className="my-12 lg:my-16 px-5 lg:px-16 max-w-6xl mx-auto">
      <h2 className="text-3xl lg:text-5xl font-bold text-center mb-10">
        My <span className="text-[#F79837]">Wishlist</span>
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map((toy) => (
          <div
            key={toy._id}
            className="card bg-base-100 border border-base-300 shadow-sm overflow-hidden"
          >
            <figure className="bg-white p-4">
              <img
                src={resolveToyImage(toy.image)}
                onError={handleToyImageError}
                alt={toy.productName}
                className="h-48 w-full object-contain"
              />
            </figure>
            <div className="card-body p-4 text-center items-center gap-2">
              <span className="badge badge-outline badge-sm">
                {toy.subCategory}
              </span>
              <Link
                to={`/toy/${toy._id}`}
                className="font-bold text-base hover:text-[#F79837] line-clamp-2"
              >
                {toy.productName}
              </Link>
              <StarRating value={toy.rating} className="text-sm" />
              <p className="text-xl font-extrabold text-[#F79837]">
                {formatPrice(toy.price)}
              </p>
              <div className="flex gap-2 w-full mt-2">
                <button
                  type="button"
                  onClick={() => handleMoveToCart(toy)}
                  className="btn btn-sm flex-1 bg-[#F79837] text-white border-[#F79837]"
                >
                  <FaShoppingCart aria-hidden="true" />
                  Move
                </button>
                <button
                  type="button"
                  onClick={() => removeFromWishlist(toy._id)}
                  aria-label="Remove from wishlist"
                  className="btn btn-sm btn-outline border-base-300 text-error"
                >
                  <FaTrash aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
