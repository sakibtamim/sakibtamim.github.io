import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { FilterableProjectsGrid } from "@/components/projects/filterable-projects-grid";
import { PageShell } from "@/components/layout/page-shell";

export const metadata = {
  title: `Projects | ${siteConfig.name}`,
  description: `Explore web applications and engineering projects built by ${siteConfig.name}.`,
};

export default function ProjectsPage() {
  const liveCount = siteConfig.projects.filter(
    (p) => p.status === "Live"
  ).length;

  return (
    <PageShell>
      <main className="site-container py-12 sm:py-16">
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--sky)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
                {"// All Work"}
              </span>
              <h1 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
                Projects
              </h1>
              <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
                Client healthcare platforms, open-source streaming engines, and
                production web interfaces.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span
                className="rounded-full border px-3 py-1 font-mono text-xs font-medium text-[var(--ink-secondary)]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                {siteConfig.projects.length} total
              </span>
              <span className="rounded-full border border-[var(--ok)]/30 bg-[var(--ok)]/10 px-3 py-1 font-mono text-xs font-medium text-[var(--ok)]">
                {liveCount} live
              </span>
            </div>
          </div>
        </div>

        <FilterableProjectsGrid projects={siteConfig.projects} />

        <div
          className="mt-12 border-t pt-8 text-center font-mono text-xs text-[var(--ink-muted)]"
          style={{ borderColor: "var(--border)" }}
        >
          For more repositories and experiments, visit{" "}
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-0.5 font-semibold text-[var(--sky)] hover:underline"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3 w-3" />
          </a>
          .
        </div>
      </main>
    </PageShell>
  );
}
