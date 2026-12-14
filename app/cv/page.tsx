"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Download,
  Printer,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Briefcase,
  Code2,
  FolderGit2,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

type CvLang = "en" | "es";

interface CvProject {
  title: string;
  meta: string;
  stack: string;
  bullets: string[];
}

interface CvExperience {
  role: string;
  period: string;
  org: string;
  bullets: string[];
}

interface CvContent {
  backLabel: string;
  downloadPdfLabel: string;
  printLabel: string;
  pdfHref: string;
  pdfFilename: string;
  headline: string;
  gsaBadge: string;
  availabilityBadge: string;
  summaryTitle: string;
  summary: string;
  projectsTitle: string;
  projects: CvProject[];
  experienceTitle: string;
  experiences: CvExperience[];
  educationTitle: string;
  education: { title: string; subtitle: string; period: string; highlight?: boolean }[];
  skillsTitle: string;
  skills: { label: string; value: string }[];
}

const CV_COPY: Record<CvLang, CvContent> = {
  en: {
    backLabel: "Back to portfolio",
    downloadPdfLabel: "Download PDF (EN)",
    printLabel: "Print / Save PDF",
    pdfHref: "/cv/CV_Ian_Miguel_Delgado_EN.pdf",
    pdfFilename: "CV_Ian_Miguel_Delgado_EN.pdf",
    headline:
      "Full-Stack & Frontend Software Engineer · UNAM Informatics · Google Student Ambassador 2026",
    gsaBadge: "Google Student Ambassador 2026",
    availabilityBadge: "Open to Internships / Junior Roles",
    summaryTitle: "Professional Summary",
    summary:
      "UNAM Informatics student and Full-Stack / Frontend Software Engineer building web applications in Next.js, TypeScript, and React, offline-first mobile apps in React Native & Expo, and analytical data pipelines in Python (DuckDB, Apache Arrow, Parquet). Selected as a Google Student Ambassador (2026) and backed by hands-on municipal public accounting experience, bringing strict business-rule modeling and data-integrity rigor to software delivery.",
    projectsTitle: "Selected Technical Projects",
    projects: [
      {
        title: "UniSched Optimizer — Algorithmic Schedule Solver",
        meta: "2025–2026 · Next.js · TypeScript · Algorithms",
        stack: "Next.js · React · TypeScript · Backtracking · pdf.js · Tesseract.js",
        bullets: [
          "Engineered a client-side backtracking constraint solver in TypeScript to resolve conflict-free university schedules from multi-group course catalogs.",
          "Integrated browser-native PDF parsing (pdf.js) and OCR fallback (Tesseract.js), eliminating server latency and keeping student catalog data 100% local.",
        ],
      },
      {
        title: "CFDI Sentinel — In-Browser Fiscal Auditor (SAT CFDI 4.0)",
        meta: "2026 · Next.js · Web Workers · FinTech",
        stack: "Next.js · TypeScript · Web Workers · Fast-XML · SheetJS · Vitest",
        bullets: [
          "Architected a zero-upload client-side auditor offloading ZIP decompression and XML parsing to Web Workers to preserve UI responsiveness during batch checks.",
          "Implemented in-memory Set lookups against SAT Article 69-B (EFOS) lists, Anexo 20 tax formula checks, and multi-tab Excel (.xlsx) reconciliation exports.",
        ],
      },
      {
        title: "Flowday — Offline-First Cross-Platform Productivity App",
        meta: "2025 · React Native · Expo SDK 52 · CI/CD",
        stack: "React Native · Expo SDK 52 · Zustand · MMKV · NativeWind · GitHub Actions",
        bullets: [
          "Built an offline-first mobile app on React Native New Architecture with synchronous MMKV + Zustand state persistence for instant startup without connectivity.",
          "Configured an automated GitHub Actions CI/CD workflow to compile and sign Android APK release artifacts on tagged commits.",
        ],
      },
      {
        title: "SAT Data Pipeline — Fiscal XML Lakehouse",
        meta: "2026 · Python · DuckDB · Apache Arrow · Parquet",
        stack: "Python · DuckDB · PyArrow · Parquet · lxml · pytest",
        bullets: [
          "Designed a constant-memory streaming XML ETL pipeline generating zero-copy PyArrow batches and Hive-partitioned Parquet datasets queryable locally via DuckDB.",
        ],
      },
    ],
    experienceTitle: "Work Experience",
    experiences: [
      {
        role: "Co-Founder & Software Developer",
        period: "2026 – Present",
        org: "XAOL Software Studio",
        bullets: [
          "Architect full-stack Next.js/TypeScript web applications and deterministic retail/fiscal domain modules (PyME Manager Core with PostgreSQL/SQLite integer-cent math).",
        ],
      },
      {
        role: "Accounting & Administrative Assistant",
        period: "Apr 2025 – Nov 2025",
        org: "Municipal Government of Zumpango — Estado de México",
        bullets: [
          "Managed general ledger entries, accounts payable/receivable, municipal bank reconciliations, and fiscal compliance records using Aspel and Microsoft Excel.",
          "Collaborated on municipal financial audits, strengthening domain knowledge later applied in FinTech and reconciliation software.",
        ],
      },
    ],
    educationTitle: "Education & Leadership",
    education: [
      {
        title: "Google Student Ambassador 2026",
        subtitle: "Google Developer Ecosystem — UNAM FES Cuautitlán",
        period: "2026 – Present",
        highlight: true,
      },
      {
        title: "B.S. in Informatics (Licenciatura en Informática)",
        subtitle: "Facultad de Estudios Superiores Cuautitlán, UNAM",
        period: "Aug 2025 – Present",
      },
      {
        title: "Technical Degree in Fiscal-Accounting Computing",
        subtitle: "Universidad Bancaria de México (UBAM)",
        period: "Jun 2022 – Jun 2025",
      },
      {
        title: "Technical Assistant in Accounting Administration",
        subtitle: "E.S.T.I.C. No. 039",
        period: "Aug 2019 – Aug 2022",
      },
    ],
    skillsTitle: "Technical Skills",
    skills: [
      {
        label: "Frontend & Mobile",
        value:
          "TypeScript, JavaScript, Next.js, React, React Native, Expo (SDK 52), Tailwind CSS, Zustand, MMKV",
      },
      {
        label: "Backend, Data & Systems",
        value:
          "Python, SQL, DuckDB (OLAP), Apache Arrow (PyArrow), Parquet, PostgreSQL, SQLite, Go, Java (OOP), PHP",
      },
      {
        label: "Engineering & Workflows",
        value:
          "Git / GitHub, GitHub Actions (CI/CD), Web Workers, Vitest, pytest, ReportLab",
      },
      {
        label: "Domain & Languages",
        value:
          "Fiscal compliance & ledger reconciliation (Aspel, Excel, Anexo 20 SAT) · Spanish (Native), English (B2)",
      },
    ],
  },
  es: {
    backLabel: "Volver al portafolio",
    downloadPdfLabel: "Descargar PDF (ES)",
    printLabel: "Imprimir / Guardar PDF",
    pdfHref: "/cv/CV_Ian_Miguel_Delgado_ES.pdf",
    pdfFilename: "CV_Ian_Miguel_Delgado_ES.pdf",
    headline:
      "Ingeniero de Software Full-Stack y Frontend · Informática UNAM · Estudiante Embajador de Google 2026",
    gsaBadge: "Google Student Ambassador 2026",
    availabilityBadge: "Disponible para prácticas / Junior",
    summaryTitle: "Perfil Profesional",
    summary:
      "Estudiante de la Licenciatura en Informática en la UNAM (FES Cuautitlán) e Ingeniero de Software Full-Stack y Frontend especializado en aplicaciones web con Next.js, TypeScript y React, aplicaciones móviles offline-first con React Native y Expo, y pipelines analíticos en Python (DuckDB, Apache Arrow, Parquet). Seleccionado como Estudiante Embajador de Google (2026) y respaldado por experiencia laboral real en contabilidad pública municipal, aplicando rigor en reglas de negocio e integridad de datos.",
    projectsTitle: "Proyectos Técnicos Destacados",
    projects: [
      {
        title: "UniSched Optimizer — Planificador Algorítmico de Horarios",
        meta: "2025–2026 · Next.js · TypeScript · Algoritmos",
        stack: "Next.js · React · TypeScript · Backtracking · pdf.js · Tesseract.js",
        bullets: [
          "Implementé en TypeScript un motor de búsqueda por backtracking con poda temprana para construir combinaciones de horarios universitarios sin traslapes.",
          "Integré lectura local de PDFs (pdf.js) y OCR en navegador (Tesseract.js), operando 100% en el dispositivo sin latencia ni costos de servidor.",
        ],
      },
      {
        title: "CFDI Sentinel — Auditor Fiscal In-Browser (SAT CFDI 4.0)",
        meta: "2026 · Next.js · Web Workers · FinTech",
        stack: "Next.js · TypeScript · Web Workers · Fast-XML · SheetJS · Vitest",
        bullets: [
          "Arquitecté un auditor web 100% client-side delegando la descompresión ZIP y parseo XML a Web Workers para mantener fluidez en pantalla ante lotes masivos.",
          "Implementé cruces en memoria contra listas negras del SAT (Art. 69-B EFOS), validaciones de Anexo 20 y exportación multi-hoja a Excel (.xlsx).",
        ],
      },
      {
        title: "Flowday — App Móvil Offline-First de Productividad",
        meta: "2025 · React Native · Expo SDK 52 · CI/CD",
        stack: "React Native · Expo SDK 52 · Zustand · MMKV · NativeWind · GitHub Actions",
        bullets: [
          "Desarrollé una app multiplataforma bajo la Nueva Arquitectura de React Native usando MMKV + Zustand para persistencia síncrona instantánea sin conexión.",
          "Configuré un pipeline automatizado en GitHub Actions para compilar y firmar artefactos APK de Android en cada lanzamiento.",
        ],
      },
      {
        title: "SAT Data Pipeline — Lakehouse Fiscal XML",
        meta: "2026 · Python · DuckDB · Apache Arrow · Parquet",
        stack: "Python · DuckDB · PyArrow · Parquet · lxml · pytest",
        bullets: [
          "Diseñé un pipeline ETL en streaming de memoria constante generando lotes zero-copy con PyArrow en Parquet particionado y consultas OLAP en DuckDB.",
        ],
      },
    ],
    experienceTitle: "Experiencia Laboral",
    experiences: [
      {
        role: "Co-Fundador y Desarrollador de Software",
        period: "2026 – Actualidad",
        org: "XAOL Software Studio",
        bullets: [
          "Diseño y desarrollo de aplicaciones web Full-Stack en Next.js/TypeScript y núcleos transaccionales deterministas (PyME Manager Core en PostgreSQL/SQLite con aritmética exacta en centavos).",
        ],
      },
      {
        role: "Auxiliar Contable y Administrativo",
        period: "Abril 2025 – Noviembre 2025",
        org: "Palacio Municipal de Zumpango — Estado de México",
        bullets: [
          "Control de libros contables, cuentas por cobrar/pagar, conciliaciones bancarias municipales y validación fiscal utilizando paquetería Aspel y Microsoft Excel.",
          "Participación en auditorías financieras municipales, base de dominio que impulsó el desarrollo de software fiscal como CFDI Sentinel y Statix.",
        ],
      },
    ],
    educationTitle: "Educación y Distinciones",
    education: [
      {
        title: "Estudiante Embajador de Google 2026 (Google Student Ambassador)",
        subtitle: "Ecosistema de Desarrolladores Google — UNAM FES Cuautitlán",
        period: "2026 – Actualidad",
        highlight: true,
      },
      {
        title: "Licenciatura en Informática (En curso)",
        subtitle: "Facultad de Estudios Superiores Cuautitlán, UNAM",
        period: "Agosto 2025 – Actualidad",
      },
      {
        title: "Técnico en Computación Fiscal Contable",
        subtitle: "Universidad Bancaria de México (UBAM)",
        period: "Junio 2022 – Junio 2025",
      },
      {
        title: "Auxiliar Técnico en Administración Contable",
        subtitle: "E.S.T.I.C. No. 039",
        period: "Agosto 2019 – Agosto 2022",
      },
    ],
    skillsTitle: "Habilidades Técnicas y Competencias",
    skills: [
      {
        label: "Frontend y Móvil",
        value:
          "TypeScript, JavaScript, Next.js, React, React Native, Expo (SDK 52), Tailwind CSS, Zustand, MMKV",
      },
      {
        label: "Backend, Datos y Sistemas",
        value:
          "Python, SQL, DuckDB (OLAP), Apache Arrow (PyArrow), Parquet, PostgreSQL, SQLite, Go, Java (POO), PHP",
      },
      {
        label: "Ingeniería y Flujos",
        value:
          "Git / GitHub, GitHub Actions (CI/CD), Web Workers, Vitest, pytest, ReportLab",
      },
      {
        label: "Dominio e Idiomas",
        value:
          "Cumplimiento fiscal y conciliación contable (Aspel, Excel, Anexo 20 SAT) · Español (Nativo), Inglés (B2)",
      },
    ],
  },
};

