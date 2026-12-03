
import { useNavigate } from "react-router-dom";

function ProductsHeader() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 rounded-[28px] border border-cyan-100 bg-gradient-to-r from-white via-cyan-50 to-cyan-100/80 px-8 py-8 shadow-sm dark:border-cyan-900/40 dark:from-slate-900 dark:via-slate-900 dark:to-cyan-950/50">
      <div className="flex items-center gap-5">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-cyan-200 bg-cyan-100 text-cyan-600 dark:border-cyan-800 dark:bg-cyan-950 dark:text-cyan-400">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-8 w-8"
          >
            <path d="M3 8.5 5.5 3h13L21 8.5V20H3V8.5Z" />
            <path d="M3 8.5h18M8 3l1 5.5m7-5.5-1 5.5" />
          </svg>
        </div>

        <div>
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.45em] text-cyan-600 dark:text-cyan-400">
            Product Dashboard
          </p>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Products
          </h1>
        </div>
      </div>

      <button
        onClick={() => navigate("/dashboard/products/new")}
        className="flex items-center justify-center gap-3 rounded-2xl bg-cyan-500 px-7 py-4 font-bold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5 hover:bg-cyan-600"
      >
        <span className="text-2xl font-light">+</span>
        Add Product
      </button>
    </div>
  );
}

export default ProductsHeader;
