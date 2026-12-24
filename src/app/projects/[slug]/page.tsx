import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, UsersRound } from "lucide-react";
import { siGithub } from "simple-icons";
import { getProject, projects } from "@/content/projects";
import { MediaSlot, Pending, ProjectPreview, StatusBadge, TechTag } from "@/components/ui";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];
  const repos = [
    ...new Set(
      project.media.flatMap((m) => (m.link && m.link.href.startsWith("https://github.com/") ? [m.link.href] : [])),
    ),
  ];

  return (
    <article className="mx-auto max-w-6xl px-5 pb-24 pt-28 sm:px-8 sm:pt-32">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        cd ../projects
      </Link>

      <header className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-subtle">
              {project.categories.join(" · ")}
            </p>
            <StatusBadge status={project.status} />
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {project.title}
            {project.altTitle ? (
              <span
                lang={project.altTitle.lang}
                dir="rtl"
                className="ml-3 font-arabic text-2xl font-normal text-muted sm:text-3xl"
              >
                {project.altTitle.text}
              </span>
            ) : null}
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted">{project.summary}</p>
          {project.links.length > 0 ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 font-medium text-accent-ink transition hover:opacity-90"
                >
                  {l.label}
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ))}
            </div>
          ) : null}
        </div>
        <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-line">
          <ProjectPreview project={project} />
        </div>
      </header>

      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0 space-y-12">
          <section aria-labelledby="overview">
            <h2 id="overview" className="font-mono text-sm text-accent">
              # overview
            </h2>
            <div className="mt-4 space-y-4 text-[17px] leading-relaxed text-muted">
              {project.overview.map((p) => (
                <p key={p.slice(0, 32)} className="text-pretty">
                  {p}
                </p>
              ))}
            </div>
          </section>

          {project.caseStudy.map((s, i) => (
            <section key={s.title} aria-labelledby={`cs-${i}`}>
              <h2 id={`cs-${i}`} className="text-xl font-semibold text-ink">
                <span className="mr-2 font-mono text-sm text-subtle">{String(i + 1).padStart(2, "0")}</span>
                {s.title}
              </h2>
              <div className="mt-3 space-y-3">
                {s.body?.map((p) => (
                  <p key={p.slice(0, 32)} className="text-pretty leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
                {s.placeholder ? <Pending>{s.placeholder}</Pending> : null}
              </div>
            </section>
          ))}

          <section aria-labelledby="media">
            <h2 id="media" className="font-mono text-sm text-accent">
              # media
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {project.media.map((m) => (
                <MediaSlot key={m.caption} item={m} />
              ))}
            </div>
          </section>

          {project.documents?.length ? (
            <section aria-labelledby="documents">
              <h2 id="documents" className="font-mono text-sm text-accent">
                # documents
              </h2>
              <ul className="mt-4 space-y-3">
                {project.documents.map((d) => (
                  <li key={d.href}>
                    <a
                      href={d.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                        <FileText className="size-5" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-medium text-ink">{d.title}</span>
                        <span className="block font-mono text-xs text-subtle">{d.meta}</span>
                      </span>
                      <ArrowUpRight
                        className="size-4 shrink-0 text-subtle transition-colors group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="space-y-5 lg:sticky lg:top-24 lg:h-fit">
          {project.teamEffort || !project.contributions ? null : (
            <div className="rounded-2xl border border-accent/40 bg-surface p-5">
              <h2 className="font-mono text-xs uppercase tracking-wider text-accent">Individual contributions</h2>
              <ul className="mt-3 space-y-2.5">
                {project.contributions.map((c) => (
                  <li key={c} className="flex gap-2.5 text-sm text-ink">
                    <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {project.team ? (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">Team context</h2>
              <p className="mt-3 flex gap-2.5 text-sm text-ink">
                <UsersRound className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                {project.team}
              </p>
            </div>
          ) : null}

          <div className="rounded-2xl border border-line bg-surface p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">Tech</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <li key={t}>
                  <TechTag name={t} size="sm" />
                </li>
              ))}
            </ul>
          </div>

          {repos.length > 0 ? (
            <div className="rounded-2xl border border-line bg-surface p-5">
              <h2 className="font-mono text-xs uppercase tracking-wider text-subtle">Source code</h2>
              <ul className="mt-3 space-y-2">
                {repos.map((href) => (
                  <li key={href}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-ink transition-colors hover:border-accent"
                    >
                      <svg viewBox="0 0 24 24" className="size-5 shrink-0 fill-current text-accent" aria-hidden="true">
                        <path d={siGithub.path} />
                      </svg>
                      <span className="min-w-0 flex-1 truncate font-mono text-xs">
                        {href.split("/").pop()}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-subtle transition-colors group-hover:text-accent" aria-hidden="true" />
                      <span className="sr-only">(opens GitHub in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>

      <nav aria-label="More projects" className="mt-20 border-t border-line pt-8">
        <Link
          href={`/projects/${next.slug}`}
          className="group flex items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-accent"
        >
          <span>
            <span className="block font-mono text-xs text-subtle">next project</span>
            <span className="mt-1 block text-xl font-semibold text-ink">{next.title}</span>
          </span>
          <ArrowRight className="size-5 text-accent transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </nav>
    </article>
  );
}
