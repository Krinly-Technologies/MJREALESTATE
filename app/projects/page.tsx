import type { Metadata } from "next";
import ProjectGrid from "@/components/projects/ProjectGrid";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { PROJECTS } from "@/lib/projects";
import { SITE_URL } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Projects — M J Real Estates",
  description:
    "Explore M J Real Estates' plotted developments and residential projects.",
  alternates: { canonical: `${SITE_URL}/projects` },
  openGraph: {
    title: "Projects — M J Real Estates",
    description:
      "Explore M J Real Estates' plotted developments and residential projects.",
    url: `${SITE_URL}/projects`,
    type: "website",
  },
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-mist pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <span className="text-xs font-medium tracking-[0.3em] text-sky-500 uppercase">
          Projects
        </span>
        <h1 className="font-display mt-3 max-w-[20ch] text-3xl font-medium leading-[1.12] text-ink sm:text-5xl">
          Every Project, One Clear View.
        </h1>
        <p className="mt-4 max-w-[56ch] text-base leading-relaxed text-ink/65 sm:text-lg">
          Browse our plotted developments and residential projects. Select a
          project to see its details, masterplan and enquiry options.
        </p>

        <div className="mt-12">
          <ProjectGrid projects={PROJECTS} />
        </div>
      </div>
      <WhatsAppButton floating />
    </main>
  );
}
