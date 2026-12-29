import { PageShell } from "@/components/layout/page-shell";
import { Footer } from "@/components/layout/footer";
import { ProfileHeader } from "@/components/home/profile-header";
import { QuickInfo } from "@/components/home/quick-info";
import { AboutSection } from "@/components/home/about-section";
import { SkillsGrid } from "@/components/home/skills-grid";
import { ExperienceSection } from "@/components/home/experience-section";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { ServicesOverview } from "@/components/home/services-overview";
import { Testimonials } from "@/components/home/testimonials";
import { QuoteBlock } from "@/components/home/quote-block";
import { siteConfig } from "@/config/site";

function DividerStrip() {
  return (
    <div className="h-7 w-full border-b divider-background dark:border-neutral-900 border-gray-100">
      <div className="w-full max-w-2xl lg:max-w-5xl border-x h-full mx-auto dark:border-neutral-900 border-neutral-200" />
    </div>
  );
}

export default function Home() {
  return (
    <PageShell tagline={siteConfig.tagline}>
      <main className="w-full flex flex-col items-center">
        <ProfileHeader />
        <DividerStrip />
        <QuickInfo />
        <DividerStrip />
        <AboutSection />
        <DividerStrip />
        <SkillsGrid />
        <DividerStrip />
        <ExperienceSection />
        <DividerStrip />
        <ProjectsPreview />
        <DividerStrip />
        <ServicesOverview />
        {siteConfig.testimonials && siteConfig.testimonials.length > 0 && (
          <>
            <DividerStrip />
            <Testimonials />
          </>
        )}
        <DividerStrip />
        <QuoteBlock />
        <DividerStrip />
      </main>
      <Footer />
    </PageShell>
  );
}





