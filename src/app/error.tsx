"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, AlertTriangle, Home, FolderKanban } from "lucide-react";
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
    <PageShell tagline="Error 500 • Something Went Wrong">
      <div className="w-full border-b border-neutral-200 dark:border-neutral-900">
        <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 p-6 sm:p-10 dark:border-neutral-900">
          {/* Navigation Header */}
          <Link href="/">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors mb-8">
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Home</span>
            </div>
          </Link>

          {/* Error Banner Badge */}
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 rounded-md border border-amber-200 bg-amber-50/70 px-3 py-1 font-mono text-xs font-medium text-amber-700 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-400">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
              SYSTEM_ERROR :: 500
            </span>
            <span className="font-mono text-xs text-neutral-400">HTTP 500</span>
          </div>

          {/* Title and Intro */}
          <div className="mt-6 mb-6">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              Something Went Wrong
            </h1>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
              An unexpected application exception occurred while rendering this page.
            </p>
          </div>

          {/* Error Details for Dev */}
          {process.env.NODE_ENV === "development" && error.message && (
            <div className="my-6 rounded-xl border border-red-200 bg-red-50/70 p-4 font-mono text-xs text-red-700 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
              <p className="font-bold text-red-600 dark:text-red-400">Error Details (Development Only):</p>
              <p className="mt-2 break-words text-[11px]">{error.message}</p>
              {error.digest && (
                <p className="mt-1 text-[10px] text-neutral-500">Digest: {error.digest}</p>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              onClick={reset}
              className="flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Try Again
            </button>

            <Link href="/" className="flex-1 sm:flex-initial">
              <button className="w-full flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">
                <Home className="h-3.5 w-3.5" />
                Go to Homepage
              </button>
            </Link>

            <Link href="/projects" className="flex-1 sm:flex-initial">
              <button className="w-full flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-900 transition hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800">
                <FolderKanban className="h-3.5 w-3.5 text-emerald-500" />
                View Projects
              </button>
            </Link>
          </div>

          {/* Bottom Footer Note */}
          <div className="mt-8 border-t border-neutral-100 pt-6 text-center font-mono text-xs text-neutral-500 dark:border-neutral-900">
            If the problem persists, please return to the <Link href="/" className="font-medium text-neutral-900 underline dark:text-neutral-100">homepage</Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}




