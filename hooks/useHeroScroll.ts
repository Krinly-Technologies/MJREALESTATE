"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "@/lib/gsap";
import { scrollStore } from "@/lib/scroll-store";
import {
  SCENES,
  HERO_FRACTION,
  TOTAL_SCROLL_VH,
} from "@/lib/animation-config";

interface Args {
  pinRef: RefObject<HTMLDivElement | null>;
  videoRef: RefObject<HTMLVideoElement | null>;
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
 * A single pinned section, a single ScrollTrigger: the hero video scrubs
 * through the footage, then — without unpinning — the very same video
 * element folds inward into the procedural bubble, which expands into the
 * next section. There is no second "frozen" video and no unpin/repin seam.
 */
export function useHeroScroll({
  pinRef,
  videoRef,
  foldRef,
  bgRef,
  canvasWrapRef,
  navWrapRef,
  sceneRefs,
  scrollCueRef,
}: Args) {
  useEffect(() => {
    const video = videoRef.current;
    const pin = pinRef.current;
    const fold = foldRef.current;
    const bg = bgRef.current;
    const canvasWrap = canvasWrapRef.current;
    const nav = navWrapRef.current;
    if (!video || !pin || !fold || !bg || !canvasWrap) return;

    const { gsap } = getGsap();
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let retryingUnlock = false;

    const ctx = gsap.context(() => {
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("muted", "");
      video.setAttribute("playsinline", "");

      if (prefersReduced) {
        video.loop = true;
        video.play().catch(() => {});
        const first = sceneRefs.current?.[0];
        if (first)
          gsap.set(first, { opacity: 1, y: 0, rotationX: 0, z: 0 });
        if (scrollCueRef.current)
          gsap.set(scrollCueRef.current, { opacity: 0 });
        gsap.set(canvasWrap, { opacity: 0 });
        return;
      }

      // Mobile Safari/Chrome won't actually buffer/decode video frames for
      // currentTime scrubbing until playback has started at least once —
      // on data-saving connections `preload="auto"` alone is often ignored.
      // A muted+playsinline video is allowed to autoplay without a user
      // gesture, so we kick it off and pause immediately on the next frame;
      // this "unlocks" frame decoding for the scroll-driven scrubbing below.
      const unlock = async () => {
        try {
          await video.play();
        } catch {
          // Autoplay was blocked (e.g. low-power mode); the first scroll
          // frame below will retry via a muted play/pause as a fallback.
        } finally {
          video.pause();
          video.currentTime = 0;
        }
      };
      void unlock();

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
              if (video.duration && isFinite(video.duration)) {
                video.currentTime = heroLocal * video.duration;
              } else if (
                video.readyState < video.HAVE_METADATA &&
                !retryingUnlock
              ) {
                // Autoplay was likely blocked and the unlock above never
                // ran (readyState stuck at 0 with no duration). Retry once
                // the user starts scrolling, which itself counts as a user
                // gesture on browsers that require one.
                retryingUnlock = true;
                video
                  .play()
                  .then(() => video.pause())
                  .catch(() => {})
                  .finally(() => {
                    retryingUnlock = false;
                  });
              }
            } else if (video.duration && isFinite(video.duration)) {
              // Hold on the final frame throughout the bubble phase.
              video.currentTime = video.duration;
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
    videoRef,
    foldRef,
    bgRef,
    canvasWrapRef,
    navWrapRef,
    sceneRefs,
    scrollCueRef,
  ]);
}
