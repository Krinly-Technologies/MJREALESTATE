"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "@/lib/gsap";
import { scrollStore } from "@/lib/scroll-store";
import type { HeroFrameSequenceHandle } from "@/components/hero/HeroFrameSequence";
import {
  SCENES,
  HERO_FRACTION,
  TOTAL_SCROLL_VH,
} from "@/lib/animation-config";

interface Args {
  pinRef: RefObject<HTMLDivElement | null>;
  frameRef: RefObject<HeroFrameSequenceHandle | null>;
  foldRef: RefObject<HTMLDivElement | null>;
  bgRef: RefObject<HTMLDivElement | null>;
  canvasWrapRef: RefObject<HTMLDivElement | null>;
  navWrapRef: RefObject<HTMLDivElement | null>;
  sceneRefs: RefObject<(HTMLDivElement | null)[]>;
  scrollCueRef: RefObject<HTMLDivElement | null>;
}

const BUBBLE_FRACTION = 1 - HERO_FRACTION;
// Maps a 0..1 fraction of the bubble-only phase to its position in the
// combined [0,1] timeline.
const bubbleAt = (f: number) => HERO_FRACTION + f * BUBBLE_FRACTION;

/**
 * A single pinned section, a single ScrollTrigger: the hero frame sequence
 * scrubs through the footage, then — without unpinning — the very same
 * element folds inward into the procedural bubble, which expands into the
 * next section. There is no second "frozen" clone and no unpin/repin seam.
 *
 * The footage itself is drawn frame-by-frame to a <canvas> (see
 * HeroFrameSequence / lib/hero-frames.ts) rather than scrubbed on a <video>,
 * which is what makes this reliable on mobile.
 */
export function useHeroScroll({
  pinRef,
  frameRef,
  foldRef,
  bgRef,
  canvasWrapRef,
  navWrapRef,
  sceneRefs,
  scrollCueRef,
}: Args) {
  useEffect(() => {
    const frame = frameRef.current;
    const pin = pinRef.current;
    const fold = foldRef.current;
    const bg = bgRef.current;
    const canvasWrap = canvasWrapRef.current;
    const nav = navWrapRef.current;
    if (!frame || !pin || !fold || !bg || !canvasWrap) return;

    const { gsap } = getGsap();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReduced) {
        frame.playLoop();
        const first = sceneRefs.current?.[0];
        if (first)
          gsap.set(first, { opacity: 1, y: 0, rotationX: 0, z: 0 });
        if (scrollCueRef.current)
          gsap.set(scrollCueRef.current, { opacity: 0 });
        gsap.set(canvasWrap, { opacity: 0 });
        return;
      }

      sceneRefs.current?.forEach((el, i) => {
        if (!el) return;
        gsap.set(el, {
          transformPerspective: 1400,
          opacity: i === 0 ? 1 : 0,
          y: i === 0 ? 0 : 70,
          z: i === 0 ? 0 : -220,
          rotationX: i === 0 ? 0 : -55,
        });
      });

      // A gentle, continuous "alive" wobble independent of scroll position —
      // layered on a different axis (rotationY) than the scroll-scrubbed
      // entrance/exit (rotationX/y/z) so the two never fight over a value.
      sceneRefs.current?.forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          rotationY: 6,
          duration: 3.4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: () => `+=${window.innerHeight * TOTAL_SCROLL_VH}`,
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const overall = self.progress;
            if (overall <= HERO_FRACTION) {
              const heroLocal = overall / HERO_FRACTION;
              scrollStore.videoProgress = heroLocal;
              frame.setProgress(heroLocal);
            } else {
              // Hold on the final frame throughout the bubble phase.
              frame.setProgress(1);
            }
            if (scrollCueRef.current) {
              gsap.set(scrollCueRef.current, {
                opacity: overall > 0.015 * HERO_FRACTION ? 0 : 1,
              });
            }
          },
        },
        defaults: { ease: "power2.out" },
      });

      // --- Phase A: scene text crossfades, scaled into [0, HERO_FRACTION] ---
      SCENES.forEach((scene, i) => {
        const el = sceneRefs.current?.[i];
        if (!el) return;
        const span = scene.end - scene.start;
        const fade = Math.min(0.035, span * 0.3);
        const start = scene.start * HERO_FRACTION;
        const end = scene.end * HERO_FRACTION;
        const fadeScaled = fade * HERO_FRACTION;

        if (i > 0) {
          tl.fromTo(
            el,
            { opacity: 0, y: 70, z: -220, rotationX: -55 },
            {
              opacity: 1,
              y: 0,
              z: 0,
              rotationX: 0,
              duration: fadeScaled,
              ease: "power3.out",
            },
            start
          );
        }
        tl.to(
          el,
          {
            opacity: 0,
            y: -50,
            z: -160,
            rotationX: 45,
            duration: fadeScaled,
            ease: "power2.in",
          },
          end - fadeScaled
        );
      });

      if (nav) {
        tl.to(
          nav,
          { opacity: 0, duration: 0.04, ease: "power1.in" },
          HERO_FRACTION - 0.02
        );
      }

      // --- Phase B: fold the SAME video into the bubble ---
      tl.to(
        fold,
        {
          borderRadius: "50%",
          scale: 0.12,
          duration: bubbleAt(0.55) - bubbleAt(0.15),
          ease: "power2.inOut",
        },
        bubbleAt(0.15)
      )
        .to(
          bg,
          {
            backgroundColor: "#65B8F0",
            duration: bubbleAt(0.55) - bubbleAt(0.15),
            ease: "power2.inOut",
          },
          bubbleAt(0.15)
        )
        .to(
          scrollStore,
          {
            bubbleScale: 1,
            bubbleReveal: 1,
            duration: bubbleAt(0.55) - bubbleAt(0.15),
            ease: "power2.out",
          },
          bubbleAt(0.15)
        )
        .to(
          fold,
          {
            opacity: 0,
            duration: bubbleAt(0.6) - bubbleAt(0.5),
            ease: "power1.in",
          },
          bubbleAt(0.5)
        )
        .to(
          bg,
          {
            backgroundColor: "#174F82",
            duration: bubbleAt(0.83) - bubbleAt(0.58),
            ease: "power1.inOut",
          },
          bubbleAt(0.58)
        )
        .to(
          scrollStore,
          {
            bubbleFold: 1,
            duration: bubbleAt(0.8) - bubbleAt(0.55),
            ease: "power1.inOut",
          },
          bubbleAt(0.55)
        )
        .to(
          scrollStore,
          {
            bubbleScale: 16,
            duration: bubbleAt(1) - bubbleAt(0.8),
            ease: "power2.in",
          },
          bubbleAt(0.8)
        )
        .to(
          canvasWrap,
          {
            opacity: 0,
            duration: bubbleAt(1) - bubbleAt(0.88),
            ease: "power1.in",
          },
          bubbleAt(0.88)
        );

      // Lock the timeline's total length to exactly 1 so scrub progress
      // maps 1:1 to the fractions used above.
      tl.to({}, { duration: 0.001 }, 1);
    }, pin);

    return () => ctx.revert();
  }, [
    pinRef,
    frameRef,
    foldRef,
    bgRef,
    canvasWrapRef,
    navWrapRef,
    sceneRefs,
    scrollCueRef,
  ]);
}
