import { ArrowRight, Mail } from "lucide-react";
import { site } from "@/content/site";
import { CvButton } from "../CvButton";
import { Logo } from "../Logo";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-12 sm:pt-32 sm:pb-16">
      {/* Background: faint dot grid + soft glow in palette tones */}
      <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[720px] rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow), transparent)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-30%] left-[-15%] h-[420px] w-[560px] rounded-full opacity-50 blur-3xl"
        style={{ background: "radial-gradient(closest-side, var(--glow-2), transparent)" }}
      />

      {/* Opening screen: the full logo, large, as the first thing on the site. */}
      <div className="relative mx-auto flex max-w-6xl flex-col items-center justify-center px-5 text-center sm:px-8">
        <h1 id="hero-title" className="sr-only">
          {site.name}
        </h1>
        <Logo variant="hero" decorative size="clamp(1.1rem, 4.6vw, 3.6rem)" />
        <p className="hero-after mt-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-brand text-[13px] font-medium uppercase tracking-[0.22em] text-muted sm:text-sm">
          <span>Computer Programmer</span>
          <span aria-hidden="true" className="text-accent">|</span>
          <span>Software &amp; Game Developer</span>
        </p>

        <p className="hero-after mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">{site.intro}</p>

        <div className="hero-after mt-9 flex flex-wrap items-center justify-center gap-x-2 gap-y-3">
          <CvButton />
          <a
            href="#projects"
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink transition hover:opacity-90"
          >
            View My Projects
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-[15px] font-medium text-ink underline-offset-4 transition hover:text-accent hover:underline"
          >
            <Mail className="size-4" aria-hidden="true" />
            Contact Me
          </a>
        </div>
      </div>

    </section>
  );
}
