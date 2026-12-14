import Link from "next/link";
import { ArrowDownRight, FileText } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroCopyEmail } from "@/components/ui/HeroCopyEmail";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SITE, CORE_STACK } from "@/data/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 sm:pt-20">
      <div className="mb-8 h-px w-full bg-line/40" />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {SITE.fullName} · Google Student Ambassador 2026 · UNAM Informatics
        </p>
        <div className="inline-flex items-center gap-2 rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] uppercase tracking-widest text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {SITE.statusLabel}
        </div>
      </div>

      <h1 className="max-w-5xl font-display font-display-lg text-[clamp(2.25rem,5.4vw,4.35rem)] font-medium leading-[1.03] text-paper">
        Full-Stack &amp; Frontend Engineer building reliable web, FinTech, and data products.
      </h1>

      <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
        I engineer <strong className="text-paper">Next.js &amp; TypeScript</strong> interfaces,{" "}
        <strong className="text-paper">React Native</strong> mobile apps, and{" "}
        <strong className="text-paper">Python</strong> data pipelines backed by municipal public accounting experience—focused on performance, strict business logic, and zero data drift.
      </p>

      {/* Primary Action Hierarchy + Discrete Secondary Links */}
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <ButtonLink href="#selected-projects" variant="filled" className="font-semibold shadow-sm">
          View Selected Work
          <ArrowDownRight size={14} aria-hidden />
        </ButtonLink>

        <ButtonLink href="/cv" variant="outline">
          <FileText size={14} aria-hidden />
          View CV (EN / ES)
        </ButtonLink>

        <HeroCopyEmail />

        <div className="flex items-center gap-4 pl-1 font-mono text-xs uppercase tracking-widest text-muted sm:pl-2">
          <Link
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <GithubIcon size={14} />
            GitHub
          </Link>
          <span aria-hidden className="text-line">
            ·
          </span>
          <Link
            href={SITE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <LinkedinIcon size={14} />
            LinkedIn
          </Link>
        </div>
      </div>

      {/* Compact Stack Strip */}
      <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line/25 pt-6">
        <span className="mr-1 font-mono text-[11px] uppercase tracking-widest text-accent">
          Core Stack:
        </span>
        {CORE_STACK.map((tech) => (
          <span
            key={tech.name}
            className="rounded-sm border border-line/35 bg-ink-soft/60 px-2.5 py-1 font-mono text-[11px] text-paper/90"
          >
            {tech.name}
          </span>
        ))}
        <span className="ml-auto font-mono text-[11px] text-muted">
          {SITE.location} · English (B2)
        </span>
      </div>
    </section>
  );
}
