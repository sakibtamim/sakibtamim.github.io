import Link from "next/link";
import { ArrowLeft, FolderKanban, Home, Terminal } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

export default function NotFound() {
  return (
    <PageShell>
      <main className="site-container py-16 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--sky)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="pdm-card mt-6 rounded-2xl p-6 sm:p-10">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--danger)]/30 bg-[var(--danger)]/10 px-3 py-1 font-mono text-xs font-semibold text-[var(--danger)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--danger)]" />
                404_NOT_FOUND
              </span>
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                HTTP 404
              </span>
            </div>

            <h1 className="mt-6 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[var(--ink)]">
              Lost in Space
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[var(--ink-secondary)]">
              The page you are looking for doesn&apos;t exist, has been moved,
              or is unavailable.
            </p>

            <div
              className="mt-6 overflow-hidden rounded-xl border font-mono text-xs"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface-well)",
              }}
            >
              <div
                className="flex items-center justify-between border-b px-4 py-2.5 text-[var(--ink-muted)]"
                style={{ borderColor: "var(--border)" }}
              >
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fb7185]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                  <span className="ml-2 text-[11px]">route_resolver.ts</span>
                </div>
                <Terminal className="h-3.5 w-3.5" />
              </div>
              <div className="p-4 space-y-1.5 leading-relaxed">
                <p className="text-[var(--danger)] font-semibold">
                  [404] RouteNotFound: URL path cannot be resolved
                </p>
                <p className="text-[var(--ink-secondary)]">
                  <span className="text-[var(--violet)]">const</span> status ={" "}
                  <span className="text-[var(--warn)]">404</span>;
                </p>
                <p className="text-[var(--ink-secondary)]">
                  <span className="text-[var(--violet)]">const</span> actions =
                  [<span className="text-[var(--ok)]">&quot;Home&quot;</span>,{" "}
                  <span className="text-[var(--ok)]">&quot;Projects&quot;</span>
                  ];
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="pdm-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                <Home className="h-4 w-4" />
                <span>Go Home</span>
              </Link>
              <Link
                href="/projects"
                className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                <FolderKanban className="h-4 w-4 text-[var(--sky)]" />
                <span>Browse Projects</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
