import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/data/site";

export function AboutPreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
      <Reveal>
        <div className="grid gap-8 border-t border-line/25 pt-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Differentiator &amp; Leadership
            </p>
            <h2 className="mt-4 max-w-sm font-display text-[clamp(2rem,4vw,3.1rem)] font-medium leading-[1.05] text-paper">
              Engineering rigor &amp; Google Student Ambassador leadership.
            </h2>
          </div>

          <div className="max-w-2xl">
            <p className="text-lg leading-relaxed text-paper/90">
              I am {SITE.fullName}, an Informatics student at {SITE.university} and an official{" "}
              <strong className="text-paper">Google Student Ambassador 2026</strong>. Before moving full-time into software, I worked in municipal government accounting and financial auditing.
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              That background shapes how I engineer systems: I care about strict domain rules, predictable state, and clean interfaces that protect data integrity under edge cases.
            </p>

            <div className="mt-8 grid gap-6 rounded-sm border border-line/35 bg-ink-soft/30 p-6 sm:grid-cols-3">
              {[
                [
                  "01",
                  "Full-Stack & Frontend",
                  "Next.js, TypeScript, React, and offline-first React Native apps engineered for speed.",
                ],
                [
                  "02",
                  "Fiscal & Data Rigor",
                  "Municipal accounting background applied to Python ETL, DuckDB, and exact tax logic.",
                ],
                [
                  "03",
                  "Google Student Ambassador",
                  "Selected 2026 Ambassador at UNAM FES Cuautitlán representing Google developer & AI ecosystems.",
                ],
              ].map(([number, title, detail]) => (
                <div key={number}>
                  <p className="font-mono text-[11px] text-accent">{number}</p>
                  <p className="mt-2 text-sm font-medium text-paper">{title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted">{detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted transition-colors duration-300 hover:text-accent"
              >
                Read full background
                <ArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <Link
                href="/cv"
                className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent transition-colors duration-300 hover:underline"
              >
                View CV (EN / ES)
                <ArrowRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
              <Link
                href="https://xaol.iamhuitron.dev"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-muted transition-colors duration-300 hover:text-paper"
              >
                XAOL Studio
                <ArrowUpRight
                  size={13}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
