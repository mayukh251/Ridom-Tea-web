import { useEffect, useRef } from "react";

/**
 * Adds a one-time reveal class when an element enters the viewport.
 * IntersectionObserver keeps this cheaper than scroll listeners for the
 * review section's staggered entrance.
 */
export function useScrollReveal<TElement extends HTMLElement>() {
  const ref = useRef<TElement | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.18 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
}
