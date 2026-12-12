import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectGrid from "@/components/projects/ProjectGrid";
import Reveal from "@/components/ui/Reveal";
import { PROJECTS } from "@/lib/projects";

export default function ProjectShowcase() {
  return (
    <section id="projects" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Projects Showcase"
            title="Find The Space That Feels Right."
            subtitle="Explore our premium projects and find a property that matches your aspirations."
          />
          <Reveal delay={0.1}>
            <Link
              href="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-sky-500 px-7 py-3 text-sm font-medium text-white shadow-[0_12px_30px_rgba(101,184,240,0.35)] transition-transform hover:scale-[1.03] hover:bg-sky-500/90"
            >
              View All Projects <span aria-hidden>→</span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-12">
          <ProjectGrid projects={PROJECTS} />
        </div>

        <p className="mt-8 text-xs text-ink/40">
          Projects shown are demonstration listings pending verified details
          from the owner. See{" "}
          <code className="rounded bg-sky-500/10 px-1.5 py-0.5">
            lib/projects.ts
          </code>{" "}
          to replace them with real inventory.
        </p>
      </div>
    </section>
  );
}
