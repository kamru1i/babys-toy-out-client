import { Link } from "react-router-dom";
import { formatPrice } from "../../config/api";

const AllToysCard = ({ toy }) => {
  const {
    _id,
    sellerName,
    productName,
    subCategory,
    price,
    availableQuantity,
  } = toy;

  return (
    <tr>
      <td className="text-base lg:text-lg font-semibold">{sellerName}</td>
      <td className="text-base lg:text-lg font-semibold">{productName}</td>
      <td className="text-base lg:text-lg font-semibold">{subCategory}</td>
      <td className="text-base lg:text-lg font-semibold">
        {formatPrice(price)}
      </td>
      <td className="text-base lg:text-lg font-semibold">
        {availableQuantity}
      </td>
      <td>
        <Link
          to={`/toy/${_id}`}
          className="inline-block whitespace-nowrap px-5 py-2.5 text-base font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
        >
          View Details
        </Link>
      </td>
    </tr>
  );
};

export default AllToysCard;
