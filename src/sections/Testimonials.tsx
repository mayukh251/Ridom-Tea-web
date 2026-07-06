import { testimonials } from "../data/testimonials";
import { useScrollReveal } from "../hooks/useScrollReveal";

export function Testimonials() {
  const revealRef = useScrollReveal<HTMLDivElement>();

  return (
    <section className="bg-[#eee7d8] px-5 pb-24 text-stone-950 md:px-10 lg:pb-32">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#111816] px-5 py-16 text-stone-50 md:px-10 lg:px-14">
        <div className="mb-12 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.32em] text-[#b7c99b]">
            Customer notes
          </p>
          <h2 className="mt-5 text-4xl font-semibold leading-tight md:text-6xl">
            Quiet praise from careful drinkers.
          </h2>
        </div>

        <div ref={revealRef} className="reveal-grid grid gap-5 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="reveal-card rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-6"
              style={{ transitionDelay: `${index * 90}ms` }}
            >
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.avatar}
                  alt=""
                  className="h-14 w-14 rounded-full object-cover ring-1 ring-white/20"
                  loading="lazy"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{testimonial.name}</h3>
                    <span
                      className="rounded-full bg-[#b7c99b] px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-stone-950"
                      aria-label="Verified customer"
                    >
                      Verified
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-stone-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-lg leading-8 text-stone-200">
                "{testimonial.quote}"
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
