import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/icons";
import { SITE } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line/25 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {SITE.name}. Built with Next.js, shipped on Vercel.
        </p>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="https://xaol.iamhuitron.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 transition-colors duration-300 hover:text-accent"
          >
            XAOL Studio
            <ArrowUpRight size={13} aria-hidden />
          </Link>
          <Link
            href={SITE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors duration-300 hover:text-paper"
          >
            <GithubIcon size={14} />
            {SITE.handle}
          </Link>
        </div>
      </div>
    </footer>
  );
}
