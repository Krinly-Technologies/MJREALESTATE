// A plain mutable store bridging GSAP-driven scroll animation (DOM world)
// with React Three Fiber (WebGL world) without triggering React re-renders
// on every scroll frame. GSAP tweens these numbers directly; R3F components
// read them inside useFrame.
export interface ScrollStore {
  videoProgress: number; // 0..1 across the hero scrub
  bubbleFold: number; // 0..1 fold progress of the hero frame
  bubbleScale: number; // sphere scale during expansion
  bubbleReveal: number; // 0..1 opacity of bubble material
}

export const scrollStore: ScrollStore = {
  videoProgress: 0,
  bubbleFold: 0,
  bubbleScale: 0.001,
  bubbleReveal: 0,
};
