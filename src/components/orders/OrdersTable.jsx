
import { useNavigate } from "react-router-dom";
import OrderStatusSelect from "./OrderStatusSelect";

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

export default function OrdersTable({
  orders,
  loading,
  updatingId,
  onStatusChange,
}) {
  const navigate = useNavigate();

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-400 dark:bg-slate-800">
            <tr>
              <th className="px-5 py-5">Order</th>
              <th className="px-5 py-5">Customer</th>
              <th className="px-5 py-5">Date</th>
              <th className="px-5 py-5">Status</th>
              <th className="px-5 py-5">Payment</th>
              <th className="px-5 py-5">Total</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {loading ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-5 py-16 text-center text-slate-400"
                >
                  Loading orders...
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td
                  colSpan="6"
                  className="px-5 py-16 text-center text-slate-400"
                >
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr
                  key={order._id}
                  className="transition hover:bg-slate-50 dark:hover:bg-slate-800/60"
                >
                  {/* Order ID */}
                  <td className="px-5 py-5">
                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/dashboard/orders/${order._id}`)
                      }
                      className="font-mono text-xs font-bold text-slate-600 transition hover:text-cyan-600 dark:text-slate-300 dark:hover:text-cyan-400"
                    >
                      #{order._id.slice(-8).toUpperCase()}
                    </button>
                  </td>

                  {/* Customer */}
                  <td className="px-5 py-5">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                        {getCustomerName(order.user)
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                          {getCustomerName(order.user)}
                        </p>

                        <p className="text-xs text-slate-400">
                          {getCustomerEmail(order.user)}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="whitespace-nowrap px-5 py-5 text-sm text-slate-400">
                    {formatDate(order.createdAt)}
                  </td>

                  {/* Status */}
                  <td className="px-5 py-5">
                    <OrderStatusSelect
                      status={order.status}
                      disabled={updatingId === order._id}
                      onChange={(newStatus) =>
                        onStatusChange(order._id, newStatus)
                      }
                    />
                  </td>

                  {/* Payment */}
                  <td className="px-5 py-5">
                    <div>
                      <span className="inline-block rounded-md bg-amber-100 px-2 py-1 text-[11px] font-semibold uppercase text-amber-700 dark:bg-amber-950/50 dark:text-amber-400">
                        {order.paymentStatus || "Unknown"}
                      </span>

                      <p className="mt-1 text-xs capitalize text-slate-400">
                        {order.paymentMethod || "-"}
                      </p>
                    </div>
                  </td>

                  {/* Total */}
                  <td className="whitespace-nowrap px-5 py-5 text-sm font-bold text-slate-900 dark:text-white">
                    {formatPrice(order.totalPrice)}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
