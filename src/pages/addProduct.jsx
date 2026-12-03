
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { createProduct } from "../api/products.api";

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

function Field({ label, children, className = "" }) {
  return (
    <div className={className}>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      {children}
    </div>
  );
}

export default function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Create and clean up image preview URLs
  useEffect(() => {
    const previews = images.map((file) => URL.createObjectURL(file));

    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImages = (e) => {
    const selectedFiles = Array.from(e.target.files || []);
    const validFiles = selectedFiles.filter((file) =>
      ["image/png", "image/jpeg", "image/webp"].includes(file.type)
    );

    if (validFiles.length !== selectedFiles.length) {
      toast.error("Only PNG, JPG and WEBP images are allowed.");
    }

    setImages((prev) => [...prev, ...validFiles]);
    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const addTag = () => {
    const value = tagInput.trim();

    if (!value) return;

    if (tags.includes(value)) {
      toast.info("This tag already exists.");
      return;
    }

    setTags((prev) => [...prev, value]);
    setTagInput("");
  };

  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.discountPrice &&
      Number(formData.discountPrice) >= Number(formData.price)
    ) {
      toast.error("Discount price must be lower than the original price.");
      return;
    }

    if (Number(formData.price) <= 0 || Number(formData.stock) < 0) {
      toast.error("Please enter valid price and stock values.");
      return;
    }

    const productData = {
      ...formData,
      price: Number(formData.price),
      discountPrice: Number(formData.discountPrice || 0),
      stock: Number(formData.stock),
      tags,
    };

    try {
      setLoading(true);

      // Image files are previewed in the UI but are not sent yet.
      // We need the POST /products Swagger schema to integrate uploads correctly.
      const response = await createProduct(productData);

      if (response.data?.success === false) {
        throw new Error(response.data.message || "Could not create product.");
      }

      toast.success("Product created successfully!");
      navigate("/dashboard/products");
    } catch (error) {
      console.error("Create product error:", error);

      toast.error(
        error.response?.data?.message ||
        error.message ||
        "Failed to create product."
      );
    } finally {
      setLoading(false);
    }
  };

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
              <p className="mb-2 text-xs font-semibold tracking-[0.4em] text-cyan-400">
                CREATE PRODUCT
              </p>

              <h1 className="text-3xl font-extrabold md:text-4xl">
                Launch a polished product entry
              </h1>

              <p className="mt-4 text-sm text-slate-300 md:text-base">
                Add products with validation, image previews, multi-upload support, and smooth UX.
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:min-w-64">
              <p className="text-xs font-semibold tracking-[0.3em] text-cyan-300">
                READY
              </p>
              <p className="mt-2 text-sm text-slate-300">
                Create, validate, and save with one click.
              </p>
            </div>
          </div>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[0.95fr_1.05fr]">

            {/* Gallery */}
            <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-50 text-2xl text-cyan-500">
                  <span>▧</span>
                </div>

                <div>
                  <h2 className="text-xl font-bold text-slate-900">
                    Gallery
                  </h2>
                  <p className="text-sm text-slate-500">
                    Upload multiple images and preview instantly.
                  </p>
                </div>
              </div>

              {/* Image previews */}
              {images.length > 0 && (
                <div className="mb-5 grid grid-cols-2 gap-4">
                  {images.map((file, index) => {
                    const previewUrl = URL.createObjectURL(file);

                    return (
                      <div
                        key={`${file.name}-${index}`}
                        className="group relative overflow-hidden rounded-3xl border border-slate-200"
                      >
                        <img
                          src={previewUrl}
                          alt={`Product ${index + 1}`}
                          className="h-48 w-full object-cover"
                        />

                        <div className="flex items-center justify-between p-3">
                          <span className="text-xs uppercase tracking-widest text-slate-400">
                            Image {index + 1}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-500 hover:bg-rose-100"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Upload area */}
              <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed border-cyan-200 bg-cyan-50/50 p-6 text-center transition hover:border-cyan-400 hover:bg-cyan-50">
                <span className="mb-3 text-3xl text-cyan-500">▧</span>

                <span className="font-semibold text-slate-800">
                  Upload images
                </span>

                <span className="mt-2 text-sm text-slate-500">
                  PNG, JPG, WEBP · multiple files supported
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  multiple
                  onChange={handleImages}
                  className="hidden"
                />
              </label>

              <div className="mt-6 rounded-3xl border border-emerald-100 bg-emerald-50/70 p-5">
                <p className="text-sm font-semibold text-emerald-700">
                  ✧ Senior UX
                </p>
                <p className="mt-2 text-sm leading-relaxed text-emerald-600">
                  Optimized product creation experience with responsive design and smooth interactions.
                </p>
              </div>
            </section>

            {/* Product Form */}
            <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg md:p-8">
              <div className="space-y-5">

                <Field label="Product Name">
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="iPhone 16 Pro"
                    className={inputClass}
                    required
                  />
                </Field>

                <Field label="Short Description">
                  <input
                    name="shortDescription"
                    value={formData.shortDescription}
                    onChange={handleChange}
                    placeholder="Minimum 10 characters"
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
                    placeholder="Minimum 20 characters"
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
                      required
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

                <Field label="Brand">
                  <input
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </Field>

                {/* Tags */}
                <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4">
                  <label className="mb-3 block text-sm font-semibold text-slate-700">
                    Tags
                  </label>

                  <div className="flex gap-2">
                    <input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          addTag();
                        }
                      }}
                      placeholder="Type a tag and press +"
                      className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm outline-none focus:border-cyan-400"
                    />

                    <button
                      type="button"
                      onClick={addTag}
                      className="h-14 w-14 rounded-2xl bg-slate-700 text-2xl text-white transition hover:bg-slate-800"
                    >
                      +
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-2 rounded-full bg-cyan-100 px-3 py-2 text-xs font-semibold text-cyan-800"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="text-cyan-700 hover:text-rose-600"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-sm text-slate-500">
                    Add one or more tags to organize the product.
                  </p>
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
                    disabled={loading}
                    className="rounded-2xl bg-slate-100 px-7 py-4 font-semibold text-slate-600 transition hover:bg-slate-200 disabled:opacity-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={loading}
                    className="rounded-2xl bg-cyan-500 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-100 transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? "Creating..." : "Create Product"}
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
