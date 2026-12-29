import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";

export function QuoteBlock() {
  const dijkstraQuote = siteConfig.quotes?.find((q) =>
    q.author.includes("Dijkstra")
  ) || {
    text: "If debugging is the process of removing software bugs, then programming must be the process of putting them in.",
    author: "Edsger W. Dijkstra",
  };

  return (
    <section className="w-full py-12 sm:py-16">
      <div className="site-container">
        <div className="pdm-gradient-border">
          <div
            className="relative overflow-hidden rounded-[calc(1.25rem-1px)] px-6 py-10 sm:px-12 sm:py-14 text-center"
            style={{ backgroundColor: "var(--surface-card)" }}
          >
            <div
              aria-hidden="true"
              className="pdm-hero-glow pointer-events-none absolute inset-0 opacity-70"
            />
            <div className="relative z-10 mx-auto max-w-3xl">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
                {"// Favorite Quote"}
              </span>
              <blockquote className="mt-4 font-display text-xl sm:text-2xl lg:text-3xl font-bold leading-snug tracking-tight text-[var(--ink)]">
                &ldquo;{dijkstraQuote.text}&rdquo;
              </blockquote>
              <p className="mt-3 font-mono text-xs sm:text-sm text-[var(--ink-muted)]">
                — {dijkstraQuote.author}
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/projects"
                  className="pdm-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  <span>View All Projects</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  <FileText className="h-4 w-4 text-[var(--sky)]" />
                  <span>Download Resume</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
