import { useCallback, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";

type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "light" | "dark";
};

export function MagneticButton({
  children,
  className = "",
  variant = "dark",
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  const applyMagnet = useCallback(() => {
    frameRef.current = null;
    const button = buttonRef.current;

    if (!button) {
      return;
    }

    const { x, y } = pointerRef.current;
    button.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }, []);

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      onPointerMove?.(event);

      const rect = event.currentTarget.getBoundingClientRect();
      const distanceX = event.clientX - (rect.left + rect.width / 2);
      const distanceY = event.clientY - (rect.top + rect.height / 2);

      // A restrained pull feels premium without making the CTA hard to click.
      pointerRef.current = {
        x: distanceX * 0.16,
        y: distanceY * 0.22,
      };

      if (frameRef.current === null) {
        frameRef.current = window.requestAnimationFrame(applyMagnet);
      }
    },
    [applyMagnet, onPointerMove],
  );

  const handlePointerLeave = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      onPointerLeave?.(event);

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }

      event.currentTarget.style.transform = "translate3d(0, 0, 0)";
    },
    [onPointerLeave],
  );

  const variantClasses =
    variant === "light"
      ? "bg-stone-100 text-stone-950 hover:bg-white"
      : "bg-[#102015] text-stone-50 hover:bg-[#173020]";

  return (
    <button
      ref={buttonRef}
      className={`inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold transition-[background-color,box-shadow,transform] duration-300 ease-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b7c99b] ${variantClasses} ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </button>
  );
}
