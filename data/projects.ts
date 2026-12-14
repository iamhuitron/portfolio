// The modular project registry. To swap a project out: change the `slug`
// (and `owner` if outside github.com/iamhuitron) and rewrite the copy below
// it. Order here is display order on /projects. `featured` is the main Home
// project; `selected` controls the supporting selection shown below it.

export interface Project {
  /** Exact GitHub repo name — used for API calls. */
  slug: string;
  /** GitHub owner/org when different from SITE.githubUsername. */
  owner?: string;
  title: string;
  tagline: string;
  problem: string;
  solution: string;
  outcome: string;
  technicalHighlights: string[];
  categories: string[];
  techStack: string[];
  featured: boolean;
  selected: boolean;
  year: string;
  images: {
    /** Paths under /public/projects, tried before anything fetched live. */
    local?: string[];
    /** If true and no local image exists, try pulling the first valid image from the repo's README. */
    useReadme?: boolean;
  };
  links: {
    github: string;
    live?: string;
  };
}

export const PROJECTS: Project[] = [
  {
    slug: "UniSched-Optimizer",
    title: "UniSched Optimizer",
    tagline: "Conflict-free university schedule generator powered by in-browser backtracking and OCR",
    problem:
      "UNAM students assemble semester schedules manually from multi-page PDF catalogs or screenshots with hundreds of course groups, making time clashes easy to miss.",
    solution:
      "Engineered a client-side constraint solver using backtracking with early branch pruning in TypeScript, paired with in-browser pdf.js and Tesseract.js extraction to parse course tables directly on the user's device.",
    outcome:
      "Generates clash-free schedule combinations with zero backend latency, zero server hosting cost, and complete student data privacy in the browser.",
    technicalHighlights: [
      "Algorithmic search: Backtracking solver with constraint validation across section combinations",
      "Client-side ingestion: Browser-based PDF parsing via pdf.js and OCR fallback via Tesseract.js",
      "Real-time validation: Instant detection of overlapping hours against parsed catalog slots",
      "Zero-backend deployment: Static Next.js build deployed on Vercel with 100% local execution",
    ],
    categories: ["Frontend & Web", "Algorithms", "Productivity"],
    techStack: ["Next.js", "TypeScript", "React", "pdf.js", "Tesseract.js"],
    featured: true,
    selected: true,
    year: "2025–2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/UniSched-Optimizer",
      live: "https://uni-sched-optimizer.vercel.app/",
    },
  },
  {
    slug: "cfdi-sentinel",
    title: "CFDI Sentinel",
    tagline: "Zero-upload browser fiscal auditor for Mexican CFDI 4.0 XMLs and SAT Art. 69-B checks",
    problem:
      "Accountants and SMEs in Mexico review batches of CFDI 4.0 XML invoices manually, facing main-thread freezes in browser tools and privacy concerns when uploading tax records to external servers.",
    solution:
      "Architected a client-side Next.js and TypeScript workbench that offloads ZIP decompression and XML parsing (fast-xml-parser) to Web Workers, cross-references SAT Article 69-B EFOS lists via in-memory Set lookups, and builds multi-sheet Excel exports via SheetJS.",
    outcome:
      "Keeps UI interactions responsive during batch XML inspection while ensuring zero sensitive tax files ever leave the user's browser.",
    technicalHighlights: [
      "Non-blocking UI: Concurrent XML parsing and ZIP handling isolated inside Web Workers",
      "O(1) risk lookup: Hash-indexed verification against official SAT Article 69-B EFOS supplier lists",
      "Deterministic audit rules: Anexo 20 tax formula checks, RFC format validation, and duplicate UUID flags",
      "Automated reporting: Multi-sheet .xlsx reconciliation exports with Vitest regression coverage",
    ],
    categories: ["Frontend & Web", "FinTech", "Data Analytics"],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "Web Workers", "SheetJS", "Vitest"],
    featured: false,
    selected: true,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/cfdi-sentinel",
      live: "https://xaol-website.vercel.app/demo/sat-sentinel.html",
    },
  },
  {
    slug: "sat-data-pipeline",
    title: "SAT Data Pipeline",
    tagline: "Streaming XML-to-Parquet data lakehouse and embedded DuckDB OLAP engine",
    problem:
      "Auditing large historical archives of Mexican CFDI 4.0 XML invoices in spreadsheets exhausts memory quickly and lacks structured relational querying across tax periods.",
    solution:
      "Built a streaming Python ETL pipeline using lxml with Anexo 20 namespace handling, zero-copy Apache Arrow batching into Hive-partitioned Parquet datasets (year/month), and embedded DuckDB SQL views.",
    outcome:
      "Replaces manual spreadsheet aggregation with constant-memory ingestion and columnar analytical SQL queries locally without cloud warehouse overhead.",
    technicalHighlights: [
      "Streaming ETL: Memory-constant XML extraction via lxml.etree.iterparse with namespace normalization",
      "Columnar storage: PyArrow batch serialization partitioned into Hive-style Parquet directories",
      "Embedded OLAP: Local analytical SQL execution via DuckDB over partitioned tax datasets",
      "Automated checks: EFOS blacklist cross-referencing and pytest validation suite",
    ],
    categories: ["Data Engineering", "FinTech", "Databases"],
    techStack: ["Python", "DuckDB", "Apache Arrow", "Parquet", "lxml", "pytest"],
    featured: false,
    selected: true,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/sat-data-pipeline",
    },
  },
  {
    slug: "Flowday",
    title: "Flowday",
    tagline: "Offline-first React Native productivity app with synchronous MMKV storage & CI/CD",
    problem:
      "Personal time-blocking and habit-tracking apps degrade when connectivity drops and suffer startup lag when backed by asynchronous bridge storage.",
    solution:
      "Developed a cross-platform React Native / Expo SDK 52 application on the New Architecture using Zustand persisted via synchronous MMKV storage, paired with a GitHub Actions release workflow.",
    outcome:
      "Delivers instant local state hydration completely offline and automated reproducible signed Android APK builds on tagged commits.",
    technicalHighlights: [
      "Mobile architecture: React Native & Expo SDK 52 with Expo Router and NativeWind styling",
      "Offline-first persistence: Synchronous key-value state layer using Zustand + MMKV",
      "Automated CI/CD: GitHub Actions pipeline automating Android APK compilation and signing",
      "Rich modules: Daily time-blocking, habit streaks heatmap, and JSON data portability",
    ],
    categories: ["Mobile", "Frontend & Web", "DevOps"],
    techStack: ["React Native", "Expo", "TypeScript", "Zustand", "MMKV", "GitHub Actions"],
    featured: false,
    selected: true,
    year: "2025",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/Flowday",
      live: "https://flowday-rho.vercel.app/",
    },
  },
  {
    slug: "nomina-matrix",
    title: "Nomina-Matrix",
    tagline: "Client-side Net-to-Gross Mexican payroll solver (ISR Art. 96 & IMSS 2026)",
    problem:
      "HR teams struggle to reverse-calculate gross salaries from target net pay under non-linear Mexican ISR brackets while factoring progressive 2026 IMSS employer pension quotas.",
    solution:
      "Implemented a TypeScript binary-search numerical solver that inverts progressive ISR Art. 96 tax curves alongside 5-branch IMSS contribution formulas and LFT severance tax exemptions.",
    outcome:
      "Converges gross compensation and statutory employer cost simulations directly in the browser with sub-centavo rounding accuracy.",
    technicalHighlights: [
      "Numerical solver: Binary search inversion over progressive ISR brackets with integer-cent accuracy",
      "Statutory modeling: 2026 IMSS employer/employee contribution branches and UMA exemption caps",
      "LFT severance simulator: Constitutional indemnity, seniority premiums, and exemption rules",
      "Multi-tab export: Batch team payroll calculation and Excel workbook export via SheetJS",
    ],
    categories: ["FinTech", "Frontend & Web", "Algorithms"],
    techStack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "SheetJS", "Vitest"],
    featured: false,
    selected: false,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/nomina-matrix",
    },
  },
  {
    slug: "pyme-manager-core",
    owner: "Xaol-Studio",
    title: "PyME Manager Core",
    tagline: "Deterministic TypeScript & SQL retail domain core with integer-cents arithmetic",
    problem:
      "Point-of-sale tools often suffer cumulative rounding drift from IEEE 754 floating-point math and stock race conditions caused by unguarded database updates.",
    solution:
      "Designed a deterministic domain core using strict integer-cent arithmetic, normalized PostgreSQL/SQLite schemas with CHECK constraints, and SAT Anexo 20 multi-rate VAT aggregation.",
    outcome:
      "Eliminates penny-drift discrepancies across line items and enforces inventory invariants at both TypeScript domain and SQL constraint layers.",
    technicalHighlights: [
      "Integer-cents math: Exact financial rounding across discounts, subtotals, and multi-rate taxes",
      "Relational integrity: PostgreSQL and SQLite DDL schemas with explicit CHECK constraints",
      "Tax rules engine: SAT Anexo 20 support for 16%, 8% border, 0%, and exempt VAT rates",
      "CI verification: Automated test suite running on Node.js test runner via GitHub Actions",
    ],
    categories: ["Software Engineering", "FinTech", "Databases"],
    techStack: ["TypeScript", "PostgreSQL", "SQLite", "Node.js", "GitHub Actions"],
    featured: false,
    selected: false,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/Xaol-Studio/pyme-manager-core",
      live: "https://xaol-website.vercel.app/demo/pyme-manager.html",
    },
  },
  {
    slug: "banxico-series-pipeline",
    title: "Banxico Series Pipeline",
    tagline: "Automated econometric ETL & time-series analytics for Mexican central bank data",
    problem:
      "Macroeconomic indicators from Banxico (USD/MXN FIX, TIIE 28d, UDIS, INPC) require repetitive manual downloads before analysts can compute real returns or cross-asset correlations.",
    solution:
      "Created an automated HTTP ETL pipeline storing central bank series in Parquet and DuckDB, paired with Fisher-equation real-rate calculations and Pearson correlation matrices.",
    outcome:
      "Standardizes raw central-bank JSON feeds into queryable columnar datasets with a single CLI export workflow.",
    technicalHighlights: [
      "Resilient ETL: Token-authenticated Banxico SIE client with local fallback caching",
      "Econometric engine: Automated YoY inflation, Fisher real interest rate, and correlation computation",
      "Columnar analytics: PyArrow ingestion into Parquet and DuckDB SQL query views",
      "CLI ergonomics: Tabular console output alongside JSON and Parquet exports",
    ],
    categories: ["Data Engineering", "FinTech", "Databases"],
    techStack: ["Python", "DuckDB", "Apache Arrow", "Parquet", "pytest"],
    featured: false,
    selected: false,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/banxico-series-pipeline",
    },
  },
  {
    slug: "pyme-data-analytics",
    title: "PyME Data Analytics",
    tagline: "Retail customer RFM segmentation & ABC inventory intelligence engine",
    problem:
      "Independent retail businesses rely on guesswork to identify loyal buyers, spot slow-moving inventory, or set safety stock reorder thresholds.",
    solution:
      "Built a Python analytics engine calculating quantile-based RFM customer cohorts, ABC Pareto (80/20) stock tiers, Apriori basket association rules, and Reorder Point safety formulas.",
    outcome:
      "Transforms raw POS transaction logs into actionable inventory restocking thresholds and cross-sell metrics stored in DuckDB and Parquet.",
    technicalHighlights: [
      "Customer cohorts: Quantile RFM scoring across Recency, Frequency, and Monetary axes",
      "Inventory forecasting: ABC Pareto classification and statistical Reorder Point (ROP) alerts",
      "Association mining: Apriori Support, Confidence, and Lift metrics for product bundling",
      "Dual persistence: DuckDB analytical tables paired with Parquet snapshots",
    ],
    categories: ["Data Analytics", "FinTech", "Databases"],
    techStack: ["Python", "DuckDB", "Apache Arrow", "Parquet", "pytest"],
    featured: false,
    selected: false,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/pyme-data-analytics",
    },
  },
  {
    slug: "Statix",
    title: "Statix",
    tagline: "Municipal fiscal audit automation & structured PDF reporting suite",
    problem:
      "Municipal public accounting workflows require cross-checking bank statements, CFDI XML invoices, and ledger entries by hand, creating repetitive formatting bottlenecks.",
    solution:
      "Developed a Python + Streamlit reconciliation tool modeled after real municipal accounting controls that validates tax retentions and compiles structured PDF audit dossiers via ReportLab.",
    outcome:
      "Codifies domain-specific public accounting checklists into a repeatable workflow with programmatic PDF report output.",
    technicalHighlights: [
      "Domain modeling: Built directly from municipal treasury and tax compliance procedures",
      "Multi-way reconciliation: Automated cross-checks across ledger books and CFDI XML totals",
      "Programmatic PDFs: ReportLab layout engine generating standardized audit statements",
      "Automated verification: Unit test suite in pytest validating tax math and XML edge cases",
    ],
    categories: ["Data Analytics", "FinTech", "Automation"],
    techStack: ["Python", "Streamlit", "ReportLab", "Pandas", "pytest"],
    featured: false,
    selected: false,
    year: "2025–2026",
    images: { useReadme: true },
    links: { github: "https://github.com/iamhuitron/Statix" },
  },
  {
    slug: "cfdi-sat-engine",
    title: "CFDI SAT Engine",
    tagline: "Zero-dependency Python standard-library CFDI 4.0 parser & SAT validator",
    problem:
      "Backend automation scripts often pull heavy third-party XML/data stacks just to validate tax math and supplier RFC compliance in CI or serverless environments.",
    solution:
      "Implemented a pure Python 3.10+ standard-library package (`xml.etree`, `decimal`, `csv`) enforcing exact Decimal arithmetic for Anexo 20 formulas and O(1) Article 69-B checks.",
    outcome:
      "Provides a portable zero-dependency library and CLI verified across Python versions via GitHub Actions matrix builds.",
    technicalHighlights: [
      "Zero external runtime deps: Built exclusively on Python standard-library modules",
      "Exact Decimal math: Avoids binary float inaccuracies in VAT transfer and retention audits",
      "EFOS screening: In-memory lookup against SAT Article 69-B directories",
      "CI matrix: Automated multi-version Python verification on GitHub Actions",
    ],
    categories: ["FinTech", "Automation", "Software Engineering"],
    techStack: ["Python", "XML", "Decimal", "GitHub Actions", "CLI"],
    featured: false,
    selected: false,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/cfdi-sat-engine",
    },
  },
  {
    slug: "whatsapp-networking-hub",
    title: "WhatsApp Networking Hub",
    tagline: "Privacy-preserving client-side directory extracted from community chat exports",
    problem:
      "Member introductions inside active tech community WhatsApp groups get buried in scrolling chat history, making peer discovery difficult.",
    solution:
      "Built a Next.js and TypeScript parser using the browser File API and IndexedDB to structure exported `.txt` chat logs into a searchable profile directory with CSV export.",
    outcome:
      "Enables instant local lookup of member links and roles completely offline without transmitting chat logs to any server.",
    technicalHighlights: [
      "Local-only processing: File API text parsing in browser memory with zero telemetry",
      "IndexedDB persistence: Structured local directory cache for instant search and filtering",
      "Regex entity extraction: Parses social links, roles, and introductions from messy logs",
      "Data portability: Export filtered participant directories to CSV/Excel",
    ],
    categories: ["Frontend & Web", "Productivity"],
    techStack: ["Next.js", "TypeScript", "React", "IndexedDB", "Tailwind CSS"],
    featured: false,
    selected: false,
    year: "2026",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/whatsapp-networking-hub",
      live: "https://whatsapp-networking-hub.vercel.app",
    },
  },
  {
    slug: "NetNaval",
    title: "NetNaval",
    tagline: "Go + React desktop Battleship with LAN sockets, live chat, and AI opponent",
    problem:
      "Building a responsive local-network multiplayer game requires coordinating asynchronous TCP socket events, chat messages, and turn validation without freezing the UI.",
    solution:
      "Paired a Go concurrency backend with a React UI via Wails, separating network socket transport and solo AI move evaluation from the frontend state loop.",
    outcome:
      "Ships as a single native desktop binary supporting host/client LAN matches alongside solo play.",
    technicalHighlights: [
      "Go + React bridge: Native IPC bindings orchestrated through Wails desktop runtime",
      "LAN socket transport: Concurrent Go goroutines handling turn synchronization and chat frames",
      "Solo game AI: Probability-weighted target selection state machine for single-player mode",
      "Turn state validation: Server-authoritative board verification preventing out-of-turn moves",
    ],
    categories: ["Systems & Networking", "Software Engineering", "Mobile & Systems"],
    techStack: ["Go", "React", "Wails"],
    featured: false,
    selected: false,
    year: "2025",
    images: { useReadme: true },
    links: { github: "https://github.com/iamhuitron/NetNaval" },
  },
  {
    slug: "titulacion-ai",
    title: "Titulación AI",
    tagline: "Academic graduation workflow prototype for document tracking & step guidance",
    problem:
      "University students navigating graduation requirements face scattered checklists, unclear prerequisite order, and fragmented status updates.",
    solution:
      "Built a hackathon web prototype organizing prerequisite steps, requirement status tracking, and structured guidance into a single unified workflow.",
    outcome:
      "Demonstrated a working end-to-end graduation tracking prototype during the university hackathon.",
    technicalHighlights: [
      "Step-based workflow: Structured state modeling across multi-stage graduation requirements",
      "Guided checklists: Clear dependency ordering for administrative prerequisites",
      "Rapid delivery: Scoped, built, and deployed a functional prototype within hackathon constraints",
    ],
    categories: ["Frontend & Web", "Automation"],
    techStack: ["PHP", "HTML", "CSS", "JavaScript"],
    featured: false,
    selected: false,
    year: "2025",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/titulacion-ai",
      live: "https://2026-2-fes-ia-hack-hackathon-plataf.vercel.app/",
    },
  },
  {
    slug: "ai-insights",
    title: "AI Insights",
    tagline: "Interactive visual primer exploring machine learning concepts",
    problem:
      "Introductory AI and machine-learning topics often feel abstract when presented solely as dense textbook formulas.",
    solution:
      "Designed a responsive multi-section web explainer using modular SCSS architecture and interactive DOM visualizers to walk through core concepts step by step.",
    outcome:
      "Provides a lightweight, static interactive learning reference hosted via GitHub Pages.",
    technicalHighlights: [
      "Component styling: Modular SCSS variables and responsive layout breakpoints",
      "DOM interactivity: Vanilla JavaScript modules driving step-by-step concept toggles",
      "Static delivery: Zero-framework bundle published directly on GitHub Pages",
    ],
    categories: ["Frontend & Web", "Education"],
    techStack: ["JavaScript", "SCSS", "HTML"],
    featured: false,
    selected: false,
    year: "2025",
    images: { useReadme: true },
    links: {
      github: "https://github.com/iamhuitron/ai-insights",
      live: "https://iamhuitron.github.io/ai-insights/",
    },
  },
  {
    slug: "java-rpg-game",
    title: "Java RPG",
    tagline: "Stateful turn-based RPG modeling OOP encapsulation & inheritance patterns",
    problem:
      "Turn-based combat engines quickly turn into rigid conditional chains unless character stats, skills, and turn queues are cleanly decoupled.",
    solution:
      "Applied object-oriented abstractions, polymorphic character classes, and encapsulated state transitions in Java to manage combat loops and inventory state.",
    outcome:
      "Demonstrates clean OOP separation of concerns across extensible entities and turn-resolution mechanics.",
    technicalHighlights: [
      "Polymorphic design: Extensible character classes, enemies, and ability interfaces",
      "State encapsulation: Deterministic turn loop managing HP, buffs, and inventory mutations",
      "Modular codebase: Clear package separation between domain entities and combat loop",
    ],
    categories: ["Software Engineering", "Mobile & Systems"],
    techStack: ["Java", "OOP"],
    featured: false,
    selected: false,
    year: "2025",
    images: { useReadme: true },
    links: { github: "https://github.com/iamhuitron/java-rpg-game" },
  },
];

export function getFeaturedProjects(): Project[] {
  return PROJECTS.filter((p) => p.featured);
}

export function getSelectedProjects(): Project[] {
  return PROJECTS.filter((p) => p.selected);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
