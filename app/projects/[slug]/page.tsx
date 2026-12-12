import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import MasterplanExperience from "@/components/masterplan/MasterplanExperience";
import TallyEnquiryForm from "@/components/forms/TallyEnquiryForm";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { PROJECTS, getProjectBySlug } from "@/lib/projects";
import { SITE_URL } from "@/lib/site-config";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.name} — M J Real Estates`,
    description: project.summary,
    alternates: { canonical: `${SITE_URL}/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — M J Real Estates`,
      description: project.summary,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: [{ url: project.heroImage }],
      type: "website",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="min-h-screen bg-mist pb-24 pt-28 sm:pt-36">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Link
          href="/projects"
          className="text-sm font-medium text-sky-500 hover:underline"
        >
          ← All Projects
        </Link>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
          <div>
            <span className="inline-block rounded-full bg-sky-500/15 px-3 py-1 text-[11px] font-medium tracking-wide text-sky-900 uppercase">
              {project.status} — demo listing
            </span>
            <h1 className="font-display mt-3 text-3xl font-medium text-ink sm:text-5xl">
              {project.name}
            </h1>
            <p className="mt-2 text-base text-ink/60">{project.location}</p>
          </div>
          {project.startingPrice && (
            <p className="text-lg font-medium text-sky-900">
              {project.startingPrice}
            </p>
          )}
        </div>

        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[2rem] shadow-[0_30px_80px_-25px_rgba(23,79,130,0.35)]">
          <Image
            src={project.heroImage}
            alt={`${project.name} — illustrative imagery`}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
        </div>

        <p className="mt-8 max-w-[70ch] text-base leading-relaxed text-ink/70">
          {project.summary}
        </p>

        <ul className="mt-6 flex flex-wrap gap-3">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="rounded-full bg-white px-4 py-2 text-xs font-medium text-ink/70 shadow-sm"
            >
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-medium text-ink">
            Masterplan &amp; Plots
          </h2>
          <p className="mt-2 max-w-[60ch] text-sm text-ink/55">
            Demonstration layout — tap a plot to see its (placeholder)
            details and enquire.
          </p>
          <div className="mt-6">
            <MasterplanExperience project={project} />
          </div>
        </div>

        <div className="mt-16" id="enquire">
          <h2 className="font-display text-2xl font-medium text-ink">
            Enquire About {project.name}
          </h2>
          <div className="mt-6 max-w-xl">
            <TallyEnquiryForm
              projectSlug={project.slug}
              projectName={project.name}
              sourcePage={`project:${project.slug}`}
            />
          </div>
        </div>
      </div>
      <WhatsAppButton floating />
    </main>
  );
}
