import {
  BarChart3,
  BrainCircuit,
  CodeXml,
  Cpu,
  Gamepad2,
  HeartPulse,
  ImageIcon,
  Monitor,
  Plane,
  PlayCircle,
  Search,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { getTechIcon } from "@/content/tech";
import { ConceptIcon } from "./concept-icons";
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
    <section id={id} aria-labelledby={`${id}-title`} className={`py-12 sm:py-16 ${className}`}>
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
    <header className="mb-8 max-w-2xl sm:mb-10">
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
        <ConceptIcon
          name={name}
          className={`${size === "sm" ? "size-3" : "size-3.5"} shrink-0 text-accent`}
        />
      )}
      {name}
    </span>
  );
}

/* Status ------------------------------------------------------------- */

export function StatusBadge({ status }: { status: ProjectStatus }) {
  const live = status === "Live Prototype" || status === "Completed";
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
  shield: ShieldCheck,
  heart: HeartPulse,
  plane: Plane,
};

/** Project preview: a placeholder panel until real screenshots are added. */
/** A project's cover. Its text and logo sizes use container units (cqw), so it scales with the card. */
export function ProjectPreview({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <div className="@container h-full w-full">
      <PreviewContent project={project} className={className} />
    </div>
  );
}

function PreviewContent({ project, className = "" }: { project: Project; className?: string }) {
  const Glyph = glyphs[project.glyph];
  if (project.brand === "continuum") return <ContinuumBrand className={className} />;
  if (project.brand === "aerowise") return <AeroWiseBrand className={className} />;
  if (project.brand === "voltguard") return <VoltGuardBrand className={className} />;
  if (project.brand === "customerscope") return <CustomerScopeBrand className={className} />;
  if (project.brand === "homecare") return <HomeCareBrand className={className} />;
  if (project.brand === "kali") return <KaliBrand className={className} />;
  if (project.brand === "travel") return <TravelBrand className={className} />;
  if (project.brand === "rajiaha") return <RajihaBrand className={className} />;
  if (project.brand === "chat") {
    return (
      <div
        className={`flex h-full w-full flex-col justify-center gap-3 bg-[#3d1a4d] px-[min(2rem,6cqw)] ${className}`}
        role="img"
        aria-label="Secure Chat Encryption Benchmark: AES vs ChaCha20 vs RSA"
      >
        <p className="font-mono text-[max(9px,min(0.75rem,2.4cqw))] text-[#e9dcf0]">&gt; cs412_algorithm_analysis --group 3</p>
        <p className="text-[min(1.875rem,6cqw)] font-extrabold leading-tight tracking-tight text-[#fdf1e4]">
          Secure Chat
          <br />
          Encryption Benchmark
        </p>
        <div className="flex gap-2 font-mono text-[max(9px,min(0.75rem,2.4cqw))] font-semibold">
          <span className="rounded-md bg-[#3d1a4d] px-2 py-1 text-[#fdf1e4] ring-1 ring-[#fdf1e4]/40">ChaCha20</span>
          <span className="rounded-md bg-[#9b6bc4] px-2 py-1 text-white">AES</span>
          <span className="rounded-md bg-[#c9a227] px-2 py-1 text-[#2a1233]">RSA</span>
        </div>
      </div>
    );
  }
  if (project.brand === "pixel") {
    return (
      <div className={`h-full w-full overflow-hidden bg-[#7fadfd] ${className}`} role="img" aria-label="Pixel & Play, Gaming café">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/projects/gaming-cafe/cover.webp" alt="" className="h-full w-full object-cover [image-rendering:pixelated]" />
      </div>
    );
  }
  const first = project.media.find((m) => m.src && m.kind === "image");
  if (first?.src) {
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
      <span className="relative grid size-[min(4rem,12.5cqw)] place-items-center rounded-2xl border border-line-strong bg-surface text-accent">
        <Glyph className="size-7" strokeWidth={1.5} aria-hidden="true" />
      </span>
    </div>
  );
}

/**
 * Continuum's header brand, rebuilt from the live site's CSS (continuity-4ward.web.app)
 * at twice its size: a framed square with three small squares, beside "استمرارية".
 */
function ContinuumBrand({ className = "" }: { className?: string }) {
  const square = "absolute block size-4";
  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-[#f6f1e7] ${className}`}
      role="img"
      aria-label="Continuum (استمرارية) logo"
    >
      <div dir="rtl" className="flex items-center gap-6">
        <span aria-hidden="true" className="relative block size-[72px] border-2 border-[#1e3b2c]">
          <i className={`${square} right-2.5 top-2.5 bg-[#1e3b2c]`} />
          <i className={`${square} right-[26px] top-[26px] bg-[#5b3a29]`} />
          <i className={`${square} bottom-2.5 left-2.5 bg-[#1e3b2c]`} />
        </span>
        <span aria-hidden="true" className="font-arabic text-[min(2.25rem,7cqw)] font-bold tracking-[-0.07em] text-[#201c18]">
          استمرارية
        </span>
      </div>
    </div>
  );
}

