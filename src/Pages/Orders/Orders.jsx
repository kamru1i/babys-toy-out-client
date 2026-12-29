import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBoxOpen } from "react-icons/fa";
import useTitle from "../../hooks/useTitle";
import { AuthContext } from "../../Providers/AuthContext";
import { API_BASE_URL, authFetch, formatPrice } from "../../config/api";
import { handleToyImageError, resolveToyImage } from "../../config/toyImages";
import { TableSkeletonRows } from "../../components/Skeletons";

const Orders = () => {
  useTitle("My Orders");
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    const controller = new AbortController();

    authFetch(
      `${API_BASE_URL}/orders`,
      { signal: controller.signal },
      user
    )
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load orders");
        return res.json();
      })
      .then((data) => {
        setOrders(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError("Could not load your orders right now.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [user]);

  return (
    <div className="my-12 lg:my-16 px-5 lg:px-16 max-w-5xl mx-auto">
      <h2 className="text-3xl lg:text-5xl font-bold text-center mb-10">
        Order <span className="text-[#F79837]">History</span>
      </h2>

      {loading ? (
        <TableSkeletonRows rows={4} cols={4} />
      ) : error ? (
        <p className="text-center text-error text-lg py-12">{error}</p>
      ) : orders.length === 0 ? (
        <div className="text-center py-16 space-y-4">
          <FaBoxOpen className="h-16 w-16 mx-auto opacity-30" aria-hidden="true" />
          <p className="opacity-70 text-lg">
            You haven&apos;t placed any orders yet.
          </p>
          <Link
            to="/allToys"
            className="btn bg-[#F79837] text-white border-[#F79837]"
          >
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order._id}
              className="bg-base-100 border border-base-300 rounded-2xl p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-base-300 pb-3">
                <div>
                  <p className="font-extrabold text-lg text-[#F79837]">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs opacity-60">
                    {order.createdAt
                      ? new Date(order.createdAt).toLocaleString()
                      : ""}
                  </p>
                </div>
                <div className="flex gap-2">
                  <span className="badge badge-success badge-outline capitalize">
                    {order.status}
                  </span>
                  <span className="badge badge-info badge-outline">
                    Demo Payment
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                {(order.items || []).map((item, idx) => (
                  <div
                    key={`${item.toyId}-${idx}`}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={resolveToyImage(item.image)}
                        onError={handleToyImageError}
                        alt={item.productName}
                        className="w-12 h-12 rounded bg-white border border-base-300 object-contain p-1"
                      />
                      <div>
                        <p className="font-semibold">{item.productName}</p>
                        <p className="opacity-70">
                          {item.quantity} × {formatPrice(item.unitPrice)}
                        </p>
                      </div>
                    </div>
                    <span className="font-bold">
                      {formatPrice(item.lineTotal)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-base-300 pt-3 text-sm">
                <p className="opacity-75">
                  Ship to:{" "}
                  <span className="font-medium">
                    {order.shippingAddress?.fullName},{" "}
                    {order.shippingAddress?.address},{" "}
                    {order.shippingAddress?.city}{" "}
                    {order.shippingAddress?.postalCode}
                  </span>
                </p>
                <div className="flex flex-wrap gap-4 font-medium">
                  <span>Subtotal: {formatPrice(order.subtotal)}</span>
                  <span>
                    Shipping:{" "}
                    {order.shipping === 0
                      ? "Free"
                      : formatPrice(order.shipping)}
                  </span>
                  <span>Tax: {formatPrice(order.tax)}</span>
                  <span className="font-extrabold text-[#F79837]">
                    Total: {formatPrice(order.total)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;
