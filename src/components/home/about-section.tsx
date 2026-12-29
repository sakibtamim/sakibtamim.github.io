"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { GitHubCalendar } from "react-github-calendar";
import { siteConfig } from "@/config/site";


function CalendarSkeleton() {
  return (
    <div className="w-full flex flex-col gap-3 animate-pulse py-2">
      <div className="flex justify-between items-center px-1">
        <div className="h-3 w-12 bg-neutral-200 dark:bg-neutral-800 rounded" />
        <div className="h-3 w-12 bg-neutral-200 dark:bg-neutral-800 rounded" />
        <div className="h-3 w-12 bg-neutral-200 dark:bg-neutral-800 rounded" />
        <div className="h-3 w-12 bg-neutral-200 dark:bg-neutral-800 rounded" />
        <div className="h-3 w-12 bg-neutral-200 dark:bg-neutral-800 rounded" />
        <div className="h-3 w-12 bg-neutral-200 dark:bg-neutral-800 rounded" />
      </div>
      <div className="h-[105px] w-full bg-neutral-200/70 dark:bg-neutral-800/60 rounded-xl" />
      <div className="flex justify-between items-center pt-1">
        <div className="h-3 w-40 bg-neutral-200 dark:bg-neutral-800 rounded" />
        <div className="h-3 w-28 bg-neutral-200 dark:bg-neutral-800 rounded" />
      </div>
    </div>
  );
}

export function AboutSection() {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted && (resolvedTheme === "dark" || theme === "dark");

  const greenTheme = {
    light: ["#ebedf0", "#9be9a8", "#40c463", "#30a14e", "#216e39"],
    dark: ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"],
  };

  return (
    <div className="border w-full border-b border-neutral-100 dark:border-neutral-800 dark:bg-[#202023]">
      {/* Section Header */}
      <div className="mx-auto border-b py-1 px-4 relative w-full max-w-2xl lg:max-w-5xl border-neutral-200 dark:border-neutral-900 border-r border-l">
        <p className="text-2xl p-2 text-neutral-900 dark:text-neutral-100 font-semibold tracking-tight">
          About
        </p>
      </div>

      {/* Section Content */}
      <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 p-4 sm:p-6 dark:border-neutral-900 flex flex-col gap-6">
        {/* Bio Paragraphs */}
        <div className="markdown-body max-w-none text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
          {siteConfig.about
            .filter((p) => p.trim() !== "")
            .map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
        </div>

        {/* Real Live Green GitHub Activity Heatmap Calendar */}
        <div className="w-full pt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex flex-col items-center justify-center overflow-x-auto no-scrollbar min-h-[140px]">
          {mounted ? (
            <GitHubCalendar
              username={
                process.env.NEXT_PUBLIC_GITHUB_USERNAME ||
                siteConfig.links.github.split("/").filter(Boolean).pop() ||
                "sakibtamim"
              }
              theme={greenTheme}
              colorScheme={isDark ? "dark" : "light"}
              blockSize={14}
              blockMargin={3}
              fontSize={12}
              renderBlock={(block, activity) =>
                React.cloneElement(block, {
                  title: `${activity.count} contribution${activity.count === 1 ? "" : "s"} on ${activity.date}`,
                })
              }
            />
          ) : (
            <CalendarSkeleton />
          )}
        </div>
      </div>
    </div>
  );
}




