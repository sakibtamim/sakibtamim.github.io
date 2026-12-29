"use client";

import { useState } from "react";
import Image from "next/image";
import { Building, ChevronDown, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";
import { getExperienceYears } from "@/lib/utils";

export function ExperienceSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const yearsExp = getExperienceYears(siteConfig.experiences);

  return (
    <section
      id="experience"
      className="w-full border-y py-16 sm:py-20"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="site-container">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
              {"// Career Timeline"}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
              Experience
            </h2>
          </div>

          <span
            className="inline-flex w-fit items-center rounded-full border px-3.5 py-1 font-mono text-xs font-semibold text-[var(--brand-hover)]"
            style={{
              borderColor: "var(--border-strong)",
              backgroundColor: "var(--surface)",
            }}
          >
            {yearsExp}+ years professional journey
          </span>
        </div>

        <div className="space-y-4">
          {siteConfig.experiences.map((exp, idx) => {
            const isOpen = openIdx === idx;
            const isCIT = exp.company === "Creative IT Institute";

            return (
              <div
                key={exp.company}
                className="pdm-card overflow-hidden rounded-2xl"
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition-colors hover:bg-[var(--surface-elevated)]/60 cursor-pointer"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border ${
                        isCIT ? "bg-white p-1.5" : "bg-[var(--surface-well)]"
                      }`}
                      style={{ borderColor: "var(--border)" }}
                    >
                      {exp.logo ? (
                        <Image
                          src={exp.logo}
                          alt={exp.company}
                          width={48}
                          height={48}
                          className={`h-full w-full ${
                            isCIT ? "object-contain" : "object-cover"
                          }`}
                        />
                      ) : (
                        <Building className="h-5 w-5 text-[var(--ink-muted)]" />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-display text-base sm:text-lg font-bold text-[var(--ink)] truncate">
                        {exp.company}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--ink-muted)] truncate">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span
                      className="hidden sm:inline-flex rounded-full border px-3 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-well)",
                      }}
                    >
                      {exp.period}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-[var(--ink-muted)] transition-transform duration-300 ${
                        isOpen ? "rotate-180 text-[var(--sky)]" : ""
                      }`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className="border-t px-5 pb-5 pt-4 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <p className="sm:hidden mb-2 font-mono text-xs text-[var(--sky)]">
                        {exp.period}
                      </p>
                      <p className="mb-3">{exp.description}</p>

                      {exp.bullets && exp.bullets.length > 0 && (
                        <ul className="mb-4 space-y-2">
                          {exp.bullets.map((bullet: string, bIdx: number) => (
                            <li
                              key={bIdx}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--ink-secondary)]"
                            >
                              <span className="mt-0.5 shrink-0 font-mono text-[var(--ok)]">
                                ▹
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {exp.link && exp.link.endsWith(".pdf") && (
                        <div className="mb-4">
                          <a
                            href={exp.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="pdm-btn-ghost inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-semibold"
                          >
                            <FileText className="h-3.5 w-3.5 text-[var(--ok)]" />
                            <span>View Certificate</span>
                          </a>
                        </div>
                      )}

                      <div className="flex flex-wrap gap-1.5">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                            style={{
                              borderColor: "var(--border)",
                              backgroundColor: "var(--surface-well)",
                            }}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
