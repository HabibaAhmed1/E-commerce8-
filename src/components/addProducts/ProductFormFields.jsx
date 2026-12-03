
const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-slate-100 px-6 py-5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/10";

const labelClass =
  "mb-3 block font-medium text-slate-800 dark:text-slate-200";

function FormField({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder || ""}
        className={inputClass}
      />
    </div>
  );
}

export default function ProductFormFields({ formData, onChange }) {
  return (
    <div className="space-y-6">
      {/* Product Name */}
      <FormField
        label="Product Name"
        name="name"
        value={formData.name}
        onChange={onChange}
        placeholder="iPhone 16 Pro"
      />

      {/* Short Description */}
      <FormField
        label="Short Description"
        name="shortDescription"
        value={formData.shortDescription}
        onChange={onChange}
        placeholder="Minimum 10 characters"
      />

      {/* Description */}
      <div>
        <label htmlFor="description" className={labelClass}>
          Description
        </label>

        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={onChange}
          placeholder="Minimum 20 characters"
          rows={5}
          className={`${inputClass} resize-y`}
        />
      </div>

      {/* Price & Discount Price */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FormField
          label="Price"
          name="price"
          value={formData.price}
          onChange={onChange}
          type="number"
          placeholder="Enter price"
        />

        <FormField
          label="Discount Price"
          name="discountPrice"
          value={formData.discountPrice}
          onChange={onChange}
          type="number"
          placeholder="Optional"
        />
      </div>

      {/* Stock & SKU */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <FormField
          label="Stock"
          name="stock"
          value={formData.stock}
          onChange={onChange}
          type="number"
          placeholder="Available quantity"
        />

        <FormField
          label="SKU"
          name="sku"
          value={formData.sku}
          onChange={onChange}
          placeholder="Product SKU"
        />
      </div>

      {/* Category & Subcategory */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className={labelClass}>
            Category
          </label>

          <input
            id="category"
            name="category"
            value={formData.category}
            onChange={onChange}
            placeholder="Category"
            className={inputClass}
          />
        </div>

        <FormField
          label="Subcategory"
          name="subcategory"
          value={formData.subcategory}
          onChange={onChange}
          placeholder="Enter subcategory"
        />
      </div>

      {/* Brand */}
      <FormField
        label="Brand"
        name="brand"
        value={formData.brand}
        onChange={onChange}
        placeholder="Enter brand name"
      />
    </div>
  );
}
