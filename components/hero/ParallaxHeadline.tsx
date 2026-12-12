"use client";

import { motion, useTransform, type MotionValue } from "framer-motion";
import { useMouseParallax } from "@/hooks/useMouseParallax";

// Back-to-front brand wash, lightest first — echoes BRAND in animation-config.
const LAYER_COLORS = ["#eaf7ff", "#91D0F5", "#65B8F0", "#174F82"];

interface LayerProps {
  text: string;
  depth: number;
  color: string;
  x: MotionValue<number>;
  y: MotionValue<number>;
}

function ParallaxLayer({ text, depth, color, x, y }: LayerProps) {
  const rotateX = useTransform(y, (v) => v * -4 * depth);
  const rotateY = useTransform(x, (v) => v * 6 * depth);
  const translateX = useTransform(x, (v) => v * 5 * depth);
  const translateY = useTransform(y, (v) => v * 5 * depth);

  return (
    <motion.span
      aria-hidden="true"
      className="absolute inset-0 block"
      style={{
        color,
        opacity: Math.max(0.12, 0.38 - depth * 0.07),
        zIndex: -depth,
        scale: 1 - depth * 0.045,
        rotateX,
        rotateY,
        translateX,
        translateY,
        pointerEvents: "none",
      }}
    >
      {text}
    </motion.span>
  );
}

export default function ParallaxHeadline({ text }: { text: string }) {
  const { x, y } = useMouseParallax();
  const rotateX = useTransform(y, (v) => v * -2.5);
  const rotateY = useTransform(x, (v) => v * 3.5);

  return (
    <span
      className="relative block"
      style={{ transformStyle: "preserve-3d", perspective: 900 }}
    >
      {LAYER_COLORS.map((color, i) => (
        <ParallaxLayer
          key={i}
          text={text}
          depth={i + 1}
          color={color}
          x={x}
          y={y}
        />
      ))}
      <motion.span className="relative block" style={{ rotateX, rotateY }}>
        {text}
      </motion.span>
    </span>
  );
}