export default function CvPage() {
  const [lang, setLang] = useState<CvLang>("en");
  const copy = CV_COPY[lang];

  function handlePrint() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-10 print:max-w-none print:p-0 print:text-black">
      {/* Top Action Bar (Hidden when printing) */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line/25 pb-6 print:hidden">
        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-sm font-mono text-xs uppercase tracking-widest text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
        >
          <ArrowLeft
            size={14}
            className="transition-transform group-hover:-translate-x-1"
          />
          {copy.backLabel}
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          {/* Language Toggle */}
          <div
            className="inline-flex rounded-sm border border-line/40 bg-ink-soft/60 p-0.5"
            role="group"
            aria-label="CV Language"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "rounded-xs px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors",
                lang === "en"
                  ? "bg-accent font-semibold text-ink"
                  : "text-muted hover:text-paper",
              )}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLang("es")}
              aria-pressed={lang === "es"}
              className={cn(
                "rounded-xs px-3 py-1.5 font-mono text-xs uppercase tracking-widest transition-colors",
                lang === "es"
                  ? "bg-accent font-semibold text-ink"
                  : "text-muted hover:text-paper",
              )}
            >
              Español
            </button>
          </div>

          <a
            href={copy.pdfHref}
            download={copy.pdfFilename}
            className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2 font-mono text-xs uppercase tracking-widest text-ink transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <Download size={14} aria-hidden />
            {copy.downloadPdfLabel}
          </a>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-sm border border-line/50 px-3.5 py-2 font-mono text-xs uppercase tracking-widest text-paper transition-colors hover:border-accent hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
          >
            <Printer size={14} aria-hidden />
            {copy.printLabel}
          </button>
        </div>
      </div>

      {/* CV Paper Card */}
      <article className="rounded-sm border border-line/35 bg-ink-soft/40 p-6 sm:p-10 print:border-none print:bg-transparent print:p-0">
        {/* Header */}
        <header className="border-b border-line/30 pb-6 print:border-neutral-300">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl print:text-black">
                {SITE.fullName}
              </h1>
              <p className="mt-1 font-mono text-sm uppercase tracking-wider text-accent print:text-neutral-700">
                {copy.headline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 self-start print:hidden">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-blue-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                {copy.gsaBadge}
              </div>
              <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {copy.availabilityBadge}
              </div>
            </div>
          </div>

          {/* Contact Bar */}
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs text-muted print:text-neutral-700">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-accent print:text-neutral-600" />
              {SITE.location}
            </span>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 break-all rounded-sm transition-colors hover:text-accent print:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Mail size={13} className="text-accent print:text-neutral-600" />
              {SITE.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone size={13} className="text-accent print:text-neutral-600" />
              {SITE.phone}
            </span>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-accent print:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <GithubIcon size={13} />
              github.com/{SITE.githubUsername}
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-accent print:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <LinkedinIcon size={13} />
              LinkedIn
            </a>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="mt-6 border-b border-line/25 pb-6 print:border-neutral-300">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <GraduationCap size={14} />
            {copy.summaryTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-paper/90 print:text-neutral-800">
            {copy.summary}
          </p>
        </section>

        {/* Selected Technical Projects */}
        <section className="mt-6 border-b border-line/25 pb-6 print:border-neutral-300">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <FolderGit2 size={14} />
            {copy.projectsTitle}
          </h2>

          <div className="mt-4 space-y-5">
            {copy.projects.map((proj) => (
              <div key={proj.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-paper print:text-black">
                    {proj.title}
                  </h3>
                  <span className="font-mono text-xs text-muted print:text-neutral-600">
                    {proj.meta}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-accent print:text-neutral-700">
                  {proj.stack}
                </p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-xs leading-relaxed text-muted print:text-neutral-800">
                  {proj.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section className="mt-6 border-b border-line/25 pb-6 print:border-neutral-300">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <Briefcase size={14} />
            {copy.experienceTitle}
          </h2>

          <div className="mt-3 space-y-4">
            {copy.experiences.map((exp) => (
              <div key={exp.role}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-paper print:text-black">
                    {exp.role}
                  </h3>
                  <span className="font-mono text-xs text-muted print:text-neutral-600">
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-muted print:text-neutral-700">{exp.org}</p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-xs leading-relaxed text-muted print:text-neutral-800">
                  {exp.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Leadership */}
        <section className="mt-6 border-b border-line/25 pb-6 print:border-neutral-300">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <GraduationCap size={14} />
            {copy.educationTitle}
          </h2>

          <div className="mt-3 space-y-3">
            {copy.education.map((ed) => (
              <div
                key={ed.title}
                className={cn(
                  "flex flex-wrap items-baseline justify-between gap-2",
                  ed.highlight && "border-b border-line/15 pb-2",
                )}
              >
                <div>
                  <h3 className="text-sm font-semibold text-paper print:text-black">
                    {ed.title}
                  </h3>
                  <p className="text-xs text-muted print:text-neutral-700">
                    {ed.subtitle}
                  </p>
                </div>
                <span
                  className={cn(
                    "font-mono text-xs print:text-neutral-600",
                    ed.highlight ? "font-semibold text-blue-400" : "text-muted",
                  )}
                >
                  {ed.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-6">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <Code2 size={14} />
            {copy.skillsTitle}
          </h2>

          <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2">
            {copy.skills.map((s) => (
              <div key={s.label}>
                <p className="font-mono text-[11px] uppercase tracking-wide text-muted print:text-neutral-700">
                  {s.label}
                </p>
                <p className="mt-1 text-paper/90 print:text-neutral-800">{s.value}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
