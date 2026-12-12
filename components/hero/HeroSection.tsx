"use client";

import { useRef } from "react";
import { useLenis } from "@/hooks/useLenis";
import { useHeroScroll } from "@/hooks/useHeroScroll";
import { SCENES } from "@/lib/animation-config";
import HeroVideo from "./HeroVideo";
import HeroNavigation from "./HeroNavigation";
import HeroTypography from "./HeroTypography";
import ScrollIndicator from "./ScrollIndicator";
import BubbleCanvas from "./BubbleCanvas";

export default function HeroSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const foldRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const navWrapRef = useRef<HTMLDivElement>(null);
  const sceneRefs = useRef<(HTMLDivElement | null)[]>(
    new Array(SCENES.length).fill(null)
  );
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useLenis();
  useHeroScroll({
    pinRef,
    videoRef,
    foldRef,
    bgRef,
    canvasWrapRef,
    navWrapRef,
    sceneRefs,
    scrollCueRef,
  });

  return (
    <div
      ref={pinRef}
      className="relative h-screen w-full overflow-hidden bg-mist"
    >
      {/* Revealed as the folding video shrinks away; becomes the next
          section's background by the end of the expansion. */}
      <div ref={bgRef} className="absolute inset-0 bg-mist" />

      {/* The actual scrubbed video — this exact element folds into the
          bubble in phase B, not a separate clone. */}
      <div
        ref={foldRef}
        className="absolute inset-0 overflow-hidden will-change-transform"
        style={{ transformOrigin: "50% 50%" }}
      >
        <HeroVideo ref={videoRef} />
      </div>

      <BubbleCanvas ref={canvasWrapRef} />

      <div ref={navWrapRef}>
        <HeroNavigation />
      </div>
      <HeroTypography sceneRefs={sceneRefs} />
      <ScrollIndicator ref={scrollCueRef} />
    </div>
  );
}
