
import { ShoppingCart } from "lucide-react";

export default function CartsEmptyState() {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center rounded-[28px] border border-dashed border-slate-300 bg-white px-6 py-12 text-center dark:border-slate-700 dark:bg-slate-900">
      <div className="mb-5 rounded-3xl bg-cyan-50 p-5 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
        <ShoppingCart size={38} />
      </div>

      <h2 className="text-xl font-bold text-slate-900 dark:text-white">
        No carts found
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
        There are currently no customer carts to display. Carts will appear
        here when customers add products to their shopping carts.
      </p>
    </div>
  );
}
