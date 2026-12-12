import type { Project } from "@/lib/projects";
import ProjectCard from "./ProjectCard";
import Reveal from "@/components/ui/Reveal";

export default function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, i) => (
        <Reveal key={project.slug} delay={i * 0.06}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </div>
  );
}
