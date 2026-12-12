"use client";

import { forwardRef } from "react";

const ScrollIndicator = forwardRef<HTMLDivElement>(function ScrollIndicator(
  _,
  ref
) {
  return (
    <div
      ref={ref}
      className="absolute right-5 top-1/2 z-20 -translate-y-1/2 flex flex-col items-center gap-2 text-white/85 sm:right-8"
    >
      <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
      <span className="relative h-9 w-[1.5px] overflow-hidden bg-white/25">
        <span className="absolute inset-x-0 top-0 h-3 w-full animate-[scrollcue_1.6s_ease-in-out_infinite] bg-white" />
      </span>
      <style>{`
        @keyframes scrollcue {
          0% { transform: translateY(-100%); opacity: 0; }
          20% { opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(260%); opacity: 0; }
        }
      `}</style>
    </div>
  );
});

export default ScrollIndicator;
