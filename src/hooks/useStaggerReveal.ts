import { useEffect, useRef } from "react";

/**
 * Reveals a section once, using IntersectionObserver instead of scroll events.
 * Each child handles its own transition delay, so animation stays declarative
 * and avoids React state churn while the user scrolls.
 */
export function useStaggerReveal<TElement extends HTMLElement>() {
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
      {
        rootMargin: "0px 0px -14% 0px",
        threshold: 0.16,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
}
