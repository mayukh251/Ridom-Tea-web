import { CartButton } from "../components/cart/CartButton";
import { ProductCard } from "../components/product/ProductCard";
import { catalogProducts } from "../data/products";
import { useStaggerReveal } from "../hooks/useStaggerReveal";

export function CatalogGrid() {
  const revealRef = useStaggerReveal<HTMLDivElement>();

  return (
    <section
      id="catalog"
      className="relative bg-[#eee7d8] px-5 py-24 text-stone-950 md:px-10 lg:py-32"
    >
      <CartButton />

      <div className="mx-auto max-w-7xl">
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.32em] text-[#567148]">
              Shop the vibe
            </p>
            <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
              Pick your mood. Pour accordingly.
            </h2>
          </div>
          <p className="max-w-md text-base leading-7 text-stone-600">
            A tight MVP shelf of blends that look good on your counter and
            actually earn the daily habit.
          </p>
        </div>

        <div
          ref={revealRef}
          className="stagger-scope grid gap-6 md:grid-cols-2 xl:grid-cols-3"
        >
          {catalogProducts.map((product, index) => (
            <div
              key={product.id}
              className="stagger-item"
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
