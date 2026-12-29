"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { ProjectCard } from "@/components/projects/project-card";

const CATEGORIES = ["All", "Client Healthcare", "Systems & Streaming"] as const;

interface FilterableProjectsGridProps {
  projects: typeof siteConfig.projects;
}

export function FilterableProjectsGrid({ projects }: FilterableProjectsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {CATEGORIES.map((cat) => {
          const count =
            cat === "All"
              ? projects.length
              : projects.filter((p) => p.category === cat).length;
          const isSelected = selectedCategory === cat;

          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition cursor-pointer flex items-center gap-1.5 ${
                isSelected
                  ? "bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 shadow-sm"
                  : "bg-neutral-100 dark:bg-neutral-800/70 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-neutral-200"
              }`}
            >
              <span>{cat}</span>
              <span
                className={`text-[10px] ${
                  isSelected
                    ? "text-neutral-300 dark:text-neutral-700"
                    : "text-neutral-400 dark:text-neutral-500"
                }`}
              >
                ({count})
              </span>
            </button>
          );
        })}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
