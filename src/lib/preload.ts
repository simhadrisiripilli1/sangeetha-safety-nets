import { siteConfig } from "@/config/site";

export interface PreloadCallbacks {
  onProgress?: (loaded: number, total: number) => void;
  onCriticalReady?: () => void;
  onFrameLoaded?: (index: number, img: HTMLImageElement) => void;
  onComplete?: () => void;
}

/**
 * Memory-friendly progressive frame loader for 120 WebP frames.
 * Phase 1 loads the hero + evenly spaced keyframes so scrolling feels
 * immediate right after the preloader clears.
 * Phase 2 fills the remaining in-between frames in gentle concurrent batches
 * to keep 8 GB RAM laptops and mobile devices responsive.
 */
export function buildLoadOrder(total: number, criticalStride = 6): number[] {
  const seen = new Set<number>();
  const order: number[] = [];

  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  // Always load opening hero & closing family frames immediately
  push(0);
  push(1);
  push(2);
  push(total - 1);

  // Evenly distributed keyframe scaffold (gives instant smooth scrub across entire clip)
  for (let i = 0; i < total; i += criticalStride) {
    push(i);
  }

  // Fill remaining frames sequentially
  for (let i = 0; i < total; i++) {
    push(i);
  }

  return order;
}

export function preloadFrameSequence(
  framesRef: (HTMLImageElement | null)[],
  callbacks: PreloadCallbacks,
  options?: { isAborted?: () => boolean; concurrency?: number; criticalCount?: number }
) {
  const total = siteConfig.sequence.frameCount;
  const order = buildLoadOrder(total, 6);
  const concurrency = options?.concurrency ?? 6;
  const criticalCount = options?.criticalCount ?? 18;
  const isAborted = options?.isAborted ?? (() => false);

  let loaded = 0;
  let cursor = 0;
  let criticalFired = false;

  const loadOne = (frameIndex: number): Promise<void> =>
    new Promise((resolve) => {
      if (isAborted()) {
        resolve();
        return;
      }

      const existing = framesRef[frameIndex];
      if (existing && existing.complete && existing.naturalWidth > 0) {
        loaded++;
        callbacks.onProgress?.(loaded, total);
        if (!criticalFired && loaded >= criticalCount) {
          criticalFired = true;
          callbacks.onCriticalReady?.();
        }
        resolve();
        return;
      }

      const img = new Image();
      img.decoding = "async";
      img.src = siteConfig.sequence.getFrameUrl(frameIndex + 1);

      const finish = (ok: boolean) => {
        if (isAborted()) {
          resolve();
          return;
        }
        if (ok) {
          framesRef[frameIndex] = img;
          callbacks.onFrameLoaded?.(frameIndex, img);
        }
        loaded++;
        callbacks.onProgress?.(loaded, total);
        if (!criticalFired && (loaded >= criticalCount || frameIndex === 0)) {
          if (loaded >= criticalCount) {
            criticalFired = true;
            callbacks.onCriticalReady?.();
          }
        }
        resolve();
      };

      img.onload = () => finish(true);
      img.onerror = () => finish(false);
    });

  const worker = async () => {
    while (cursor < order.length && !isAborted()) {
      const nextIndex = order[cursor++];
      await loadOne(nextIndex);
    }
  };

  Promise.all(Array.from({ length: concurrency }, worker)).then(() => {
    if (isAborted()) return;
    if (!criticalFired) {
      criticalFired = true;
      callbacks.onCriticalReady?.();
    }
    callbacks.onComplete?.();
  });
}

/**
 * Finds the nearest loaded frame image to avoid ever painting a blank canvas
 * while scrubbing fast before all 120 frames have finished downloading.
 */
export function getNearestLoadedFrame(
  frames: (HTMLImageElement | null)[],
  targetIndex: number
): HTMLImageElement | null {
  const exact = frames[targetIndex];
  if (exact && exact.complete && exact.naturalWidth > 0) return exact;

  const maxDist = frames.length;
  for (let d = 1; d < maxDist; d++) {
    const left = targetIndex - d;
    if (left >= 0) {
      const img = frames[left];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
    const right = targetIndex + d;
    if (right < frames.length) {
      const img = frames[right];
      if (img && img.complete && img.naturalWidth > 0) return img;
    }
  }
  return null;
}
