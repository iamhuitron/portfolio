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
  ExternalLink,
  Globe,
  GraduationCap,
  Briefcase,
  Code2,
  FolderGit2,
  Languages,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { SITE } from "@/data/site";
import { cn } from "@/lib/utils";

type CvLang = "en" | "es";

interface CvProjectLink {
  label: string;
  href: string;
}

interface CvProject {
  title: string;
  meta: string;
  stack: string;
  links: CvProjectLink[];
  bullets: string[];
}

interface CvExperience {
  role: string;
  period: string;
  org: string;
  bullets: string[];
  highlight?: boolean;
}

interface CvContent {
  backLabel: string;
  downloadPdfLabel: string;
  printLabel: string;
  pdfHref: string;
  pdfFilename: string;
  location: string;
  headline: string;
  gsaBadge: string;
  availabilityBadge: string;
  summaryTitle: string;
  summary: string;
  educationTitle: string;
  education: { title: string; subtitle: string; period: string }[];
  skillsTitle: string;
  skills: { label: string; value: string }[];
  experienceTitle: string;
  experiences: CvExperience[];
  projectsTitle: string;
  projects: CvProject[];
  languagesTitle: string;
  languages: string;
}

const CV_COPY: Record<CvLang, CvContent> = {
  en: {
    backLabel: "Back to portfolio",
    downloadPdfLabel: "Download PDF (EN)",
    printLabel: "Print / Save PDF",
    pdfHref: "/cv/CV_Ian_Miguel_Delgado_EN.pdf",
    pdfFilename: "CV_Ian_Miguel_Delgado_EN.pdf",
    location: "Mexico City Metropolitan Area (Remote)",
    headline:
      "Junior Software Developer / SWE Intern · UNAM Informatics · Google Student Ambassador 2026",
    gsaBadge: "Google Student Ambassador 2026",
    availabilityBadge: "Open to Internships / Junior Roles",
    summaryTitle: "Professional Summary",
    summary:
      "4th-semester B.S. in Informatics student at UNAM (FES Cuautitlán) (9.16/10 GPA, expected graduation 2030) and Google Student Ambassador 2026. Focused on software engineering with a solid foundation in C, Java (OOP), and Python, web applications in TypeScript, Next.js, and PHP, relational databases (SQLite, MySQL, PostgreSQL), and analytical pipelines (DuckDB, PyArrow, Parquet). Backed by municipal accounting experience, bringing business-rule rigor, data integrity, and automated testing.",
    educationTitle: "Education",
    education: [
      {
        title: "B.S. in Informatics (4th Semester) | GPA: 9.16/10 | Expected Graduation: 2030",
        subtitle: "National Autonomous University of Mexico (UNAM) — FES Cuautitlán",
        period: "Aug 2025 – Present",
      },
      {
        title: "Technical Degree in Fiscal & Accounting Computing | Accounting Software Certification (May 2025)",
        subtitle: "Universidad Bancaria de México (UBAM)",
        period: "Jun 2022 – Jun 2025",
      },
    ],
    skillsTitle: "Technical Skills",
    skills: [
      {
        label: "Languages",
        value: "C, Java (OOP), Python, TypeScript, JavaScript (ES6+), SQL, PHP, HTML5/CSS3",
      },
      {
        label: "Frontend & Mobile",
        value: "Next.js, React, React Native, Expo (SDK 52), Tailwind CSS, Zustand, MMKV, Responsive Design",
      },
      {
        label: "Backend & Data",
        value: "REST APIs, PHP 8 (PDO), SQLite, MySQL, PostgreSQL, DuckDB, Apache Arrow (PyArrow), Parquet, ETL",
      },
      {
        label: "Engineering, Testing & AI",
        value: "Git / GitHub, GitHub Actions (CI/CD), Vitest, pytest, unittest, Web Workers, Linux/Bash, Google Gemini",
      },
    ],
    experienceTitle: "Experience & Leadership",
    experiences: [
      {
        role: "Google Student Ambassador 2026",
        period: "Sep 2026 – Dec 2026",
        org: "Google / Amplifica · UNAM FES Cuautitlán",
        highlight: true,
        bullets: [
          "Completed the 16-week program executing applied-AI challenges with Google Gemini (Prompt Engineering via P-T-C-F and PARTS frameworks, Gemini Canvas, Deep Research, and analytical workflows).",
          "Analyzed and clustered community datasets into actionable insights, applying modular design and Lean MVP validation.",
          "Published technical educational content on LinkedIn and Instagram promoting verifiable Generative AI adoption for students.",
        ],
      },
      {
        role: "Accounting & Administrative Assistant",
        period: "Apr 2025 – Nov 2025",
        org: "Municipality of Zumpango",
        bullets: [
          "Managed ledger entries, accounts payable/receivable, and fiscal reconciliations in Aspel and Microsoft Excel with numerical integrity.",
          "Supported internal financial audit reviews and taxpayer administrative inquiries under municipal compliance procedures.",
        ],
      },
    ],
    projectsTitle: "Technical Projects",
    projects: [
      {
        title: "CFDI Sentinel & CFDI SAT Engine — CFDI 4.0 Fiscal Auditor & EFOS Detection",
        meta: "Sep – Nov 2026",
        stack: "Python · TypeScript · Next.js · Web Workers · Vitest · unittest · GitHub Actions",
        links: [
          { label: "xaol-website.vercel.app/demo/sat-sentinel.html", href: "https://xaol-website.vercel.app/demo/sat-sentinel.html" },
          { label: "cfdi-sentinel", href: "https://github.com/iamhuitron/cfdi-sentinel" },
          { label: "cfdi-sat-engine", href: "https://github.com/iamhuitron/cfdi-sat-engine" },
        ],
        bullets: [
          "Built a zero-dependency Python CLI engine and a 100% client-side Next.js/TypeScript web auditor offloading ZIP decompression and XML parsing to Web Workers to preserve UI responsiveness.",
          "Implemented exact Decimal Anexo 20 tax verification, O(1) lookup against SAT Art. 69-B (EFOS) blacklists, multi-sheet Excel (.xlsx) export, and unit test suites (18 Vitest, 7 unittest) with GitHub Actions CI.",
        ],
      },
      {
        title: "UniSched Optimizer — Algorithmic Schedule Solver",
        meta: "2025 – 2026",
        stack: "Next.js · TypeScript · pdf.js · Tesseract.js",
        links: [
          { label: "uni-sched-optimizer.vercel.app", href: "https://uni-sched-optimizer.vercel.app" },
          { label: "github.com/iamhuitron/UniSched-Optimizer", href: "https://github.com/iamhuitron/UniSched-Optimizer" },
        ],
        bullets: [
          "Engineered a client-side backtracking constraint solver with early pruning in TypeScript to build clash-free university schedules.",
          "Integrated browser-native PDF parsing (pdf.js) and OCR fallback (Tesseract.js), running 100% locally with zero server latency or hosting cost.",
        ],
      },
      {
        title: "MJ CAFE — Full-Stack Pre-Order Platform, REST API & KDS Terminal",
        meta: "Nov 2026",
        stack: "PHP 8 (PDO) · SQLite 3 / MySQL (3FN) · JavaScript · Vercel",
        links: [
          { label: "mj-cafe.vercel.app", href: "https://mj-cafe.vercel.app" },
        ],
        bullets: [
          "Designed a 3rd Normal Form (3NF) relational schema (SQLite 3 / MySQL) and a PHP 8 PDO REST API using prepared statements and ACID transactions for server-side price validation, order tracking folios, and loyalty stamps.",
          "Implemented public storefront isolation and PIN-authenticated staff endpoints (/cocina KDS and /db), deployed on Vercel with resilient client-side fallback.",
        ],
      },
      {
        title: "SAT & Banxico Data Pipelines — ETL Data Engineering & Analytical SQL",
        meta: "Oct 2026",
        stack: "Python · DuckDB · PyArrow · Parquet · pytest",
        links: [
          { label: "github.com/iamhuitron/sat-data-pipeline", href: "https://github.com/iamhuitron/sat-data-pipeline" },
          { label: "banxico-series-pipeline", href: "https://github.com/iamhuitron/banxico-series-pipeline" },
        ],
        bullets: [
          "Engineered Python ETL pipelines ingesting CFDI XMLs and Banxico SIE series (FIX, TIIE 28d, UDIS, INPC) into zero-copy PyArrow batches and Hive-partitioned Parquet queried via DuckDB SQL, with econometric metrics (YoY inflation, Fisher real rate) and pytest tests.",
        ],
      },
      {
        title: "FlowDay — Offline-First Cross-Platform Mobile App",
        meta: "2025 – 2026",
        stack: "React Native · Expo · TypeScript · Zustand · MMKV · GitHub Actions",
        links: [
          { label: "flowday-rho.vercel.app", href: "https://flowday-rho.vercel.app" },
          { label: "github.com/iamhuitron/Flowday", href: "https://github.com/iamhuitron/Flowday" },
        ],
        bullets: [
          "Built an offline-first productivity app on React Native New Architecture with synchronous Zustand + MMKV persistence, activity heatmaps, JSON portability, and GitHub Actions CI/CD to compile and sign Android APKs.",
        ],
      },
    ],
    languagesTitle: "Languages",
    languages:
      "Spanish: Native · English: Intermediate B2 (technical documentation and async written collaboration).",
  },
  es: {
    backLabel: "Volver al portafolio",
    downloadPdfLabel: "Descargar PDF (ES)",
    printLabel: "Imprimir / Guardar PDF",
    pdfHref: "/cv/CV_Ian_Miguel_Delgado_ES.pdf",
    pdfFilename: "CV_Ian_Miguel_Delgado_ES.pdf",
    location: "Área Metropolitana de la CDMX",
    headline:
      "Desarrollador de Software Junior / Practicante SWE · Informática UNAM · Google Student Ambassador 2026",
    gsaBadge: "Google Student Ambassador 2026",
    availabilityBadge: "Disponible para prácticas / Junior",
    summaryTitle: "Perfil Profesional",
    summary:
      "Estudiante de 4.º semestre de Licenciatura en Informática en la UNAM (FES Cuautitlán) (promedio 9.16/10, graduación esperada 2030) y Google Student Ambassador 2026. Enfocado en desarrollo de software con base sólida en C, Java (POO) y Python, aplicaciones web con TypeScript, Next.js y PHP, bases relacionales (SQLite, MySQL, PostgreSQL) e ingeniería de datos (DuckDB, PyArrow, Parquet). Respaldado por experiencia contable en el sector público, aplicando rigor en integridad de datos y pruebas automatizadas.",
    educationTitle: "Educación",
    education: [
      {
        title: "Licenciatura en Informática (4.º semestre) | Promedio: 9.16/10 | Graduación esperada: 2030",
        subtitle: "Universidad Nacional Autónoma de México (UNAM) — FES Cuautitlán",
        period: "Ago 2025 – Actualidad",
      },
      {
        title: "Técnico en Computación Fiscal Contable | Certificación en Software Contable (May 2025)",
        subtitle: "Universidad Bancaria de México (UBAM)",
        period: "Jun 2022 – Jun 2025",
      },
    ],
    skillsTitle: "Habilidades Técnicas",
    skills: [
      {
        label: "Lenguajes",
        value: "C, Java (POO), Python, TypeScript, JavaScript (ES6+), SQL, PHP, HTML5/CSS3",
      },
      {
        label: "Frontend y Móvil",
        value: "Next.js, React, React Native, Expo (SDK 52), Tailwind CSS, Zustand, MMKV, Diseño Responsivo",
      },
      {
        label: "Backend y Datos",
        value: "APIs REST, PHP 8 (PDO), SQLite, MySQL, PostgreSQL, DuckDB, Apache Arrow (PyArrow), Parquet, ETL",
      },
      {
        label: "Ingeniería, Pruebas e IA",
        value: "Git / GitHub, GitHub Actions (CI/CD), Vitest, pytest, unittest, Web Workers, Linux/Bash, Google Gemini",
      },
    ],
    experienceTitle: "Experiencia y Liderazgo",
    experiences: [
      {
        role: "Google Student Ambassador 2026",
        period: "Sep 2026 – Dic 2026",
        org: "Google / Amplifica · UNAM FES Cuautitlán",
        highlight: true,
        bullets: [
          "Completé el programa de 16 semanas ejecutando retos de IA aplicada con Google Gemini (Prompt Engineering con marcos P-T-C-F y PARTS, Gemini Canvas, Deep Research y flujos analíticos).",
          "Analicé y agrupé datos comunitarios en hallazgos accionables, aplicando diseño modular de software y validación Lean MVP.",
          "Publiqué contenido técnico educativo en LinkedIn e Instagram impulsando la adopción crítica de IA Generativa en estudiantes.",
        ],
      },
      {
        role: "Auxiliar Contable y Administrativo",
        period: "Abr 2025 – Nov 2025",
        org: "Municipio de Zumpango",
        bullets: [
          "Gestioné registros contables, cuentas por cobrar/pagar y conciliaciones en Aspel y Microsoft Excel con rigor de integridad numérica.",
          "Apoyé en revisiones de auditoría financiera interna y atención administrativa a contribuyentes bajo normatividad municipal.",
        ],
      },
    ],
    projectsTitle: "Proyectos Técnicos",
    projects: [
      {
        title: "CFDI Sentinel y CFDI SAT Engine — Auditoría Fiscal CFDI 4.0 y Detección EFOS",
        meta: "Sep – Nov 2026",
        stack: "Python · TypeScript · Next.js · Web Workers · Vitest · unittest · GitHub Actions",
        links: [
          { label: "xaol-website.vercel.app/demo/sat-sentinel.html", href: "https://xaol-website.vercel.app/demo/sat-sentinel.html" },
          { label: "cfdi-sentinel", href: "https://github.com/iamhuitron/cfdi-sentinel" },
          { label: "cfdi-sat-engine", href: "https://github.com/iamhuitron/cfdi-sat-engine" },
        ],
        bullets: [
          "Construí un motor CLI en Python sin dependencias externas y un auditor web 100% en cliente (Next.js/TypeScript) usando Web Workers para descompresión ZIP y parseo XML concurrente sin bloquear la interfaz.",
          "Implementé validación Anexo 20 con precisión Decimal, búsqueda O(1) en listas negras SAT Art. 69-B (EFOS), exportación Excel (.xlsx) y pruebas automatizadas (18 Vitest, 7 unittest) con GitHub Actions CI.",
        ],
      },
      {
        title: "UniSched Optimizer — Planificador Algorítmico de Horarios",
        meta: "2025 – 2026",
        stack: "Next.js · TypeScript · pdf.js · Tesseract.js",
        links: [
          { label: "uni-sched-optimizer.vercel.app", href: "https://uni-sched-optimizer.vercel.app" },
          { label: "github.com/iamhuitron/UniSched-Optimizer", href: "https://github.com/iamhuitron/UniSched-Optimizer" },
        ],
        bullets: [
          "Implementé en TypeScript un motor de búsqueda por backtracking con poda temprana para generar horarios universitarios libres de traslapes.",
          "Integré lectura local de PDFs (pdf.js) y OCR en navegador (Tesseract.js), operando 100% en cliente sin latencia ni costo de servidor.",
        ],
      },
      {
        title: "MJ CAFÉ — Plataforma Web Full-Stack, API REST y Terminal KDS",
        meta: "Nov 2026",
        stack: "PHP 8 (PDO) · SQLite 3 / MySQL (3FN) · JavaScript · Vercel",
        links: [
          { label: "mj-cafe.vercel.app", href: "https://mj-cafe.vercel.app" },
        ],
        bullets: [
          "Diseñé un esquema relacional 3FN (SQLite 3 / MySQL) y una API REST en PHP 8 PDO con consultas preparadas y transacciones ACID para validar precios en servidor, folios de pedido y sellos de lealtad.",
          "Implementé aislamiento de la tienda pública y acceso autenticado por PIN para endpoints operativos (/cocina KDS y /db), desplegado en Vercel con respaldo resiliente en cliente.",
        ],
      },
      {
        title: "SAT y Banxico Data Pipelines — Ingeniería de Datos ETL y SQL Analítico",
        meta: "Oct 2026",
        stack: "Python · DuckDB · PyArrow · Parquet · pytest",
        links: [
          { label: "github.com/iamhuitron/sat-data-pipeline", href: "https://github.com/iamhuitron/sat-data-pipeline" },
          { label: "banxico-series-pipeline", href: "https://github.com/iamhuitron/banxico-series-pipeline" },
        ],
        bullets: [
          "Desarrollé pipelines ETL en Python para ingestar XMLs de CFDI y series Banxico SIE (FIX, TIIE 28d, UDIS, INPC) en PyArrow zero-copy y Parquet particionado consultable vía DuckDB SQL, con métricas econométricas (inflación, tasa real de Fisher) y pruebas pytest.",
        ],
      },
      {
        title: "FlowDay — App Móvil Multiplataforma Offline-First",
        meta: "2025 – 2026",
        stack: "React Native · Expo · TypeScript · Zustand · MMKV · GitHub Actions",
        links: [
          { label: "flowday-rho.vercel.app", href: "https://flowday-rho.vercel.app" },
          { label: "github.com/iamhuitron/Flowday", href: "https://github.com/iamhuitron/Flowday" },
        ],
        bullets: [
          "Desarrollé una app de productividad bajo la Nueva Arquitectura de React Native con persistencia síncrona offline-first (Zustand + MMKV), mapas de calor, portabilidad JSON y CI/CD en GitHub Actions para compilar y firmar APKs Android.",
        ],
      },
    ],
    languagesTitle: "Idiomas",
    languages:
      "Español: Nativo · Inglés: Intermedio B2 (lectura de documentación técnica y comunicación escrita asíncrona).",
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
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-muted print:text-neutral-700">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={13} className="text-accent print:text-neutral-600" />
              {copy.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Phone size={13} className="text-accent print:text-neutral-600" />
              {SITE.phone}
            </span>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 break-all rounded-sm transition-colors hover:text-accent print:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Mail size={13} className="text-accent print:text-neutral-600" />
              {SITE.email}
            </a>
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
              linkedin.com/in/iamhuitron
            </a>
            <a
              href={SITE.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-sm transition-colors hover:text-accent print:text-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
            >
              <Globe size={13} className="text-accent print:text-neutral-600" />
              iamhuitron.vercel.app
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

        {/* Education */}
        <section className="mt-6 border-b border-line/25 pb-6 print:border-neutral-300">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <GraduationCap size={14} />
            {copy.educationTitle}
          </h2>

          <div className="mt-3 space-y-3">
            {copy.education.map((ed) => (
              <div
                key={ed.title}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <h3 className="text-sm font-semibold text-paper print:text-black">
                    {ed.title}
                  </h3>
                  <p className="text-xs text-muted print:text-neutral-700">
                    {ed.subtitle}
                  </p>
                </div>
                <span className="font-mono text-xs text-muted print:text-neutral-600">
                  {ed.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section className="mt-6 border-b border-line/25 pb-6 print:border-neutral-300">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <Code2 size={14} />
            {copy.skillsTitle}
          </h2>

          <div className="mt-3 grid gap-3 text-xs sm:grid-cols-2 print:grid-cols-1">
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

        {/* Experience & Leadership */}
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
                  <span
                    className={cn(
                      "font-mono text-xs print:text-neutral-600",
                      exp.highlight ? "font-semibold text-blue-400" : "text-muted",
                    )}
                  >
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

        {/* Technical Projects */}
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
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs">
                  <span className="text-accent print:text-neutral-700">{proj.stack}</span>
                  {proj.links.map((lk) => (
                    <a
                      key={lk.href}
                      href={lk.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-blue-400 transition-colors hover:underline print:text-neutral-800"
                    >
                      <ExternalLink size={11} aria-hidden />
                      {lk.label}
                    </a>
                  ))}
                </div>
                <ul className="mt-2 list-inside list-disc space-y-1 text-xs leading-relaxed text-muted print:text-neutral-800">
                  {proj.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Languages */}
        <section className="mt-6">
          <h2 className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-accent print:text-neutral-800">
            <Languages size={14} />
            {copy.languagesTitle}
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-paper/90 print:text-neutral-800">
            {copy.languages}
          </p>
        </section>
      </article>
    </div>
  );
}
