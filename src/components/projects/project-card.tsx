import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

interface ProjectCardProps {
  project: (typeof siteConfig.projects)[0];
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isLive = project.status === "Live";

  return (
    <Link href={`/projects/${project.id}`} className="group block h-full">
      <article className="pdm-card flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-1">
        {project.image && (
          <div
            className="relative aspect-[16/10] w-full overflow-hidden border-b bg-[var(--surface-well)]"
            style={{ borderColor: "var(--border)" }}
          >
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <span
              className="absolute left-3 top-3 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink)] backdrop-blur-md"
              style={{
                borderColor: "var(--border-strong)",
                backgroundColor: "var(--header-bg)",
              }}
            >
              {project.category}
            </span>
            {isLive && (
              <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--ok)]/40 bg-[var(--bg)]/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--ok)] backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" />
                Live
              </span>
            )}
          </div>
        )}

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--sky)]">
            {project.name}
          </h3>
          <p className="mt-1 font-mono text-[11px] text-[var(--ink-muted)]">
            {project.tag}
          </p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-2">
            {project.description}
          </p>

          {project.technologies && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.slice(0, 3).map((tech) => (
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
              {project.technologies.length > 3 && (
                <span className="px-1.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]">
                  +{project.technologies.length - 3}
                </span>
              )}
            </div>
          )}

          <div
            className="mt-auto flex items-center justify-between border-t pt-4 mt-5 font-mono text-xs font-semibold text-[var(--sky)]"
            style={{ borderColor: "var(--border)" }}
          >
            <span>View Case Study</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>
        </div>
      </article>
    </Link>
  );
}
