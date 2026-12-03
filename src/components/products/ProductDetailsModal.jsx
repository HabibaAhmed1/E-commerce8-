
function ProductDetailsModal({
  product,
  onClose,
  onEdit,
  getProductId,
  getProductName,
  getProductImage,
  getProductPrice,
  getProductStock,
  formatPrice,
}) {
  if (!product) return null;

  const id = getProductId(product);
  const name = getProductName(product);
  const image = getProductImage(product);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
            Product Details
          </h2>

          <button
            onClick={onClose}
            className="text-2xl text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            ×
          </button>
        </div>

        {image && (
          <img
            src={image}
            alt={name}
            className="mt-5 h-56 w-full rounded-2xl object-cover"
          />
        )}

        <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
          {name}
        </h3>

        <p className="mt-2 font-bold text-cyan-600 dark:text-cyan-400">
          {formatPrice(getProductPrice(product))}
        </p>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Stock: {getProductStock(product)}
        </p>

        <button
          onClick={() => onEdit(id)}
          className="mt-6 w-full rounded-xl bg-cyan-500 py-3 font-bold text-white transition hover:bg-cyan-600"
        >
          Edit Product
        </button>
      </div>
    </div>
  );
}

export default ProductDetailsModal;
