import { useCart } from "../../context/CartContext";

export function CartButton() {
  const { itemCount, openCart } = useCart();

  return (
    <button
      type="button"
      onClick={openCart}
      className="fixed right-5 top-5 z-40 flex h-12 items-center gap-3 rounded-full border border-white/15 bg-[#0a0c0d]/80 px-4 text-sm font-semibold text-stone-50 shadow-2xl shadow-black/30 backdrop-blur-xl transition hover:bg-[#111816] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b]"
      aria-label={`Open cart with ${itemCount} items`}
    >
      <span>Cart</span>
      <span className="grid h-6 min-w-6 place-items-center rounded-full bg-[#b7c99b] px-2 text-xs text-stone-950">
        {itemCount}
      </span>
    </button>
  );
}
