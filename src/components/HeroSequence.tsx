import { useCallback, useEffect, useMemo, useRef } from "react";
import { useImagePreloader } from "../hooks/useImagePreloader";

const FRAME_COUNT = 192;
const SEQUENCE_BACKGROUND = "#0a0c0d";

function getFramePath(frameNumber: number) {
  return `/seq/${String(frameNumber).padStart(5, "0")}.jpg`;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

/**
 * Draws an image with CSS background-size: cover behavior.
 * The full viewport is always filled while the source aspect ratio stays intact.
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
      className="relative h-[300vh] overflow-clip bg-sequence"
      aria-label="Ridom premium tea hero sequence"
    >
      <div className="sticky top-0 h-screen overflow-hidden bg-sequence">
        <canvas
          ref={canvasRef}
          className="h-screen w-screen bg-sequence"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 text-xs uppercase tracking-[0.24em] text-stone-300/75 md:px-10">
          <span>Ridom</span>
          <span>Premium Tea</span>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 px-6 pb-10 md:px-10 md:pb-14">
          <div className="max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-stone-300/70">
              Slow-crafted leaves
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[0.95] text-stone-50 md:text-7xl">
              Tea, revealed frame by frame.
            </h1>
          </div>
        </div>

        {!isLoaded && (
          <div className="absolute inset-0 z-20 grid place-items-center bg-sequence text-stone-200">
            <div className="w-64 text-center">
              <p className="mb-4 text-xs uppercase tracking-[0.28em] text-stone-400">
                Loading sequence
              </p>
              <div className="h-px overflow-hidden bg-stone-700">
                <div
                  className="h-full bg-stone-100 transition-[width] duration-200 ease-out"
                  style={{ width: progressLabel }}
                />
              </div>
              <p className="mt-4 text-sm tabular-nums text-stone-400">
                {error ?? `${loadedCount}/${FRAME_COUNT} frames ${progressLabel}`}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
