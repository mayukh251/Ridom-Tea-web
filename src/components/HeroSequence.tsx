import { useCallback, useEffect, useMemo, useRef } from "react";
import { useImagePreloader } from "../hooks/useImagePreloader";

const FRAME_COUNT = 192;
const SEQUENCE_BACKGROUND = "#2b3234";

function getFramePath(frameNumber: number) {
  return `/seq/${String(frameNumber).padStart(5, "0")}.jpg`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Draws each 16:9 sequence frame using CSS background-size: cover behavior.
 * The new source frames are full-width, so no center crop is applied.
 */
function drawImageCover(
  context: CanvasRenderingContext2D,
  image: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number,
) {
  const imageRatio = image.naturalWidth / image.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let sourceWidth = image.naturalWidth;
  let sourceHeight = image.naturalHeight;
  let sourceX = 0;
  let sourceY = 0;

  if (imageRatio > canvasRatio) {
    sourceWidth = image.naturalHeight * canvasRatio;
    sourceX = (image.naturalWidth - sourceWidth) / 2;
  } else {
    sourceHeight = image.naturalWidth / canvasRatio;
    sourceY = (image.naturalHeight - sourceHeight) / 2;
  }

  context.clearRect(0, 0, canvasWidth, canvasHeight);
  context.fillStyle = SEQUENCE_BACKGROUND;
  context.fillRect(0, 0, canvasWidth, canvasHeight);

  context.drawImage(
    image,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    0,
    0,
    canvasWidth,
    canvasHeight,
  );
}

export function HeroSequence() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sectionRef = useRef<HTMLElement | null>(null);
  const frameIndexRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);

  const framePath = useCallback((frameNumber: number) => getFramePath(frameNumber), []);
  const { images, loadedCount, progress, isLoaded, error } = useImagePreloader({
    frameCount: FRAME_COUNT,
    framePath,
  });

  const progressLabel = useMemo(
    () => `${Math.round(progress * 100)}%`,
    [progress],
  );

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      const image = images[frameIndex];

      if (!canvas || !image) {
        return;
      }

      const context = canvas.getContext("2d");

      if (!context) {
        return;
      }

      drawImageCover(context, image, canvas.width, canvas.height);
    },
    [images],
  );

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);

    drawFrame(frameIndexRef.current);
  }, [drawFrame]);

  const updateFrameFromScroll = useCallback(() => {
    rafIdRef.current = null;

    const section = sectionRef.current;

    if (!section || !isLoaded) {
      return;
    }

    const rect = section.getBoundingClientRect();
    const scrollableDistance = rect.height - window.innerHeight;
    const progressWithinSection = clamp(
      -rect.top / Math.max(scrollableDistance, 1),
      0,
      1,
    );
    const nextFrameIndex = Math.round(progressWithinSection * (FRAME_COUNT - 1));

    if (nextFrameIndex !== frameIndexRef.current) {
      frameIndexRef.current = nextFrameIndex;
      drawFrame(nextFrameIndex);
    }
  }, [drawFrame, isLoaded]);

  const requestScrollUpdate = useCallback(() => {
    if (rafIdRef.current === null) {
      rafIdRef.current = window.requestAnimationFrame(updateFrameFromScroll);
    }
  }, [updateFrameFromScroll]);

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    resizeCanvas();
    updateFrameFromScroll();

    window.addEventListener("scroll", requestScrollUpdate, { passive: true });
    window.addEventListener("resize", resizeCanvas);

    return () => {
      window.removeEventListener("scroll", requestScrollUpdate);
      window.removeEventListener("resize", resizeCanvas);

      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [isLoaded, requestScrollUpdate, resizeCanvas, updateFrameFromScroll]);

  return (
    <section
      ref={sectionRef}
      className="hero-glass-surface relative h-[300vh] overflow-clip"
      aria-label="Ridom premium tea hero sequence"
    >
      <div className="hero-glass-surface sticky top-0 h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="h-screen w-screen bg-hero-glass"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 text-xs uppercase tracking-[0.24em] text-hero-ink/65 md:px-10">
          <span>Ridom</span>
          <span>Premium Darjeeling Tea</span>
        </div>

        <div className="hero-title-glass pointer-events-none absolute left-1/2 top-6 z-10 hidden -translate-x-1/2 rounded-full px-6 py-3 text-center text-hero-ink md:block">
          <p className="text-[0.65rem] uppercase tracking-[0.28em] opacity-60">
            Maharajah Collection
          </p>
          <h2 className="mt-1 text-sm font-semibold tracking-[0.18em]">
            Premium Darjeeling, revealed in motion
          </h2>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-10 md:px-10 md:pb-14">
          <div className="hero-copy-panel max-w-xl rounded-[2rem] px-5 py-5 md:px-7 md:py-6">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/80">
              Glass-lit single estate
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[0.95] text-white md:text-7xl">
              Darjeeling, poured into focus.
            </h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-white/82 md:text-base">
              A premium loose-leaf ritual with a soft gallery glow, built to
              move with every scroll.
            </p>
          </div>
        </div>

        {!isLoaded && (
          <div className="hero-glass-surface absolute inset-0 z-20 grid place-items-center text-hero-ink">
            <div className="w-64 text-center">
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-hero-ink/60">
                Loading sequence
              </p>
              <div className="h-px overflow-hidden bg-hero-ink/20">
                <div
                  className="h-full bg-hero-ink transition-[width] duration-200 ease-out"
                  style={{ width: progressLabel }}
                />
              </div>
              <p className="mt-4 text-sm tabular-nums text-hero-ink/60">
                {error ?? `${loadedCount}/${FRAME_COUNT} frames ${progressLabel}`}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
