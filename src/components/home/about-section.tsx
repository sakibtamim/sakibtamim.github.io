"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUpRight, Github } from "lucide-react";
import { GitHubCalendar } from "react-github-calendar";
import { siteConfig } from "@/config/site";

function CalendarSkeleton() {
  return (
    <div className="flex w-full flex-col gap-3 py-2 animate-pulse">
      <div className="flex items-center justify-between px-1">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-3 w-12 rounded bg-[var(--surface-elevated)]"
          />
        ))}
      </div>
      <div className="h-[112px] w-full rounded-xl bg-[var(--surface-elevated)]" />
      <div className="flex items-center justify-between pt-1">
        <div className="h-3 w-40 rounded bg-[var(--surface-elevated)]" />
        <div className="h-3 w-28 rounded bg-[var(--surface-elevated)]" />
      </div>
    </div>
  );
}

export function AboutSection() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && resolvedTheme !== "light";
  const githubUsername =
    process.env.NEXT_PUBLIC_GITHUB_USERNAME ||
    siteConfig.links.github.split("/").filter(Boolean).pop() ||
    "sakibtamim";

  const calendarTheme = {
    light: ["#e9ecf5", "#c7d2fe", "#818cf8", "#5250e6", "#077490"],
    dark: ["#181d2f", "#262d52", "#4338ca", "#757eff", "#22d3ee"],
  };

  return (
    <section
      id="about"
      className="w-full border-y py-16 sm:py-20"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="site-container">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
            {"// About Me"}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
            Engineering &amp; Open Source
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Bio Paragraphs */}
          <div className="lg:col-span-5 flex flex-col justify-center space-y-4">
            {siteConfig.about
              .filter((p) => p.trim() !== "")
              .map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]"
                >
                  {paragraph}
                </p>
              ))}

            <div className="pt-2">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs font-medium"
              >
                <Github className="h-3.5 w-3.5 text-[var(--brand)]" />
                <span>@{githubUsername}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
              </a>
            </div>
          </div>

          {/* GitHub Calendar Window Card */}
          <div className="lg:col-span-7">
            <div className="pdm-card overflow-hidden rounded-2xl">
              <div
                className="flex items-center justify-between border-b px-4 py-3"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-well)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fb7185]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                  <span className="ml-2 font-mono text-[11px] text-[var(--ink-muted)]">
                    github-contributions.svg
                  </span>
                </div>
                <span className="font-mono text-[10px] text-[var(--sky)]">
                  @{githubUsername}
                </span>
              </div>

              <div className="flex min-h-[168px] items-center justify-center overflow-x-auto p-5 sm:p-6 no-scrollbar">
                {mounted ? (
                  <GitHubCalendar
                    username={githubUsername}
                    theme={calendarTheme}
                    colorScheme={isDark ? "dark" : "light"}
                    blockSize={12}
                    blockMargin={3}
                    fontSize={11}
                    renderBlock={(block, activity) =>
                      React.cloneElement(block, {
                        title: `${activity.count} contribution${
                          activity.count === 1 ? "" : "s"
                        } on ${activity.date}`,
                      })
                    }
                  />
                ) : (
                  <CalendarSkeleton />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
