"use client";

import { useRef } from "react";
import { useEffect } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { getGsap } from "@/lib/gsap";

const STEPS = [
  { n: 1, title: "Explore a Property" },
  { n: 2, title: "Submit An Enquiry" },
  { n: 3, title: "Speak With Our Team" },
  { n: 4, title: "Schedule A Site Visit" },
  { n: 5, title: "Complete The Purchase" },
];

export default function BuyingJourney() {
  const lineRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const line = lineRef.current;
    const section = sectionRef.current;
    if (!line || !section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      line.style.transform = "scaleX(1)";
      return;
    }

    const { gsap } = getGsap();
    const tween = gsap.fromTo(
      line,
      { scaleX: 0 },
      {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          end: "bottom 60%",
          scrub: 0.6,
        },
      }
    );

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-sky-900 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Buying Journey"
          title="Your Journey To Ownership, Made Clear."
          light
        />

        {/* desktop: horizontal timeline */}
        <div className="relative mt-16 hidden sm:block">
          <div className="absolute left-0 right-0 top-5 h-px bg-white/15" />
          <div
            ref={lineRef}
            className="absolute left-0 right-0 top-5 h-px origin-left bg-sky-300"
            style={{ transform: "scaleX(0)" }}
          />
          <ol className="relative grid grid-cols-5 gap-4">
            {STEPS.map((step) => (
              <li key={step.n} className="flex flex-col items-center text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-sky-300/40 bg-sky-900 text-sm font-medium text-sky-300">
                  {step.n}
                </span>
                <p className="mt-4 max-w-[14ch] text-sm font-medium text-white/85">
                  {step.title}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* mobile: vertical timeline */}
        <ol className="relative mt-12 space-y-8 border-l border-white/15 pl-6 sm:hidden">
          {STEPS.map((step) => (
            <li key={step.n} className="relative">
              <span className="absolute -left-[1.95rem] flex h-8 w-8 items-center justify-center rounded-full border border-sky-300/40 bg-sky-900 text-xs font-medium text-sky-300">
                {step.n}
              </span>
              <p className="text-sm font-medium text-white/85">{step.title}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
