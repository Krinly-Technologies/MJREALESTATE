import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/**
 * Proximity badges below are placeholders ("—") rather than invented travel
 * times. Once real project coordinates and verified distances/times exist,
 * replace LOCATION_POINTS with real labels and durations.
 */
const LOCATION_POINTS = [
  { label: "Chennai", note: "distance on request" },
  { label: "Schools", note: "distance on request" },
  { label: "Hospitals", note: "distance on request" },
  { label: "IT Parks", note: "distance on request" },
];

export default function LocationShowcase() {
  return (
    <section
      id="location"
      className="relative overflow-hidden bg-sky-900 py-24 sm:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-full w-full -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(145,208,245,0.18),transparent_60%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Location Showcase"
          title="Location Is Where Possibility Begins."
          subtitle="Explore property opportunities in locations that connect you to the places that matter."
          light
        />

        <Reveal y={40} className="mt-12">
          <div className="relative aspect-[16/8] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] sm:aspect-[16/7]">
            <Image
              src="/assets/aerial-residential-subdivision.jpg"
              alt="Aerial view of a residential suburb, illustrative imagery"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/50 via-transparent to-transparent" />

            {/* subtle animated location marker — illustrative, not tied to real coordinates yet */}
            <span className="absolute left-[38%] top-[42%] flex h-4 w-4">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-75" />
              <span className="relative inline-flex h-4 w-4 rounded-full bg-sky-300 ring-4 ring-white/40" />
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
            {LOCATION_POINTS.map((point, i) => (
              <div key={point.label} className="flex items-center gap-3">
                {i > 0 && (
                  <span className="hidden h-px w-8 bg-white/20 sm:block" />
                )}
                <div>
                  <p className="text-sm font-medium text-white">
                    {point.label}
                  </p>
                  <p className="text-xs text-white/50">{point.note}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
