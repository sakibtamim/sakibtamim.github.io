import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FilterableProjectsGrid } from "@/components/projects/filterable-projects-grid";
import { PageShell } from "@/components/layout/page-shell";

export const metadata = {
  title: `Projects | ${siteConfig.name}`,
  description: `Explore web applications and engineering projects built by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  return (
    <PageShell tagline="Crafting innovative solutions through code and design.">
      <div className="border w-full border-b border-neutral-100 dark:border-neutral-800">
        {/* Navigation Header */}
        <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 p-4 sm:p-6 dark:border-neutral-900">
          <div className="mb-6 flex items-center justify-between">
            <Link 
              href="/" 
              className="inline-flex items-center gap-1 hover:text-neutral-700 dark:hover:text-neutral-300 transition-colors"
            >
              <ChevronLeft className="h-6 w-6 -ml-1 text-neutral-900 dark:text-neutral-100" />
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                Projects
              </h1>
            </Link>

            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-neutral-100 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800/50">
                {siteConfig.projects.length} total
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800/30">
                {siteConfig.projects.filter((p) => p.status === "Live").length} live
              </span>
            </div>
          </div>

          {/* Interactive Filterable Project Grid */}
          <FilterableProjectsGrid projects={siteConfig.projects} />

          {/* Footer Note */}
          <div className="border-t border-neutral-100 py-6 text-center font-mono text-xs text-neutral-500 dark:border-neutral-900 mt-6">
            For more repositories, visit my{" "}
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-neutral-900 underline dark:text-neutral-100"
            >
              GitHub
            </a>
            .
          </div>
        </div>
      </div>
    </PageShell>
  );
}



