import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";
import { AuthContext } from "../../Providers/AuthContext";
import { API_BASE_URL } from "../../config/api";

const AddToy = () => {
  useTitle("Add Toy");
  const { user } = useContext(AuthContext);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      productName: "",
      image: "https://i.ibb.co/XCs7y9d/02-lego-city.png",
      sellerName: user?.displayName || "",
      sellerEmail: user?.email || "",
      subCategory: "Lego City",
      price: 149,
      rating: 4.6,
      availableQuantity: 187,
      detailsDescription: "",
    },
  });

  useEffect(() => {
    if (user?.displayName) {
      setValue("sellerName", user.displayName);
    }
    if (user?.email) {
      setValue("sellerEmail", user.email);
    }
  }, [user?.displayName, user?.email, setValue]);

  const onSubmit = async (formData) => {
    setSubmitting(true);
    const payload = {
      ...formData,
      price: Number.parseFloat(formData.price),
      rating: Number.parseFloat(formData.rating),
      availableQuantity: Number.parseInt(formData.availableQuantity, 10),
    };

    try {
      const res = await fetch(`${API_BASE_URL}/addToys`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to add toy");
      }

      if (data.insertedId) {
        Swal.fire("Bingoo!", "Your toy added successfully!", "success");
        reset({
          productName: "",
          image: "https://i.ibb.co/XCs7y9d/02-lego-city.png",
          sellerName: user?.displayName || "",
          sellerEmail: user?.email || "",
          subCategory: "Lego City",
          price: 149,
          rating: 4.6,
          availableQuantity: 187,
          detailsDescription: "",
        });
      }
    } catch (err) {
      Swal.fire(
        "Oops!",
        err.message || "Could not add your toy right now.",
        "error"
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="my-16 px-7 lg:px-16">
      <h2 className="text-3xl lg:text-5xl font-bold text-center">
        Add a <span className="text-[#F79837]">Toy</span>
      </h2>

      <div className="mt-16">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2 text-lg">
              Name
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("productName", {
                  required: "Toy name is required",
                })}
                placeholder="Name"
              />
              {errors.productName && (
                <span className="text-sm text-red-600">
                  {errors.productName.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Photo URL
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("image", { required: "Photo URL is required" })}
                placeholder="Photo URL"
                type="url"
              />
              {errors.image && (
                <span className="text-sm text-red-600">
                  {errors.image.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Seller Name
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("sellerName", {
                  required: "Seller name is required",
                })}
                placeholder="Seller Name"
              />
              {errors.sellerName && (
                <span className="text-sm text-red-600">
                  {errors.sellerName.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Seller Email
              <input
                className="p-4 border border-gray-300 rounded"
                {...register("sellerEmail", {
                  required: "Seller email is required",
                })}
                placeholder="Seller Email"
                type="email"
              />
              {errors.sellerEmail && (
                <span className="text-sm text-red-600">
                  {errors.sellerEmail.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Sub Category
              <select
                className="p-4 border border-gray-300 rounded bg-white"
                {...register("subCategory", {
                  required: "Sub category is required",
                })}
              >
                <option value="Lego City">Lego City</option>
                <option value="Lego Star War">Lego Star War</option>
                <option value="Lego Architecture">Lego Architecture</option>
                <option value="Lego Car">Lego Car</option>
              </select>
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Price ($)
              <input
                className="p-4 border border-gray-300 rounded"
                type="number"
                step="0.01"
                min="0"
                {...register("price", {
                  required: "Price is required",
                  min: { value: 0, message: "Price must be 0 or greater" },
                })}
                placeholder="Price"
              />
              {errors.price && (
                <span className="text-sm text-red-600">
                  {errors.price.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Rating (0 - 5)
              <input
                className="p-4 border border-gray-300 rounded"
                type="number"
                step="0.1"
                min="0"
                max="5"
                {...register("rating", {
                  required: "Rating is required",
                  min: { value: 0, message: "Rating must be at least 0" },
                  max: { value: 5, message: "Rating must be at most 5" },
                })}
                placeholder="Rating"
              />
              {errors.rating && (
                <span className="text-sm text-red-600">
                  {errors.rating.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-lg">
              Available Quantity
              <input
                className="p-4 border border-gray-300 rounded"
                type="number"
                min="0"
                {...register("availableQuantity", {
                  required: "Available quantity is required",
                  min: { value: 0, message: "Quantity must be 0 or greater" },
                })}
                placeholder="Available Quantity"
              />
              {errors.availableQuantity && (
                <span className="text-sm text-red-600">
                  {errors.availableQuantity.message}
                </span>
              )}
            </label>
          </div>

          <label className="flex flex-col gap-2 text-lg my-6">
            Details Description
            <textarea
              rows={3}
              className="p-4 border border-gray-300 rounded"
              {...register("detailsDescription", {
                required: "Details description is required",
              })}
              placeholder="Details Description"
            />
            {errors.detailsDescription && (
              <span className="text-sm text-red-600">
                {errors.detailsDescription.message}
              </span>
            )}
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="btn btn-ghost text-lg font-bold text-white bg-[#F79837] w-full border-2 border-[#F79837] rounded hover:bg-transparent hover:text-[#F79837] disabled:opacity-60"
          >
            {submitting ? "Adding Toy..." : "Add Toy"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddToy;
