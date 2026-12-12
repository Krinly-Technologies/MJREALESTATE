// Scene map derived from inspecting public/hero.mp4 (720x1280, 30fps, 15.6s).
// The footage is one continuous cinematic progression:
//   0.0s–2.8s   space-to-earth descent (geography)
//   2.8s–4.3s   ground-level plot / access road reveal (land)
//   4.3s–9.0s   architectural wireframe rising, dissolving into real construction
//   9.0s–11.4s  completed villa, camera push toward the entrance
//   11.4s–15.6s aerial coastal / bridge flyover (landscape panorama)
export const VIDEO_DURATION = 15.6;

export interface SceneDef {
  id: string;
  start: number; // fraction of scroll progress 0..1
  end: number;
  label?: string;
  eyebrow?: string;
  headline: string;
  sub?: string;
}

export const SCENES: SceneDef[] = [
  {
    id: "opening",
    start: 0,
    end: 0.1795,
    eyebrow: "M J REAL ESTATES",
    headline: "Every Great Future Begins With A Piece Of Land.",
    sub: "",
  },
  {
    id: "land",
    start: 0.1795,
    end: 0.2756,
    headline: "Find Your Ground. Build Your Future.",
  },
  {
    id: "architecture",
    start: 0.2756,
    end: 0.5769,
    headline: "Space To Imagine. Freedom To Build.",
  },
  {
    id: "property",
    start: 0.5769,
    end: 0.7308,
    headline: "Your Next Chapter Starts Here.",
  },
  {
    id: "geography",
    start: 0.7308,
    end: 1,
    headline: "Beyond Locations. Discover Possibilities.",
  },
];

// Scroll distance (in viewport heights) given to the pinned hero scrub.
export const HERO_SCROLL_VH = 5.2;
// Scroll distance given to the bubble fold + expansion transition. Kept
// short relative to the hero so the fold resolves quickly once the video
// finishes, rather than dragging on.
export const BUBBLE_SCROLL_VH = 0.6;
// Both phases live inside a single pinned section/ScrollTrigger so the same
// video element that scrubs through the footage is the one that folds into
// the bubble — no unpin/repin seam and no second "frozen clone" video.
export const TOTAL_SCROLL_VH = HERO_SCROLL_VH + BUBBLE_SCROLL_VH;
// Fraction of the combined scroll range spent scrubbing the video, before
// the fold-into-bubble phase begins.
export const HERO_FRACTION = HERO_SCROLL_VH / TOTAL_SCROLL_VH;

export const BRAND = {
  skyLight: "#91D0F5",
  sky: "#65B8F0",
  skyDeep: "#174F82",
  mist: "#F4FAFF",
  ink: "#123451",
};
