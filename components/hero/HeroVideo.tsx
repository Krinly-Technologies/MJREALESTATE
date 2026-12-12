"use client";

import { forwardRef } from "react";

const HeroVideo = forwardRef<HTMLVideoElement>(function HeroVideo(_, ref) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-gradient-to-b from-sky-300 to-sky-500">
      <video
        ref={ref}
        className="h-full w-full object-cover"
        src="/hero.mp4"
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
    </div>
  );
});

export default HeroVideo;
