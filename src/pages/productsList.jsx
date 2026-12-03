
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { getAllProducts, deleteProduct } from "../api/products.api";

import LoadingSpinner from "../components/ui/LoadingSpinner";

import ProductsHeader from "../components/products/ProductsHeader";
import ProductsStats from "../components/products/ProductsStats";
import ProductsFilters from "../components/products/ProductsFilters";
import ProductsGrid from "../components/products/ProductsGrid";
import ProductDetailsModal from "../components/products/ProductDetailsModal";

// Extract products from API response
function extractProducts(response) {
  const data = response?.data;

  const result =
    data?.data?.products ||
    data?.products ||
    data?.data ||
    data;

  if (Array.isArray(result)) return result;

  return result?.products || [];
}

// Product helpers
const getProductId = (product) =>
  product?._id || product?.id;

const getProductName = (product) =>
  product?.name || product?.title || "Unnamed Product";

const getProductImage = (product) => {
  if (typeof product?.image === "string") {
    return product.image;
  }

  return (
    product?.image?.url ||
    product?.images?.[0]?.url ||
    product?.images?.[0] ||
    ""
  );
};

const getProductPrice = (product) =>
  Number(product?.discountPrice || product?.price || 0);

const getProductStock = (product) =>
  Number(product?.stock ?? product?.quantity ?? 0);

const getProductFeatured = (product) =>
  Boolean(product?.featured || product?.isFeatured);

const getProductCategory = (product) =>
  typeof product?.category === "object"
    ? product.category?.name
    : product?.category;

const formatPrice = (price) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
  }).format(Number(price) || 0);

function ProductsList() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [categoryFilter, setCategoryFilter] = useState("all");
  const [stockFilter, setStockFilter] = useState("all");

  const [showFilters, setShowFilters] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllProducts();
      const extracted = extractProducts(response);

      setProducts(extracted);
    } catch (err) {
      console.error("Failed to fetch products:", err);
      setError("Failed to load products.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Categories
  const categories = useMemo(() => {
    return [
      ...new Set(
        products
          .map(getProductCategory)
          .filter(Boolean)
      ),
    ];
  }, [products]);

  // Statistics
  const stats = useMemo(() => {
    return {
      total: products.length,

      featured: products.filter(getProductFeatured).length,

      inStock: products.filter(
        (product) => getProductStock(product) > 0
      ).length,

      outOfStock: products.filter(
        (product) => getProductStock(product) <= 0
      ).length,
    };
  }, [products]);

  // Filtering
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const name = getProductName(product).toLowerCase();

      const category = getProductCategory(product);
      const stock = getProductStock(product);

      const matchesSearch = name.includes(
        appliedSearch.toLowerCase()
      );

      const matchesCategory =
        categoryFilter === "all" ||
        category === categoryFilter;

      const matchesStock =
        stockFilter === "all" ||
        (stockFilter === "in-stock" && stock > 0) ||
        (stockFilter === "low-stock" && stock > 0 && stock <= 5) ||
        (stockFilter === "out-of-stock" && stock <= 0);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock
      );
    });
  }, [
    products,
    appliedSearch,
    categoryFilter,
    stockFilter,
  ]);

  // Search
  const handleSearch = () => {
    setAppliedSearch(search.trim());
  };

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setAppliedSearch("");
    setCategoryFilter("all");
    setStockFilter("all");
  };

  // Navigation
  const handleEdit = (id) => {
    navigate(`/dashboard/products/${id}/edit`);
  };

  const handleQuickEdit = (id) => {
    navigate(`/dashboard/products/${id}/edit`, {
      state: { quickEdit: true },
    });
  };

  // Delete
  const handleDelete = async (product) => {
    const id = getProductId(product);

    const confirmed = window.confirm(
      `Are you sure you want to delete "${getProductName(product)}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      await deleteProduct(id);

      setProducts((previous) =>
        previous.filter(
          (item) => getProductId(item) !== id
        )
      );

      if (getProductId(selectedProduct) === id) {
        setSelectedProduct(null);
      }

      toast.success("Product deleted successfully");
    } catch (err) {
      console.error("Failed to delete product:", err);
      toast.error("Failed to delete product");
    } finally {
      setDeletingId(null);
    }
  };

  // Loading
  if (loading) {
    return <LoadingSpinner size="lg" />;
  }

  // Error
  if (error) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
        <p className="text-slate-700 dark:text-slate-200">
          {error}
        </p>

        <button
          onClick={fetchProducts}
          className="mt-4 rounded-xl bg-cyan-500 px-6 py-2.5 font-semibold text-white hover:bg-cyan-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-full bg-slate-50 p-4 sm:p-6 lg:p-8 dark:bg-slate-950">
      <div className="mx-auto max-w-[1500px] space-y-8">

        <ProductsHeader />

        <ProductsStats stats={stats} />

        <ProductsFilters
          search={search}
          onSearchChange={setSearch}
          onSearch={handleSearch}
          categoryFilter={categoryFilter}
          onCategoryChange={setCategoryFilter}
          stockFilter={stockFilter}
          onStockChange={setStockFilter}
          categories={categories}
          onReset={resetFilters}
          showFilters={showFilters}
          onToggleFilters={() =>
            setShowFilters((previous) => !previous)
          }
        />

        <ProductsGrid
          products={filteredProducts}
          onView={setSelectedProduct}
          onEdit={handleEdit}
          onQuickEdit={handleQuickEdit}
          onDelete={handleDelete}
          deletingId={deletingId}
          getProductId={getProductId}
          getProductName={getProductName}
          getProductImage={getProductImage}
          getProductPrice={getProductPrice}
          getProductStock={getProductStock}
          getProductFeatured={getProductFeatured}
          formatPrice={formatPrice}
        />

        <ProductDetailsModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onEdit={handleEdit}
          getProductId={getProductId}
          getProductName={getProductName}
          getProductImage={getProductImage}
          getProductPrice={getProductPrice}
          getProductStock={getProductStock}
          formatPrice={formatPrice}
        />

      </div>
    </div>
  );
}

export default ProductsList;
