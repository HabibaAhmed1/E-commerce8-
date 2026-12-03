
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  getAllProducts,
  deleteProduct,
} from "../api/products.api";
import { toast } from "react-toastify";
import LoadingSpinner from "../components/ui/LoadingSpinner";

// Extract Products from API Response
const extractProducts = (data) => {
  if (Array.isArray(data?.products)) return data.products;
  if (Array.isArray(data?.data?.products)) return data.data.products;
  if (Array.isArray(data)) return data;
  return [];
};

const getProductId = (product) => product._id;

const getProductName = (product) =>
  product.name || "Unnamed Product";

const getProductImage = (product) =>
  product.images?.[0]?.url || "";

const getProductPrice = (product) =>
  Number(product.discountPrice || product.price || 0);

const getProductStock = (product) =>
  Number(product.stock || 0);

const isFeatured = (product) =>
  Boolean(product.featured);

function ProductsList() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [stockFilter, setStockFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllProducts();

      console.log("Products API Response:", response.data);

      const productsData = extractProducts(response.data);

      setProducts(productsData);
    } catch (err) {
      console.error("Failed to fetch products:", err);

      setError(
        err.response?.data?.message ||
          err.message ||
          "Something went wrong while loading products."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Get Unique Categories
  const categories = useMemo(() => {
    return [
      ...new Set(
        products
          .map((product) =>
            typeof product.category === "object"
              ? product.category?.name
              : product.category
          )
          .filter(Boolean)
      ),
    ];
  }, [products]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: products.length,

      featured: products.filter(isFeatured).length,

      inStock: products.filter(
        (product) => getProductStock(product) > 0
      ).length,

      outOfStock: products.filter(
        (product) => getProductStock(product) <= 0
      ).length,
    };
  }, [products]);

  // Search and Filter Products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const name = getProductName(product).toLowerCase();

      const category =
        typeof product.category === "object"
          ? product.category?.name || ""
          : product.category || "";

      const tags = Array.isArray(product.tags)
        ? product.tags.join(" ")
        : "";

      const matchesSearch =
        name.includes(search.toLowerCase()) ||
        category.toLowerCase().includes(search.toLowerCase()) ||
        tags.toLowerCase().includes(search.toLowerCase());

      const stock = getProductStock(product);

      const matchesStock =
        stockFilter === "all" ||
        (stockFilter === "in" && stock > 0) ||
        (stockFilter === "out" && stock <= 0);

      const matchesCategory =
        categoryFilter === "all" ||
        category === categoryFilter;

      return (
        matchesSearch &&
        matchesStock &&
        matchesCategory
      );
    });
  }, [products, search, stockFilter, categoryFilter]);

  // Delete Product
  const handleDelete = async (product) => {
    const id = getProductId(product);

    if (!id) {
      toast.error("Product ID is missing.");
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${getProductName(product)}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await deleteProduct(id);

      setProducts((prev) =>
        prev.filter(
          (item) => getProductId(item) !== id
        )
      );

      toast.success("Product deleted successfully.");
    } catch (err) {
      console.error("Delete product error:", err);

      toast.error(
        err.response?.data?.message ||
          "Failed to delete product."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Format Price
  const formatPrice = (price) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);

  // Statistics Card
  const StatCard = ({ icon, label, value, color }) => (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div
        className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl text-xl ${color}`}
      >
        {icon}
      </div>

      <p className="text-2xl font-bold text-slate-900">
        {value}
      </p>

      <p className="mt-1 text-sm text-slate-500">
        {label}
      </p>
    </div>
  );

  // Full Page Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-5">
        <LoadingSpinner size="lg" />

        <p className="text-sm font-medium text-slate-500">
          Loading products...
        </p>
      </div>
    );
  }

  // Full Page Error
  if (error) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6">
        <div className="w-full max-w-lg rounded-3xl border border-red-200 bg-white p-8 text-center shadow-lg">
          <h2 className="mb-2 text-lg font-bold text-slate-800">
            Couldn't load products
          </h2>

          <p className="text-sm text-red-600">
            {error}
          </p>

          <button
            onClick={fetchProducts}
            className="mt-4 rounded-xl bg-cyan-500 px-5 py-2 font-semibold text-white hover:bg-cyan-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-6 lg:p-8">

      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-5 rounded-[28px] border border-cyan-100 bg-gradient-to-r from-slate-50 to-cyan-100/70 p-6 md:flex-row md:items-center md:p-8">
        <div className="flex items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-200 bg-cyan-100 text-3xl text-cyan-600">
            ♧
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-600">
              Product Dashboard
            </p>

            <h1 className="mt-1 text-3xl font-extrabold text-slate-900 md:text-4xl">
              Products
            </h1>
          </div>
        </div>

        <button
          onClick={() => navigate("/dashboard/products/new")}
          className="rounded-2xl bg-cyan-500 px-6 py-4 font-semibold text-white shadow-md transition hover:bg-cyan-600"
        >
          + Add Product
        </button>
      </div>

      {/* Statistics */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="▣"
          label="Total Products"
          value={stats.total}
          color="bg-cyan-100 text-cyan-600"
        />

        <StatCard
          icon="☆"
          label="Featured"
          value={stats.featured}
          color="bg-amber-100 text-amber-600"
        />

        <StatCard
          icon="↗"
          label="In Stock"
          value={stats.inStock}
          color="bg-emerald-100 text-emerald-600"
        />

        <StatCard
          icon="◇"
          label="Out of Stock"
          value={stats.outOfStock}
          color="bg-rose-100 text-rose-600"
        />
      </div>

      {/* Search and Filters */}
      <div className="mb-8 flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-cyan-400"
        >
          <option value="all">All Categories</option>

          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-slate-700 outline-none focus:border-cyan-400"
        >
          <option value="all">All Stock</option>
          <option value="in">In Stock</option>
          <option value="out">Out of Stock</option>
        </select>

        <button
          onClick={() => {
            setSearch("");
            setCategoryFilter("all");
            setStockFilter("all");
          }}
          className="rounded-xl border border-slate-200 px-5 py-3 font-medium text-slate-600 transition hover:bg-slate-50"
        >
          Reset Filters
        </button>
      </div>

      {/* Products Grid */}
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">
          All Products
        </h2>

        <p className="text-sm text-slate-500">
          {filteredProducts.length} products found
        </p>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-lg font-semibold text-slate-700">
            No products found
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          {filteredProducts.map((product) => {
            const id = getProductId(product);
            const image = getProductImage(product);
            const stock = getProductStock(product);

            const category =
              typeof product.category === "object"
                ? product.category?.name
                : product.category;

            return (
              <article
                key={id}
                className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                {/* Product Image */}
                <div className="relative h-60 bg-slate-100">
                  {image ? (
                    <img
                      src={image}
                      alt={getProductName(product)}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-5xl text-slate-300">
                      ▣
                    </div>
                  )}

                  {isFeatured(product) && (
                    <span className="absolute left-4 top-4 rounded-full bg-amber-400 px-3 py-1.5 text-xs font-bold text-slate-900 shadow">
                      ☆ Featured
                    </span>
                  )}

                  <span
                    className={`absolute bottom-4 right-4 rounded-full px-3 py-2 text-xs font-bold ${
                      stock > 0
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-rose-100 text-rose-600"
                    }`}
                  >
                    {stock > 0
                      ? `${stock} in stock`
                      : "Out of Stock"}
                  </span>
                </div>

                {/* Product Information */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-900">
                    {getProductName(product)}
                  </h3>

                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-slate-400">
                    {category || "Uncategorized"}
                    {product.brand
                      ? ` · ${product.brand}`
                      : ""}
                  </p>

                  <p className="mt-4 line-clamp-2 min-h-10 text-sm leading-6 text-slate-500">
                    {product.description ||
                      "No description available."}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <span className="text-3xl font-extrabold text-slate-900">
                      {formatPrice(getProductPrice(product))}
                    </span>

                    {product.originalPrice &&
                      Number(product.originalPrice) >
                        getProductPrice(product) && (
                        <span className="text-sm font-semibold text-emerald-600">
                          {formatPrice(
                            Number(product.originalPrice) -
                              getProductPrice(product)
                          )}{" "}
                          off
                        </span>
                      )}
                  </div>

                  {/* Tags */}
                  {Array.isArray(product.tags) &&
                    product.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {product.tags.map((tag, index) => (
                          <span
                            key={`${tag}-${index}`}
                            className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-500"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                  {/* Actions */}
                  <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      ◉ View
                    </button>

                    <button
                      onClick={() =>
                        navigate(`/dashboard/products/${id}/edit`)
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      ✎ Edit
                    </button>

                    <button
                      onClick={() =>
                        navigate(`/dashboard/products/${id}/edit`, {
                          state: { quickEdit: true },
                        })
                      }
                      className="rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                    >
                      ☷ Quick Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product)}
                      disabled={deletingId === id}
                      className="ml-auto rounded-xl border border-rose-200 px-3 py-2 text-sm text-rose-500 hover:bg-rose-50 disabled:opacity-50"
                    >
                      {deletingId === id
                        ? "Deleting..."
                        : "♲ Delete"}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* View Product Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Product Details
              </h2>

              <button
                onClick={() => setSelectedProduct(null)}
                className="rounded-lg px-3 py-1 text-xl text-slate-400 hover:bg-slate-100"
              >
                ×
              </button>
            </div>

            {getProductImage(selectedProduct) && (
              <img
                src={getProductImage(selectedProduct)}
                alt={getProductName(selectedProduct)}
                className="mb-5 h-56 w-full rounded-2xl object-cover"
              />
            )}

            <h3 className="text-xl font-bold">
              {getProductName(selectedProduct)}
            </h3>

            <p className="mt-2 text-slate-500">
              {selectedProduct.description ||
                "No description available."}
            </p>

            <p className="mt-4 font-bold text-cyan-600">
              {formatPrice(getProductPrice(selectedProduct))}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Stock: {getProductStock(selectedProduct)}
            </p>

            <button
              onClick={() => {
                const id = getProductId(selectedProduct);
                setSelectedProduct(null);
                navigate(`/dashboard/products/${id}/edit`);
              }}
              className="mt-6 w-full rounded-xl bg-cyan-500 p-3 font-semibold text-white hover:bg-cyan-600"
            >
              Edit Product
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductsList;
