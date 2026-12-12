"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";

const FAQS = [
  {
    q: "What plot sizes are available?",
    a: "Plot sizes vary by project. Exact dimensions and areas are listed on each project's page once verified inventory is available — please check the relevant project or get in touch for current sizes.",
  },
  {
    q: "Can I schedule a site visit?",
    a: "Yes. Submit an enquiry with your preferred date and time, and our team will confirm a site visit and share directions.",
  },
  {
    q: "How can I enquire about pricing?",
    a: "Starting prices are shown where available on project cards. For a detailed quote on a specific plot or unit, submit an enquiry or reach out to our team directly.",
  },
  {
    q: "What documents should I verify?",
    a: "We recommend reviewing title documents, approvals and encumbrance details for any property before purchase. Our team can share the documentation available for a specific project on request.",
  },
  {
    q: "What is the purchase process?",
    a: "In general: explore a property, submit an enquiry, speak with our team, schedule a site visit, and complete the purchase. See the 'Your Journey To Ownership' section above for details.",
  },
  {
    q: "How do I contact the team?",
    a: "Use the enquiry form or WhatsApp button on this site, and our team will get back to you.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-10 lg:px-10">
        <SectionHeading
          eyebrow="FAQ"
          title="Everything You Need To Know Before You Decide."
          subtitle="Find answers to common questions about our projects, process and documentation."
        />

        <div className="divide-y divide-ink/10 rounded-2xl bg-white/70 px-2">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 0.04} className="px-4">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="text-sm font-medium text-ink sm:text-base">
                    {item.q}
                  </span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-sky-500 transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div
                  className="grid overflow-hidden transition-all duration-300 ease-out"
                  style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                  }}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-sm leading-relaxed text-ink/60">
                      {item.a}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
