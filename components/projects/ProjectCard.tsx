import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-[0_20px_50px_-25px_rgba(23,79,130,0.35)] transition-transform duration-300 hover:-translate-y-1.5"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={project.heroImage}
          alt={`${project.name} — illustrative imagery`}
          fill
          sizes="(min-width: 1024px) 30vw, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.06]"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium tracking-wide text-sky-900 uppercase">
          {project.status}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-medium text-ink">
          {project.name}
        </h3>
        <p className="mt-1 text-sm text-ink/55">{project.location}</p>
        <div className="mt-4 flex items-center justify-between">
          {project.startingPrice ? (
            <p className="text-sm text-ink/70">
              <span className="font-medium text-sky-900">
                {project.startingPrice.split(" ")[0]}
              </span>{" "}
              {project.startingPrice.split(" ").slice(1).join(" ")}
            </p>
          ) : (
            <span />
          )}
          <span className="inline-flex items-center gap-1 text-sm font-medium text-sky-500 transition-transform group-hover:translate-x-1">
            Explore <span aria-hidden>→</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
