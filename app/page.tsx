import type { Metadata } from "next";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { Hero } from "@/components/sections/Hero";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { InternshipCta } from "@/components/sections/InternshipCta";

const HOME_TITLE = "Miguel Delgado — Full-Stack & Frontend Software Engineer";
const HOME_DESCRIPTION =
  "Miguel Delgado — Full-Stack & Frontend Engineer (Next.js, TypeScript, Python) & Google Student Ambassador building FinTech and data-driven web apps.";

export const metadata: Metadata = {
  title: {
    absolute: HOME_TITLE,
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    url: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

export default function HomePage() {
  return (
    <div data-theme="home">
      <Hero />
      <FeaturedProjects />
      <AboutPreview />
      <InternshipCta />
    </div>
  );
}
