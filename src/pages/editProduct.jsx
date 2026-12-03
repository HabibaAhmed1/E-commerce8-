
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getProductById,
  updateProduct,
} from "../api/products.api";
import LoadingSpinner from "../components/ui/LoadingSpinner";

const initialForm = {
  name: "",
  shortDescription: "",
  description: "",
  price: "",
  discountPrice: "",
  stock: "",
  sku: "",
  category: "electronics",
  subcategory: "",
  brand: "",
  featured: false,
  isActive: true,
};

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-100 px-5 py-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100";

const placeholderImage = "/placeholder.jpg";

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [newPreviewUrls, setNewPreviewUrls] = useState([]);
  const [tags, setTags] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch product details
  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getProductById(id);

      console.log("PRODUCT DETAILS:", response.data);

      const product = response.data?.product;

      if (!product) {
        throw new Error("Product details were not found.");
      }

      setFormData({
        name: product.name || "",
        shortDescription: product.shortDescription || "",
        description: product.description || "",
        price: product.price ?? "",
        discountPrice: product.discountPrice ?? "",
        stock: product.stock ?? "",
        sku: product.sku || "",
        category:
          typeof product.category === "string"
            ? product.category
            : product.category?.name || "electronics",
        subcategory: product.subcategory || "",
        brand: product.brand || "",
        featured: Boolean(product.featured),
        isActive: product.isActive !== false,
      });

      setExistingImages(product.images || []);
      setTags(product.tags || []);
    } catch (err) {
      console.error("FETCH PRODUCT ERROR:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to load product."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  // Create previews for new images
  useEffect(() => {
    const urls = newImages.map((file) =>
      URL.createObjectURL(file)
    );

    setNewPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [newImages]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle new images
  const handleImages = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    const validFiles = selectedFiles.filter((file) =>
      ["image/png", "image/jpeg", "image/webp"].includes(file.type)
    );

    if (validFiles.length !== selectedFiles.length) {
      toast.error("Only PNG, JPG, and WEBP images are allowed.");
    }

    const remainingSlots = Math.max(
      0,
      5 - existingImages.length - newImages.length
    );

    if (validFiles.length > remainingSlots) {
      toast.error("You can upload a maximum of 5 images.");
    }

    setNewImages((prev) => [
      ...prev,
      ...validFiles.slice(0, remainingSlots),
    ]);

    e.target.value = "";
  };

  // Remove newly selected image
  const removeNewImage = (index) => {
    setNewImages((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // Submit updates
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      toast.error("Product name is required.");
      return;
    }

    if (formData.shortDescription.trim().length < 10) {
      toast.error("Short description must be at least 10 characters.");
      return;
    }

    if (formData.description.trim().length < 20) {
      toast.error("Description must be at least 20 characters.");
      return;
    }

    const price = Number(formData.price);
    const stock = Number(formData.stock);
    const discountPrice = Number(formData.discountPrice);

    if (!Number.isFinite(price) || price <= 0) {
      toast.error("Please enter a valid price.");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      toast.error("Stock must be a non-negative whole number.");
      return;
    }

    if (
      formData.discountPrice !== "" &&
      (!Number.isFinite(discountPrice) ||
        discountPrice <= 0 ||
        discountPrice >= price)
    ) {
      toast.error(
        "Discount price must be positive and lower than the original price."
      );
      return;
    }

    try {
      setSaving(true);

      const productData = new FormData();

      productData.append("name", formData.name.trim());
      productData.append(
        "shortDescription",
        formData.shortDescription.trim()
      );
      productData.append(
        "description",
        formData.description.trim()
      );
      productData.append("price", String(price));
      productData.append("stock", String(stock));
      productData.append("category", formData.category);

      if (formData.discountPrice !== "") {
        productData.append(
          "discountPrice",
          String(discountPrice)
        );
      }

      if (formData.sku.trim()) {
        productData.append("sku", formData.sku.trim());
      }

      if (formData.subcategory.trim()) {
        productData.append(
          "subcategory",
          formData.subcategory.trim()
        );
      }

      if (formData.brand.trim()) {
        productData.append("brand", formData.brand.trim());
      }

      productData.append(
        "featured",
        String(formData.featured)
      );

      productData.append(
        "isActive",
        String(formData.isActive)
      );

      // Upload only newly selected images
      newImages.forEach((image) => {
        productData.append("images", image);
      });

      // Tags are not sent because the current API validation
      // rejects the tags format received through FormData.

      console.log("UPDATE PRODUCT DATA:");

      for (const [key, value] of productData.entries()) {
        console.log(
          key,
          value instanceof File
            ? {
                name: value.name,
                type: value.type,
                size: value.size,
              }
            : value
        );
      }

      const response = await updateProduct(id, productData);

      console.log("UPDATE PRODUCT RESPONSE:", response.data);

      if (response.data?.success === false) {
        throw new Error(
          response.data.message || "Could not update product."
        );
      }

      toast.success("Product updated successfully!");
      navigate("/dashboard/products");
    } catch (err) {
      console.error("UPDATE PRODUCT ERROR:", err);
      console.log("STATUS:", err.response?.status);
      console.log("VALIDATION DETAILS:", err.response?.data);

      const errorData = err.response?.data;

      const errorMessage =
        Array.isArray(errorData?.message)
          ? errorData.message.join(", ")
          : errorData?.message ||
            errorData?.error ||
            err.message ||
            "Failed to update product.";

      toast.error(errorMessage);
    } finally {
      setSaving(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5">
        <LoadingSpinner size="lg" />
        <p className="text-sm font-medium text-slate-500">
          Loading product details...
        </p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-3xl border border-red-200 bg-white p-8 text-center shadow-lg">
          <h2 className="mb-2 text-lg font-bold text-slate-800">
            Couldn't load product
          </h2>

          <p className="text-sm text-red-600">{error}</p>

          <div className="mt-5 flex justify-center gap-3">
            <button
              onClick={fetchProduct}
              className="rounded-xl bg-cyan-500 px-5 py-2 font-semibold text-white hover:bg-cyan-600"
            >
              Try Again
            </button>

            <button
              onClick={() => navigate("/dashboard/products")}
              className="rounded-xl bg-slate-100 px-5 py-2 font-semibold text-slate-600 hover:bg-slate-200"
            >
              Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <header className="mb-8 rounded-[30px] bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-7 text-white shadow-2xl md:p-9">
          <button
            type="button"
            onClick={() => navigate("/dashboard/products")}
            className="mb-5 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm transition hover:bg-white/10"
          >
            ← Back to products
          </button>

          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="mb-2 text-xs font-semibold tracking-[0.4em] text-cyan-300">
                EDIT PRODUCT
              </p>

              <h1 className="text-3xl font-extrabold md:text-4xl">
                Update and refine the product entry
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 md:text-base">
                Review the current product data, add new images,
                and save your updates safely.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:min-w-64">
              <p className="text-xs font-semibold tracking-[0.3em] text-cyan-300">
                LIVE
              </p>

              <p className="mt-2 text-sm text-slate-300">
                Connected to the real product update API.
              </p>
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[0.95fr_1.05fr]">

            {/* Product Gallery */}
            <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-2xl text-cyan-500">
                  ▧
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Product Gallery
                  </h2>

                  <p className="text-sm text-slate-500">
                    Current images and newly selected images.
                  </p>
                </div>
              </div>

              {/* Existing Images */}
              {existingImages.length > 0 && (
                <div className="mb-5 grid grid-cols-2 gap-4">
                  {existingImages.map((image, index) => (
                    <div
                      key={image.public_id || image.url || index}
                      className="overflow-hidden rounded-3xl border border-slate-200"
                    >
                      <img
                        src={image.url || placeholderImage}
                        alt={`Product image ${index + 1}`}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = placeholderImage;
                        }}
                        className="h-48 w-full object-cover"
                      />

                      <div className="p-3">
                        <span className="text-xs uppercase tracking-widest text-slate-400">
                          Current Image {index + 1}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* New Images */}
              {newImages.length > 0 && (
                <div className="mb-5 grid grid-cols-2 gap-4">
                  {newImages.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="overflow-hidden rounded-3xl border border-cyan-200"
                    >
                      <img
                        src={newPreviewUrls[index] || placeholderImage}
                        alt={`New image ${index + 1}`}
                        className="h-48 w-full object-cover"
                      />

                      <div className="flex items-center justify-between p-3">
                        <span className="text-xs text-cyan-600">
                          New Image
                        </span>

                        <button
                          type="button"
                          onClick={() => removeNewImage(index)}
                          className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-500 hover:bg-rose-100"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Upload Area */}
              <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-cyan-200 bg-cyan-50/50 p-6 text-center transition hover:border-cyan-400 hover:bg-cyan-50">
                <span className="mb-3 text-3xl text-cyan-500">
                  ▧
                </span>

                <span className="font-semibold text-slate-800">
                  Click to upload images
                </span>

                <span className="mt-2 text-sm text-slate-400">
                  PNG, JPG, WEBP · maximum 5 images total
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  multiple
                  onChange={handleImages}
                  disabled={
                    existingImages.length + newImages.length >= 5
                  }
                  className="hidden"
                />
              </label>

              <div className="mt-6 rounded-3xl border border-cyan-100 bg-cyan-50/70 p-5">
                <p className="text-sm font-semibold text-cyan-700">
                  Product images
                </p>

                <p className="mt-2 text-sm leading-relaxed text-cyan-600">
                  Existing images are displayed above. Newly selected
                  images will be uploaded when you save the changes.
                </p>
              </div>
            </section>

            {/* Product Information */}
            <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg md:p-8">
              <div className="space-y-5">

                <Field label="Product Name">
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </Field>

                <Field label="Short Description">
                  <input
                    name="shortDescription"
                    value={formData.shortDescription}
                    onChange={handleChange}
                    minLength={10}
                    className={inputClass}
                    required
                  />
                </Field>

                <Field label="Description">
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    minLength={20}
                    rows={5}
                    className={`${inputClass} resize-y`}
                    required
                  />
                </Field>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Price">
                    <input
                      type="number"
                      name="price"
                      min="0.01"
                      step="0.01"
                      value={formData.price}
                      onChange={handleChange}
                      className={inputClass}
                      required
                    />
                  </Field>

                  <Field label="Discount Price">
                    <input
                      type="number"
                      name="discountPrice"
                      min="0"
                      step="0.01"
                      value={formData.discountPrice}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Stock">
                    <input
                      type="number"
                      name="stock"
                      min="0"
                      step="1"
                      value={formData.stock}
                      onChange={handleChange}
                      className={inputClass}
                      required
                    />
                  </Field>

                  <Field label="SKU">
                    <input
                      name="sku"
                      value={formData.sku}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Category">
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className={inputClass}
                      required
                    >
                      <option value="electronics">electronics</option>
                      <option value="fashion">fashion</option>
                      <option value="home">home</option>
                      <option value="beauty">beauty</option>
                      <option value="sports">sports</option>
                      <option value="books">books</option>
                    </select>
                  </Field>

                  <Field label="Subcategory">
                    <input
                      name="subcategory"
                      value={formData.subcategory}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field label="Brand">
                    <input
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      className={inputClass}
                    />
                  </Field>

                  <Field label="Tags">
                    <input
                      value={tags.join(", ")}
                      readOnly
                      className={`${inputClass} cursor-not-allowed`}
                      title="Tags are currently read-only because of the API validation issue."
                    />
                  </Field>
                </div>

                {/* Settings */}
                <div className="flex flex-wrap gap-4">
                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      name="featured"
                      checked={formData.featured}
                      onChange={handleChange}
                      className="h-4 w-4 accent-cyan-500"
                    />
                    Featured
                  </label>

                  <label className="flex cursor-pointer items-center gap-3 rounded-2xl bg-slate-100 px-5 py-4 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      name="isActive"
                      checked={formData.isActive}
                      onChange={handleChange}
                      className="h-4 w-4 accent-cyan-500"
                    />
                    Active
                  </label>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => navigate("/dashboard/products")}
                    disabled={saving}
                    className="rounded-2xl bg-slate-100 px-7 py-4 font-semibold text-slate-600 transition hover:bg-slate-200 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="rounded-2xl bg-cyan-500 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-100 transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {saving ? "Saving Changes..." : "Save Changes"}
                  </button>
                </div>
              </div>
            </section>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProduct;
