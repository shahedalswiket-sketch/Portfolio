import { Download } from "lucide-react";
import { site } from "@/content/site";

type Props = { variant?: "solid" | "outline"; size?: "sm" | "md"; className?: string };

/**
 * Download CV button. It is active only when the PDF exists in /public at build
 * time (see next.config.ts). Until then it renders as a clearly disabled control
 * rather than a link that would 404.
 */
export function CvButton({ variant = "outline", size = "md", className = "" }: Props) {
  const sizing = size === "sm" ? "h-10 px-4 text-sm" : "h-12 px-5 text-[15px]";
  const look =
    variant === "solid"
      ? "bg-accent text-accent-ink hover:opacity-90"
      : "border border-line-strong bg-surface text-ink hover:border-accent hover:text-accent";
  const base = `inline-flex items-center justify-center gap-2 rounded-full font-medium transition ${sizing} ${className}`;

  if (!site.cv.available) {
    return (
      <button
        type="button"
        disabled
        title="CV will be available soon"
        className={`${base} cursor-not-allowed border border-dashed border-line-strong text-subtle`}
      >
        <Download className="size-4" aria-hidden="true" />
        Download CV
        <span className="rounded-full bg-surface-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider">
          soon
        </span>
      </button>
    );
  }

  return (
    <a href={`/${site.cv.fileName}`} download={site.cv.fileName} className={`${base} ${look}`}>
      <Download className="size-4" aria-hidden="true" />
      Download CV
    </a>
  );
}
