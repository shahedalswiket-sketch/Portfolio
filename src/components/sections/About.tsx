import { Blocks, Megaphone, Network, UsersRound } from "lucide-react";
import { about } from "@/content/profile";
import { Section } from "../ui";

const highlightIcons = [Blocks, UsersRound, Network, Megaphone];

export function About() {
  return (
    <Section id="about" index="01" kicker="about" title="About me">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-5 text-[17px] leading-relaxed text-muted">
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-pretty">
              {p}
            </p>
          ))}
        </div>

        <dl className="h-fit divide-y divide-line rounded-2xl border border-line bg-surface">
          {about.facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 px-5 py-4">
              <dt className="font-mono text-xs uppercase tracking-wider text-subtle">{f.label}</dt>
              <dd className="text-right text-sm text-ink">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.highlights.map((h, i) => {
          const Icon = highlightIcons[i % highlightIcons.length];
          return (
            <li
              key={h.title}
              className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
            >
              <Icon className="size-5 text-accent" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-4 font-medium text-ink">{h.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{h.body}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
