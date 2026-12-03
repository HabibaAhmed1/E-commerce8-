
import CartCard from "./CartCard";

export default function CartsGrid({ carts }) {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      {carts.map((cart, index) => (
        <CartCard
          key={cart._id || cart.id || index}
          cart={cart}
        />
      ))}
    </div>
  );
}
