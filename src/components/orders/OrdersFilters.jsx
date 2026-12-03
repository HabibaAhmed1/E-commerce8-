
const STATUSES = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

const selectClass =
  "rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200";

export default function OrdersFilters({
  search,
  setSearch,
  status,
  setStatus,
  paymentStatus,
  setPaymentStatus,
  paymentMethod,
  setPaymentMethod,
  onFilterChange,
}) {
  return (
    <div className="mb-6 flex flex-col gap-3 lg:flex-row">
      <input
        type="text"
        placeholder="Search ID, customer..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500"
      />

      <select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          onFilterChange();
        }}
        className={selectClass}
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
          onFilterChange();
        }}
        className={selectClass}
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
        className={selectClass}
      >
        <option value="">All methods</option>
        <option value="cash">Cash</option>
        <option value="card">Card</option>
      </select>
    </div>
  );
}
