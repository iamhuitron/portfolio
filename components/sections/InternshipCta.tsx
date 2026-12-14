"use client";

import { useState } from "react";
import { ArrowUpRight, Check, FileText, Mail } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SITE } from "@/data/site";

export function InternshipCta() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-2 sm:px-6 sm:pb-24">
      <Reveal>
        <div className="grid gap-8 rounded-sm border border-line/35 bg-ink-soft/30 p-5 sm:gap-10 sm:p-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-sm border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs uppercase tracking-widest text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Available for Engineering Roles
            </div>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,3.85rem)] font-medium leading-[1.02] text-paper">
              Open to Software Engineering Roles.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              I am actively seeking Frontend, Full-Stack, or Software Engineering Intern / Junior roles where strong TypeScript execution, data integrity, and ownership of end-to-end delivery add immediate value to the team.
            </p>
            <p className="mt-3 font-mono text-xs text-muted">
              {SITE.location} · Open to Remote, Hybrid &amp; On-Site
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:items-start lg:items-end">
            <div className="flex flex-wrap gap-2.5">
              <ButtonLink href="/cv" variant="filled">
                <FileText size={14} />
                View CV (EN / ES)
              </ButtonLink>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex max-w-full items-center gap-2 rounded-sm border border-line/50 px-3.5 py-2.5 font-mono text-xs tracking-normal text-paper transition-all duration-300 hover:border-accent hover:text-accent sm:px-4 sm:tracking-wide"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check size={14} className="shrink-0 text-emerald-400" />
                ) : (
                  <Mail size={14} className="shrink-0" />
                )}
                <span className="break-all">
                  {copied ? "Email Copied!" : SITE.email}
                </span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <ButtonLink href={SITE.linkedin} external variant="outline">
                <LinkedinIcon size={14} />
                LinkedIn
              </ButtonLink>
              <ButtonLink href={SITE.github} external variant="outline">
                <GithubIcon size={14} />
                GitHub
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline">
                Contact Details <ArrowUpRight size={14} aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
