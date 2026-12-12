"use client";

import { useEffect, type RefObject } from "react";
import { getGsap } from "@/lib/gsap";

interface Options {
  delay?: number;
  y?: number;
}

/** Fades + rises an element into place once it scrolls near the viewport. */
export function useGsapReveal(
  ref: RefObject<HTMLElement | null>,
  { delay = 0, y = 28 }: Options = {}
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      el.style.opacity = "1";
      return;
    }

    const { gsap } = getGsap();
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [ref, delay, y]);
}
