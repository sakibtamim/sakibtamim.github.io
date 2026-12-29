"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, FolderKanban, Home, RotateCcw } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Application Error:", error);
  }, [error]);

  return (
    <PageShell>
      <main className="site-container py-16 sm:py-24">
        <div className="pdm-card mx-auto max-w-2xl rounded-2xl p-6 sm:p-10">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--warn)]/30 bg-[var(--warn)]/10 px-3 py-1 font-mono text-xs font-semibold text-[var(--warn)]">
              <AlertTriangle className="h-3.5 w-3.5" />
              SYSTEM_ERROR :: 500
            </span>
            <span className="font-mono text-xs text-[var(--ink-muted)]">
              HTTP 500
            </span>
          </div>

          <h1 className="mt-6 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
            Something Went Wrong
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[var(--ink-secondary)]">
            An unexpected exception occurred while rendering this page.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={reset}
              className="pdm-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Try Again</span>
            </button>
            <Link
              href="/"
              className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <Home className="h-4 w-4" />
              <span>Homepage</span>
            </Link>
            <Link
              href="/projects"
              className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
            >
              <FolderKanban className="h-4 w-4 text-[var(--sky)]" />
              <span>Projects</span>
            </Link>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
