
import { AlertCircle, RefreshCw } from "lucide-react";

export default function CartsError({ error, onRetry }) {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 p-6 dark:bg-slate-950">
      <div className="w-full max-w-lg rounded-[28px] border border-slate-200 bg-white p-8 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-500/10 dark:text-red-400">
          <AlertCircle size={32} />
        </div>

        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
          Failed to load carts
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
          {error}
        </p>

        <button
          type="button"
          onClick={onRetry}
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-6 py-3 font-semibold text-white transition hover:bg-cyan-600"
        >
          <RefreshCw size={17} />
          Try Again
        </button>
      </div>
    </div>
  );
}
