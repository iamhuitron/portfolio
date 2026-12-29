import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { MotionConfig } from "motion/react";
import { Analytics } from "@vercel/analytics/next";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/data/site";
import "./globals.css";

const fraunces = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["600", "700"],
});

const spaceGrotesk = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SEO_TITLE = "Miguel Huitrón — Full-Stack & Frontend Software Engineer";
const SEO_DESCRIPTION =
  "Miguel Huitrón — Full-Stack & Frontend Engineer (Next.js, TypeScript, Python) & Google Student Ambassador building FinTech and data-driven web apps.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: {
    default: SEO_TITLE,
    template: `%s — ${SITE.name}`,
  },
  description: SEO_DESCRIPTION,
  keywords: [
    "Full-Stack Software Engineer",
    "Frontend Engineer TypeScript React Next.js",
    "React Native Mobile Developer",
    "Python Data Engineering",
    "FinTech Software Developer Mexico",
    "Client-Side Web Performance",
    "Google Student Ambassador 2026",
    "UNAM Software Developer",
    "Automated Testing & CI/CD",
    "Fiscal & Financial Systems Engineering",
  ],
  authors: [{ name: SITE.fullName, url: SITE.github }],
  creator: SITE.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.siteUrl,
    siteName: `${SITE.name} — Software Engineer`,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Miguel Huitrón — Full-Stack & Frontend Engineer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description:
      "Full-Stack & Frontend Engineer (Next.js, TypeScript, Python) & Google Student Ambassador.",
    images: ["/opengraph-image"],
  },
};

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Miguel Huitrón",
  alternateName: "Ian Miguel Delgado Huitron",
  url: SITE.siteUrl,
  jobTitle: "Full-Stack & Frontend Software Engineer",
  award: "Google Student Ambassador 2026",
  worksFor: {
    "@type": "Organization",
    name: "XAOL Software Studio",
    url: "https://xaol.iamhuitron.dev",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "UNAM FES Cuautitlán",
  },
  knowsAbout: [
    "Full-Stack Software Engineering",
    "Frontend Development (Next.js, React, TypeScript)",
    "React Native & Expo Mobile Development",
    "Python Data Engineering (DuckDB, Apache Arrow, Parquet)",
    "FinTech & SAT CFDI 4.0 Systems",
    "Client-Side Web Performance & Web Workers",
    "PostgreSQL & SQLite",
    "Automated Testing (Vitest, pytest)",
    "CI/CD (GitHub Actions)",
    "Fiscal & Financial Systems Engineering",
  ],
  sameAs: [SITE.github, SITE.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        <MotionConfig reducedMotion="user">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-widest focus:text-ink"
          >
            Skip to content
          </a>
          <Navigation />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </MotionConfig>
        <Analytics />
      </body>
    </html>
  );
}
