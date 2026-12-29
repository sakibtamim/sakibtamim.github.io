import Link from "next/link";
import { ArrowLeft, Home, FolderKanban, Terminal } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <PageShell tagline="Error 404 • Page Not Found">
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
            <span className="inline-flex items-center gap-2 rounded-md border border-red-200 bg-red-50/70 px-3 py-1 font-mono text-xs font-medium text-red-600 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
              ERROR :: 404_NOT_FOUND
            </span>
            <span className="font-mono text-xs text-neutral-400">HTTP 404</span>
          </div>

          {/* Title and Intro */}
          <div className="mt-6 mb-6">
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              Lost in Space
            </h1>
            <p className="mt-3 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
              The page you are looking for doesn&apos;t exist, has been moved, or is temporarily unavailable.
            </p>
          </div>

          {/* Developer Terminal Snippet Container */}
          <div className="my-6 rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-[#141416] dark:text-neutral-300 shadow-sm">
            <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5 dark:border-neutral-800 text-neutral-400">
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
                <span className="ml-1.5 text-[11px] font-mono text-neutral-500">route_resolver.ts</span>
              </div>
              <Terminal className="h-3.5 w-3.5 text-neutral-400" />
            </div>

            <div className="mt-3 space-y-1 font-mono text-[12px] leading-6">
              <p className="text-red-500 font-semibold">
                [404] RouteNotFound: URL path cannot be resolved
              </p>
              <p>
                <span className="text-blue-600 dark:text-blue-400">const</span> status = <span className="text-amber-600 dark:text-amber-400">404</span>;
              </p>
              <p>
                <span className="text-blue-600 dark:text-blue-400">const</span> suggestedActions = [<span className="text-emerald-600 dark:text-emerald-400">&quot;Go Home&quot;</span>, <span className="text-emerald-600 dark:text-emerald-400">&quot;View Projects&quot;</span>];
              </p>
              <p className="text-neutral-400 dark:text-neutral-500 pt-1">
                // Let&apos;s navigate back to safety below
              </p>
            </div>
          </div>

          {/* Quick Action Navigation Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link href="/" className="group">
              <div className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-200 hover:border-neutral-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-700">
                <div className="flex items-center justify-between text-neutral-700 dark:text-neutral-300">
                  <Home className="h-4 w-4 text-blue-500" />
                  <span className="font-mono text-[10px] text-neutral-400 group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
                <span className="font-semibold text-xs text-neutral-900 dark:text-neutral-100">Homepage</span>
                <span className="text-[11px] text-neutral-500 font-sans">Return to main portfolio</span>
              </div>
            </Link>

            <Link href="/projects" className="group">
              <div className="flex flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-4 transition-all duration-200 hover:border-neutral-400 hover:shadow-sm dark:border-neutral-800 dark:bg-neutral-900/60 dark:hover:border-neutral-700">
                <div className="flex items-center justify-between text-neutral-700 dark:text-neutral-300">
                  <FolderKanban className="h-4 w-4 text-purple-500" />
                  <span className="font-mono text-[10px] text-neutral-400 group-hover:translate-x-0.5 transition-transform">→</span>
                </div>
                <span className="font-semibold text-xs text-neutral-900 dark:text-neutral-100">Projects</span>
                <span className="text-[11px] text-neutral-500 font-sans">Browse recent work</span>
              </div>
            </Link>
          </div>

          {/* Bottom Footer Note */}
          <div className="mt-8 border-t border-neutral-100 pt-6 text-center font-mono text-xs text-neutral-500 dark:border-neutral-900">
            Lost? Head back to <Link href="/" className="font-medium text-neutral-900 underline dark:text-neutral-100">{siteConfig.name}&apos;s Portfolio</Link>
          </div>
        </div>
      </div>
    </PageShell>
  );
}




