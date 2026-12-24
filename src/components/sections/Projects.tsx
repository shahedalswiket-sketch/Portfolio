import Link from "next/link";
import { ArrowUpRight, FileText, Gamepad2 } from "lucide-react";
import { projects, type Project } from "@/content/projects";
import { ProjectPreview, Section, StatusBadge, TechTag } from "../ui";

/** A live demo or interactive prototype to link from the card: a "Live …" link, else an embedded prototype. */
function getDemo(project: Project) {
  const live = project.links.find((l) => /^(live demo|prototype)$/i.test(l.label));
  if (live) {
    return { href: live.href, label: /prototype/i.test(live.label) ? "Prototype" : "Live Demo" };
  }
  const embed = project.media.find((m) => m.kind === "embed" && m.link?.label === "Open");
  if (embed?.link) return { href: embed.link.href, label: "Prototype" };
  return null;
}

type CardLayout = "stacked" | "wide";

// "wide" puts the image beside the text, for a project shown on its own.
const layoutClasses: Record<CardLayout, { article: string; image: string; body: string }> = {
  stacked: { article: "", image: "", body: "" },
  wide: {
    article: "md:flex-row",
    image: "md:aspect-auto md:min-h-80 md:w-1/2 md:shrink-0 md:border-b-0 md:border-r",
    body: "md:p-7",
  },
};

function ProjectCard({ project, layout = "stacked" }: { project: Project; layout?: CardLayout }) {
  const classes = layoutClasses[layout];
  const demo = getDemo(project);
  const visibleTech = project.tech.slice(0, 4);
  const extra = project.tech.length - visibleTech.length;

  return (
    <article className={`group relative flex w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-line-strong hover:shadow-[0_24px_60px_-36px_rgb(0_0_0/0.55)] ${classes.article}`}>
      <div
        className={`aspect-[16/10] border-b border-line ${classes.image}`}
      >
        <ProjectPreview project={project} />
      </div>

      <div className={`flex flex-1 flex-col p-5 ${classes.body}`}>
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
          {project.teamEffort ? (
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Team project</p>
          ) : project.contributions ? (
            <>
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Individual contribution</p>
              <p className="mt-1 text-sm leading-relaxed text-ink">{project.contributions.join(" · ")}</p>
            </>
          ) : (
            <p className="font-mono text-[11px] uppercase tracking-wider text-accent">Team project</p>
          )}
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
              {demo.label}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}

function GroupHeading({ id, name, note }: { id: string; name: string; note?: string }) {
  return (
    <div className="mb-5">
      <h3 id={id} className="font-mono text-sm text-accent">
        <span className="text-subtle">./</span>
        {name}
      </h3>
      {note ? <p className="mt-1 text-sm text-muted">{note}</p> : null}
    </div>
  );
}

function ProjectGrid({ items, labelledBy }: { items: Project[]; labelledBy: string }) {
  // A single project gets the full width, laid out horizontally; more are shown two per row.
  const layout: CardLayout = items.length === 1 ? "wide" : "stacked";
  return (
    <ul className={`grid gap-5 ${layout === "stacked" ? "md:grid-cols-2" : ""}`} aria-labelledby={labelledBy}>
      {items.map((p) => (
        <li key={p.slug} className="flex">
          <ProjectCard project={p} layout={layout} />
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  const inGroup = (g: NonNullable<Project["group"]>) => projects.filter((p) => (p.group ?? "academic") === g);
  const graduation = inGroup("graduation");
  const academic = inGroup("academic");
  const hackathon = inGroup("hackathon");

  return (
    <Section
      id="projects"
      index="03"
      kicker="projects"
      title="Selected projects"
      intro="Games, web platforms, AI, and hardware. For team projects, each card lists the individual contribution separately from the team's work."
    >
      <div className="space-y-12">
        <div>
          <GroupHeading id="projects-graduation" name="graduation-project" />
          <ProjectGrid items={graduation} labelledBy="projects-graduation" />
        </div>

        <div>
          <GroupHeading id="projects-games" name="games" />
          <div className="flex items-center gap-4 rounded-2xl border border-dashed border-line-strong px-5 py-6">
            <Gamepad2 className="size-6 shrink-0 text-accent" aria-hidden="true" />
            <div>
              <p className="font-medium text-ink">Game projects</p>
              <p className="mt-0.5 font-mono text-xs text-subtle">{"// coming soon"}</p>
            </div>
          </div>
        </div>

        <div>
          <GroupHeading id="projects-academic" name="academic-projects" note="Course projects at Imam Abdulrahman Bin Faisal University." />
          <ProjectGrid items={academic} labelledBy="projects-academic" />
        </div>

        <div>
          <GroupHeading id="projects-hackathon" name="hackathon" />
          <ProjectGrid items={hackathon} labelledBy="projects-hackathon" />
        </div>
      </div>
    </Section>
  );
}
