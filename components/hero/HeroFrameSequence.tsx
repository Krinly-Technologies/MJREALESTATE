"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import {
  HERO_FRAME_COUNT,
  HERO_FRAME_FPS,
  heroFramePath,
  pickFrameQuality,
  type FrameQuality,
} from "@/lib/hero-frames";

export interface HeroFrameSequenceHandle {
  /** Draws the frame nearest to progress (0..1). No-ops until frames are ready. */
  setProgress: (progress: number) => void;
  /** Starts a looping ambient playback (used for prefers-reduced-motion). */
  playLoop: () => void;
  stopLoop: () => void;
}

const HeroFrameSequence = forwardRef<HeroFrameSequenceHandle>(
  function HeroFrameSequence(_, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const imagesRef = useRef<HTMLImageElement[]>([]);
    const qualityRef = useRef<FrameQuality>("hq");
    const currentIndexRef = useRef(-1);
    const loopRafRef = useRef<number | null>(null);
    const pendingProgressRef = useRef<number | null>(null);

    const draw = (idx: number) => {
      const canvas = canvasRef.current;
      const img = imagesRef.current[idx];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) {
        // Not loaded yet — remember what was asked for and draw it once
        // the image arrives (handled in the loader's onload below).
        return false;
      }
      const ctx = canvas.getContext("2d");
      if (!ctx) return false;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = Math.max(1, Math.round(canvas.clientWidth * dpr));
      const ch = Math.max(1, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }

      // object-fit: cover equivalent, computed by hand since canvas has no
      // native cover-fit for drawImage.
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.max(canvas.width / iw, canvas.height / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      const dx = (canvas.width - dw) / 2;
      const dy = (canvas.height - dh) / 2;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, dx, dy, dw, dh);
      currentIndexRef.current = idx;
      return true;
    };

    useImperativeHandle(ref, () => ({
      setProgress(progress) {
        const count = HERO_FRAME_COUNT[qualityRef.current];
        const idx = Math.min(
          count - 1,
          Math.max(0, Math.round(progress * (count - 1)))
        );
        if (idx === currentIndexRef.current) return;
        if (!draw(idx)) {
          pendingProgressRef.current = progress;
        } else {
          pendingProgressRef.current = null;
        }
      },
      playLoop() {
        this.stopLoop();
        const quality = qualityRef.current;
        const fps = HERO_FRAME_FPS[quality];
        const count = HERO_FRAME_COUNT[quality];
        const frameDuration = 1000 / fps;
        let idx = currentIndexRef.current < 0 ? 0 : currentIndexRef.current;
        let last = 0;
        const step = (t: number) => {
          if (t - last >= frameDuration) {
            idx = (idx + 1) % count;
            draw(idx);
            last = t;
          }
          loopRafRef.current = requestAnimationFrame(step);
        };
        loopRafRef.current = requestAnimationFrame(step);
      },
      stopLoop() {
        if (loopRafRef.current != null) {
          cancelAnimationFrame(loopRafRef.current);
          loopRafRef.current = null;
        }
      },
    }));

    useEffect(() => {
      const quality = pickFrameQuality();
      qualityRef.current = quality;
      const count = HERO_FRAME_COUNT[quality];
      const images: HTMLImageElement[] = new Array(count);
      imagesRef.current = images;
      let cancelled = false;

      const loadFrame = (i: number) =>
        new Promise<void>((resolve) => {
          const img = new window.Image();
          img.decoding = "async";
          img.onload = () => {
            if (!cancelled && pendingProgressRef.current != null) {
              const count2 = HERO_FRAME_COUNT[qualityRef.current];
              const wantedIdx = Math.min(
                count2 - 1,
                Math.max(
                  0,
                  Math.round(pendingProgressRef.current * (count2 - 1))
                )
              );
              if (wantedIdx === i) draw(i);
            }
            resolve();
          };
          img.onerror = () => resolve();
          img.src = heroFramePath(quality, i);
          images[i] = img;
        });

      (async () => {
        // First frame loads on its own so the hero paints immediately.
        await loadFrame(0);
        if (cancelled) return;
        draw(0);

        const BATCH = 8;
        for (let i = 1; i < count && !cancelled; i += BATCH) {
          const batch = Array.from(
            { length: Math.min(BATCH, count - i) },
            (_, k) => loadFrame(i + k)
          );
          await Promise.all(batch);
        }
      })();

      const onResize = () => {
        const idx = currentIndexRef.current < 0 ? 0 : currentIndexRef.current;
        draw(idx);
      };
      window.addEventListener("resize", onResize);

      return () => {
        cancelled = true;
        window.removeEventListener("resize", onResize);
        if (loopRafRef.current != null) cancelAnimationFrame(loopRafRef.current);
      };
    }, []);

    return (
      <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-sky-300 to-sky-500">
        <canvas
          ref={canvasRef}
          className="h-full w-full"
          style={{ transform: "translateZ(0)" }}
          aria-hidden="true"
        />
      </div>
    );
  }
);

export default HeroFrameSequence;
