
import { useEffect, useState } from "react";
import { getAllCarts } from "../api/order.api";
import LoadingSpinner from "../components/ui/LoadingSpinner";

function CartsView() {
  const [carts, setCarts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCarts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getAllCarts({
        page,
        limit: 10,
      });

      const data = response.data;

      console.log("Carts API Response:", data);

      setCarts(data.carts || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      console.error("Failed to fetch carts:", err);
      console.log("Status:", err.response?.status);
      console.log("Response:", err.response?.data);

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

  // Full Page Loading
  if (loading) {
    return (
      <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-5">
        <LoadingSpinner size="lg" />

        <p className="text-sm font-medium text-slate-500">
          Loading carts...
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
            Couldn't load carts
          </h2>

          <p className="text-sm text-red-600">
            {error}
          </p>

          <button
            onClick={fetchCarts}
            className="mt-4 rounded-xl bg-cyan-500 px-5 py-2 font-semibold text-white transition hover:bg-cyan-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-8">

      {/* Header */}
      <div className="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-lg">
        <p className="mb-2 text-sm tracking-[0.3em] text-cyan-500">
          CARTS
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Cart overview
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              All active carts returned from the API are rendered
              here with their latest item details.
            </p>
          </div>

          <div className="rounded-2xl bg-cyan-50 px-5 py-3">
            <p className="text-sm text-cyan-700">
              Active Carts
            </p>

            <p className="text-2xl font-bold text-slate-900">
              {carts.length}
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {carts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-100 p-8 text-center text-slate-500">
          No carts returned from the API.
        </div>
      ) : (
        <>
          {/* Carts List */}
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {carts.map((cart) => (
              <div
                key={cart._id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
              >
                {/* Customer */}
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400">
                      Customer
                    </p>

                    <h2 className="mt-1 font-bold text-slate-900">
                      {cart.user?.username || "Unknown User"}
                    </h2>

                    <p className="text-sm text-slate-500">
                      {cart.user?.email || "No email"}
                    </p>
                  </div>

                  <div className="rounded-xl bg-cyan-50 px-4 py-2 text-cyan-700">
                    {cart.itemCount || 0} Items
                  </div>
                </div>

                {/* Products */}
                <div className="my-5 space-y-4">
                  {cart.items?.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center gap-4"
                    >
                      <img
                        src={
                          item.image ||
                          "https://placehold.co/80"
                        }
                        alt={item.name || "Product"}
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src =
                            "https://placehold.co/80";
                        }}
                        className="h-16 w-16 rounded-xl border border-slate-200 object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-semibold text-slate-800">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                      <p className="font-semibold text-slate-900">
                        {Number(
                          item.price || 0
                        ).toLocaleString()}{" "}
                        EGP
                      </p>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                  <span className="text-sm text-slate-500">
                    Cart Subtotal
                  </span>

                  <span className="text-xl font-bold text-cyan-600">
                    {Number(
                      cart.subtotal || 0
                    ).toLocaleString()}{" "}
                    EGP
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-sm">
            <p className="text-sm text-slate-500">
              Page {page} of {totalPages}
            </p>

            <div className="flex gap-2">
              <button
                disabled={page === 1}
                onClick={() =>
                  setPage((prev) => prev - 1)
                }
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Previous
              </button>

              <button
                disabled={page >= totalPages}
                onClick={() =>
                  setPage((prev) => prev + 1)
                }
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default CartsView;
