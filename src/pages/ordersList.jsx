
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  getAllOrders,
  updateOrderStatus,
} from "../api/order.api";

const STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

const statusStyles = {
  pending: "bg-amber-50 text-amber-600 border-amber-100",
  confirmed: "bg-sky-50 text-sky-600 border-sky-100",
  processing: "bg-violet-50 text-violet-600 border-violet-100",
  shipped: "bg-cyan-50 text-cyan-600 border-cyan-100",
  delivered: "bg-emerald-50 text-emerald-600 border-emerald-100",
  cancelled: "bg-rose-50 text-rose-600 border-rose-100",
  returned: "bg-gray-100 text-gray-600 border-gray-200",
};

function formatDate(date) {
  if (!date) return "-";

  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatPrice(price) {
  return `${Number(price || 0).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} EGP`;
}

function getCustomerName(user) {
  if (!user) return "Unknown customer";
  if (typeof user === "string") return "Customer";
  return user.username || user.name || user.email || "Customer";
}

function getCustomerEmail(user) {
  if (!user || typeof user === "string") return "";
  return user.email || "";
}

export default function OrdersList() {
  const navigate = useNavigate();

  const [orders, setOrders] = useState([]);
  const [total, setTotal] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [status, setStatus] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const limit = 15;

  const fetchOrders = async () => {
    try {
      setLoading(true);

      const params = {
        page: currentPage,
        limit,
        sortBy: "createdAt",
        sortDir: "desc",
      };

      if (status) params.status = status;
      if (paymentStatus) params.paymentStatus = paymentStatus;

      const response = await getAllOrders(params);
      const data = response.data;

      setOrders(data.orders || []);
      setTotal(data.total || 0);
      setCurrentPage(data.currentPage || currentPage);
      setTotalPages(data.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch orders:", error);
      toast.error(
        error.response?.data?.message || "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentPage, status, paymentStatus]);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);

      await updateOrderStatus(orderId, {
        status: newStatus,
      });

      toast.success("Order status updated successfully");
      await fetchOrders();
    } catch (error) {
      console.error("Failed to update order:", error);
      toast.error(
        error.response?.data?.message || "Could not update order status"
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const customerName = getCustomerName(order.user).toLowerCase();
    const orderId = order._id?.toLowerCase() || "";
    const searchValue = search.toLowerCase();

    const matchesSearch =
      orderId.includes(searchValue) ||
      customerName.includes(searchValue);

    const matchesMethod =
      !paymentMethod ||
      order.paymentMethod?.toLowerCase() === paymentMethod;

    return matchesSearch && matchesMethod;
  });

  const changePage = (page) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">
      {/* Header */}
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-semibold tracking-[0.2em] text-slate-400">
            ADMIN · MANAGEMENT
          </p>
          <h1 className="text-3xl font-bold text-slate-900">
            Orders
          </h1>
        </div>

        <div className="rounded-xl bg-white px-5 py-3 shadow-sm">
          <span className="mr-2 text-2xl font-bold text-slate-900">
            {total}
          </span>
          <span className="text-sm text-slate-400">
            total orders
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="mb-6 flex flex-col gap-3 lg:flex-row">
        <input
          type="text"
          placeholder="Search ID, customer..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-400"
        />

        <select
          value={status}
          onChange={(e) => {
            setStatus(e.target.value);
            setCurrentPage(1);
          }}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none"
        >
          <option value="">All statuses</option>
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {item.charAt(0).toUpperCase() + item.slice(1)}
            </option>
          ))}
        </select>

        <select
          value={paymentStatus}
          onChange={(e) => {
            setPaymentStatus(e.target.value);
            setCurrentPage(1);
          }}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none"
        >
          <option value="">All payments</option>
          <option value="pending">Pending</option>
          <option value="paid">Paid</option>
          <option value="failed">Failed</option>
          <option value="refunded">Refunded</option>
        </select>

        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none"
        >
          <option value="">All methods</option>
          <option value="cash">Cash</option>
          <option value="card">Card</option>
        </select>
      </div>

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400">
              <tr>
                <th className="px-5 py-5">Order</th>
                <th className="px-5 py-5">Customer</th>
                <th className="px-5 py-5">Date</th>
                <th className="px-5 py-5">Status</th>
                <th className="px-5 py-5">Payment</th>
                <th className="px-5 py-5">Total</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan="6" className="px-5 py-16 text-center text-slate-400">
                    Loading orders...
                  </td>
                </tr>
              ) : filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-5 py-16 text-center text-slate-400">
                    No orders found.
                  </td>
                </tr>
              ) : (
                filteredOrders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-slate-50"
                  >
                    <td className="px-5 py-5">
                      <button
                        onClick={() =>
                          navigate(`/dashboard/orders/${order._id}`)
                        }
                        className="font-mono text-xs font-bold text-slate-600 hover:text-cyan-600"
                      >
                        #{order._id.slice(-8).toUpperCase()}
                      </button>
                    </td>

                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-500">
                          {getCustomerName(order.user).charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-slate-800">
                            {getCustomerName(order.user)}
                          </p>
                          <p className="text-xs text-slate-400">
                            {getCustomerEmail(order.user)}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-5 text-sm text-slate-400">
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="px-5 py-5">
                      <select
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className={`rounded-full border px-3 py-1.5 text-xs font-semibold outline-none disabled:opacity-50 ${
                          statusStyles[order.status] || statusStyles.returned
                        }`}
                      >
                        {STATUSES.map((item) => (
                          <option key={item} value={item}>
                            {item.charAt(0).toUpperCase() + item.slice(1)}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="px-5 py-5">
                      <div>
                        <span className="inline-block rounded-md bg-amber-100 px-2 py-1 text-[11px] font-semibold uppercase text-amber-700">
                          {order.paymentStatus || "Unknown"}
                        </span>
                        <p className="mt-1 text-xs capitalize text-slate-400">
                          {order.paymentMethod || "-"}
                        </p>
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-5 py-5 text-sm font-bold text-slate-900">
                      {formatPrice(order.totalPrice)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4">
          <p className="text-sm text-slate-400">
            Page <span className="font-semibold text-slate-700">{currentPage}</span>{" "}
            of <span className="font-semibold text-slate-700">{totalPages}</span>
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1 || loading}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              ‹
            </button>

            {Array.from(
              { length: Math.min(totalPages, 5) },
              (_, index) => {
                let page;

                if (totalPages <= 5) {
                  page = index + 1;
                } else if (currentPage <= 3) {
                  page = index + 1;
                } else if (currentPage >= totalPages - 2) {
                  page = totalPages - 4 + index;
                } else {
                  page = currentPage - 2 + index;
                }

                return (
                  <button
                    key={page}
                    onClick={() => changePage(page)}
                    disabled={loading}
                    className={`h-9 min-w-9 rounded-lg border px-3 text-sm ${
                      currentPage === page
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {page}
                  </button>
                );
              }
            )}

            <button
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages || loading}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
