
import { ShoppingCart } from "lucide-react";

export default function CartsHeader({ total }) {
  return (
    <header className="mb-8 rounded-[30px] bg-gradient-to-br from-slate-950 via-slate-900 to-cyan-950 p-7 text-white shadow-2xl md:p-9">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold tracking-[0.4em] text-cyan-400">
            CUSTOMER CARTS
          </p>

          <h1 className="text-3xl font-extrabold md:text-4xl">
            Shopping Carts
          </h1>

          <p className="mt-4 text-sm text-slate-300 md:text-base">
            View and monitor customer shopping carts.
          </p>
        </div>

        <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-5 md:min-w-64">
          <div className="rounded-2xl bg-cyan-500/20 p-3 text-cyan-300">
            <ShoppingCart size={26} />
          </div>

          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-cyan-300">
              TOTAL CARTS
            </p>

            <p className="mt-1 text-2xl font-bold">{total}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
