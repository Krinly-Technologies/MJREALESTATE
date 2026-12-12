"use client";

import { useRef, type ReactNode } from "react";
import { useGsapReveal } from "@/hooks/useGsapReveal";

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "span";
}

/** Scroll-triggered fade/rise-in reveal, shared by every post-hero section. */
export default function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useGsapReveal(ref, { delay, y });
  const Tag = as;
  return (
    <Tag ref={ref as never} className={className} style={{ opacity: 0 }}>
      {children}
    </Tag>
  );
}
