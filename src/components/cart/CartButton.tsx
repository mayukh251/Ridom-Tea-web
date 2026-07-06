import { useCart } from "../../context/CartContext";

export function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className="fixed right-3 top-3 z-40 flex h-11 items-center gap-2 rounded-full border border-white/15 bg-[#0a0c0d]/85 px-3 text-sm font-semibold text-stone-50 shadow-2xl shadow-black/30 backdrop-blur-xl transition hover:bg-[#111816] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b] md:right-5 md:top-5 md:h-12 md:gap-3 md:px-4"
      aria-label={`Open cart with ${itemCount} items`}
    >
      <span>Cart</span>
      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#b7c99b] px-2 text-xs text-stone-950">
        {itemCount}
      </span>
    </button>
  );
}
