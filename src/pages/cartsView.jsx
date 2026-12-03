
import { useEffect, useState } from "react";
import { getAllCarts } from "../api/order.api";

import LoadingSpinner from "../components/ui/LoadingSpinner";
import CartsHeader from "../components/carts/CartsHeader";
import CartsGrid from "../components/carts/CartsGrid";
import CartsPagination from "../components/carts/CartsPagination";
import CartsEmptyState from "../components/carts/CartsEmptyState";
import CartsError from "../components/carts/CartsError";

export default function CartsView() {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCarts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllCarts({ page, limit: 10 });
      const data = response.data;

      console.log("Carts API Response:", data);

      setCarts(data.carts || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("Failed to fetch carts:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load carts. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCarts();
  }, [page]);

  if (loading) {
    return (
      <div className="flex min-h-screen w-full flex-col items-center justify-center gap-5 bg-slate-50 dark:bg-slate-950">
        <LoadingSpinner size="lg" />
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Loading carts...
        </p>
      </div>
    );
  }

  if (error) {
    return <CartsError error={error} onRetry={fetchCarts} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white md:p-8">
      <CartsHeader total={carts.length} />

      {carts.length === 0 ? (
        <CartsEmptyState />
      ) : (
        <>
          <CartsGrid carts={carts} />

          <CartsPagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
