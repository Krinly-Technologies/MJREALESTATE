// Frame-sequence config for the hero's scroll-scrubbed footage.
//
// Why a canvas frame sequence instead of a scrubbed <video>: mobile WebKit
// and Chrome won't reliably decode/buffer arbitrary video frames for
// `currentTime` seeking — especially on data-saving connections — and
// mobile Safari has long-standing bugs rendering <video> elements whose
// ancestor animates transform/border-radius (exactly what the fold-into-
// bubble effect does here). Drawing preloaded still frames to a <canvas>
// sidesteps both: canvas has no autoplay/seek policy and composites
// correctly under CSS transforms on every platform.
//
// Frames were extracted from public/hero.mp4 (720x1280, 30fps, 15.6s) via:
//   ffmpeg -i hero.mp4 -vf "fps=15,scale=720:-2:flags=lanczos" -c:v libwebp -q:v 75 -fps_mode passthrough hero-frames/hq/frame_%04d.webp
//   ffmpeg -i hero.mp4 -vf "fps=10,scale=480:-2:flags=lanczos" -c:v libwebp -q:v 68 -fps_mode passthrough hero-frames/lq/frame_%04d.webp
// Re-run both commands (adjusting fps/scale/q:v as needed) if hero.mp4 changes.

export type FrameQuality = "hq" | "lq";

export const HERO_FRAME_FPS: Record<FrameQuality, number> = {
  hq: 15,
  lq: 10,
};

export const HERO_FRAME_COUNT: Record<FrameQuality, number> = {
  hq: 234,
  lq: 156,
};

// Below this viewport width we serve the smaller/lower-fps sequence to
// keep mobile data/memory use down.
export const MOBILE_BREAKPOINT_PX = 640;

export function heroFramePath(quality: FrameQuality, indexZeroBased: number) {
  const n = String(indexZeroBased + 1).padStart(4, "0");
  return `/hero-frames/${quality}/frame_${n}.webp`;
}

export function pickFrameQuality(): FrameQuality {
  if (typeof window === "undefined") return "hq";
  return window.innerWidth <= MOBILE_BREAKPOINT_PX ? "lq" : "hq";
}
