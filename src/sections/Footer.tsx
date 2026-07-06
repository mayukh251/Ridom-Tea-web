export function Footer() {
  return (
    <footer className="bg-[#0a0c0d] px-5 py-16 text-stone-50 md:px-10">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.32em] text-[#b7c99b]">
            Ridom
          </p>
          <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight md:text-5xl">
            Join the first pour.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-stone-400">
            Receive new harvest notes, private blends, and early access to
            seasonal releases.
          </p>

          <form className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              placeholder="you@example.com"
              className="min-h-14 flex-1 rounded-full border border-white/10 bg-white/[0.06] px-5 text-stone-50 outline-none transition placeholder:text-stone-500 focus:border-[#b7c99b] focus:bg-white/[0.09] focus:shadow-[0_0_0_4px_rgba(183,201,155,0.12)]"
            />
            <button
              type="submit"
              className="min-h-14 rounded-full bg-stone-100 px-7 font-semibold text-stone-950 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b]"
            >
              Subscribe
            </button>
          </form>
        </div>

        <nav
          className="grid grid-cols-2 gap-8 text-sm md:grid-cols-3"
          aria-label="Footer navigation"
        >
          <div>
            <h3 className="font-semibold text-stone-100">Shop</h3>
            <ul className="mt-4 space-y-3 text-stone-400">
              <li>
                <a className="transition hover:text-stone-50" href="#catalog">
                  Matcha
                </a>
              </li>
              <li>
                <a className="transition hover:text-stone-50" href="#catalog">
                  Oolong
                </a>
              </li>
              <li>
                <a className="transition hover:text-stone-50" href="#catalog">
                  Black tea
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-stone-100">Company</h3>
            <ul className="mt-4 space-y-3 text-stone-400">
              <li>Harvests</li>
              <li>Journal</li>
              <li>Contact</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-stone-100">Social</h3>
            <ul className="mt-4 space-y-3 text-stone-400">
              <li>Instagram</li>
              <li>Pinterest</li>
              <li>TikTok</li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="mx-auto mt-14 flex max-w-7xl flex-col gap-4 border-t border-white/10 pt-6 text-sm text-stone-500 md:flex-row md:items-center md:justify-between">
        <p>Copyright 2026 Ridom Tea. All rights reserved.</p>
        <p>Privacy Policy / Terms / Shipping</p>
      </div>
    </footer>
  );
}
