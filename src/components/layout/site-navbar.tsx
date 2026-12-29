"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { siteConfig } from "@/config/site";

interface NavItem {
  label: string;
  href: string;
  external?: boolean;
  match?: (pathname: string) => boolean;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", match: (p) => p === "/" },
  {
    label: "Projects",
    href: "/#projects",
    match: (p) => p.startsWith("/projects"),
  },
  {
    label: "Services",
    href: "/#services",
    match: (p) => p.startsWith("/services"),
  },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Resume", href: siteConfig.resumeUrl, external: true },
  { label: "GitHub", href: siteConfig.links.github, external: true },
];

export function SiteNavbar() {
  const pathname = usePathname() || "/";
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setProgress(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isDark = !mounted || resolvedTheme !== "light";

  const handleToggleTheme = () => {
    const nextTheme = isDark ? "light" : "dark";
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };

    const applyTheme = () => {
      setTheme(nextTheme);
      document.documentElement.setAttribute("data-theme", nextTheme);
    };

    if (doc.startViewTransition && !prefersReduced) {
      doc.startViewTransition(applyTheme);
    } else {
      applyTheme();
    }
  };

  return (
    <header
      className="sticky top-0 z-50 h-[4.25rem] w-full border-b backdrop-blur-md transition-colors duration-200"
      style={{
        backgroundColor: "var(--header-bg)",
        borderColor: "var(--border)",
      }}
    >
      <div className="site-container flex h-full items-center justify-between gap-4">
        {/* Left: Monogram + Wordmark + Role Pill */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand)] rounded-lg"
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-xl font-mono text-xs font-bold text-white shadow-sm transition-transform duration-200 group-hover:scale-105"
            style={{
              backgroundImage:
                "linear-gradient(135deg, var(--brand) 0%, var(--violet) 100%)",
              boxShadow: "0 6px 18px -6px rgba(117, 126, 255, 0.7)",
            }}
          >
            ST
          </span>
          <span className="font-display text-sm sm:text-[15px] font-bold tracking-tight text-[var(--ink)]">
            {siteConfig.name}
          </span>
          <span
            className="hidden sm:inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium tracking-wide text-[var(--sky)]"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            CSE · Dev
          </span>
        </Link>

        {/* Center: Desktop Nav Links (visible > 1020px) */}
        <nav
          aria-label="Primary navigation"
          className="hidden min-[1021px]:flex items-center gap-1 rounded-full border p-1"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface-well)",
          }}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.match ? item.match(pathname) : false;
            const classes = `inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-150 ${
              isActive
                ? "bg-[var(--surface-elevated)] text-[var(--ink)] border border-[var(--border-strong)] shadow-sm"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)] hover:bg-[var(--surface)]/70 border border-transparent"
            }`;

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={classes}
                >
                  <span>{item.label}</span>
                  {item.label === "GitHub" && (
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
                  )}
                </a>
              );
            }

            return (
              <Link key={item.label} href={item.href} className={classes}>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] font-medium text-[var(--ink-secondary)] transition-all duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink)] cursor-pointer"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            {isDark ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--warn)]" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--brand)]" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex min-[1021px]:hidden h-9 w-9 items-center justify-center rounded-full border text-[var(--ink)] transition-colors hover:border-[var(--border-strong)] cursor-pointer"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
            }}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Electric-cyan scroll progress bar along bottom edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] overflow-hidden"
      >
        <div
          className="relative h-full transition-[width] duration-75 ease-out"
          style={{
            width: `${progress}%`,
            background: "linear-gradient(90deg, var(--brand), var(--sky))",
            boxShadow: "0 0 10px var(--sky)",
          }}
        >
          {progress > 1 && (
            <span
              className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 translate-x-1/2 rounded-full"
              style={{
                backgroundColor: "var(--sky)",
                boxShadow: "0 0 10px var(--sky), 0 0 4px #ffffff",
              }}
            />
          )}
        </div>
      </div>

      {/* Mobile Drawer (<= 1020px) */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="min-[1021px]:hidden border-b backdrop-blur-xl shadow-2xl"
          style={{
            backgroundColor: "var(--surface)",
            borderColor: "var(--border)",
          }}
        >
          <nav
            aria-label="Mobile navigation"
            className="site-container flex flex-col gap-1 py-4"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = item.match ? item.match(pathname) : false;
              const classes = `flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-[var(--surface-elevated)] text-[var(--ink)] border border-[var(--border-strong)]"
                  : "text-[var(--ink-secondary)] hover:bg-[var(--surface-elevated)] hover:text-[var(--ink)] border border-transparent"
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className={classes}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[var(--ink-muted)]" />
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={classes}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
