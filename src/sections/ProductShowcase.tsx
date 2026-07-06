import { FeaturedProductCard } from "../components/product/FeaturedProductCard";
import { featuredProducts } from "../data/products";
import { useStaggerReveal } from "../hooks/useStaggerReveal";

export function ProductShowcase() {
  const revealRef = useStaggerReveal<HTMLDivElement>();

  return (
    <section className="relative overflow-hidden bg-sequence px-5 py-24 md:px-10 lg:py-32">
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-sequence to-transparent" />
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.32em] text-[#b7c99b]">
            The first drop
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight text-stone-50 md:text-6xl">
            Tea for whatever version of you shows up today.
          </h2>
          <p className="mt-6 text-base leading-7 text-stone-400 md:text-lg">
            Three signature blends for focus, glow, and full-body unwind. Less
            dusty wellness aisle, more ritual with a pulse.
          </p>
        </div>

        <div ref={revealRef} className="stagger-scope grid gap-5 lg:grid-cols-3">
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              className="stagger-item"
              style={{ transitionDelay: `${index * 140}ms` }}
            >
              <FeaturedProductCard product={product} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
