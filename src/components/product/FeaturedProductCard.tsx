import type { CSSProperties } from "react";
import type { Product } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { useMouseParallax } from "../../hooks/useMouseParallax";

type FeaturedProductCardProps = {
  product: Product;
};

export function FeaturedProductCard({ product }: FeaturedProductCardProps) {
  const { addItem } = useCart();
  const { elementRef, onPointerLeave, onPointerMove } =
    useMouseParallax(18);

  return (
    <article
      ref={elementRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="group relative min-h-[28rem] overflow-hidden rounded-[1.5rem] border border-white/10 bg-stone-950/70 shadow-2xl shadow-black/30 transition-transform duration-300 ease-out [transform:translate3d(var(--parallax-x,0),var(--parallax-y,0),0)] hover:border-[var(--product-accent)] hover:shadow-[0_30px_110px_color-mix(in_srgb,var(--product-accent)_28%,transparent)] md:min-h-[32rem] md:rounded-[1.75rem]"
      style={{ "--product-accent": product.themeColor } as CSSProperties}
    >
      <img
        src={product.image}
        alt={product.name}
        className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-95"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,var(--product-accent),transparent_34%),linear-gradient(180deg,rgba(10,12,13,0.12),rgba(10,12,13,0.92))] opacity-80" />

      <div className="relative flex h-full min-h-[28rem] flex-col justify-end p-5 md:min-h-[32rem] md:p-8">
        <p className="mb-3 text-xs uppercase tracking-[0.28em] text-stone-200/75">
          {product.category}
        </p>
        <h3 className="text-3xl font-semibold text-stone-50">{product.name}</h3>
        <p className="mt-4 max-w-sm text-sm leading-6 text-stone-300">
          {product.description}
        </p>
        <p className="mt-3 text-sm font-medium text-stone-100">
          {product.vibe}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {product.tastingNotes.map((note) => (
            <span
              key={note}
              className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-stone-950 backdrop-blur"
              style={{ backgroundColor: product.badgeColor }}
            >
              {note}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between gap-4 transition duration-300 ease-out md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100">
          <span className="text-lg font-semibold">${product.price}</span>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="rounded-full bg-stone-100 px-5 py-3 text-sm font-semibold text-stone-950 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b]"
          >
            Quick Add
          </button>
        </div>
      </div>
    </article>
  );
}
