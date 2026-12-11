import Link from "next/link";
import { ArrowRight, Briefcase, GraduationCap, Sparkles, UsersRound } from "lucide-react";
import { education, experience, goals, leadership } from "@/content/profile";
import { Section } from "../ui";

export function Experience() {
  return (
    <Section id="experience" index="04" kicker="experience" title="Professional experience">
      <ol className="relative border-l border-line pl-8 sm:pl-10">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[calc(2rem+5px)] top-1.5 size-[9px] rounded-full bg-accent ring-4 ring-bg sm:-left-[calc(2.5rem+5px)]"
            />
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="text-2xl font-semibold tracking-tight text-ink">{job.company}</h3>
              <span className="font-mono text-sm text-subtle">{job.duration}</span>
            </div>
            <p className="mt-1 flex items-center gap-2 text-muted">
              <Briefcase className="size-4 text-accent" aria-hidden="true" />
              {job.role} <span className="text-subtle">|</span> {job.track}
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-muted">{job.summary}</p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {job.phases.map((ph) => (
                <div key={ph.label} className="rounded-2xl border border-line bg-surface p-5">
                  <p className="flex items-center justify-between font-mono text-xs">
                    <span className="text-accent">{ph.label}</span>
                    <span className="text-subtle">{ph.duration}</span>
                  </p>
                  <h4 className="mt-3 font-medium text-ink">{ph.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{ph.body}</p>
                </div>
              ))}
            </div>

            <p className="mt-5 flex max-w-2xl gap-2.5 rounded-xl bg-accent-soft px-4 py-3 text-sm leading-relaxed text-ink">
              <Sparkles className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
              <span>
                <span className="font-medium">Why it matters: </span>
                {job.takeaway}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" index="05" kicker="education" title="Education">
      <div className="grid gap-5 lg:grid-cols-2">
        {education.map((ed) => (
          <article key={ed.school} className="flex gap-5 rounded-2xl border border-line bg-surface p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <GraduationCap className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-lg font-semibold text-ink">{ed.school}</h3>
              <p className="mt-1 text-muted">{ed.degree}</p>
              <p className="mt-3 flex flex-wrap gap-2 font-mono text-xs">
                <span className="rounded-full border border-line px-2.5 py-1 text-muted">{ed.detail}</span>
                <span className="rounded-full bg-status-bg px-2.5 py-1 text-status-ink">{ed.graduation}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Leadership() {
  return (
    <Section id="leadership" index="06" kicker="leadership" title="Leadership & activities">
      <div className="grid gap-5 lg:grid-cols-2">
        {leadership.map((item) => (
          <article key={item.org} className="flex flex-col rounded-2xl border border-line bg-surface p-6">
            <p className="flex items-center gap-2 font-mono text-xs text-subtle">
              <UsersRound className="size-4 text-accent" aria-hidden="true" />
              {item.place}
            </p>
            <h3 className="mt-3 text-lg font-semibold text-ink">{item.org}</h3>
            <p className="text-accent">{item.role}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {item.points.map((pt) => (
                <li key={pt} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full border border-accent" />
                  {pt}
                </li>
              ))}
            </ul>
            {item.link ? (
              <Link
                href={item.link.href}
                className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-accent hover:underline"
              >
                {item.link.label}
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            ) : null}
          </article>
        ))}
      </div>
    </Section>
  );
}

export function Goals() {
  return (
    <Section
      id="goals"
      index="07"
      kicker="roadmap"
      title="Where I'm heading"
      intro="The next steps I'm working toward in my career."
    >
      <div className="overflow-hidden rounded-2xl border border-line bg-surface">
        <div className="border-b border-line px-5 py-3 font-mono text-xs text-subtle">~/shahed/ROADMAP.md</div>
        <ul className="divide-y divide-line">
          {goals.map((goal, i) => (
            <li key={goal} className="flex items-start gap-4 px-5 py-4">
              <span className="font-mono text-xs leading-6 text-subtle">{String(i + 1).padStart(2, "0")}</span>
              <span aria-hidden="true" className="font-mono text-sm leading-6 text-accent">
                [ ]
              </span>
              <span className="leading-6 text-ink">{goal}</span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
