import { Award, Briefcase, GraduationCap, Sparkles, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Chip } from "@/components/ui/Chip";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SITE } from "@/data/site";

const SKILLS: Record<string, string[]> = {
  Languages: ["TypeScript", "JavaScript", "Python", "SQL", "Go", "Java", "PHP"],
  "Frontend, Mobile & Data": [
    "Next.js",
    "React",
    "React Native / Expo",
    "Tailwind CSS",
    "DuckDB (OLAP)",
    "Apache Arrow & Parquet",
    "PostgreSQL & SQLite",
    "GitHub Actions (CI/CD)",
  ],
  "Currently exploring": [
    "German",
    "Web Workers & Client-Side Perf",
    "Embedded Columnar Data Lakes",
  ],
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-16 pt-8 sm:px-6 sm:pb-24 sm:pt-12">
      <p className="font-mono text-xs uppercase tracking-widest text-muted">About</p>
      <h1 className="font-display font-display-lg mt-3 text-[clamp(2.5rem,7vw,4.5rem)] font-medium leading-[0.98] text-paper">
        Software with
        <br />
        a practical bias.
      </h1>

      <Reveal>
        <p className="mt-8 text-lg leading-relaxed text-muted">
          I am a Full-Stack and Frontend software developer and Informatics student at{" "}
          {SITE.university}. I build web and mobile applications, fiscal automation tools,
          and data engineering pipelines with a focus on maintainable architecture and verifiable business rules.
        </p>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Before moving into software, I worked in accounting and reporting for a municipal government office. That experience shapes how I write code: I care about edge cases, strict invariants, and software teams can trust with critical financial data.
        </p>
      </Reveal>

      {SITE.resumeUrl && (
        <Reveal delay={0.1} className="mt-6">
          <ButtonLink href={SITE.resumeUrl} variant="outline">
            View CV (EN / ES)
          </ButtonLink>
        </Reveal>
      )}

      <Reveal delay={0.1}>
        <section className="mt-16 border-t border-line/25 pt-10">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
            <Award size={14} aria-hidden />
            Leadership &amp; Recognition
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-xl text-paper">
              Google Student Ambassador 2026
            </h2>
            <span className="font-mono text-xs text-accent">2026 – Present</span>
          </div>
          <p className="mt-1 text-muted">
            Google Developer Ecosystem · {SITE.university}
          </p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
            Selected as an official Google Student Ambassador for the 2026 cohort at UNAM FES Cuautitlán, representing Google developer technologies, AI tooling, and student tech community initiatives on campus.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.12}>
        <section className="mt-12 border-t border-line/25 pt-10">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
            <Briefcase size={14} aria-hidden />
            Experience
          </div>

          <div className="space-y-8">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl text-paper">
                  Founder &amp; Software Developer
                </h2>
                <span className="font-mono text-xs text-muted">2026 – Present</span>
              </div>
              <p className="mt-1">
                <a
                  href="https://xaol.iamhuitron.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-accent transition-colors hover:underline"
                >
                  XAOL Software Studio
                  <ArrowUpRight size={13} aria-hidden />
                </a>
              </p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                Architecting and shipping full-stack web applications, deterministic TypeScript POS/fiscal engines (PyME Manager Core), and custom digital tools for local SMEs.
              </p>
            </div>

            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display text-xl text-paper">
                  Accounting &amp; Administrative Assistant
                </h2>
                <span className="font-mono text-xs text-muted">Apr 2025 – Nov 2025</span>
              </div>
              <p className="mt-1 text-muted">Municipality of Zumpango</p>
              <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                Bank reconciliation, ledger control (Aspel &amp; Excel), and fiscal compliance reporting backed by a technical degree in Fiscal-Accounting Computing. Statix and CFDI Sentinel grew directly out of this domain experience.
              </p>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delay={0.15}>
        <section className="mt-12 border-t border-line/25 pt-10">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
            <GraduationCap size={14} aria-hidden />
            Education
          </div>
          <h2 className="font-display text-xl text-paper">{SITE.university}</h2>
          <p className="mt-1 text-muted">B.S. in Informatics ({SITE.degree}) · In progress</p>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
            Planning an academic exchange abroad once clearing credit thresholds—currently weighing Germany and South Korea while studying German alongside coursework.
          </p>
        </section>
      </Reveal>

      <Reveal delay={0.2}>
        <section className="mt-12 border-t border-line/25 pt-10">
          <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent">
            <Sparkles size={14} aria-hidden />
            Skills
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {Object.entries(SKILLS).map(([group, items]) => (
              <div key={group}>
                <h3 className="font-mono text-[11px] uppercase tracking-wide text-muted">
                  {group}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <Chip key={item}>{item}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal delay={0.25}>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-5 border-t border-line/25 pt-10">
          <p className="text-sm text-muted">
            Outside of code: weightlifting three times a week and boxing — same discipline, different muscle.
          </p>
          <ButtonLink href="/contact" variant="outline">
            Start a conversation
          </ButtonLink>
        </div>
      </Reveal>
    </div>
  );
}
