
import { ShoppingBag, Package, User, Hash } from "lucide-react";

export default function CartCard({ cart }) {
  const products = cart.products || cart.items || [];

  const customer =
    cart.user?.name ||
    cart.user?.username ||
    cart.customer?.name ||
    cart.customerName ||
    "Unknown Customer";

  const cartId = cart._id || cart.id || "N/A";

  const total =
    cart.totalPrice ??
    cart.total ??
    cart.cartTotal ??
    0;

  return (
    <article className="overflow-hidden rounded-[26px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900">
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 dark:border-slate-800 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-cyan-50 p-3 text-cyan-600 dark:bg-cyan-500/10 dark:text-cyan-400">
            <ShoppingBag size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900 dark:text-white">
              Shopping Cart
            </h3>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Cart #{String(cartId).slice(-8)}
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full bg-cyan-50 px-4 py-2 text-xs font-bold text-cyan-700 dark:bg-cyan-500/10 dark:text-cyan-300">
          {products.length} Products
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2">
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
          <User size={19} className="text-cyan-500" />

          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Customer
            </p>

            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {customer}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800">
          <Hash size={19} className="text-cyan-500" />

          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Cart ID
            </p>

            <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
              {String(cartId).slice(-8)}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-100 p-6 dark:border-slate-800">
        <div className="mb-4 flex items-center justify-between">
          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-800 dark:text-slate-100">
            <Package size={18} className="text-cyan-500" />
            Cart Items
          </h4>

          <span className="text-xs text-slate-500 dark:text-slate-400">
            {products.length} items
          </span>
        </div>

        {products.length > 0 ? (
          <div className="space-y-3">
            {products.map((item, index) => {
              const product = item.product || item;

              const name =
                product.name ||
                product.title ||
                "Product";

              const quantity = item.quantity || 1;

              const price =
                product.price ??
                item.price ??
                0;

              const image =
                product.images?.[0]?.url ||
                product.images?.[0] ||
                product.image ||
                product.thumbnail;

              return (
                <div
                  key={product._id || item._id || index}
                  className="flex items-center gap-3 rounded-2xl border border-slate-100 p-3 dark:border-slate-700"
                >
                  {image ? (
                    <img
                      src={image}
                      alt={name}
                      className="h-14 w-14 rounded-xl bg-slate-100 object-cover dark:bg-slate-800"
                    />
                  ) : (
                    <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-slate-400 dark:bg-slate-800 dark:text-slate-500">
                      <Package size={22} />
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {name}
                    </p>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      Quantity: {quantity}
                    </p>
                  </div>

                  <p className="whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white">
                    ${Number(price).toFixed(2)}
                  </p>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="rounded-2xl bg-slate-50 p-4 text-center text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            No products in this cart.
          </p>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-6 py-5 dark:border-slate-800 dark:bg-slate-800/50">
        <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
          Cart Total
        </span>

        <span className="text-xl font-extrabold text-slate-900 dark:text-white">
          ${Number(total).toFixed(2)}
        </span>
      </div>
    </article>
  );
}
