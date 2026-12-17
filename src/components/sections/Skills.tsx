import {
  Binary,
  Brain,
  Code2,
  Compass,
  Cpu,
  Gamepad2,
  Globe,
  PenTool,
  ShieldCheck,
  Smartphone,
  UsersRound,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { currentlyExploring, skillCategories, type SkillCategory } from "@/content/skills";
import { Section, TechTag } from "../ui";

const categoryIcons: Record<SkillCategory["icon"], LucideIcon> = {
  gamepad: Gamepad2,
  code: Code2,
  globe: Globe,
  smartphone: Smartphone,
  brain: Brain,
  cpu: Cpu,
  pen: PenTool,
  wrench: Wrench,
  users: UsersRound,
  compass: Compass,
  shield: ShieldCheck,
  binary: Binary,
};

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      kicker="skills"
      title="Skills & technologies"
      intro="The tools, languages, and practices I work with, grouped by area."
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat) => {
          const Icon = categoryIcons[cat.icon];
          return (
            <article
              key={cat.id}
              className="group rounded-2xl border border-line bg-surface p-5 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-line-strong"
            >
              <h3 className="flex items-center gap-2.5 text-[15px] font-medium text-ink">
                <span className="grid size-8 place-items-center rounded-lg bg-accent-soft text-accent">
                  <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                </span>
                {cat.title}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li key={item}>
                    <TechTag name={item} />
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-dashed border-line-strong px-5 py-4">
        <span className="flex items-center gap-2 font-mono text-sm text-accent">
          <Compass className="size-4" aria-hidden="true" />
          currently_exploring
        </span>
        <ul className="flex flex-wrap gap-2">
          {currentlyExploring.map((item) => (
            <li key={item}>
              <TechTag name={item} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
