"use client";

import { useRef } from "react";
import { useLenis } from "@/hooks/useLenis";
import { useHeroScroll } from "@/hooks/useHeroScroll";
import { SCENES } from "@/lib/animation-config";
import HeroFrameSequence, {
  type HeroFrameSequenceHandle,
} from "./HeroFrameSequence";
import HeroNavigation from "./HeroNavigation";
import HeroTypography from "./HeroTypography";
import ScrollIndicator from "./ScrollIndicator";
import BubbleCanvas from "./BubbleCanvas";

export default function HeroSection() {
  const pinRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HeroFrameSequenceHandle>(null);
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
    frameRef,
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

      {/* The scroll-scrubbed frame sequence — this exact element folds into
          the bubble in phase B, not a separate clone. Rendered as canvas
          frames rather than a <video> so scrubbing is frame-accurate and
          correct on mobile (see lib/hero-frames.ts for why). */}
      <div
        ref={foldRef}
        className="absolute inset-0 overflow-hidden will-change-transform"
        style={{ transformOrigin: "50% 50%" }}
      >
        <HeroFrameSequence ref={frameRef} />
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
