import { useContext, useEffect, useState } from "react";
import { FaEdit } from "react-icons/fa";
import { ClipLoader } from "react-spinners";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";
import { AuthContext } from "../../Providers/AuthContext";
import { API_BASE_URL, formatPrice } from "../../config/api";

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

    fetch(`${API_BASE_URL}/myToys?user=${encodeURIComponent(user.email)}`, {
      signal: controller.signal,
    })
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
  }, [user?.email]);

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
      const res = await fetch(
        `${API_BASE_URL}/updateToy/${encodeURIComponent(editingToy._id)}`,
        {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(updateData),
        }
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
        const res = await fetch(
          `${API_BASE_URL}/deleteToy/${encodeURIComponent(_id)}`,
          {
            method: "DELETE",
          }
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

    fetch(url)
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
    <div className="my-16 px-7 lg:px-16">
      <h2 className="text-3xl lg:text-5xl font-bold text-center">
        My <span className="text-[#F79837]">Toys</span>
      </h2>

      <label className="flex flex-col items-center my-12">
        <span className="text-lg mb-2 font-medium">Sort By Price</span>
        <select
          value={sortOrder}
          onChange={handleSortByPrice}
          className="select"
          name="sort"
        >
          <option value="">Default</option>
          <option value="-1">Price: High to Low</option>
          <option value="1">Price: Low to High</option>
        </select>
      </label>

      <div className="mt-12">
        {loading ? (
          <div className="flex justify-center py-20">
            <ClipLoader color="#F79837" size={60} />
          </div>
        ) : error ? (
          <p className="text-center text-red-600 text-lg py-12">{error}</p>
        ) : myAllToys.length === 0 ? (
          <p className="text-center text-gray-500 text-lg py-12">
            You have not added any toys yet.
          </p>
        ) : (
          <div className="overflow-x-auto w-full">
            <table className="table w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th aria-label="Delete" />
                  <th>Toy Image</th>
                  <th>Toy Name</th>
                  <th>Seller Name</th>
                  <th>Seller Email</th>
                  <th>Sub-category</th>
                  <th>Price</th>
                  <th>Rating</th>
                  <th>Quantity</th>
                  <th>Details Description</th>
                  <th aria-label="Edit" />
                </tr>
              </thead>

              <tbody>
                {myAllToys.map((toy) => {
                  const description = toy.detailsDescription || "";
                  return (
                    <tr key={toy._id}>
                      <th>
                        <button
                          type="button"
                          onClick={() => handleDelete(toy._id)}
                          aria-label={`Delete ${toy.productName}`}
                          className="btn btn-circle btn-outline border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837] btn-sm"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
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
                        <div className="p-2 w-28 h-28 border border-[#F79837] shadow rounded bg-white">
                          <img
                            src={toy.image}
                            alt={toy.productName || "Toy"}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </td>
                      <td className="font-semibold">{toy.productName}</td>
                      <td className="font-semibold">{toy.sellerName}</td>
                      <td className="font-semibold">{toy.sellerEmail}</td>
                      <td className="font-semibold">{toy.subCategory}</td>
                      <td className="font-semibold">
                        {formatPrice(toy.price)}
                      </td>
                      <td className="font-semibold">{toy.rating}</td>
                      <td className="font-semibold">{toy.availableQuantity}</td>
                      <td className="whitespace-normal max-w-xs">
                        {description.length > 200
                          ? `${description.substring(0, 200)}...`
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
            <div className="modal-box p-8 relative">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close edit dialog"
                className="btn btn-sm btn-circle absolute right-3 top-3 btn-outline border-[#F79837] text-[#F79837] hover:bg-[#F79837] hover:text-white hover:border-[#F79837]"
              >
                ✕
              </button>
              <h3 className="text-2xl font-bold mb-6">
                Update {editingToy.productName}
              </h3>
              <form onSubmit={handleUpdate}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <label className="flex flex-col gap-2 text-lg">
                    Price ($)
                    <input
                      className="p-3 border border-gray-300 rounded"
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
                  <label className="flex flex-col gap-2 text-lg">
                    Quantity
                    <input
                      className="p-3 border border-gray-300 rounded"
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
                <label className="flex flex-col gap-2 text-lg my-6">
                  Description
                  <textarea
                    rows={3}
                    className="p-3 border border-gray-300 rounded"
                    name="detailsDescription"
                    required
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
                  className="btn btn-ghost text-lg font-bold text-white bg-[#F79837] w-full border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] disabled:opacity-60"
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
