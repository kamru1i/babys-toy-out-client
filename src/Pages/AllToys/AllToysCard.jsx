import { useContext } from "react";
import { Link } from "react-router-dom";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import Swal from "sweetalert2";
import { formatPrice } from "../../config/api";
import { handleToyImageError, resolveToyImage } from "../../config/toyImages";
import { ShopContext } from "../../Providers/ShopContext";

const AllToysCard = ({ toy }) => {
  const {
    _id,
    image,
    sellerName,
    productName,
    subCategory,
    price,
    availableQuantity,
  } = toy;

  const { addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);
  const wished = isInWishlist(_id);
  const outOfStock = Number(availableQuantity || 0) <= 0;

  const handleAdd = () => {
    addToCart(toy, 1);
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: "Added to cart",
      showConfirmButton: false,
      timer: 1300,
    });
  };

  return (
    <tr className="hover:bg-base-200/50">
      <td>
        <div className="flex items-center gap-3 min-w-[220px]">
          <div className="w-14 h-14 rounded bg-white border border-base-300 p-1 shrink-0">
            <img
              src={resolveToyImage(image)}
              onError={handleToyImageError}
              alt={productName || "LEGO toy"}
              loading="lazy"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-bold text-sm lg:text-base">{productName}</span>
        </div>
      </td>
      <td className="text-sm lg:text-base">{sellerName}</td>
      <td>
        <span className="badge badge-outline whitespace-nowrap">
          {subCategory}
        </span>
      </td>
      <td className="font-bold text-[#F79837] text-base">
        {formatPrice(price)}
      </td>
      <td>
        <span
          className={`badge badge-sm ${
            outOfStock ? "badge-error" : "badge-success badge-outline"
          }`}
        >
          {outOfStock ? "Out" : availableQuantity}
        </span>
      </td>
      <td>
        <div className="flex items-center gap-2 whitespace-nowrap">
          <button
            type="button"
            onClick={() => toggleWishlist(toy)}
            aria-label={wished ? "Remove from wishlist" : "Add to wishlist"}
            className="btn btn-xs btn-circle btn-ghost border border-base-300"
          >
            {wished ? (
              <FaHeart className="text-rose-500" aria-hidden="true" />
            ) : (
              <FaRegHeart aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            disabled={outOfStock}
            onClick={handleAdd}
            className="btn btn-xs bg-[#F79837] text-white border-[#F79837] hover:bg-[#e58524]"
          >
            <FaShoppingCart aria-hidden="true" />
            Add
          </button>
          <Link
            to={`/toy/${_id}`}
            className="btn btn-xs btn-outline border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white"
          >
            Details
          </Link>
        </div>
      </td>
    </tr>
  );
};

export default AllToysCard;
