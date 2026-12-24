import { FileText, Mail, MapPin, Phone } from "lucide-react";
import { siGithub } from "simple-icons";
import { site, socials } from "@/content/site";
import { Section } from "../ui";
import { ContactForm } from "./ContactForm";

const LinkedInGlyph = () => (
  // simple-icons no longer ships the LinkedIn mark; this is a neutral "in" glyph.
  <span aria-hidden="true" className="grid size-4 place-items-center rounded-[3px] bg-current">
    <span className="font-sans text-[9px] font-bold leading-none text-bg">in</span>
  </span>
);

const GithubGlyph = () => (
  <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden="true">
    <path d={siGithub.path} />
  </svg>
);

export function Contact() {
  return (
    <Section
      id="contact"
      index="08"
      kicker="contact"
      title="Let's work together"
      intro="Open to internships, game studio opportunities, collaborations, and freelance projects. Email is the fastest way to get in touch."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <a
            href={`mailto:${site.email}`}
            className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-accent text-accent-ink">
              <Mail className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-mono text-xs text-subtle">email</span>
              <span className="block break-all font-medium text-ink group-hover:text-accent">{site.email}</span>
            </span>
          </a>

          <div className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
            <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
              <MapPin className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block font-mono text-xs text-subtle">location</span>
              <span className="block font-medium text-ink">{site.location}</span>
            </span>
          </div>

          {site.showPhone ? (
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-accent-soft text-accent">
                <Phone className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-mono text-xs text-subtle">phone</span>
                <span className="block font-medium text-ink">{site.phone}</span>
              </span>
            </a>
          ) : null}

          <ul className="flex flex-wrap gap-2 pt-2">
            {socials.filter((s) => s.href).map((s) => {
              const Glyph = s.label === "GitHub" ? GithubGlyph : LinkedInGlyph;
              return (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      <Glyph />
                      {s.label}
                    </a>
                  ) : (
                    <span className="inline-flex h-10 items-center gap-2 rounded-full border border-dashed border-line-strong px-4 text-sm text-subtle">
                      <Glyph />
                      {s.label}
                      <span className="font-mono text-[10px] uppercase tracking-wider">soon</span>
                    </span>
                  )}
                </li>
              );
            })}
            {site.cv.available ? (
              <li>
                <a
                  href={`/${site.cv.fileName}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <FileText className="size-4" aria-hidden="true" />
                  CV
                </a>
              </li>
            ) : null}
          </ul>
        </div>

        <ContactForm />
      </div>
    </Section>
  );
}
