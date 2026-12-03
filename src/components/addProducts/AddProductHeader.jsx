
import { useNavigate } from "react-router-dom";

export default function AddProductHeader() {
  const navigate = useNavigate();

  return (
    <header className="mb-8 rounded-[30px] bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-7 text-white shadow-2xl md:p-9">
      <button
        type="button"
        onClick={() => navigate("/dashboard/products")}
        className="mb-5 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm transition hover:bg-white/10"
      >
        ← Back to products
      </button>

      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.4em] text-cyan-400">
            CREATE PRODUCT
          </p>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            Launch a polished product entry
          </h1>

          <p className="mt-4 text-sm text-slate-300 md:text-base">
            Add products with validation, image previews, multi-upload support,
            and smooth UX.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-5 md:min-w-64">
          <p className="text-xs font-semibold tracking-[0.3em] text-cyan-300">
            READY
          </p>

          <p className="mt-2 text-sm text-slate-300">
            Create, validate, and save with one click.
          </p>
        </div>
      </div>
    </header>
  );
}
