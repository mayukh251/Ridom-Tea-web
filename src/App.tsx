import { HeroSequence } from "./components/HeroSequence";
import { CartDrawer } from "./components/cart/CartDrawer";
import { CartProvider } from "./context/CartContext";
import { CatalogGrid } from "./sections/CatalogGrid";
import { Footer } from "./sections/Footer";
import { ProductShowcase } from "./sections/ProductShowcase";
import { Testimonials } from "./sections/Testimonials";

export default function App() {
  return (
    <CartProvider>
      <main className="min-h-screen bg-sequence text-stone-50">
        <HeroSequence />
        <ProductShowcase />
        <CatalogGrid />
        <Testimonials />
        <Footer />
      </main>
      <CartDrawer />
    </CartProvider>
  );
}
