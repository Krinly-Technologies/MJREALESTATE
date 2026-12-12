import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import FounderIntroduction from "./FounderIntroduction";

export default function BrandIntroduction() {
  return (
    <section
      id="brand"
      className="relative overflow-hidden bg-mist pt-28 pb-24 sm:pt-36 sm:pb-32"
    >
      {/* soft bubble-continuation glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/3 h-72 w-72 rounded-full bg-sky-500/20 blur-3xl"
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-10 lg:px-10">
        <div className="order-2 lg:order-1">
          <Reveal>
            <span className="mb-4 inline-block text-xs font-medium tracking-[0.3em] text-sky-500 uppercase">
              Brand Introduction
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display max-w-[14ch] text-4xl leading-[1.1] font-medium text-ink sm:text-5xl lg:text-6xl">
              Not Just Land.
              <br />A Place To Begin.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-ink/65 sm:text-lg">
              Every property represents a possibility. A place to build,
              invest, grow and create something meaningful.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <a
              href="#projects"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-sky-500 px-8 py-3.5 text-sm font-medium text-white shadow-[0_12px_30px_rgba(101,184,240,0.35)] transition-transform hover:scale-[1.03] hover:bg-sky-500/90"
            >
              Explore Our Projects
              <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>

        <div className="order-1 lg:order-2">
          <Reveal y={40} className="relative">
            <div className="relative aspect-[6/5] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-20px_rgba(23,79,130,0.35)]">
              <Image
                src="/assets/villa-white-modern.jpg"
                alt="Contemporary residential villa, illustrative architectural imagery"
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-sky-900/20 via-transparent to-sky-300/10" />
            </div>
            {/* floating "terrain" accent beneath the image, echoing the hero's floating-land motif */}
            <div
              aria-hidden
              className="absolute -bottom-6 left-1/2 h-10 w-[85%] -translate-x-1/2 rounded-[50%] bg-sky-900/15 blur-xl"
            />
          </Reveal>
        </div>
      </div>

      <FounderIntroduction />
    </section>
  );
}
