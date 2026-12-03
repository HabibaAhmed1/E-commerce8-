
export default function OrdersPagination({
  currentPage,
  totalPages,
  loading,
  onChangePage,
}) {
  const pages = Array.from(
    { length: Math.min(totalPages, 5) },
    (_, index) => {
      if (totalPages <= 5) {
        return index + 1;
      }

      if (currentPage <= 3) {
        return index + 1;
      }

      if (currentPage >= totalPages - 2) {
        return totalPages - 4 + index;
      }

      return currentPage - 2 + index;
    }
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-4 dark:border-slate-800">
      <p className="text-sm text-slate-400">
        Page{" "}
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          {currentPage}
        </span>{" "}
        of{" "}
        <span className="font-semibold text-slate-700 dark:text-slate-200">
          {totalPages}
        </span>
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChangePage(currentPage - 1)}
          disabled={currentPage === 1 || loading}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          ‹
        </button>

        {pages.map((page) => (
          <button
            type="button"
            key={page}
            onClick={() => onChangePage(page)}
            disabled={loading}
            className={`h-9 min-w-9 rounded-lg border px-3 text-sm transition ${
              currentPage === page
                ? "border-slate-900 bg-slate-900 text-white dark:border-cyan-500 dark:bg-cyan-600"
                : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            }`}
          >
            {page}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onChangePage(currentPage + 1)}
          disabled={currentPage === totalPages || loading}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          ›
        </button>
      </div>
    </div>
  );
}
