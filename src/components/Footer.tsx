import { site } from "@/content/site";
import { Logo } from "./Logo";
import { PaletteGrid } from "./sections/Palette";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <section id="palette" aria-labelledby="palette-title" className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[13px] text-accent">{"// colophon"}</p>
            <h2 id="palette-title" className="mt-2 text-xl font-semibold text-ink">
              Color palette
            </h2>
          </div>
          <p className="text-sm text-muted">Click a swatch to copy its hex value.</p>
        </div>
        <PaletteGrid />
      </section>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-5 py-8 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-3">
            <Logo width={40} />
            <span className="font-mono text-sm text-muted">
              <span className="text-accent">&gt;</span> {site.handle}
            </span>
          </div>
          <p className="text-sm text-subtle">
            © {site.name} · {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
