import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

/**
 * Founder introduction. Replace the placeholders below once the owner
 * supplies verified details — nothing here is invented:
 *  - Photo: public/founder.png
 *  - Name, designation, bio and message: the three string constants below.
 */
const FOUNDER_NAME = "Founder Name";
const FOUNDER_DESIGNATION = "Founder — M J Real Estates";
const FOUNDER_BIO =
  "Add a short, verified introduction of the founder here: background, years in real estate, and what led to starting M J Real Estates.";
const FOUNDER_MESSAGE =
  "Add the founder's personal message or philosophy here — in their own words, on what the company stands for and how it treats every customer.";

export default function FounderIntroduction() {
  return (
    <div className="mx-auto mt-28 max-w-7xl px-6 sm:mt-36 lg:px-10">
      <div className="grid grid-cols-1 items-center gap-12 rounded-[2.5rem] bg-white/70 p-8 shadow-[0_30px_80px_-30px_rgba(23,79,130,0.25)] backdrop-blur-sm sm:p-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 lg:p-16">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.75rem] bg-gradient-to-b from-sky-300/40 to-sky-900/10">
            <Image
              src="/founder.png"
              alt={`${FOUNDER_NAME}, ${FOUNDER_DESIGNATION} — replace with the verified founder photograph`}
              fill
              sizes="(min-width: 1024px) 28vw, 80vw"
              className="object-cover object-top"
            />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-4 -right-4 h-20 w-20 rounded-2xl bg-sky-500/15 blur-xl"
          />
        </Reveal>

        <div>
          <Reveal>
            <span className="text-xs font-medium tracking-[0.3em] text-sky-500 uppercase">
              A Vision Built On Trust
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="font-display mt-3 text-2xl font-medium text-ink sm:text-3xl">
              {FOUNDER_NAME}
            </h3>
            <p className="mt-1 text-sm font-medium text-sky-900/70">
              {FOUNDER_DESIGNATION}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-ink/65">
              {FOUNDER_BIO}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <blockquote className="mt-6 max-w-[56ch] border-l-2 border-sky-500 pl-5 text-base leading-relaxed text-ink/75 italic">
              &ldquo;{FOUNDER_MESSAGE}&rdquo;
            </blockquote>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-6 text-xs text-ink/40">
              Placeholder content — replace the founder photo, name,
              designation, biography and message in{" "}
              <code className="rounded bg-sky-500/10 px-1.5 py-0.5">
                components/sections/FounderIntroduction.tsx
              </code>{" "}
              with verified details before launch.
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