/** AeroWise's own logo files (from the prototype repo) on the prototype's background color. */
function AeroWiseBrand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-[#ede8e5] ${className}`}
      role="img"
      aria-label="AeroWise logo"
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
      <img src="/projects/aerowise/logo-icon-light.webp" alt="" className="h-20 w-auto" />
      {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
      <img src="/projects/aerowise/logo-word-light.webp" alt="" className="h-8 w-auto" />
    </div>
  );
}

/** VoltGuard's app header mark (shield + bolt) on the app's dark theme, from the Figma screens. */
function VoltGuardBrand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-[#0e1621] ${className}`}
      role="img"
      aria-label="VoltGuard logo"
    >
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 24 24" className="size-[min(4rem,12.5cqw)]" aria-hidden="true">
          <path
            d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"
            fill="none"
            stroke="#38e98f"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path d="M13 6.5 8.8 12.6h3l-.8 4.9 4.2-6.1h-3z" fill="#38e98f" />
        </svg>
        <div>
          <p className="text-[min(2.25rem,7cqw)] font-bold tracking-tight text-white">VoltGuard</p>
          <p className="mt-1 text-[max(9px,min(0.75rem,2.4cqw))] text-[#8a94a6]">Intelligent Thermal Protection System</p>
        </div>
      </div>
    </div>
  );
}

/** CustomerScope's title slide: navy panel, teal rule and the slide's own cluster illustration. */
function CustomerScopeBrand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-full w-full items-center justify-between gap-4 overflow-hidden bg-[#142d45] pl-[min(2rem,6cqw)] ${className}`}
      role="img"
      aria-label="CustomerScope logo"
    >
      <div className="shrink-0">
        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#5fd0d4]">CUSTOMER SEGMENTATION</p>
        <p className="mt-2 text-[min(2.25rem,7cqw)] font-bold tracking-tight text-white">CustomerScope</p>
        <span aria-hidden="true" className="mt-4 block h-1.5 w-16 bg-[#008b91]" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- static cover art */}
      <img src="/projects/customerscope/cover-clusters.webp" alt="" className="h-[90%] w-auto min-w-0 object-contain" />
    </div>
  );
}

/** HomeCare+'s app mark (gradient house + wordmark) on the Figma screens' teal gradient. */
function HomeCareBrand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#e3f7fa] via-[#bfe9f0] to-[#6cc6d6] ${className}`}
      role="img"
      aria-label="HomeCare+ logo"
    >
      <svg viewBox="0 0 24 24" className="size-[min(5rem,15cqw)] drop-shadow-sm" aria-hidden="true">
        <defs>
          <linearGradient id="homecare-house" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#5fd6d8" />
            <stop offset="1" stopColor="#1f6fb2" />
          </linearGradient>
        </defs>
        <path
          d="M12 2.8 21 10v9.6a1.6 1.6 0 0 1-1.6 1.6H4.6A1.6 1.6 0 0 1 3 19.6V10z"
          fill="url(#homecare-house)"
          stroke="url(#homecare-house)"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <p className="text-[min(1.875rem,6cqw)] font-semibold tracking-tight text-[#1d4e5f]">HomeCare+</p>
    </div>
  );
}

/** The project presentation's deep-blue theme with the Kali Linux dragon. */
function KaliBrand({ className = "" }: { className?: string }) {
  const kali = getTechIcon("Kali Linux");
  return (
    <div
      className={`flex h-full w-full items-center justify-center gap-5 bg-gradient-to-br from-[#0a1838] via-[#142968] to-[#1f5fa8] ${className}`}
      role="img"
      aria-label="Kali Linux penetration testing tools"
    >
      {kali ? (
        <svg viewBox="0 0 24 24" className="size-[min(4rem,12.5cqw)] fill-white" aria-hidden="true">
          <path d={kali.path} />
        </svg>
      ) : null}
      <div className="font-extrabold uppercase leading-tight tracking-tight text-white">
        <p className="text-[min(2.25rem,7cqw)]">Kali Linux</p>
        <p className="text-[min(1.125rem,3.6cqw)] text-[#8fb8ff]">Penetration Testing Tools</p>
      </div>
    </div>
  );
}

/** The app's splash (navy header, gold hands logo) cross-fading into the exhibition photo, on a loop. */
function RajihaBrand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative h-full w-full overflow-hidden bg-[#1f2f4f] ${className}`}
      role="img"
      aria-label="Raj3ha, Lost & Found Platform, and its booth at the Future Innovations Exhibition"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/projects/rajiaha/exhibition.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[50%_58%]"
      />
      <div className="rajiaha-logo absolute inset-0 flex items-center justify-center gap-5 bg-gradient-to-br from-[#1f2f4f] via-[#24406e] to-[#2f63c6] px-[min(2rem,6cqw)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/projects/rajiaha/logo.png"
          alt=""
          className="size-[min(6rem,18cqw)] shrink-0 rounded-full shadow-lg ring-4 ring-white/90"
        />
        <div className="text-white">
          <p className="text-[min(2.25rem,7cqw)] font-extrabold tracking-tight">Raj3ha</p>
          <p className="mt-1 text-[min(0.875rem,2.8cqw)] text-[#e8b65f]">Lost &amp; Found Platform</p>
        </div>
      </div>
    </div>
  );
}

