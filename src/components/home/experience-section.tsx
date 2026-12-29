"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Building, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";

function getTotalExperienceLabel(experiences: typeof siteConfig.experiences) {
  const starts = experiences
    .map((exp) => {
      const [start] = exp.period.split(/\s*[-–—]\s*/);
      const parsed = new Date(start);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    })
    .filter((date): date is Date => Boolean(date));

  const ends = experiences
    .map((exp) => {
      const [, end] = exp.period.split(/\s*[-–—]\s*/);
      if (!end || end.toLowerCase() === "present") return new Date();
      const parsed = new Date(end);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    })
    .filter((date): date is Date => Boolean(date));

  if (!starts.length || !ends.length) return "0+ years";

  const earliestStart = new Date(Math.min(...starts.map((date) => date.getTime())));
  const latestEnd = new Date(Math.max(...ends.map((date) => date.getTime())));
  const monthsDiff =
    (latestEnd.getFullYear() - earliestStart.getFullYear()) * 12 +
    (latestEnd.getMonth() - earliestStart.getMonth());

  const years = Math.floor(monthsDiff / 12);
  return `${years}+ years`;
}

export function ExperienceSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const totalExperienceLabel = getTotalExperienceLabel(siteConfig.experiences);

  return (
    <div className="border w-full border-b border-neutral-100 dark:border-neutral-800 dark:bg-[#202023]">
      {/* Section Header */}
      <div className="mx-auto border-b py-1 px-4 relative w-full max-w-2xl lg:max-w-5xl border-neutral-200 dark:border-neutral-900 border-r border-l">
        <p className="text-2xl p-2 text-neutral-900 dark:text-neutral-100 font-semibold tracking-tight">
          Experience
        </p>
      </div>

      {/* Summary */}
      <div className="mx-auto flex w-full max-w-2xl lg:max-w-5xl items-center justify-between border-x border-neutral-200 px-4 pb-2 pt-4 text-sm text-neutral-600 dark:border-neutral-900 dark:text-neutral-400 sm:px-6">
        <span className="font-medium">Professional journey</span>
        <span className="rounded-full border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
          {totalExperienceLabel}
        </span>
      </div>

      {/* Accordion list */}
      <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 p-4 sm:p-6 dark:border-neutral-900 flex flex-col gap-3">
        {siteConfig.experiences.map((exp, idx) => (
          <div
            key={idx}
            className="border border-neutral-200 dark:border-neutral-800 rounded-xl overflow-hidden bg-white dark:bg-neutral-900/40"
          >
            <button
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              className="w-full p-3.5 flex items-center justify-between text-left hover:bg-neutral-50 dark:hover:bg-neutral-900/50 transition-colors duration-200 cursor-pointer"
            >
              <div className="flex items-center gap-3">
                {(() => {
                  const isCIT = exp.company === "Creative IT Institute";
                  return (
                    <div className={`w-9 h-9 lg:w-12 lg:h-12 rounded border border-neutral-200/60 dark:border-neutral-700/60 overflow-hidden flex items-center justify-center text-neutral-500 shrink-0 ${isCIT ? "bg-white p-1" : "bg-neutral-100 dark:bg-neutral-800"}`}>
                      {exp.logo ? (
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          width={48}
                          height={48}
                          className={`w-full h-full ${isCIT ? "object-contain" : "object-cover"}`}
                        />
                      ) : (
                        <Building className="w-4 h-4 lg:w-5 lg:h-5" />
                      )}
                    </div>
                  );
                })()}
                <div>
                  <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                    {exp.company}
                  </h3>
                  <p className="text-[11px] text-neutral-500">{exp.role}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] text-neutral-400">
                  {exp.period}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-neutral-400 transition-all duration-300 ease-out ${
                    openIdx === idx ? "rotate-180" : ""
                  }`}
                />
              </div>
            </button>

            <div
              className={`grid transition-all duration-300 ease-out ${
                openIdx === idx ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="border-t border-neutral-100 px-4 pb-4 pt-3 text-xs leading-relaxed text-neutral-600 dark:border-neutral-800/80 dark:text-neutral-400">
                  <p className="font-normal text-neutral-600 dark:text-neutral-400 leading-relaxed mb-2.5">
                    {exp.description}
                  </p>
                  {exp.bullets && exp.bullets.length > 0 && (
                    <ul className="space-y-2 mb-3 mt-1">
                      {exp.bullets.map((bullet: string, bIdx: number) => (
                        <li key={bIdx} className="flex items-start gap-2.5 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                          <span className="text-emerald-500 font-bold shrink-0 mt-0.5 select-none">▹</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {exp.link && exp.link.endsWith(".pdf") && (
                    <div className="mt-3">
                      <a
                        href={exp.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 hover:bg-neutral-100 dark:bg-neutral-900/60 dark:hover:bg-neutral-900 text-[10px] font-mono font-semibold text-neutral-600 dark:text-neutral-300 transition duration-200"
                      >
                        <FileText className="w-3.5 h-3.5 text-emerald-500" />
                        <span>View Certificate</span>
                      </a>
                    </div>
                  )}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.skills.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="rounded-md bg-neutral-100 px-2 py-0.5 font-mono text-[10px] text-neutral-500 dark:bg-neutral-800"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}




