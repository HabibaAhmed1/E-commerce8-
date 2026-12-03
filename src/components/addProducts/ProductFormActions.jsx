
import { useNavigate } from "react-router-dom";

export default function ProductFormActions({ loading }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 dark:border-slate-700 sm:flex-row">
      <button
        type="button"
        onClick={() => navigate("/dashboard/products")}
        disabled={loading}
        className="rounded-2xl bg-slate-100 px-7 py-4 font-semibold text-slate-600 transition hover:bg-slate-200 disabled:opacity-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
      >
        Cancel
      </button>

      <button
        type="submit"
        disabled={loading}
        className="rounded-2xl bg-cyan-500 px-8 py-4 font-semibold text-white shadow-lg shadow-cyan-100 transition hover:bg-cyan-600 disabled:cursor-not-allowed disabled:opacity-60 dark:shadow-none"
      >
        {loading ? "Creating..." : "Create Product"}
      </button>
    </div>
  );
}
