"use client";

import { useEffect, useRef } from "react";
import { TALLY_FORM_URL } from "@/lib/site-config";

interface Props {
  projectSlug?: string;
  projectName?: string;
  plotNumber?: string;
  sourcePage?: string;
  className?: string;
}

/**
 * Embeds the Tally enquiry form. Hidden fields follow Tally's documented
 * convention of appending `hidden_<field>` query params to the form URL —
 * create matching hidden fields named e.g. "project", "plot", "source" in
 * the Tally form builder for these to populate.
 *
 * Configure NEXT_PUBLIC_TALLY_FORM_URL in .env.local (see .env.local.example).
 * Until it's set, a clearly labeled placeholder renders instead of a guessed
 * form id.
 */
export default function TallyEnquiryForm({
  projectSlug,
  projectName,
  plotNumber,
  sourcePage,
  className = "",
}: Props) {
  const loaded = useRef(false);

  useEffect(() => {
    if (!TALLY_FORM_URL || loaded.current) return;
    loaded.current = true;
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    document.body.appendChild(script);
    return () => {
      document.body.removeChild(script);
    };
  }, []);

  if (!TALLY_FORM_URL) {
    return (
      <div
        className={`rounded-2xl border border-sky-500/20 bg-white/70 p-8 text-center ${className}`}
      >
        <p className="font-display text-lg text-ink">
          Enquiry form not yet connected
        </p>
        <p className="mx-auto mt-2 max-w-[44ch] text-sm text-ink/60">
          Set <code className="rounded bg-sky-500/10 px-1.5 py-0.5 text-sky-900">
            NEXT_PUBLIC_TALLY_FORM_URL
          </code>{" "}
          in your environment to the real Tally form URL (see{" "}
          <code className="rounded bg-sky-500/10 px-1.5 py-0.5 text-sky-900">
            .env.local.example
          </code>
          ) to activate enquiries here.
        </p>
      </div>
    );
  }

  const params = new URLSearchParams({ alignLeft: "1", hideTitle: "1" });
  if (sourcePage) params.set("hidden_source", sourcePage);
  if (projectSlug) params.set("hidden_project_slug", projectSlug);
  if (projectName) params.set("hidden_project", projectName);
  if (plotNumber) params.set("hidden_plot", plotNumber);
  if (typeof window !== "undefined") {
    const search = new URLSearchParams(window.location.search);
    const campaign = search.get("utm_campaign");
    if (campaign) params.set("hidden_campaign", campaign);
  }

  const src = `${TALLY_FORM_URL}?${params.toString()}`;

  return (
    <div className={className}>
      <iframe
        data-tally-src={src}
        loading="lazy"
        width="100%"
        height="500"
        title="M J Real Estates enquiry form"
        className="rounded-2xl"
      />
      <p className="mt-3 text-xs text-ink/50">
        By submitting, you agree to be contacted by M J Real Estates about
        this enquiry. We do not share your details with third parties.
      </p>
    </div>
  );
}
