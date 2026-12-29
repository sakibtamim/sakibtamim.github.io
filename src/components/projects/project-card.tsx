import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

interface ProjectCardProps {
  project: (typeof siteConfig.projects)[0];
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`}>
      <div className="group relative overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition bg-neutral-50/50 dark:bg-neutral-950/50 h-full">
        {/* Image */}
        {project.image && (
          <div className="relative h-48 w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
            <Image
              src={project.image}
              alt={project.name}
              fill
              className="object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
        )}

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">
                {project.name}
              </h3>
              <p className="text-xs text-neutral-500 mt-0.5">{project.tag}</p>
            </div>
            {project.status === "Live" ? (
              <span className="text-[11px] flex items-center gap-1.5 justify-center rounded-full text-emerald-700 dark:text-emerald-400 font-medium bg-emerald-50/50 dark:bg-emerald-950/20 px-2 py-0.5 border border-emerald-200/50 dark:border-emerald-800/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981] dark:shadow-[0_0_12px_#34d399]"></span>
                </span>
                Live
              </span>
            ) : (
              <span className="text-[11px] flex items-center gap-1.5 justify-center rounded-full text-orange-600 dark:text-orange-500 font-medium bg-orange-50/50 dark:bg-orange-950/20 px-2 py-0.5 border border-orange-200/50 dark:border-orange-900/30">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500 shadow-[0_0_8px_#f97316] dark:shadow-[0_0_12px_#fb923c]"></span>
                </span>
                Building..
              </span>
            )}
          </div>

          <p className="text-xs text-neutral-600 dark:text-neutral-400 line-clamp-2 mt-3">
            {project.description}
          </p>

          {/* Tech Stack */}
          {project.technologies && (
            <div className="flex flex-wrap gap-1 mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-900">
              {project.technologies.slice(0, 3).map((tech, idx) => (
                <span
                  key={idx}
                  className="px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-100 dark:bg-neutral-900/60 text-neutral-600 dark:text-neutral-400"
                >
                  {tech}
                </span>
              ))}
              {project.technologies.length > 3 && (
                <span className="px-2 py-0.5 text-[10px] text-neutral-500 dark:text-neutral-500">
                  +{project.technologies.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
