import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { academicProjects, projects, type Project } from "@/content/projects";
import { ProjectPreview, Section, StatusBadge, TechTag } from "../ui";

function ProjectCard({ project }: { project: Project }) {
  const demo = project.links.find((l) => l.label === "Live Demo");
  const visibleTech = project.tech.slice(0, 4);
  const extra = project.tech.length - visibleTech.length;

  return (
    <article className="group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_24px_60px_-36px_rgb(0_0_0/0.55)]">
      <div className="aspect-[16/10] border-b border-line">
        <ProjectPreview project={project} />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">
            {project.categories.join(" · ")}
          </p>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-tight text-ink">
          {/* Stretched link: the whole card opens the case study. */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
          {project.altTitle ? (
            <span lang={project.altTitle.lang} dir="rtl" className="ml-2 font-arabic text-base font-normal text-muted">
              {project.altTitle.text}
            </span>
          ) : null}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="mt-4 rounded-lg bg-surface-2 px-3.5 py-3">
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent">My contribution</p>
          <p className="mt-1 text-sm leading-relaxed text-ink">
            {project.contributions ? (
              project.contributions.join(" · ")
            ) : (
              <span className="text-subtle">Details coming soon</span>
            )}
          </p>
          {project.team ? <p className="mt-1.5 text-xs text-subtle">Team: {project.team}</p> : null}
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {visibleTech.map((t) => (
            <li key={t}>
              <TechTag name={t} size="sm" />
            </li>
          ))}
          {extra > 0 ? (
            <li className="self-center px-1 font-mono text-xs text-subtle">+{extra}</li>
          ) : null}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
            <FileText className="size-4" aria-hidden="true" />
            Case study
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          {demo ? (
            <a
              href={demo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 inline-flex h-9 items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-medium text-accent-ink transition hover:opacity-90"
            >
              Live Demo
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      index="03"
      kicker="projects"
      title="Selected projects"
      intro="Games, web platforms, AI, and hardware. For team projects, each card states my own contribution separately from the team's work."
    >
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <li key={p.slug} className="flex">
            <ProjectCard project={p} />
          </li>
        ))}
      </ul>

      <div className="mt-16">
        <h3 className="font-mono text-sm text-accent">
          <span className="text-subtle">./</span>academic-projects
        </h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {academicProjects.map((p) => (
            <li
              key={p.title}
              className="rounded-xl border border-dashed border-line-strong px-4 py-4"
            >
              <p className="font-medium text-ink">
                {p.title}
                {p.note ? <span className="text-muted"> ({p.note})</span> : null}
              </p>
              <p className="mt-1 font-mono text-xs text-subtle">{"// details coming soon"}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
