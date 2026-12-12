import Image from "next/image";
import {
  ShieldCheck,
  Handshake,
  FileCheck2,
  Home,
  Headset,
} from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const HIGHLIGHTS = [
  { icon: ShieldCheck, title: "Clear Information" },
  { icon: Handshake, title: "Transparent Process" },
  { icon: FileCheck2, title: "Verified Documentation" },
  { icon: Home, title: "Site Visit Support" },
  { icon: Headset, title: "Dedicated Assistance" },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-10">
        <div>
          <SectionHeading
            eyebrow="Why M J Real Estates"
            title="Confidence In Every Property Decision."
            subtitle="Transparent. Trusted. Hassle-Free."
          />

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {HIGHLIGHTS.map(({ icon: Icon, title }, i) => (
              <Reveal key={title} delay={i * 0.05}>
                <div className="flex h-full flex-col items-center gap-3 rounded-2xl bg-white/80 p-5 text-center shadow-[0_15px_35px_-20px_rgba(23,79,130,0.3)]">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-500/10 text-sky-900">
                    <Icon className="h-5.5 w-5.5" strokeWidth={1.75} />
                  </span>
                  <p className="text-sm font-medium text-ink">{title}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal y={40}>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_90px_-25px_rgba(23,79,130,0.35)]">
            <Image
              src="/assets/villa-dusk-contemporary.jpg"
              alt="Contemporary residential property at dusk, illustrative imagery"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
