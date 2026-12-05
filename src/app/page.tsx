import BlurFade from "@/components/magicui/blur-fade";
import AboutSection from "@/components/section/about-section";
import CertificationsSection from "@/components/section/certifications-section";
import ContactSection from "@/components/section/contact-section";
import EducationSection from "@/components/section/education-section";
import HeroSection from "@/components/section/hero-section";
import LanguagesSection from "@/components/section/languages-section";
import ProjectInsightsSection from "@/components/section/projects-insighits";
import ProjectsSection from "@/components/section/projects-section";
import SkillsSection from "@/components/section/skills-section";
import WorkSection from "@/components/section/work-section";

import { DATA } from "@/data/me";
import type { Metadata } from "next";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const BLUR_FADE_DELAY = 0.04;
const profile = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: DATA.name,
    url: DATA.url,
    image: new URL(DATA.avatarUrl, DATA.url).href,
    jobTitle: "Full-Stack Developer",
  },
}).replace(/</g, "\\u003c");

export default function Page() {
  return (
    <div className="min-h-dvh flex flex-col gap-14 relative">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: profile }} />
      <HeroSection />
      <AboutSection />
      <WorkSection />
      <CertificationsSection />
      <EducationSection />
      <SkillsSection />
      <LanguagesSection />
      <BlurFade delay={BLUR_FADE_DELAY * 11}>
        <ProjectsSection />
      </BlurFade>
      <ProjectInsightsSection />
      <BlurFade delay={BLUR_FADE_DELAY * 16}>
        <ContactSection />
      </BlurFade>
    </div>
  );
}
