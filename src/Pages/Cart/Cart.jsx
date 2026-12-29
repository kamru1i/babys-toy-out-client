import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaShoppingCart, FaTrash } from "react-icons/fa";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";
import { ShopContext } from "../../Providers/ShopContext";
import { AuthContext } from "../../Providers/AuthContext";
import { API_BASE_URL, authFetch, formatPrice } from "../../config/api";
import { handleToyImageError, resolveToyImage } from "../../config/toyImages";

const Cart = () => {
  useTitle("Cart & Checkout");
  const { user } = useContext(AuthContext);
  const {
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useContext(ShopContext);
  const navigate = useNavigate();

  const [shipping, setShipping] = useState({
    fullName: user?.displayName || "",
    address: "42 Brick Builders Ave",
    city: "Chittagong",
    postalCode: "4312",
  });
  const [placingOrder, setPlacingOrder] = useState(false);

  const shippingFee = cartSubtotal >= 200 || cartSubtotal === 0 ? 0 : 12;
  const tax = Math.round(cartSubtotal * 0.08 * 100) / 100;
  const total = Math.round((cartSubtotal + shippingFee + tax) * 100) / 100;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate("/login", { state: { from: { pathname: "/cart" } } });
      return;
    }

    setPlacingOrder(true);
    try {
      const payload = {
        items: cart.map((item) => ({
          toyId: item._id,
          quantity: item.quantity,
        })),
        shippingAddress: {
          fullName: shipping.fullName.trim() || user.displayName || "Collector",
          address: shipping.address.trim(),
          city: shipping.city.trim(),
          postalCode: shipping.postalCode.trim(),
        },
      };

      const res = await authFetch(
        `${API_BASE_URL}/orders`,
        {
          method: "POST",
          body: JSON.stringify(payload),
        },
        user
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Could not place order");
      }

      clearCart();
      await Swal.fire({
        icon: "success",
        title: "Demo Order Confirmed!",
        html: `<p>Order <strong>${data.orderNumber}</strong> has been saved.</p><p>Total: <strong>${formatPrice(
          data.total
        )}</strong></p>`,
        confirmButtonText: "View Orders",
      });
      navigate("/orders");
    } catch (err) {
      Swal.fire("Oops!", err.message || "Checkout failed.", "error");
    } finally {
      setPlacingOrder(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="my-20 px-7 lg:px-16 text-center space-y-5">
        <FaShoppingCart className="h-16 w-16 mx-auto opacity-30" aria-hidden="true" />
        <h2 className="text-3xl font-bold">
          Your <span className="text-[#F79837]">Cart</span> is Empty
        </h2>
        <p className="opacity-70 text-lg">
          Explore our curated LEGO sets and add your favorites to checkout.
        </p>
        <Link
          to="/allToys"
          className="btn bg-[#F79837] text-white border-[#F79837]"
        >
          Browse All Toys
        </Link>
      </div>
    );
  }

  return (
    <div className="my-12 lg:my-16 px-5 lg:px-16 max-w-6xl mx-auto">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h2 className="text-3xl lg:text-5xl font-bold">
          Your <span className="text-[#F79837]">Cart</span>
        </h2>
        <button
          type="button"
          onClick={clearCart}
          className="btn btn-sm btn-ghost text-error"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex flex-col sm:flex-row items-center gap-4 p-4 rounded-xl bg-base-100 border border-base-300 shadow-sm"
            >
              <Link
                to={`/toy/${item._id}`}
                className="w-24 h-24 rounded-lg bg-white border border-base-300 p-2 shrink-0"
              >
                <img
                  src={resolveToyImage(item.image)}
                  onError={handleToyImageError}
                  alt={item.productName}
                  className="w-full h-full object-contain"
                />
              </Link>
              <div className="flex-1 text-center sm:text-left">
                <Link
                  to={`/toy/${item._id}`}
                  className="font-bold text-lg hover:text-[#F79837]"
                >
                  {item.productName}
                </Link>
                <p className="text-sm opacity-70">{item.subCategory}</p>
                <p className="font-bold text-[#F79837] mt-1">
                  {formatPrice(item.price)}
                </p>
              </div>
              <div className="join border border-base-300 rounded-lg">
                <button
                  type="button"
                  onClick={() =>
                    updateCartQuantity(item._id, item.quantity - 1)
                  }
                  className="btn btn-sm join-item btn-ghost"
                  aria-label="Decrease quantity"
                >
                  -
                </button>
                <span className="px-3 flex items-center font-bold">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateCartQuantity(item._id, item.quantity + 1)
                  }
                  className="btn btn-sm join-item btn-ghost"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <div className="font-bold min-w-[72px] text-right">
                {formatPrice(item.price * item.quantity)}
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(item._id)}
                className="btn btn-sm btn-ghost text-error"
                aria-label={`Remove ${item.productName}`}
              >
                <FaTrash aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>

        <form
          onSubmit={handleCheckout}
          className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-5"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold">Order Summary</h3>
            <span className="badge badge-accent badge-outline text-xs font-semibold">
              Demo Checkout
            </span>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="opacity-80">Subtotal</span>
              <span className="font-semibold">{formatPrice(cartSubtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-80">
                Shipping {cartSubtotal >= 200 ? "(Free over $200)" : ""}
              </span>
              <span className="font-semibold">
                {shippingFee === 0 ? "Free" : formatPrice(shippingFee)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-80">Estimated Tax (8%)</span>
              <span className="font-semibold">{formatPrice(tax)}</span>
            </div>
            <div className="divider my-2" />
            <div className="flex justify-between text-lg font-extrabold">
              <span>Total</span>
              <span className="text-[#F79837]">{formatPrice(total)}</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <input
              type="text"
              required
              placeholder="Full Name"
              className="input input-bordered input-sm w-full bg-base-100"
              value={shipping.fullName}
              onChange={(e) =>
                setShipping((prev) => ({ ...prev, fullName: e.target.value }))
              }
            />
            <input
              type="text"
              required
              placeholder="Shipping Address"
              className="input input-bordered input-sm w-full bg-base-100"
              value={shipping.address}
              onChange={(e) =>
                setShipping((prev) => ({ ...prev, address: e.target.value }))
              }
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                placeholder="City"
                className="input input-bordered input-sm w-full bg-base-100"
                value={shipping.city}
                onChange={(e) =>
                  setShipping((prev) => ({ ...prev, city: e.target.value }))
                }
              />
              <input
                type="text"
                required
                placeholder="Postal Code"
                className="input input-bordered input-sm w-full bg-base-100"
                value={shipping.postalCode}
                onChange={(e) =>
                  setShipping((prev) => ({
                    ...prev,
                    postalCode: e.target.value,
                  }))
                }
              />
            </div>
          </div>

          {user ? (
            <button
              type="submit"
              disabled={placingOrder}
              className="btn w-full bg-[#F79837] text-white border-[#F79837] hover:bg-[#e58524] font-bold"
            >
              {placingOrder ? "Placing Order..." : "Place Demo Order"}
            </button>
          ) : (
            <Link
              to="/login"
              state={{ from: { pathname: "/cart" } }}
              className="btn w-full bg-[#F79837] text-white border-[#F79837]"
            >
              Login to Checkout
            </Link>
          )}
          <p className="text-xs opacity-60 text-center">
            No real payment charged. Totals and stock decrements are verified
            server-side.
          </p>
        </form>
      </div>
    </div>
  );
};

export default Cart;
