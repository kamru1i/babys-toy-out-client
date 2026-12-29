import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import useTitle from "../../hooks/useTitle";
import { AuthContext } from "../../Providers/AuthContext";
import { API_BASE_URL, authFetch } from "../../config/api";

const DEFAULT_IMAGE = "/images/toys/lego-city-02.webp";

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
      image: DEFAULT_IMAGE,
      sellerName: user?.displayName || "",
      sellerEmail: user?.email || "",
      subCategory: "Lego City",
      price: 149,
      rating: 4.8,
      availableQuantity: 20,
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
      productName: formData.productName,
      image: formData.image,
      sellerName: formData.sellerName,
      subCategory: formData.subCategory,
      price: Number.parseFloat(formData.price),
      rating: Number.parseFloat(formData.rating),
      availableQuantity: Number.parseInt(formData.availableQuantity, 10),
      detailsDescription: formData.detailsDescription,
    };

    try {
      const res = await authFetch(
        `${API_BASE_URL}/addToys`,
        {
          method: "POST",
          body: JSON.stringify(payload),
        },
        user
      );

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || "Failed to add toy");
      }

      if (data.insertedId) {
        Swal.fire("Bingoo!", "Your toy added successfully!", "success");
        reset({
          productName: "",
          image: DEFAULT_IMAGE,
          sellerName: user?.displayName || "",
          sellerEmail: user?.email || "",
          subCategory: "Lego City",
          price: 149,
          rating: 4.8,
          availableQuantity: 20,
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
    <div className="my-12 lg:my-16 px-5 lg:px-16 max-w-5xl mx-auto">
      <h2 className="text-3xl lg:text-5xl font-bold text-center">
        Add a <span className="text-[#F79837]">Toy</span>
      </h2>

      <div className="mt-10 bg-base-100 border border-base-300 rounded-2xl p-6 lg:p-10 shadow-sm">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <label className="flex flex-col gap-2 text-base font-medium">
              Toy Name
              <input
                className="input input-bordered w-full bg-base-100"
                {...register("productName", {
                  required: "Toy name is required",
                  minLength: { value: 2, message: "Minimum 2 characters" },
                })}
                placeholder="LEGO Technic..."
              />
              {errors.productName && (
                <span className="text-sm text-error">
                  {errors.productName.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-base font-medium">
              Photo URL (https:// or /images/...)
              <input
                className="input input-bordered w-full bg-base-100"
                {...register("image", {
                  required: "Photo URL is required",
                  validate: (value) =>
                    value.startsWith("/images/") ||
                    /^https?:\/\/.+/i.test(value) ||
                    "Use an https:// URL or /images/ path",
                })}
                placeholder={DEFAULT_IMAGE}
                type="text"
              />
              {errors.image && (
                <span className="text-sm text-error">
                  {errors.image.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-base font-medium">
              Seller Name
              <input
                className="input input-bordered w-full bg-base-100"
                {...register("sellerName", {
                  required: "Seller name is required",
                })}
                placeholder="Seller Name"
              />
              {errors.sellerName && (
                <span className="text-sm text-error">
                  {errors.sellerName.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-base font-medium">
              Seller Email (verified from account)
              <input
                className="input input-bordered w-full bg-base-200 opacity-80"
                {...register("sellerEmail")}
                readOnly
                type="email"
              />
            </label>

            <label className="flex flex-col gap-2 text-base font-medium">
              Sub Category
              <select
                className="select select-bordered w-full bg-base-100"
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

            <label className="flex flex-col gap-2 text-base font-medium">
              Price ($)
              <input
                className="input input-bordered w-full bg-base-100"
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
                <span className="text-sm text-error">
                  {errors.price.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-base font-medium">
              Rating (0 - 5)
              <input
                className="input input-bordered w-full bg-base-100"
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
                <span className="text-sm text-error">
                  {errors.rating.message}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-2 text-base font-medium">
              Available Quantity
              <input
                className="input input-bordered w-full bg-base-100"
                type="number"
                min="0"
                {...register("availableQuantity", {
                  required: "Available quantity is required",
                  min: { value: 0, message: "Quantity must be 0 or greater" },
                })}
                placeholder="Available Quantity"
              />
              {errors.availableQuantity && (
                <span className="text-sm text-error">
                  {errors.availableQuantity.message}
                </span>
              )}
            </label>
          </div>

          <label className="flex flex-col gap-2 text-base font-medium my-6">
            Details Description
            <textarea
              rows={4}
              className="textarea textarea-bordered w-full bg-base-100"
              {...register("detailsDescription", {
                required: "Details description is required",
                minLength: { value: 10, message: "Minimum 10 characters" },
              })}
              placeholder="Describe the build, features, and collector highlights..."
            />
            {errors.detailsDescription && (
              <span className="text-sm text-error">
                {errors.detailsDescription.message}
              </span>
            )}
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="btn text-lg font-bold text-white bg-[#F79837] w-full border-2 border-[#F79837] rounded-lg hover:bg-[#e58524] hover:border-[#e58524] disabled:opacity-60"
          >
            {submitting ? "Adding Toy..." : "Add Toy"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddToy;
