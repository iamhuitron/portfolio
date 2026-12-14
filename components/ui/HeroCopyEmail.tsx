"use client";

import { useState } from "react";
import { Check, Mail } from "lucide-react";
import { SITE } from "@/data/site";

export function HeroCopyEmail() {
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback: mailto link remains accessible via contact page
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopyEmail}
      title={`Copy ${SITE.email}`}
      className="inline-flex items-center gap-2 rounded-sm border border-line/50 px-4 py-2.5 font-mono text-xs uppercase tracking-widest text-paper transition-all duration-300 hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
      aria-label={`Copy email address ${SITE.email}`}
    >
      {copiedEmail ? (
        <Check size={14} className="text-emerald-400" aria-hidden />
      ) : (
        <Mail size={14} aria-hidden />
      )}
      {copiedEmail ? "Copied!" : "Copy Email"}
    </button>
  );
}
