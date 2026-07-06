import { useEffect, useMemo, useState } from "react";

export type ImagePreloaderState = {
  images: HTMLImageElement[];
  loadedCount: number;
  progress: number;
  isLoaded: boolean;
  error: string | null;
};

type UseImagePreloaderOptions = {
  frameCount: number;
  framePath: (frameNumber: number) => string;
};

const EMPTY_IMAGES: HTMLImageElement[] = [];

/**
 * Preloads a numbered image sequence and keeps decoded image elements in memory.
 * Canvas drawing can then read the cached HTMLImageElement instances directly,
 * avoiding layout shifts, image tag swaps, and mid-scroll network requests.
 */
export function useImagePreloader({
  frameCount,
  framePath,
}: UseImagePreloaderOptions): ImagePreloaderState {
  const [images, setImages] = useState<HTMLImageElement[]>(EMPTY_IMAGES);
  const [loadedCount, setLoadedCount] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const sources = useMemo(
    () =>
      Array.from({ length: frameCount }, (_, index) => framePath(index + 1)),
    [frameCount, framePath],
  );

  useEffect(() => {
    let isCancelled = false;
    const loadedImages = new Array<HTMLImageElement>(sources.length);

    setImages(EMPTY_IMAGES);
    setLoadedCount(0);
    setError(null);

    async function loadFrame(src: string, index: number) {
      const image = new Image();

      // Decoding up front gives the canvas a ready-to-paint bitmap, which helps
      // the first scroll interaction feel immediate instead of catching up.
      image.decoding = "async";
      image.src = src;

      await new Promise<void>((resolve, reject) => {
        image.onload = () => resolve();
        image.onerror = () => reject(new Error(`Failed to load ${src}`));
      });

      if ("decode" in image) {
        await image.decode().catch(() => {
          // Some browsers reject decode for images that are already usable.
          // The onload gate above is the source of truth for readiness.
        });
      }

      loadedImages[index] = image;

      if (!isCancelled) {
        setLoadedCount((count) => count + 1);
      }
    }

    Promise.all(sources.map(loadFrame))
      .then(() => {
        if (!isCancelled) {
          setImages(loadedImages);
        }
      })
      .catch((loadError: unknown) => {
        if (!isCancelled) {
          const message =
            loadError instanceof Error
              ? loadError.message
              : "Image sequence failed to load.";
          setError(message);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [sources]);

  const progress = frameCount === 0 ? 0 : loadedCount / frameCount;

  return {
    images,
    loadedCount,
    progress,
    isLoaded: images.length === frameCount && !error,
    error,
  };
}
