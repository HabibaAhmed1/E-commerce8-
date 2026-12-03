
const cards = [
  {
    key: "total",
    label: "Total",
    icon: "▣",
    iconStyle: "bg-cyan-100 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-400",
  },
  {
    key: "featured",
    label: "Featured",
    icon: "☆",
    iconStyle: "bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400",
  },
  {
    key: "inStock",
    label: "In Stock",
    icon: "↗",
    iconStyle: "bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-400",
  },
  {
    key: "outOfStock",
    label: "Out of Stock",
    icon: "♧",
    iconStyle: "bg-rose-100 text-rose-500 dark:bg-rose-950 dark:text-rose-400",
  },
];

function ProductsStats({ stats }) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <div
          key={card.key}
          className="rounded-[22px] border border-slate-200 bg-white px-5 py-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-700 dark:bg-slate-900"
        >
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl border border-current/10 text-2xl ${card.iconStyle}`}>
            {card.icon}
          </div>

          <p className="mt-4 text-2xl font-extrabold text-slate-900 dark:text-white">
            {stats[card.key]}
          </p>

          <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
            {card.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default ProductsStats;
