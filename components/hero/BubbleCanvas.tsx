"use client";

import { forwardRef } from "react";
import { Canvas } from "@react-three/fiber";
import BubbleScene from "./BubbleScene";

/**
 * Thin presentational wrapper around the procedural bubble's R3F canvas.
 * Positioned by its parent; the fold/expansion choreography lives in
 * useHeroScroll, which drives BubbleScene via the shared scrollStore.
 */
const BubbleCanvas = forwardRef<HTMLDivElement>(function BubbleCanvas(_, ref) {
  return (
    <div ref={ref} className="absolute inset-0 pointer-events-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[2, 3, 4]} intensity={1.1} color="#eaf7ff" />
        <pointLight position={[-3, -2, 3]} intensity={0.4} color="#174F82" />
        <BubbleScene />
      </Canvas>
    </div>
  );
});

export default BubbleCanvas;
