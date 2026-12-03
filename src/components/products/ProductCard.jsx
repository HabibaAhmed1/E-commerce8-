
function ProductCard({
  product,
  onView,
  onEdit,
  onQuickEdit,
  onDelete,
  deleting,
  getProductId,
  getProductName,
  getProductImage,
  getProductPrice,
  getProductStock,
  getProductFeatured,
  formatPrice,
}) {
  const id = getProductId(product);
  const name = getProductName(product);
  const image = getProductImage(product);
  const price = getProductPrice(product);
  const stock = getProductStock(product);
  const featured = getProductFeatured(product);

  const stockStatus =
    stock <= 0
      ? "Out of Stock"
      : stock <= 5
        ? "Low Stock"
        : "In Stock";

  const stockStyle =
    stock <= 0
      ? "bg-rose-100 text-rose-600 dark:bg-rose-950 dark:text-rose-400"
      : stock <= 5
        ? "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400"
        : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400";

  return (
    <div className="group min-w-0 overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900">

      {/* Product Image */}
      <div className="relative aspect-[2/1] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">

        {image ? (
          <img
            src={image}
            alt={name}
            className="absolute inset-0 h-full w-full object-cover object-center transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-5xl">
            📦
          </div>
        )}

        {/* Featured Badge */}
        {featured && (
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-900 shadow-sm">
            ☆ Featured
          </span>
        )}

        {/* Stock Badge */}
        <span
          className={`absolute bottom-3 right-4 rounded-full px-3 py-1.5 text-xs font-semibold ${stockStyle}`}
        >
          {stockStatus}
        </span>
      </div>

      {/* Product Details */}
      <div className="p-5">

        {/* Product Name */}
        <h3 className="truncate text-lg font-bold text-slate-900 dark:text-white">
          {name}
        </h3>

        {/* Price */}
        <p className="mt-3 text-lg font-extrabold text-cyan-600 dark:text-cyan-400">
          {formatPrice(price)}
        </p>

        {/* Stock */}
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Stock: {stock}
        </p>

        {/* Action Buttons */}
        <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-700">

          {/* View */}
          <button
            onClick={() => onView(product)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
            View
          </button>

          {/* Edit */}
          <button
            onClick={() => onEdit(id)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="m16 4 4 4L8 20H4v-4L16 4Z" />
              <path d="m14 6 4 4" />
            </svg>
            Edit
          </button>

          {/* Quick Edit */}
          <button
            onClick={() => onQuickEdit(id)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
              <circle cx="9" cy="6" r="2" fill="currentColor" />
              <circle cx="15" cy="12" r="2" fill="currentColor" />
              <circle cx="8" cy="18" r="2" fill="currentColor" />
            </svg>
            Quick Edit
          </button>

          {/* Delete */}
          <button
            onClick={() => onDelete(product)}
            disabled={deleting}
            className="ml-auto inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-500 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-rose-900 dark:bg-rose-950/30 dark:text-rose-400 dark:hover:bg-rose-950"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 7h16M10 11v6m4-6v6M5 7l1 14h12l1-14M9 7V4h6v3" />
            </svg>
            {deleting ? "Deleting..." : "Delete"}
          </button>

        </div>
      </div>
    </div>
  );
}

export default ProductCard;
