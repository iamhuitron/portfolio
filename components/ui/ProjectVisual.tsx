import Image from "next/image";
import {
  Calendar,
  CheckCircle2,
  Database,
  Flame,
  FileSpreadsheet,
  Radio,
  ShieldAlert,
  Zap,
  Terminal,
} from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

function ProjectGraphicFallback({ project }: { project: Project }) {
  if (project.slug === "UniSched-Optimizer") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
          <div className="flex items-center gap-2 text-accent">
            <Calendar size={14} />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              UNAM Course Optimizer
            </span>
          </div>
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
            0 Conflicts
          </span>
        </div>

        {/* Schedule Grid Simulation */}
        <div className="my-2.5 grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:gap-2">
          <div className="space-y-1.5">
            <span className="text-[10px] text-muted">MON</span>
            <div className="rounded border border-line/40 bg-accent/15 p-1.5 text-[10px] text-paper">
              Data Structures
            </div>
            <div className="rounded border border-line/40 bg-line/20 p-1.5 text-[9px] text-muted">
              Calculus II
            </div>
          </div>
          <div className="space-y-1.5">
            <span className="text-[10px] text-muted">TUE</span>
            <div className="rounded border border-line/40 bg-line/20 p-1.5 text-[9px] text-muted">
              OOP Java
            </div>
            <div className="rounded border border-line/40 bg-accent/15 p-1.5 text-[10px] text-paper">
              Networks
            </div>
          </div>
          <div className="space-y-1.5">
            <span className="text-[10px] text-muted">WED</span>
            <div className="rounded border border-line/40 bg-accent/15 p-1.5 text-[10px] text-paper">
              Data Structures
            </div>
          </div>
          <div className="space-y-1.5">
            <span className="text-[10px] text-muted">THU</span>
            <div className="rounded border border-line/40 bg-line/20 p-1.5 text-[9px] text-muted">
              Operating Sys.
            </div>
            <div className="rounded border border-line/40 bg-accent/15 p-1.5 text-[10px] text-paper">
              Networks
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
          <span>Backtracking Solver</span>
          <span>100% In-Browser OCR</span>
        </div>
      </div>
    );
  }

  if (project.slug === "cfdi-sentinel") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
          <div className="flex items-center gap-2 text-accent">
            <ShieldAlert size={14} className="text-amber-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              CFDI Sentinel · SAT 69-B
            </span>
          </div>
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
            Client-Side Only
          </span>
        </div>

        <div className="my-auto space-y-2">
          <div className="space-y-1 rounded border border-line/30 bg-ink/60 p-2.5">
            <div className="flex items-center justify-between text-[11px] text-paper">
              <span>Fiscal Audit Anexo 20</span>
              <span className="text-emerald-400">O(1) EFOS Check</span>
            </div>
            <p className="text-[10px] text-muted">
              CFDI 4.0 XML · VAT Reconciliation · DIOT Export
            </p>
          </div>

          <div className="flex items-center justify-between px-1 text-[10px] text-muted">
            <span className="text-accent">Web Worker Batch Parsing</span>
            <span className="text-paper">Multi-tab .XLSX</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
          <span>Next.js + Fast-XML</span>
          <span>100% In-Memory Privacy</span>
        </div>
      </div>
    );
  }

  if (project.slug === "sat-data-pipeline") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
          <div className="flex items-center gap-2 text-accent">
            <Database size={14} />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              SAT Data Lakehouse
            </span>
          </div>
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
            Embedded OLAP
          </span>
        </div>

        <div className="my-auto space-y-2">
          <div className="grid grid-cols-3 gap-1.5 text-center text-[10px]">
            <div className="rounded border border-line/30 bg-ink/60 px-1.5 py-1.5 leading-tight sm:px-2 sm:py-2 text-paper">
              XML Stream
            </div>
            <div className="rounded border border-accent/30 bg-accent/10 px-1.5 py-1.5 leading-tight sm:px-2 sm:py-2 text-accent">
              PyArrow Batch
            </div>
            <div className="rounded border border-line/30 bg-ink/60 px-1.5 py-1.5 leading-tight sm:px-2 sm:py-2 text-paper">
              Hive Parquet
            </div>
          </div>
          <div className="flex items-center justify-between rounded border border-line/30 bg-ink/60 px-2.5 py-2 text-[10px]">
            <span className="text-muted">DuckDB SQL Analytics</span>
            <span className="text-emerald-400">Year / Month Partitions</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
          <span>Python + DuckDB + Arrow</span>
          <span>Constant-Memory ETL</span>
        </div>
      </div>
    );
  }

  if (project.slug === "nomina-matrix") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
          <div className="flex items-center gap-2 text-accent">
            <Zap size={14} className="text-emerald-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Nomina-Matrix · Net-to-Gross
            </span>
          </div>
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 text-[10px] text-emerald-400">
            IMSS Reform 2026
          </span>
        </div>

        <div className="my-auto space-y-2">
          <div className="space-y-1 rounded border border-line/30 bg-ink/60 p-2.5">
            <div className="flex items-center justify-between text-[11px] text-paper">
              <span>Binary Search Solver</span>
              <span className="text-emerald-400">Precision &lt; $0.01 MXN</span>
            </div>
            <p className="text-[10px] text-muted">
              ISR Art. 96 · 5-Branch IMSS · Infonavit 5% · LFT Severance
            </p>
          </div>

          <div className="flex items-center justify-between px-1 text-[10px] text-muted">
            <span className="text-accent">Employer Cost Modeling</span>
            <span className="text-paper">Multi-tab .XLSX</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
          <span>React + Next.js + TypeScript</span>
          <span>100% In-Browser Privacy</span>
        </div>
      </div>
    );
  }

  if (project.slug === "Flowday") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
          <div className="flex items-center gap-2 text-accent">
            <Flame size={14} className="text-orange-400" />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              FlowDay Mobile
            </span>
          </div>
          <span className="flex items-center gap-1 text-[10px] text-emerald-400">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Offline-First MMKV
          </span>
        </div>

        {/* Heatmap & store simulation */}
        <div className="my-auto space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] text-paper">Habit Heatmap &amp; Time-Blocks</span>
            <span className="text-[10px] text-accent">CI/CD Signed APK</span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 14 }).map((_, i) => (
              <div
                key={i}
                className={cn(
                  "h-5 flex-1 rounded-xs",
                  i % 3 === 0
                    ? "bg-accent/80"
                    : i % 2 === 0
                      ? "bg-accent/40"
                      : "bg-line/30",
                )}
              />
            ))}
          </div>
          <div className="flex items-center justify-between rounded border border-line/30 bg-ink/60 p-2 text-[10px] text-muted">
            <span>Expo SDK 52 · NativeWind</span>
            <span className="text-paper">New Architecture</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
          <span>React Native</span>
          <span>Zustand + MMKV State</span>
        </div>
      </div>
    );
  }

  if (project.slug === "Statix") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
          <div className="flex items-center gap-2 text-accent">
            <FileSpreadsheet size={14} />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              Statix Fiscal Engine
            </span>
          </div>
          <span className="rounded-full border border-accent/25 bg-accent/15 px-2 py-0.5 text-[10px] text-accent">
            SAT Audits
          </span>
        </div>

        <div className="my-auto space-y-2">
          <div className="space-y-1 rounded border border-line/30 bg-ink/60 p-2.5">
            <div className="flex items-center justify-between text-[11px] text-paper">
              <span>Municipal Reconciliation</span>
              <span className="text-emerald-400">Ledger Verified</span>
            </div>
            <p className="text-[10px] text-muted">
              Automated CFDI XML vs. accounting ledger cross-check
            </p>
          </div>

          <div className="flex items-center gap-2 text-[10px] text-muted">
            <CheckCircle2 size={12} className="text-accent" />
            <span>Programmatic PDF audit reports via ReportLab</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
          <span>Python + Streamlit</span>
          <span>Fiscal Domain Logic</span>
        </div>
      </div>
    );
  }

  if (project.slug === "NetNaval") {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
        <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
          <div className="flex items-center gap-2 text-accent">
            <Radio size={14} />
            <span className="text-[11px] font-semibold uppercase tracking-wider">
              NetNaval LAN Engine
            </span>
          </div>
          <span className="text-[10px] text-emerald-400">P2P Socket Active</span>
        </div>

        <div className="my-auto grid grid-cols-6 gap-1.5 rounded border border-line/30 bg-ink/70 p-2">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className={cn(
                "flex h-4 items-center justify-center rounded-xs border border-line/30 text-center text-[8px]",
                i === 3 || i === 4 || i === 5
                  ? "bg-accent/40 text-paper"
                  : i === 12
                    ? "bg-red-500/40 text-red-300"
                    : "bg-line/10 text-muted",
              )}
            >
              {i === 12 ? "X" : ""}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
          <span>Go + Wails + React</span>
          <span>Real-time Chat Protocol</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-ink to-ink-soft p-3.5 pb-11 sm:p-5 sm:pb-12 font-mono text-xs">
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-line/25 pb-2">
        <div className="flex items-center gap-2 text-accent">
          <Terminal size={14} />
          <span className="text-[11px] font-semibold uppercase tracking-wider">
            {project.title}
          </span>
        </div>
        <span className="text-[10px] text-muted">{project.categories[0]}</span>
      </div>

      <div className="my-auto space-y-1.5 p-2 text-[11px] text-paper">
        <p className="text-[10px] text-muted">{`// Tech Stack`}</p>
        <div className="flex flex-wrap gap-1">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-xs border border-line/35 bg-ink/60 px-1.5 py-0.5 text-[9px] text-accent"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-line/20 pt-2 text-[10px] text-muted">
        <span>Software Engineering</span>
        <span>UNAM</span>
      </div>
    </div>
  );
}

export function ProjectVisual({
  project,
  image,
  featured = false,
  className,
}: {
  project: Project;
  image: string | null;
  featured?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-sm border border-line/35 bg-ink-soft",
        image ? "aspect-video" : "min-h-[215px] sm:aspect-video",
        featured && (image ? "aspect-[16/10]" : "sm:aspect-[16/10]"),
        className,
      )}
    >
      {image ? (
        <Image
          src={image}
          alt={`${project.title} architecture preview`}
          fill
          priority={featured}
          sizes={
            featured
              ? "(max-width: 768px) 100vw, 55vw"
              : "(max-width: 768px) 100vw, 33vw"
          }
          className="object-cover transition duration-500 group-hover:scale-[1.02]"
        />
      ) : (
        <ProjectGraphicFallback project={project} />
      )}

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-line/20 bg-ink/90 px-3.5 py-2 font-mono text-[10px] uppercase tracking-widest text-paper/90">
        <span className="flex items-center gap-1.5 text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {image ? "Product preview" : "Architecture Blueprint"}
        </span>
        <span className="text-muted">{project.year}</span>
      </div>
    </div>
  );
}
