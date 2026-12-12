"use client";

import type { RefObject } from "react";
import { SCENES } from "@/lib/animation-config";
import ParallaxHeadline from "./ParallaxHeadline";

interface Props {
  sceneRefs: RefObject<(HTMLDivElement | null)[]>;
}

export default function HeroTypography({ sceneRefs }: Props) {
  return (
    <div
      className="absolute inset-0 z-20"
      style={{ perspective: "1400px" }}
    >
      {SCENES.map((scene, i) => {
        const isOpening = scene.id === "opening";
        const isFinal = scene.id === "geography";
        return (
          <div
            key={scene.id}
            ref={(el) => {
              if (sceneRefs.current) sceneRefs.current[i] = el;
            }}
            className="absolute inset-0 flex flex-col items-center justify-end text-center opacity-0 px-6 pb-28 sm:px-10 sm:pb-32 lg:pb-36"
            style={{ transformStyle: "preserve-3d", transformOrigin: "50% 100%" }}
          >
            {isOpening && scene.eyebrow && (
              <span
                className="mb-5 text-[11px] sm:text-xs tracking-[0.35em] text-sky-300 font-medium"
                style={{ textShadow: "0 1px 12px rgba(0,0,0,0.55)" }}
              >
                {scene.eyebrow}
              </span>
            )}
            <h1
              className="relative font-display max-w-[16ch] sm:max-w-[20ch] text-[1.65rem] leading-[1.12] sm:text-5xl lg:text-6xl text-white font-medium"
              style={{ textShadow: "0 2px 20px rgba(0,0,0,0.5)" }}
            >
              <ParallaxHeadline text={scene.headline} />
            </h1>
            {isOpening && scene.sub && (
              <p
                className="mt-5 max-w-[30ch] text-sm sm:text-base text-white/85 leading-relaxed"
                style={{ textShadow: "0 1px 14px rgba(0,0,0,0.5)" }}
              >
                {scene.sub}
              </p>
            )}
            {isFinal && (
              <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
                <a
                  href="#"
                  className="rounded-full bg-sky-500 px-7 py-3 text-sm font-medium text-white shadow-[0_8px_30px_rgba(101,184,240,0.45)] transition-transform hover:scale-[1.03] hover:bg-sky-500/90"
                >
                  Explore Our Properties
                </a>
                <a
                  href="#"
                  className="rounded-full border border-white/50 px-7 py-3 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
                >
                  Talk To Our Team
                </a>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
