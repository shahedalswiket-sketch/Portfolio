import {
  BarChart3,
  BrainCircuit,
  Cpu,
  Gamepad2,
  ImageIcon,
  Monitor,
  PlayCircle,
  Search,
  type LucideIcon,
} from "lucide-react";
import { getTechIcon } from "@/content/tech";
import type { MediaItem, Project, ProjectStatus } from "@/content/projects";

/* Section shell ------------------------------------------------------ */

export function Section({
  id,
  index,
  kicker,
  title,
  intro,
  children,
  className = "",
}: {
  id: string;
  index: string;
  kicker: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`py-16 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading id={`${id}-title`} index={index} kicker={kicker} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}

/** Mono kicker with a circuit-line motif echoing the logo. */
export function SectionHeading({
  id,
  index,
  kicker,
  title,
  intro,
}: {
  id: string;
  index: string;
  kicker: string;
  title: string;
  intro?: string;
}) {
  return (
    <header className="mb-12 max-w-2xl">
      <p className="flex items-center gap-2.5 font-mono text-[13px] text-accent">
        <span>{index}</span>
        <span aria-hidden="true" className="flex items-center">
          <span className="h-px w-8 bg-accent/70" />
          <span className="h-2.5 w-px -translate-y-1 rotate-45 bg-accent/70" />
          <span className="h-px w-3 -translate-y-[7px] bg-accent/70" />
          <span className="size-1.5 -translate-y-[7px] rounded-full bg-accent" />
        </span>
        <span>{kicker}</span>
      </p>
      <h2 id={id} className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-pretty leading-relaxed text-muted">{intro}</p> : null}
    </header>
  );
}

/* Tech tag ----------------------------------------------------------- */

export function TechTag({ name, size = "md" }: { name: string; size?: "sm" | "md" }) {
  const icon = getTechIcon(name);
  const sizing = size === "sm" ? "gap-1.5 px-2.5 py-1 text-xs" : "gap-2 px-3 py-1.5 text-sm";
  return (
    <span
      className={`inline-flex items-center rounded-md border border-line bg-surface-2 text-ink transition-colors hover:border-accent ${sizing}`}
    >
      {icon ? (
        <svg
          role="img"
          aria-hidden="true"
          viewBox="0 0 24 24"
          className={`${size === "sm" ? "size-3" : "size-3.5"} shrink-0 fill-current text-accent`}
        >
          <path d={icon.path} />
        </svg>
      ) : (
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full border border-accent" />
      )}
      {name}
    </span>
  );
}

/* Status ------------------------------------------------------------- */

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const live = status === "Live Prototype";
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-status-bg px-2.5 py-1 font-mono text-[11px] text-status-ink">
      <span
        aria-hidden="true"
        className={`size-1.5 rounded-full ${live ? "bg-emerald-400" : "bg-current opacity-80"}`}
      />
      {status}
    </span>
  );
}

/* Media -------------------------------------------------------------- */

const glyphs: Record<Project["glyph"], LucideIcon> = {
  gamepad: Gamepad2,
  brain: BrainCircuit,
  cpu: Cpu,
  search: Search,
  chart: BarChart3,
  monitor: Monitor,
};

/** Project preview: a placeholder panel until real screenshots are added. */
export function ProjectPreview({ project, className = "" }: { project: Project; className?: string }) {
  const Glyph = glyphs[project.glyph];
  const first = project.media.find((m) => m.src);
  if (first?.src && first.kind === "image") {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- swapped for next/image once assets exist
      <img src={first.src} alt={first.alt} className={`h-full w-full object-cover ${className}`} />
    );
  }
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-surface-2 ${className}`}
    >
      <CircuitLines className="absolute inset-0 h-full w-full text-line-strong" />
      <span className="relative grid size-16 place-items-center rounded-2xl border border-line-strong bg-surface text-accent">
        <Glyph className="size-7" strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className="absolute bottom-3 left-4 font-mono text-[11px] text-subtle">
        {"// preview coming soon"}
      </span>
    </div>
  );
}

export function MediaSlot({ item }: { item: MediaItem }) {
  if (item.src) {
    return (
      <figure className="overflow-hidden rounded-xl border border-line bg-surface">
        {item.kind === "video" ? (
          <video src={item.src} controls preload="metadata" className="aspect-video w-full" aria-label={item.alt} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- swapped for next/image once assets exist
          <img src={item.src} alt={item.alt} className="aspect-video w-full object-cover" />
        )}
        <figcaption className="px-4 py-3 font-mono text-xs text-muted">{item.caption}</figcaption>
      </figure>
    );
  }
  const Icon = item.kind === "video" ? PlayCircle : ImageIcon;
  return (
    <figure className="overflow-hidden rounded-xl border border-dashed border-line-strong">
      <div className="flex aspect-video flex-col items-center justify-center gap-2 bg-surface-2 text-subtle">
        <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-mono text-xs">{item.kind} placeholder</span>
      </div>
      <figcaption className="border-t border-dashed border-line-strong px-4 py-3 font-mono text-xs text-muted">
        {item.caption}
      </figcaption>
    </figure>
  );
}

/** Decorative orbit/circuit lines with node dots, taken from the logo's motif. */
export function CircuitLines({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 250"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M0 70 H120 L145 45 H230" />
      <circle cx="234" cy="45" r="3.5" fill="currentColor" />
      <path d="M400 180 H300 L270 210 H190" />
      <circle cx="186" cy="210" r="3.5" fill="currentColor" />
      <path d="M60 250 V200 L85 175 H140" />
      <circle cx="144" cy="175" r="3.5" fill="currentColor" />
      <path d="M400 40 H340 L320 60 V110" />
      <circle cx="320" cy="114" r="3.5" fill="currentColor" />
    </svg>
  );
}

/** Small "pending" box for content that will be supplied later. */
export function Pending({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-lg border border-dashed border-line-strong bg-surface-2/50 px-4 py-3 font-mono text-[13px] leading-relaxed text-subtle">
      <span className="text-accent">{"// coming soon: "}</span>
      {children}
    </p>
  );
}
