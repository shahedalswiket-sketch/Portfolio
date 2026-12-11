import { ArrowRight, Mail, MapPin } from "lucide-react";
import { site } from "@/content/site";
import { CvButton } from "../CvButton";
import { Logo } from "../Logo";
import { CircuitLines } from "../ui";
import { Terminal } from "./Terminal";

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28">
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

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Logo width={150} priority className="-ml-2 mb-6" />

          <p className="font-mono text-sm text-muted">
            <span className="text-accent">&gt;</span> {site.handle}
            <span aria-hidden="true" className="cursor-blink ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent" />
          </p>

          <h1 id="hero-title" className="mt-4 text-4xl font-semibold tracking-tight text-balance text-ink sm:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
            {site.name}
          </h1>
          <p className="mt-3 font-arabic text-lg text-muted">
            <span lang="ar" dir="rtl">
              {site.arabicName}
            </span>
          </p>

          <p className="mt-6 inline-flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[15px] text-accent">
            <span>Computer Programmer</span>
            <span aria-hidden="true" className="text-subtle">|</span>
            <span>Web &amp; Game Developer</span>
          </p>

          <p className="mt-6 max-w-xl text-pretty text-[17px] leading-relaxed text-muted">{site.intro}</p>

          <div className="mt-9 flex flex-wrap items-center gap-x-2 gap-y-3">
            <a
              href="#projects"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-ink transition hover:opacity-90"
            >
              View My Projects
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
            <CvButton />
            <a
              href="#contact"
              className="inline-flex h-12 items-center gap-2 rounded-full px-5 text-[15px] font-medium text-ink underline-offset-4 transition hover:text-accent hover:underline"
            >
              <Mail className="size-4" aria-hidden="true" />
              Contact Me
            </a>
          </div>

          <p className="mt-8 inline-flex items-center gap-2 text-sm text-subtle">
            <MapPin className="size-4" aria-hidden="true" />
            {site.location}
          </p>
        </div>

        <div className="relative min-w-0">
          <CircuitLines className="pointer-events-none absolute -inset-10 h-[calc(100%+5rem)] w-[calc(100%+5rem)] text-line opacity-80" />
          <Terminal />
        </div>
      </div>
    </section>
  );
}
