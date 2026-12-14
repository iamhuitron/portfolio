import Link from "next/link";
import { ArrowDownRight, FileText } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroCopyEmail } from "@/components/ui/HeroCopyEmail";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SITE, CORE_STACK } from "@/data/site";

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-6 sm:px-6 sm:pb-12 sm:pt-8">
      <div className="mb-4 flex flex-col items-start gap-2.5 sm:mb-5 lg:flex-row lg:items-center lg:justify-between">
        <p className="font-mono text-[11px] uppercase tracking-wider text-accent sm:text-xs sm:tracking-widest">
          {SITE.fullName} · Google Student Ambassador 2026 · UNAM Informatics
        </p>
        <div className="inline-flex items-center gap-2 rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-emerald-400 sm:text-[11px] sm:tracking-widest">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          {SITE.statusLabel}
        </div>
      </div>

      <h1 className="max-w-5xl font-display font-display-lg text-[clamp(1.9rem,4.4vw,3.55rem)] font-medium leading-[1.06] text-paper">
        Full-Stack &amp; Frontend Engineer building reliable web, FinTech, and data products.
      </h1>

      <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:mt-5 sm:text-lg">
        I engineer <strong className="text-paper">Next.js &amp; TypeScript</strong> interfaces,{" "}
        <strong className="text-paper">React Native</strong> mobile apps, and{" "}
        <strong className="text-paper">Python</strong> data pipelines backed by municipal public accounting experience—focused on performance, strict business logic, and zero data drift.
      </p>

      {/* Primary Action Hierarchy + Discrete Secondary Links */}
      <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:mt-7 sm:gap-3">
        <ButtonLink href="#selected-projects" variant="filled" className="font-semibold shadow-sm">
          View Selected Work
          <ArrowDownRight size={14} aria-hidden />
        </ButtonLink>

        <ButtonLink href="/cv" variant="outline">
          <FileText size={14} aria-hidden />
          View CV (EN / ES)
        </ButtonLink>

        <HeroCopyEmail />

        <div className="flex items-center gap-4 pt-1 font-mono text-xs uppercase tracking-widest text-muted sm:pl-2 sm:pt-0">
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
      <div className="mt-7 flex flex-wrap items-center gap-2 border-t border-line/25 pt-5 sm:mt-8">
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
        <span className="w-full pt-1 font-mono text-[11px] text-muted sm:ml-auto sm:w-auto sm:pt-0">
          {SITE.location} · English (B2)
        </span>
      </div>
    </section>
  );
}
