import { useContext, useEffect, useState } from "react";
import { Link, useLoaderData } from "react-router-dom";
import {
  FaArrowLeft,
  FaHeart,
  FaRegHeart,
  FaShoppingCart,
  FaStar,
  FaTrash,
} from "react-icons/fa";
import Swal from "sweetalert2";
import useTitle from "../../../hooks/useTitle";
import StarRating from "../../../components/StarRating";
import { API_BASE_URL, authFetch, formatPrice } from "../../../config/api";
import { handleToyImageError, resolveToyImage } from "../../../config/toyImages";
import { AuthContext } from "../../../Providers/AuthContext";
import { ShopContext } from "../../../Providers/ShopContext";

const ViewDetails = () => {
  const singleToyData = useLoaderData();
  const initialToy = Array.isArray(singleToyData)
    ? singleToyData[0]
    : singleToyData;

  const { user } = useContext(AuthContext);
  const { addToCart, toggleWishlist, isInWishlist } = useContext(ShopContext);

  const [toyRating, setToyRating] = useState(initialToy?.rating ?? 0);
  const [reviewCount, setReviewCount] = useState(initialToy?.reviewCount ?? 0);
  const [quantity, setQuantity] = useState(1);

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(Boolean(initialToy?._id));
  const [ratingInput, setRatingInput] = useState(5);
  const [commentInput, setCommentInput] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useTitle(initialToy?.productName || "Toy Details");

  const toyId = initialToy?._id;

  useEffect(() => {
    if (!toyId) return;
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/toys/${encodeURIComponent(toyId)}/reviews`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        setReviews(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setReviews([]);
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setReviewsLoading(false);
        }
      });

    return () => controller.abort();
  }, [toyId]);

  if (!initialToy) {
    return (
      <div className="my-24 px-7 lg:px-16 text-center space-y-6">
        <h2 className="text-4xl font-bold">
          Toy <span className="text-[#F79837]">Not Found</span>
        </h2>
        <p className="text-lg opacity-70">
          We could not load details for this toy right now.
        </p>
        <Link
          to="/allToys"
          className="btn bg-[#F79837] text-white border-[#F79837]"
        >
          Back to All Toys
        </Link>
      </div>
    );
  }

  const {
    _id,
    image,
    productName,
    sellerName,
    sellerEmail,
    subCategory,
    price,
    availableQuantity,
    detailsDescription,
  } = initialToy;

  const stock = Number(availableQuantity || 0);
  const wished = isInWishlist(_id);

  const handleAddToCart = () => {
    addToCart(initialToy, quantity);
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: `Added ${quantity} to cart`,
      showConfirmButton: false,
      timer: 1500,
    });
  };

  const handleToggleWishlist = () => {
    const added = toggleWishlist(initialToy);
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: added ? "success" : "info",
      title: added ? "Saved to wishlist" : "Removed from wishlist",
      showConfirmButton: false,
      timer: 1200,
    });
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) return;

    const trimmed = commentInput.trim();
    if (trimmed.length < 3) {
      Swal.fire("Oops!", "Please write at least 3 characters.", "warning");
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await authFetch(
        `${API_BASE_URL}/toys/${encodeURIComponent(_id)}/reviews`,
        {
          method: "POST",
          body: JSON.stringify({
            rating: ratingInput,
            comment: trimmed,
            userName: user.displayName || user.email?.split("@")[0],
          }),
        },
        user
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to save review");
      }

      setToyRating(data.rating);
      setReviewCount(data.reviewCount);
      setReviews((prev) => {
        const filtered = prev.filter((r) => r.userEmail !== data.review.userEmail);
        return [data.review, ...filtered];
      });
      setCommentInput("");
      Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Review saved!",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (err) {
      Swal.fire("Oops!", err.message || "Could not submit review.", "error");
    } finally {
      setSubmittingReview(false);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    const confirm = await Swal.fire({
      title: "Delete your review?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Delete",
    });
    if (!confirm.isConfirmed) return;

    try {
      const res = await authFetch(
        `${API_BASE_URL}/toys/${encodeURIComponent(_id)}/reviews/${encodeURIComponent(
          reviewId
        )}`,
        { method: "DELETE" },
        user
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to delete review");
      }
      setReviews((prev) => prev.filter((r) => r._id !== reviewId));
      setToyRating(data.rating);
      setReviewCount(data.reviewCount);
    } catch (err) {
      Swal.fire("Oops!", err.message || "Could not delete review.", "error");
    }
  };

  return (
    <div className="my-10 lg:my-16 px-5 lg:px-16 max-w-6xl mx-auto">
      <div className="mb-6 flex items-center gap-2 text-sm opacity-80">
        <Link to="/allToys" className="inline-flex items-center gap-1 hover:text-[#F79837]">
          <FaArrowLeft aria-hidden="true" />
          Back to All Toys
        </Link>
        <span>/</span>
        <span>{subCategory}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start bg-base-100 border border-base-300 rounded-2xl p-6 lg:p-10 shadow-sm">
        <div className="bg-white rounded-xl p-6 border border-base-300">
          <img
            src={resolveToyImage(image)}
            onError={handleToyImageError}
            alt={productName || "LEGO toy"}
            className="w-full max-h-[420px] object-contain mx-auto"
          />
        </div>

        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge badge-outline">{subCategory}</span>
            <span
              className={`badge ${
                stock > 0 ? "badge-success badge-outline" : "badge-error"
              }`}
            >
              {stock > 0 ? `In Stock (${stock})` : "Out of Stock"}
            </span>
          </div>

          <h1 className="text-3xl lg:text-4xl font-extrabold text-[#F79837]">
            {productName}
          </h1>

          <div className="flex flex-wrap items-center gap-4">
            <span className="text-3xl font-extrabold">{formatPrice(price)}</span>
            <div className="inline-flex items-center gap-2">
              <StarRating value={toyRating} className="text-xl" />
              <span className="font-semibold">
                {toyRating} ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
              </span>
            </div>
          </div>

          <p className="text-base lg:text-lg leading-relaxed opacity-90">
            {detailsDescription}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <div className="join border border-base-300 rounded-lg">
              <button
                type="button"
                className="btn btn-sm join-item btn-ghost"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <span className="px-4 flex items-center font-bold">{quantity}</span>
              <button
                type="button"
                className="btn btn-sm join-item btn-ghost"
                onClick={() =>
                  setQuantity((q) => Math.min(Math.max(1, stock), q + 1))
                }
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>

            <button
              type="button"
              disabled={stock <= 0}
              onClick={handleAddToCart}
              className="btn bg-[#F79837] text-white border-[#F79837] hover:bg-[#e58524] flex-1 min-w-[160px]"
            >
              <FaShoppingCart aria-hidden="true" />
              {stock <= 0 ? "Out of Stock" : "Add to Cart"}
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              className="btn btn-outline border-base-300 hover:border-rose-400"
              aria-label={wished ? "Remove from wishlist" : "Save to wishlist"}
            >
              {wished ? (
                <FaHeart className="text-rose-500" aria-hidden="true" />
              ) : (
                <FaRegHeart aria-hidden="true" />
              )}
              {wished ? "Saved" : "Wishlist"}
            </button>
          </div>

          <div className="divider" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm bg-base-200 p-4 rounded-xl">
            <p>
              <span className="font-bold block opacity-70">Seller</span>
              {sellerName}
            </p>
            <p>
              <span className="font-bold block opacity-70">Seller Contact</span>
              {sellerEmail}
            </p>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <section className="mt-12 bg-base-100 border border-base-300 rounded-2xl p-6 lg:p-10 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-2xl lg:text-3xl font-bold">
            Customer <span className="text-[#F79837]">Reviews</span>
          </h2>
          <span className="badge badge-outline font-semibold">
            {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
          </span>
        </div>

        {user ? (
          <form
            onSubmit={handleReviewSubmit}
            className="bg-base-200 border border-base-300 rounded-xl p-5 space-y-4"
          >
            <p className="font-semibold">
              Write or update your review as{" "}
              <span className="text-[#F79837]">
                {user.displayName || user.email}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium mr-1">Your Rating:</span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRatingInput(star)}
                  aria-label={`Rate ${star} stars`}
                  className="text-2xl transition-transform hover:scale-110 cursor-pointer"
                >
                  <FaStar
                    className={
                      star <= ratingInput ? "text-warning" : "text-base-300"
                    }
                  />
                </button>
              ))}
            </div>
            <textarea
              rows={3}
              required
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
              placeholder="Share what you liked about this LEGO build..."
              className="textarea textarea-bordered w-full bg-base-100"
            />
            <button
              type="submit"
              disabled={submittingReview}
              className="btn bg-[#F79837] text-white border-[#F79837] hover:bg-[#e58524]"
            >
              {submittingReview ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        ) : (
          <div className="bg-base-200 border border-base-300 rounded-xl p-5 flex flex-wrap items-center justify-between gap-4">
            <p className="text-base opacity-80">
              Sign in (or use our 1-click Demo Account) to post a review.
            </p>
            <Link
              to="/login"
              state={{ from: { pathname: `/toy/${_id}` } }}
              className="btn btn-sm bg-[#F79837] text-white border-[#F79837]"
            >
              Login to Review
            </Link>
          </div>
        )}

        {reviewsLoading ? (
          <div className="space-y-3">
            <div className="skeleton h-20 w-full rounded-xl" />
            <div className="skeleton h-20 w-full rounded-xl" />
          </div>
        ) : reviews.length === 0 ? (
          <p className="opacity-70 text-base py-4">
            No reviews yet. Be the first builder to share your thoughts!
          </p>
        ) : (
          <div className="space-y-4">
            {reviews.map((rev) => {
              const isOwner =
                user?.email &&
                String(rev.userEmail || "").toLowerCase() ===
                  user.email.toLowerCase();
              return (
                <article
                  key={rev._id}
                  className="p-5 rounded-xl border border-base-300 bg-base-200/40 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#F79837] text-white font-bold flex items-center justify-center uppercase">
                        {(rev.userName || "U").charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{rev.userName}</p>
                        <StarRating value={rev.rating} className="text-xs" />
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs opacity-60">
                        {rev.createdAt
                          ? new Date(rev.createdAt).toLocaleDateString()
                          : ""}
                      </span>
                      {isOwner && (
                        <button
                          type="button"
                          onClick={() => handleDeleteReview(rev._id)}
                          aria-label="Delete my review"
                          className="btn btn-xs btn-ghost text-error"
                        >
                          <FaTrash aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="text-sm lg:text-base opacity-90">{rev.comment}</p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default ViewDetails;
