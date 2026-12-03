
export default function OrdersHeader({ total }) {
  return (
    <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="mb-1 text-xs font-semibold tracking-[0.2em] text-slate-400">
          ADMIN · MANAGEMENT
        </p>

        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Orders
        </h1>
      </div>

      <div className="rounded-xl border border-slate-100 bg-white px-5 py-3 shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <span className="mr-2 text-2xl font-bold text-slate-900 dark:text-white">
          {total}
        </span>

        <span className="text-sm text-slate-400">
          total orders
        </span>
      </div>
    </div>
  );
}
