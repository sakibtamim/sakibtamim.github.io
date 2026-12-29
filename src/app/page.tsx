import { PageShell } from "@/components/layout/page-shell";
import { ScrollReveal } from "@/components/layout/scroll-reveal";
import { ProfileHeader } from "@/components/home/profile-header";
import { StatsStrip } from "@/components/home/stats-strip";
import { ProjectsPreview } from "@/components/home/projects-preview";
import { AboutSection } from "@/components/home/about-section";
import { SkillsGrid } from "@/components/home/skills-grid";
import { ExperienceSection } from "@/components/home/experience-section";
import { ServicesOverview } from "@/components/home/services-overview";
import { Testimonials } from "@/components/home/testimonials";
import { QuoteBlock } from "@/components/home/quote-block";
import { siteConfig } from "@/config/site";

export default function Home() {
  return (
    <PageShell>
      <main className="w-full">
        <ProfileHeader />
        <StatsStrip />
        <ScrollReveal>
          <ProjectsPreview />
        </ScrollReveal>
        <ScrollReveal>
          <AboutSection />
        </ScrollReveal>
        <ScrollReveal>
          <SkillsGrid />
        </ScrollReveal>
        <ScrollReveal>
          <ExperienceSection />
        </ScrollReveal>
        <ScrollReveal>
          <ServicesOverview />
        </ScrollReveal>
        {siteConfig.testimonials && siteConfig.testimonials.length > 0 && (
          <ScrollReveal>
            <Testimonials />
          </ScrollReveal>
        )}
        <ScrollReveal>
          <QuoteBlock />
        </ScrollReveal>
      </main>
    </PageShell>
  );
}
