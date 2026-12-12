import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

/**
 * No real testimonials have been supplied. Rendering a clearly labeled
 * placeholder rather than inventing customer names, photos or quotes.
 * Replace TESTIMONIALS below with genuine, consented reviews.
 */
interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

const TESTIMONIALS: Testimonial[] = [];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Testimonials"
            title="Real People. Meaningful Property Journeys."
            subtitle="Hear from our happy customers and see how M J Real Estates has helped them."
          />
          <Reveal delay={0.1}>
            <a
              href="#testimonials"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sky-500 px-7 py-3 text-sm font-medium text-white shadow-[0_12px_30px_rgba(101,184,240,0.35)] transition-transform hover:scale-[1.03] hover:bg-sky-500/90"
            >
              Read More Stories <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TESTIMONIALS.length === 0
            ? Array.from({ length: 3 }).map((_, i) => (
                <Reveal key={i} delay={i * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-sky-900/20 bg-white/60 p-6">
                    <div className="h-20 w-20 rounded-full bg-sky-500/10" />
                    <p className="mt-5 text-sm leading-relaxed text-ink/45 italic">
                      Customer testimonial pending — add a genuine, consented
                      quote here.
                    </p>
                    <div className="mt-5">
                      <p className="text-sm font-medium text-ink/50">
                        Customer name
                      </p>
                      <p className="text-xs text-ink/35">Location</p>
                    </div>
                  </div>
                </Reveal>
              ))
            : TESTIMONIALS.map((t, i) => (
                <Reveal key={t.name} delay={i * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-[0_15px_35px_-20px_rgba(23,79,130,0.3)]">
                    <p className="text-sm leading-relaxed text-ink/75 italic">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="mt-5">
                      <p className="text-sm font-medium text-ink">{t.name}</p>
                      <p className="text-xs text-ink/50">{t.location}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
        </div>

        <p className="mt-8 text-xs text-ink/40">
          Add real, consented testimonials in{" "}
          <code className="rounded bg-sky-500/10 px-1.5 py-0.5">
            components/sections/Testimonials.tsx
          </code>{" "}
          to replace this placeholder.
        </p>
      </div>
    </section>
  );
}
