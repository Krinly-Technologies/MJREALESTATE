import type { ReactNode } from "react";
import Reveal from "./Reveal";

interface Props {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  className = "",
}: Props) {
  return (
    <div
      className={`${align === "center" ? "text-center items-center" : "text-left items-start"} flex flex-col ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={`mb-3 text-xs font-medium tracking-[0.3em] uppercase ${
              light ? "text-sky-300" : "text-sky-500"
            }`}
          >
            {eyebrow}
          </span>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={`font-display max-w-[18ch] text-3xl leading-[1.12] font-medium sm:text-4xl lg:text-5xl ${
            light ? "text-white" : "text-ink"
          }`}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.1}>
          <p
            className={`mt-4 max-w-[48ch] text-base leading-relaxed sm:text-lg ${
              light ? "text-white/75" : "text-ink/65"
            }`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
