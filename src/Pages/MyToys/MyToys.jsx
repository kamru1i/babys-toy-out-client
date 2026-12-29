import { useContext, useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";
import { AuthContext } from "../../Providers/AuthContext";
import { API_BASE_URL, authFetch, formatPrice } from "../../config/api";
import { handleToyImageError, resolveToyImage } from "../../config/toyImages";
import { TableSkeletonRows } from "../../components/Skeletons";

const MyToys = () => {
  const { user } = useContext(AuthContext);
  const [myAllToys, setMyAllToys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [sortOrder, setSortOrder] = useState("");
  const [editingToy, setEditingToy] = useState(null);
  const [editForm, setEditForm] = useState({
    price: "",
    availableQuantity: "",
    detailsDescription: "",
  });
  const [updating, setUpdating] = useState(false);

  useTitle("My Toys");

  useEffect(() => {
    if (!user?.email) {
      return;
    }

    const controller = new AbortController();

    authFetch(
      `${API_BASE_URL}/myToys?user=${encodeURIComponent(user.email)}`,
      { signal: controller.signal },
      user
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to load your toys");
        }
        return res.json();
      })
      .then((data) => {
        setMyAllToys(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setMyAllToys([]);
          setError("Could not load your toys right now.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [user]);

  const handleEditBtn = (toy) => {
    setEditingToy(toy);
    setEditForm({
      price: String(toy.price ?? "").replace(/[^0-9.-]/g, ""),
      availableQuantity: String(toy.availableQuantity ?? ""),
      detailsDescription: toy.detailsDescription ?? "",
    });
  };

  const closeModal = () => {
    setEditingToy(null);
  };

  const handleUpdate = async (event) => {
    event.preventDefault();
    if (!editingToy?._id) {
      return;
    }

    const priceValue = Number.parseFloat(editForm.price);
    const quantityValue = Number.parseInt(editForm.availableQuantity, 10);
    const updateData = {
      price: Number.isFinite(priceValue) ? priceValue : editForm.price,
      availableQuantity: Number.isFinite(quantityValue)
        ? quantityValue
        : editForm.availableQuantity,
      detailsDescription: editForm.detailsDescription.trim(),
    };

    setUpdating(true);
    try {
      const res = await authFetch(
        `${API_BASE_URL}/updateToy/${encodeURIComponent(editingToy._id)}`,
        {
          method: "PUT",
          body: JSON.stringify(updateData),
        },
        user
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to update toy");
      }

      if (data.modifiedCount > 0 || data.matchedCount > 0) {
        setMyAllToys((prev) =>
          prev.map((toy) =>
            toy._id === editingToy._id ? { ...toy, ...updateData } : toy
          )
        );
        closeModal();
        Swal.fire("Congrats!", "Your toy info updated successfully!", "success");
      }
    } catch (err) {
      Swal.fire(
        "Oops!",
        err.message || "Could not update toy right now.",
        "error"
      );
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = (_id) => {
    Swal.fire({
      title: "Want to delete the Toy?",
      showConfirmButton: true,
      showCancelButton: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      icon: "warning",
    }).then(async (result) => {
      if (!result.isConfirmed) {
        return;
      }

      try {
        const res = await authFetch(
          `${API_BASE_URL}/deleteToy/${encodeURIComponent(_id)}`,
          {
            method: "DELETE",
          },
          user
        );
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error(data.error || "Failed to delete toy");
        }

        if (data.deletedCount > 0) {
          setMyAllToys((prev) => prev.filter((toy) => toy._id !== _id));
          Swal.fire("Deleted!", "Toy has been deleted.", "success");
        }
      } catch (err) {
        Swal.fire(
          "Oops!",
          err.message || "Could not delete toy right now.",
          "error"
        );
      }
    });
  };

  const handleSortByPrice = (event) => {
    const sort = event.target.value;
    setSortOrder(sort);
    if (!user?.email) {
      return;
    }

    setLoading(true);
    setError("");
    const url = sort
      ? `${API_BASE_URL}/sortBy?user=${encodeURIComponent(
          user.email
        )}&sort=${encodeURIComponent(sort)}`
      : `${API_BASE_URL}/myToys?user=${encodeURIComponent(user.email)}`;

    authFetch(url, {}, user)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to sort toys");
        }
        return res.json();
      })
      .then((data) => {
        setMyAllToys(Array.isArray(data) ? data : []);
      })
      .catch(() => {
        setError("Could not sort toys right now.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div className="my-12 lg:my-16 px-5 lg:px-16">
      <h2 className="text-3xl lg:text-5xl font-bold text-center">
        My <span className="text-[#F79837]">Toys</span>
      </h2>

      <div className="flex flex-wrap items-end justify-between gap-4 my-10">
        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium opacity-80">Sort By Price</span>
          <select
            value={sortOrder}
            onChange={handleSortByPrice}
            className="select select-bordered bg-base-100"
            name="sort"
          >
            <option value="">Default</option>
            <option value="-1">Price: High to Low</option>
            <option value="1">Price: Low to High</option>
          </select>
        </label>

        <Link
          to="/addToys"
          className="btn bg-[#F79837] text-white border-[#F79837] hover:bg-[#e58524]"
        >
          + Add New Toy
        </Link>
      </div>

      <div className="mt-6">
        {loading ? (
          <TableSkeletonRows rows={4} cols={7} />
        ) : error ? (
          <p className="text-center text-error text-lg py-12">{error}</p>
        ) : myAllToys.length === 0 ? (
          <div className="text-center py-16 space-y-4">
            <p className="opacity-70 text-lg">
              You have not added any toys yet.
            </p>
            <Link
              to="/addToys"
              className="btn bg-[#F79837] text-white border-[#F79837]"
            >
              Add Your First Toy
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto w-full border border-base-300 rounded-xl bg-base-100">
            <table className="table w-full">
              <thead className="bg-base-200">
                <tr>
                  <th aria-label="Delete" />
                  <th>Toy</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th>Quantity</th>
                  <th>Description</th>
                  <th aria-label="Edit" />
                </tr>
              </thead>

              <tbody>
                {myAllToys.map((toy) => {
                  const description = toy.detailsDescription || "";
                  return (
                    <tr key={toy._id} className="hover:bg-base-200/40">
                      <th>
                        <button
                          type="button"
                          onClick={() => handleDelete(toy._id)}
                          aria-label={`Delete ${toy.productName}`}
                          className="btn btn-circle btn-outline border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837] btn-sm"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M6 18L18 6M6 6l12 12"
                            />
                          </svg>
                        </button>
                      </th>
                      <td>
                        <div className="flex items-center gap-3 min-w-[220px]">
                          <div className="p-1.5 w-16 h-16 border border-base-300 rounded bg-white shrink-0">
                            <img
                              src={resolveToyImage(toy.image)}
                              onError={handleToyImageError}
                              alt={toy.productName || "Toy"}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div>
                            <Link
                              to={`/toy/${toy._id}`}
                              className="font-bold hover:text-[#F79837]"
                            >
                              {toy.productName}
                            </Link>
                            <p className="text-xs opacity-60">{toy.sellerEmail}</p>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="badge badge-outline whitespace-nowrap">
                          {toy.subCategory}
                        </span>
                      </td>
                      <td className="font-bold text-[#F79837]">
                        {formatPrice(toy.price)}
                      </td>
                      <td className="font-semibold">{toy.rating}</td>
                      <td className="font-semibold">{toy.availableQuantity}</td>
                      <td className="whitespace-normal max-w-xs text-sm opacity-80">
                        {description.length > 140
                          ? `${description.substring(0, 140)}...`
                          : description}
                      </td>
                      <th>
                        <button
                          type="button"
                          onClick={() => handleEditBtn(toy)}
                          className="btn btn-outline btn-sm gap-1 rounded border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837]"
                        >
                          Edit
                          <FaEdit />
                        </button>
                      </th>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {editingToy && (
          <div className="modal modal-open modal-bottom sm:modal-middle">
            <div className="modal-box bg-base-100 border border-base-300 p-8 relative">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close edit dialog"
                className="btn btn-sm btn-circle absolute right-3 top-3 btn-outline border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white"
              >
                ✕
              </button>
              <h3 className="text-2xl font-bold mb-6">
                Update {editingToy.productName}
              </h3>
              <form onSubmit={handleUpdate}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2 text-base font-medium">
                    Price ($)
                    <input
                      className="input input-bordered bg-base-100"
                      type="number"
                      step="0.01"
                      min="0"
                      name="price"
                      required
                      value={editForm.price}
                      onChange={(e) =>
                        setEditForm((prev) => ({
                          ...prev,
                          price: e.target.value,
                        }))
                      }
                      placeholder="Price"
                    />
                  </label>
                  <label className="flex flex-col gap-2 text-base font-medium">
                    Quantity
                    <input
                      className="input input-bordered bg-base-100"
                      type="number"
                      min="0"
                      name="availableQuantity"
                      required
                      value={editForm.availableQuantity}
                      onChange={(e) =>
                        setEditForm((prev) => ({
                          ...prev,
                          availableQuantity: e.target.value,
                        }))
                      }
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-2 text-base font-medium my-6">
                  Description
                  <textarea
                    rows={3}
                    className="textarea textarea-bordered bg-base-100"
                    name="detailsDescription"
                    required
                    minLength={10}
                    value={editForm.detailsDescription}
                    onChange={(e) =>
                      setEditForm((prev) => ({
                        ...prev,
                        detailsDescription: e.target.value,
                      }))
                    }
                  />
                </label>

                <button
                  type="submit"
                  disabled={updating}
                  className="btn text-lg font-bold text-white bg-[#F79837] w-full border-2 border-[#F79837] rounded-lg hover:bg-[#e58524] disabled:opacity-60"
                >
                  {updating ? "Updating..." : "Update"}
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyToys;
