"use client";

import type { Plot, Project } from "@/lib/projects";
import { buildWhatsAppLink } from "@/lib/site-config";

const STATUS_LABEL: Record<Plot["status"], string> = {
  available: "Available",
  reserved: "Reserved",
  sold: "Sold",
};

export default function PlotInfoPanel({
  project,
  plot,
}: {
  project: Project;
  plot: Plot | null;
}) {
  if (!plot) {
    return (
      <div className="flex h-full flex-col justify-center rounded-2xl border border-sky-900/10 bg-white/70 p-6 text-center">
        <p className="text-sm text-ink/55">
          Tap or click a plot to view its details.
        </p>
      </div>
    );
  }

  const waLink = buildWhatsAppLink(
    `Hi, I'm interested in ${plot.number} at ${project.name}.`
  );

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-sky-900/10 bg-white p-6 shadow-[0_20px_50px_-25px_rgba(23,79,130,0.3)]">
      <div>
        <span
          className={`inline-block rounded-full px-3 py-1 text-[11px] font-medium tracking-wide uppercase ${
            plot.status === "available"
              ? "bg-sky-500/15 text-sky-900"
              : plot.status === "reserved"
                ? "bg-amber-500/15 text-amber-700"
                : "bg-ink/10 text-ink/50"
          }`}
        >
          {STATUS_LABEL[plot.status]} (demo data)
        </span>
        <h3 className="font-display mt-3 text-2xl font-medium text-ink">
          {plot.number}
        </h3>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between border-b border-ink/5 pb-2">
            <dt className="text-ink/50">Dimensions</dt>
            <dd className="font-medium text-ink">{plot.dimensions}</dd>
          </div>
          <div className="flex justify-between border-b border-ink/5 pb-2">
            <dt className="text-ink/50">Area</dt>
            <dd className="font-medium text-ink">{plot.areaSqft} sq.ft</dd>
          </div>
          <div className="flex justify-between pb-1">
            <dt className="text-ink/50">Price</dt>
            <dd className="font-medium text-ink">{plot.price}</dd>
          </div>
        </dl>
      </div>

      {plot.status !== "sold" &&
        (waLink ? (
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02] hover:bg-sky-500/90"
          >
            Enquire About This Plot
          </a>
        ) : (
          <a
            href="#enquire"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-sky-500 px-6 py-3 text-sm font-medium text-white transition-transform hover:scale-[1.02] hover:bg-sky-500/90"
          >
            Enquire About This Plot
          </a>
        ))}
    </div>
  );
}
