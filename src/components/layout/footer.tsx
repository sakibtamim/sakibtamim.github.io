"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useToast } from "@/components/layout/gooey-toast";

export function Footer() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    showToast("Email address copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      className="mt-16 border-t"
      style={{
        backgroundColor: "var(--bg-subtle)",
        borderColor: "var(--border)",
      }}
    >
      <div className="site-container py-12 sm:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand + Short Bio + Coder GIF accent */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span
                className="flex h-8 w-8 items-center justify-center rounded-lg font-mono text-xs font-bold text-white"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, var(--brand) 0%, var(--violet) 100%)",
                }}
              >
                ST
              </span>
              <span className="font-display text-base font-bold text-[var(--ink)]">
                {siteConfig.name}
              </span>
            </Link>

            <p className="text-xs leading-relaxed text-[var(--ink-muted)] max-w-xs">
              Software Engineer focused on fast, accessible web interfaces with
              Next.js, React, TypeScript, and Tailwind CSS.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <div
                className="h-10 w-10 overflow-hidden rounded-lg border p-1 select-none"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
                draggable={false}
              >
                <Image
                  src="/gifs/deskbreak-coder-idle.gif"
                  alt="Coding animation"
                  width={36}
                  height={36}
                  className="-scale-x-100 pointer-events-none h-full w-full object-contain"
                  unoptimized
                />
              </div>
              <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                {siteConfig.location}
              </span>
            </div>
          </div>

          {/* Column 2: EXPLORE */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/#skills"
                  className="text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  href="/#experience"
                  className="text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  Experience
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: WORK */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-4">
              Work
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/projects"
                  className="text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  All Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/#services"
                  className="text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  <span>Resume PDF</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: PROFILES */}
          <div>
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-4">
              Profiles
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--sky)] transition-colors cursor-pointer"
                  aria-label="Copy email address"
                >
                  <span className="truncate">{siteConfig.email}</span>
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[var(--ok)] shrink-0" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-70 shrink-0" />
                  )}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center"
          style={{ borderColor: "var(--border)" }}
        >
          <p className="font-mono">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-mono text-[11px]">
            Static export · Next.js &amp; Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
