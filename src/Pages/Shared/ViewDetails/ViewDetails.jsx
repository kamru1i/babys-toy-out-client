import { Link, useLoaderData } from "react-router-dom";
import useTitle from "../../../hooks/useTitle";
import StarRating from "../../../components/StarRating";
import { formatPrice } from "../../../config/api";

const ViewDetails = () => {
  const singleToyData = useLoaderData();
  useTitle("View Details");

  const toy = Array.isArray(singleToyData) ? singleToyData[0] : singleToyData;

  if (!toy) {
    return (
      <div className="my-24 px-7 lg:px-16 text-center space-y-6">
        <h2 className="text-4xl font-bold">
          Toy <span className="text-[#F79837]">Not Found</span>
        </h2>
        <p className="text-lg text-gray-600">
          We could not load details for this toy right now.
        </p>
        <Link
          to="/allToys"
          className="inline-block px-6 py-3 text-lg font-bold bg-[#F79837] text-white border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] transition-colors"
        >
          Back to All Toys
        </Link>
      </div>
    );
  }

  const {
    image,
    productName,
    sellerName,
    sellerEmail,
    price,
    rating,
    availableQuantity,
    detailsDescription,
  } = toy;

  return (
    <div className="my-16 px-7 lg:px-16">
      <h2 className="text-3xl lg:text-5xl font-bold text-center">
        LEGO <span className="text-[#F79837]">Toy</span> Details
      </h2>
      <div className="hero min-h-[70vh] mt-12">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10">
          <img
            src={image}
            alt={productName || "LEGO toy"}
            className="w-full max-w-lg p-4 rounded-lg shadow-2xl object-contain bg-white"
          />
          <div className="space-y-6">
            <h1 className="text-3xl lg:text-5xl font-extrabold text-[#F79837]">
              {productName}
            </h1>
            <p className="text-xl">
              <span className="font-bold">Details Description: </span>
              {detailsDescription}
            </p>
            <p className="text-xl">
              <span className="font-bold">Available Quantity:</span>{" "}
              {availableQuantity}
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <p className="text-xl">
                <span className="font-bold">Price: </span>
                {formatPrice(price)}
              </p>
              <div className="text-xl inline-flex items-center gap-2">
                <span className="font-bold">Ratings: </span>
                <StarRating value={rating} className="text-xl" />
                <span>({rating})</span>
              </div>
            </div>
            <div className="divider" />
            <div className="flex flex-wrap gap-6 items-center">
              <p className="text-xl">
                <span className="font-bold">Seller: </span>
                {sellerName}
              </p>
              <p className="text-xl">
                <span className="font-bold">Contact: </span>
                {sellerEmail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewDetails;
