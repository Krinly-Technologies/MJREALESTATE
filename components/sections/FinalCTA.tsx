import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import TallyEnquiryForm from "@/components/forms/TallyEnquiryForm";

export default function FinalCTA() {
  return (
    <section id="enquire" className="relative overflow-hidden bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
        <div>
          <Reveal>
            <span className="text-xs font-medium tracking-[0.3em] text-sky-500 uppercase">
              Final CTA
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display mt-3 max-w-[16ch] text-3xl font-medium leading-[1.12] text-ink sm:text-4xl lg:text-5xl">
              Your Future Deserves A Place To Begin.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-ink/65 sm:text-lg">
              Tell us what you&apos;re looking for. Our team will help you
              explore the right property opportunities.
            </p>
          </Reveal>

          <Reveal delay={0.16} className="mt-8">
            <TallyEnquiryForm sourcePage="final-cta" />
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href="#enquire"
                className="inline-flex items-center gap-2 rounded-full bg-sky-500 px-8 py-3.5 text-sm font-medium text-white shadow-[0_12px_30px_rgba(101,184,240,0.35)] transition-transform hover:scale-[1.03] hover:bg-sky-500/90"
              >
                Enquire About a Plot
              </a>
              <WhatsAppButton
                message="Hi, I'd like to start a conversation about a property."
                className="inline-flex items-center gap-2 rounded-full border border-sky-900/15 px-8 py-3.5 text-sm font-medium text-ink transition-colors hover:bg-white"
              >
                Start a Conversation
              </WhatsAppButton>
            </div>
          </Reveal>
        </div>

        <Reveal y={40}>
          <div className="relative aspect-[6/5] w-full overflow-hidden rounded-[2rem] shadow-[0_40px_100px_-25px_rgba(23,79,130,0.4)]">
            <Image
              src="/assets/villa-pool-modern.jpg"
              alt="Contemporary villa with landscaped surroundings, illustrative imagery"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-sky-900/20 via-transparent to-transparent" />
          </div>
        </Reveal>
      </div>

      <WhatsAppButton floating />
    </section>
  );
}
