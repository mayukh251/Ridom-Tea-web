import { useCart } from "../../context/CartContext";

export function CartDrawer() {
  const { closeCart, isOpen, items, removeItem, subtotal } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/45 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-full max-w-md flex-col border-l border-white/10 bg-[#0a0c0d] text-stone-50 shadow-2xl shadow-black/40 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[min(28rem,100vw)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Shopping cart"
        aria-hidden={!isOpen}
      >
        <header className="flex items-center justify-between border-b border-white/10 p-5 md:p-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-stone-500">
              Ridom
            </p>
            <h2 className="mt-2 text-2xl font-semibold">Your Cart</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-xl text-stone-300 transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b]"
            aria-label="Close cart"
          >
            x
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5 md:p-6">
          {items.length === 0 ? (
            <div className="grid h-full place-items-center text-center">
              <div>
                <p className="text-lg font-medium">Your cart is quiet.</p>
                <p className="mt-2 text-sm leading-6 text-stone-400">
                  Add a tea from the catalog and it will appear here.
                </p>
              </div>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="h-20 w-20 rounded-xl object-cover"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-medium">{item.name}</h3>
                        <p className="mt-1 text-sm text-stone-400">
                          Qty {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold">${item.price * item.quantity}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="mt-3 text-sm text-stone-400 underline-offset-4 transition hover:text-stone-50 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b]"
                    >
                      Remove one
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <footer className="border-t border-white/10 p-5 md:p-6">
          <div className="mb-5 flex items-center justify-between text-lg">
            <span className="text-stone-400">Subtotal</span>
            <span className="font-semibold">${subtotal}</span>
          </div>
          <button
            type="button"
            className="w-full rounded-full bg-stone-100 px-5 py-4 font-semibold text-stone-950 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b]"
          >
            Checkout
          </button>
        </footer>
      </aside>
    </>
  );
}
