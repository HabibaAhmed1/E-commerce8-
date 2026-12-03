
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { createProduct } from "../api/products.api";

import AddProductHeader from "../components/addProducts/AddProductHeader";
import ProductGallery from "../components/addProducts/ProductGallery";
import ProductFormFields from "../components/addProducts/ProductFormFields";
import ProductTags from "../components/addProducts/ProductTags";
import ProductSettings from "../components/addProducts/ProductSettings";
import ProductFormActions from "../components/addProducts/ProductFormActions";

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

export default function AddProduct() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [images, setImages] = useState([]);
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [previewUrls, setPreviewUrls] = useState([]);

  // Create and clean up image preview URLs
  useEffect(() => {
    const urls = images.map((file) => URL.createObjectURL(file));

    setPreviewUrls(urls);

    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [images]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle image selection
  const handleImages = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    const validFiles = selectedFiles.filter((file) =>
      ["image/png", "image/jpeg", "image/webp"].includes(file.type)
    );

    if (validFiles.length !== selectedFiles.length) {
      toast.error("Only PNG, JPG, and WEBP images are allowed.");
    }

    const remainingSlots = Math.max(0, 5 - images.length);

    if (validFiles.length > remainingSlots) {
      toast.error("You can upload a maximum of 5 images.");
    }

    setImages((prev) => [
      ...prev,
      ...validFiles.slice(0, remainingSlots),
    ]);

    e.target.value = "";
  };

  // Remove image
  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Add tag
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

  // Remove tag
  const removeTag = (tagToRemove) => {
    setTags((prev) => prev.filter((tag) => tag !== tagToRemove));
  };

  // Submit product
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

    if (images.length === 0) {
      toast.error("Please upload at least one product image.");
      return;
    }

    if (images.length > 5) {
      toast.error("You can upload a maximum of 5 images.");
      return;
    }

    const price = Number(formData.price);
    const stock = Number(formData.stock);
    const discountPrice = Number(formData.discountPrice);

    if (!Number.isFinite(price) || price <= 0) {
      toast.error("Please enter a valid price.");
      return;
    }

    if (
      formData.stock === "" ||
      !Number.isInteger(stock) ||
      stock < 0
    ) {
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

    const productData = new FormData();

    // Required fields
    productData.append("name", formData.name.trim());
    productData.append(
      "shortDescription",
      formData.shortDescription.trim()
    );
    productData.append("description", formData.description.trim());
    productData.append("price", String(price));
    productData.append("stock", String(stock));
    productData.append("category", formData.category);

    // Optional fields
    if (formData.discountPrice !== "") {
      productData.append("discountPrice", String(discountPrice));
    }

    if (formData.sku.trim()) {
      productData.append("sku", formData.sku.trim());
    }

    if (formData.subcategory.trim()) {
      productData.append("subcategory", formData.subcategory.trim());
    }

    if (formData.brand.trim()) {
      productData.append("brand", formData.brand.trim());
    }

    // Tags - JSON array string
    productData.append("tags", JSON.stringify(tags));

    // Boolean fields
    productData.append("featured", String(formData.featured));
    productData.append("isActive", String(formData.isActive));

    // Images
    images.forEach((image) => {
      productData.append("images", image);
    });

    // Debug FormData
    console.log("PRODUCT DATA:");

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

    try {
      setLoading(true);

      const response = await createProduct(productData);

      console.log("CREATE PRODUCT RESPONSE:", response.data);

      if (response.data?.success === false) {
        throw new Error(
          response.data.message || "Could not create product."
        );
      }

      toast.success("Product created successfully!");
      navigate("/dashboard/products");
    } catch (error) {
      console.error("CREATE PRODUCT ERROR:", error);
      console.log("STATUS:", error.response?.status);
      console.log("VALIDATION DETAILS:", error.response?.data);

      const errorData = error.response?.data;

      const errorMessage = Array.isArray(errorData?.message)
        ? errorData.message.join(", ")
        : errorData?.message ||
          errorData?.error ||
          error.message ||
          "Failed to create product.";

      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 transition-colors md:p-8 dark:bg-[#020617]">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <AddProductHeader />

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[0.95fr_1.05fr]">

            {/* Gallery Component */}
            <ProductGallery
              images={images}
              previewUrls={previewUrls}
              onImagesChange={handleImages}
              onRemoveImage={removeImage}
            />

            {/* Product Form */}
            <section className="rounded-[30px] border border-slate-200 bg-white p-6 shadow-lg transition-colors md:p-8 dark:border-slate-700 dark:bg-[#0f172a]">
              <div className="space-y-5">

                {/* Basic Product Fields */}
                <ProductFormFields
                  formData={formData}
                  onChange={handleChange}
                />

                {/* Tags */}
                <ProductTags
                  tags={tags}
                  tagInput={tagInput}
                  onTagInputChange={setTagInput}
                  onAddTag={addTag}
                  onRemoveTag={removeTag}
                />

                {/* Product Settings */}
                <ProductSettings
                  formData={formData}
                  onChange={handleChange}
                />

                {/* Form Actions */}
                <ProductFormActions loading={loading} />

              </div>
            </section>
          </div>
        </form>
      </div>
    </div>
  );
}
