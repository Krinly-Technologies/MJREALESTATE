import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import MasterplanExperience from "@/components/masterplan/MasterplanExperience";
import { PROJECTS } from "@/lib/projects";

export default function InteractiveMasterplan() {
  const project = PROJECTS[0];

  return (
    <section id="masterplan" className="relative bg-mist py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeading
          eyebrow="Interactive Masterplan"
          title="See Your Future Take Shape."
          subtitle="Explore the development, discover plots and find the space that fits your vision."
        />

        <Reveal y={40} className="mt-12">
          <MasterplanExperience project={project} />
        </Reveal>

        <p className="mt-6 text-xs text-ink/40">
          Layout and plot details shown are a demonstration of the
          interaction, not verified inventory for {project.name}. Drag to
          rotate, scroll/pinch to zoom, and tap a plot to select it.
        </p>
      </div>
    </section>
  );
}
