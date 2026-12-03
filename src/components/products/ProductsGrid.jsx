
import ProductCard from "./ProductCard";

function ProductsGrid(props) {
  const { products } = props;

  if (!products.length) {
    return (
      <div className="rounded-[24px] border border-slate-200 bg-white py-16 text-center dark:border-slate-700 dark:bg-slate-900">
        <div className="text-5xl">📦</div>
        <h3 className="mt-4 text-lg font-bold text-slate-800 dark:text-white">
          No products found
        </h3>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="grid w-full grid-cols-1 items-start gap-6 md:grid-cols-2">
      {products.map((product) => (
        <ProductCard
          key={props.getProductId(product)}
          product={product}
          {...props}
        />
      ))}
    </div>
  );
}

export default ProductsGrid;