/** The project poster's hero: navy gradient, green "Booking", and its phone/suitcase/passport art. */
function TravelBrand({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-between gap-2 overflow-hidden bg-gradient-to-br from-[#0d1f3c] via-[#1a3a6b] to-[#0d2d55] px-[min(2rem,6cqw)] ${className}`}
      role="img"
      aria-label="Travel Booking System"
    >
      <span
        aria-hidden="true"
        className="absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle,rgba(52,199,152,0.18)_0%,transparent_70%)]"
      />
      <div className="relative shrink-0">
        <p className="text-[min(2.25rem,7cqw)] font-extrabold leading-[1.05] tracking-tight text-white">
          Travel <span className="text-[#34c798]">Booking</span>
          <br />
          System
        </p>
        <p className="mt-2 text-[max(9px,min(0.75rem,2.4cqw))] text-[#7fb3e0]">A Language Theory &amp; Finite Automata Project</p>
      </div>
      <svg viewBox="0 0 200 160" className="relative h-[70%] w-auto min-w-0" aria-hidden="true">
        <rect x="60" y="8" width="88" height="144" rx="14" fill="#1a3a6b" stroke="#34c798" strokeWidth="1.5" />
        <rect x="66" y="18" width="76" height="120" rx="8" fill="#0d1f3c" />
        <rect x="72" y="24" width="64" height="22" rx="4" fill="#34c798" opacity="0.9" />
        <text x="104" y="39" textAnchor="middle" fontSize="8" fontWeight="700" fill="#012c1f">
          BOOK FLIGHT ✈
        </text>
        <rect x="72" y="50" width="64" height="10" rx="3" fill="#1a3a6b" />
        <rect x="72" y="64" width="44" height="10" rx="3" fill="#1a3a6b" />
        <rect x="72" y="78" width="64" height="18" rx="4" fill="rgba(52,199,152,0.12)" stroke="rgba(52,199,152,0.3)" strokeWidth="0.5" />
        <text x="104" y="91" textAnchor="middle" fontSize="7" fill="#34c798">
          CONFIRMED ✓
        </text>
        <circle cx="104" cy="116" r="6" fill="#34c798" opacity="0.3" />
        <circle cx="104" cy="116" r="3" fill="#34c798" />
        <line x1="104" y1="110" x2="104" y2="100" stroke="#34c798" strokeWidth="1" opacity="0.5" />
        <rect x="14" y="95" width="38" height="30" rx="5" fill="#1a3a6b" stroke="#34c798" strokeWidth="1.2" />
        <rect x="21" y="88" width="24" height="9" rx="4" fill="none" stroke="#34c798" strokeWidth="1.2" />
        <line x1="14" y1="108" x2="52" y2="108" stroke="#34c798" strokeWidth="0.8" opacity="0.5" />
        <circle cx="33" cy="111" r="2" fill="#34c798" opacity="0.7" />
        <rect x="148" y="80" width="32" height="42" rx="4" fill="#34c798" opacity="0.8" />
        <rect x="152" y="86" width="24" height="16" rx="2" fill="rgba(255,255,255,0.3)" />
        <line x1="152" y1="106" x2="176" y2="106" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        <line x1="152" y1="110" x2="170" y2="110" stroke="rgba(255,255,255,0.5)" strokeWidth="1" />
        <path d="M52 108 Q80 70 60 30" stroke="#34c798" strokeWidth="1" strokeDasharray="3,3" fill="none" opacity="0.4" />
        <path d="M148 100 Q140 80 148 50" stroke="#34c798" strokeWidth="1" strokeDasharray="3,3" fill="none" opacity="0.4" />
      </svg>
    </div>
  );
}

export function MediaSlot({ item }: { item: MediaItem }) {
  if (item.src) {
    return (
      <figure
        className={`overflow-hidden rounded-xl border border-line bg-surface ${item.kind === "embed" ? "sm:col-span-2" : ""}`}
      >
        {item.kind === "embed" ? (
          <iframe
            src={item.src}
            title={item.alt}
            loading="lazy"
            allowFullScreen
            className="aspect-[4/3] w-full border-0 bg-surface-2"
          />
        ) : item.kind === "video" ? (
          <video src={item.src} controls preload="metadata" className="aspect-video w-full" aria-label={item.alt} />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element -- swapped for next/image once assets exist
          <img
            src={item.src}
            alt={item.alt}
            className={`aspect-video w-full ${item.fit === "contain" ? "bg-white object-contain" : "object-cover"}`}
          />
        )}
        <figcaption className="flex items-center justify-between gap-3 px-4 py-3 font-mono text-xs text-muted">
          <span>{item.caption}</span>
          {item.link ? (
            <a
              href={item.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-line px-2.5 py-1 text-accent transition-colors hover:border-accent"
            >
              <CodeXml className="size-3.5" aria-hidden="true" />
              {item.link.label}
              <span className="sr-only"> for {item.caption} (opens in a new tab)</span>
            </a>
          ) : null}
        </figcaption>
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
