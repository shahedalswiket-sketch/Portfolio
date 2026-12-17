import { site } from "@/content/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div>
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
