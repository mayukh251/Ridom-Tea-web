import { useCallback, useRef } from "react";

/**
 * Mouse parallax is written directly to CSS variables so pointer movement never
 * causes React re-renders. The browser can keep the card transform on the
 * compositor thread while React stays idle.
 */
export function useMouseParallax(intensity = 14) {
  const elementRef = useRef<HTMLElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const latestPointRef = useRef({ x: 0, y: 0 });

  const flushPosition = useCallback(() => {
    frameRef.current = null;
    const element = elementRef.current;

    if (!element) {
      return;
    }

    const { x, y } = latestPointRef.current;
    element.style.setProperty("--parallax-x", `${x * intensity}px`);
    element.style.setProperty("--parallax-y", `${y * intensity}px`);
  }, [intensity]);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      const rect = event.currentTarget.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;

      latestPointRef.current = { x, y };

      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(flushPosition);
      }
    },
    [flushPosition],
  );

  const onPointerLeave = useCallback(() => {
    const element = elementRef.current;

    if (!element) {
      return;
    }

    element.style.setProperty("--parallax-x", "0px");
    element.style.setProperty("--parallax-y", "0px");
  }, []);

  return {
    elementRef,
    onPointerMove,
    onPointerLeave,
  };
}
