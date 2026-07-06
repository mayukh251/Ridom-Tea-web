import type { Product } from "../../data/products";
import { useCart } from "../../context/CartContext";
import { MagneticButton } from "../ui/MagneticButton";
import { RatingStars } from "./RatingStars";
import type { CSSProperties } from "react";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();

  return (
    <article
      className="group overflow-hidden rounded-[1.5rem] border border-stone-900/10 bg-[#f5f0e6] text-stone-950 shadow-[0_24px_80px_rgba(10,12,13,0.10)] transition duration-300 hover:-translate-y-1 hover:border-[var(--product-accent)] hover:shadow-[0_30px_90px_color-mix(in_srgb,var(--product-accent)_22%,rgba(10,12,13,0.12))]"
      style={{ "--product-accent": product.themeColor } as CSSProperties}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-stone-900">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        <span
          className="absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold text-stone-950 backdrop-blur"
          style={{ backgroundColor: product.badgeColor }}
        >
          {product.category}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl font-semibold">{product.name}</h3>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {product.description}
            </p>
            <p className="mt-3 text-xs font-bold uppercase tracking-[0.2em] text-stone-500">
              {product.vibe}
            </p>
          </div>
          <p className="text-lg font-semibold">${product.price}</p>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <RatingStars rating={product.rating} reviewCount={product.reviewCount} />
          <MagneticButton
            type="button"
            onClick={() => addItem(product)}
            aria-label={`Add ${product.name} to cart`}
            className="w-full justify-center shadow-lg shadow-stone-950/10 sm:w-auto"
          >
            Add to Cart
          </MagneticButton>
        </div>
      </div>
    </article>
  );
}
