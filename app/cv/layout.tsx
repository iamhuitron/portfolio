import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: `CV / Résumé — ${SITE.fullName}`,
  description: `Bilingual ATS-ready CV for ${SITE.fullName} — UNAM Informatics student (9.16 GPA), Google Student Ambassador 2026, building software with C, Java, Python, TypeScript, Next.js, SQL, and DuckDB.`,
  alternates: {
    canonical: "/cv",
  },
};

export default function CvLayout({ children }: { children: React.ReactNode }) {
  return <div data-theme="home">{children}</div>;
}
