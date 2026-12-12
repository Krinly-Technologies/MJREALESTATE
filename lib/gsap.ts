"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function getGsap() {
  if (!registered && typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
    // Mobile browsers resize the viewport (and fire a resize event) when the
    // address bar/toolbar shows or hides while scrolling. Without this,
    // ScrollTrigger recalculates every pinned trigger mid-gesture, which is
    // what makes the pinned hero video glitch/blank out on phones.
    ScrollTrigger.config({ ignoreMobileResize: true });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export { gsap, ScrollTrigger };
