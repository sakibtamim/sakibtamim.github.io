"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { siteConfig } from "@/config/site";

const CATEGORIES = [
  "All",
  ...Array.from(new Set(siteConfig.projects.map((p) => p.category))),
];

export function ProjectsPreview() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? siteConfig.projects
      : siteConfig.projects.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <section id="projects" className="w-full py-16 sm:py-20">
      <div className="site-container">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
              {"// Featured Work"}
            </span>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
              Projects Showcase
            </h2>
            <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
              Production client platforms and open-source engineering tools built
              with modern web and systems stacks.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--sky)] hover:text-[var(--brand-hover)] transition-colors shrink-0"
          >
            <span>View all {siteConfig.projects.length} projects</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? siteConfig.projects.length
                : siteConfig.projects.filter((p) => p.category === cat).length;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-all duration-150 cursor-pointer ${
                  isSelected
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white shadow-sm"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] ${
                    isSelected ? "text-white/80" : "text-[var(--ink-muted)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            const isLive = project.status === "Live";
            const hasExternalLink = project.link && project.link !== "#";

            return (
              <article
                key={project.id}
                className="pdm-card group flex flex-col overflow-hidden rounded-2xl hover:-translate-y-1"
              >
                {/* Framed Image */}
                <Link
                  href={`/projects/${project.id}`}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b bg-[var(--surface-well)]"
                  style={{ borderColor: "var(--border)" }}
                >
                  <Image
                    src={project.image || "/avatar.jpg"}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category Pill */}
                  <span
                    className="absolute left-3 top-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink)] backdrop-blur-md"
                    style={{
                      borderColor: "var(--border-strong)",
                      backgroundColor: "var(--header-bg)",
                    }}
                  >
                    {project.category}
                  </span>
                  {/* Status Badge */}
                  {isLive && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--ok)]/40 bg-[var(--bg)]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--ok)] backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" />
                      Live
                    </span>
                  )}
                </Link>

                {/* Body */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-2">
                    <Link href={`/projects/${project.id}`}>
                      <h3 className="font-display text-lg font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--sky)]">
                        {project.name}
                      </h3>
                    </Link>
                  </div>

                  <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
                    {project.tag}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tech Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                        style={{
                          borderColor: "var(--border)",
                          backgroundColor: "var(--surface-well)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Action Footer */}
                  <div
                    className="mt-auto flex items-center justify-between gap-2 border-t pt-4 mt-5"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[var(--sky)] hover:text-[var(--brand-hover)] transition-colors"
                    >
                      <span>Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                          className="rounded-lg border p-1.5 text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: "var(--surface-well)",
                          }}
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {hasExternalLink && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Visit ${project.name}`}
                          className="rounded-lg border p-1.5 text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--sky)]"
                          style={{
                            borderColor: "var(--border)",
                            backgroundColor: "var(--surface-well)",
                          }}
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
