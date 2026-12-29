"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Link2, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

// Tech Icon renderer for tech avatar stack
function TechIcon({ tech }: { tech: string }) {
  const t = tech.toLowerCase();
  if (t.includes("next")) {
    return (
      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="15" width="15">
        <path d="M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM15.9999 8H14.6499V12H15.9999V8ZM9.34609 9.70937L15.405 17.5379L16.4591 16.7293L9.68281 8H8V15.9969H9.34609V9.70937Z" />
      </svg>
    );
  }
  if (t.includes("type")) {
    return (
      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="15" width="15" style={{ color: "#017ACB" }}>
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63a5.033 5.033 0 0 0 3.237 1.2c.333 0 .624-.03.872-.09.249-.06.456-.144.623-.25.166-.108.29-.234.373-.38a1.023 1.023 0 0 0-.074-1.089 2.12 2.12 0 0 0-.537-.5 5.597 5.597 0 0 0-.807-.444 27.72 27.72 0 0 0-1.007-.436c-.918-.383-1.602-.852-2.053-1.405-.45-.553-.676-1.222-.676-2.005 0-.614.123-1.141.369-1.582.246-.441.58-.804 1.004-1.089a4.494 4.494 0 0 1 1.47-.629 7.536 7.536 0 0 1 1.77-.201zm-15.113.188h9.563v2.166H9.506v9.646H6.789v-9.646H3.375z" />
      </svg>
    );
  }
  if (t.includes("tailwind")) {
    return (
      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="15" width="15" style={{ color: "#06B6D4" }}>
        <path d="M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 C13.666,10.618,15.027,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C16.337,6.182,14.976,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.624 c1.177,1.194,2.538,2.576,5.512,2.576c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.624 C10.337,13.382,8.976,12,6.001,12z" />
      </svg>
    );
  }
  if (t.includes("react")) {
    return (
      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="15" width="15" style={{ color: "#61DAFB" }}>
        <path d="M418.2 177.2c-5.4-1.8-10.8-3.5-16.2-5.1.9-3.7 1.7-7.4 2.5-11.1 12.3-59.6 4.2-107.5-23.1-123.3-26.3-15.1-69.2.6-112.6 38.4-4.3 3.7-8.5 7.6-12.5 11.5-2.7-2.6-5.5-5.2-8.3-7.7-45.5-40.4-91.1-57.4-118.4-41.5-26.2 15.2-34 60.3-23 116.7 1.1 5.6 2.3 11.1 3.7 16.7-6.4 1.8-12.7 3.8-18.6 5.9C38.3 196.2 0 225.4 0 255.6c0 31.2 40.8 62.5 96.3 81.5 4.5 1.5 9 3 13.6 4.3-1.5 6-2.8 11.9-4 18-10.5 55.5-2.3 99.5 23.9 114.6 27 15.6 72.4-.4 116.6-39.1 3.5-3.1 7-6.3 10.5-9.7 4.4 4.3 9 8.4 13.6 12.4 42.8 36.8 85.1 51.7 111.2 36.6 27-15.6 35.8-62.9 24.4-120.5-.9-4.4-1.9-8.9-3-13.5 3.2-.9 6.3-1.9 9.4-2.9 57.7-19.1 99.5-50 99.5-81.7 0-30.3-39.4-59.7-93.8-78.4zM282.9 92.3c37.2-32.4 71.9-45.1 87.7-36 16.9 9.7 23.4 48.9 12.8 100.4-.7 3.4-1.4 6.7-2.3 10-22.2-5-44.7-8.6-67.3-10.6-13-18.6-27.2-36.4-42.6-53.1 3.9-3.7 7.7-7.2 11.7-10.7zM167.2 307.5c5.1 8.7 10.3 17.4 15.8 25.9-15.6-1.7-31.1-4.2-46.4-7.5 4.4-14.4 9.9-29.3 16.3-44.5 4.6 8.8 9.3 17.5 14.3 26.1zm-30.3-120.3c14.4-3.2 29.7-5.8 45.6-7.8-5.3 8.3-10.5 16.8-15.4 25.4-4.9 8.5-9.7 17.2-14.2 26-6.3-14.9-11.6-29.5-16-43.6zm27.4 68.9c6.6-13.8 13.8-27.3 21.4-40.6s15.8-26.2 24.4-38.9c15-1.1 30.3-1.7 45.9-1.7s31 .6 45.9 1.7c8.5 12.6 16.6 25.5 24.3 38.7s14.9 26.7 21.7 40.4c-6.7 13.8-13.9 27.4-21.6 40.8-7.6 13.3-15.7 26.2-24.2 39-14.9 1.1-30.4 1.6-46.1 1.6s-30.9-.5-45.6-1.4c-8.7-12.7-16.9-25.7-24.6-39s-14.8-26.8-21.5-40.6zm180.6 51.2c5.1-8.8 9.9-17.7 14.6-26.7 6.4 14.5 12 29.2 16.9 44.3-15.5 3.5-31.2 6.2-47 8 5.4-8.4 10.5-17 15.5-25.6zm14.4-76.5c-4.7-8.8-9.5-17.6-14.5-26.2-4.9-8.5-10-16.9-15.3-25.2 16.1 2 31.5 4.7 45.9 8-4.6 14.8-10 29.2-16.1 43.4zM256.2 118.3c10.5 11.4 20.4 23.4 29.6 35.8-19.8-.9-39.7-.9-59.5 0 9.8-12.9 19.9-24.9 29.9-35.8zM140.2 57c16.8-9.8 54.1 4.2 93.4 39 2.5 2.2 5 4.6 7.6 7-15.5 16.7-29.8 34.5-42.9 53.1-22.6 2-45 5.5-67.2 10.4-1.3-5.1-2.4-10.3-3.5-15.5-9.4-48.4-3.2-84.9 12.6-94zm-24.5 263.6c-4.2-1.2-8.3-2.5-12.4-3.9-21.3-6.7-45.5-17.3-63-31.2-10.1-7-16.9-17.8-18.8-29.9 0-18.3 31.6-41.7 77.2-57.6 5.7-2 11.5-3.8 17.3-5.5 6.8 21.7 15 43 24.5 63.6-9.6 20.9-17.9 42.5-24.8 64.5zm116.6 98c-16.5 15.1-35.6 27.1-56.4 35.3-11.1 5.3-23.9 5.8-35.3 1.3-15.9-9.2-22.5-44.5-13.5-92 1.1-5.6 2.3-11.2 3.7-16.7 22.4 4.8 45 8.1 67.9 9.8 13.2 18.7 27.7 36.6 43.2 53.4-3.2 3.1-6.4 6.1-9.6 8.9zm24.5-24.3c-10.2-11-20.4-23.2-30.3-36.3 9.6.4 19.5.6 29.5.6 10.3 0 20.4-.2 30.4-.7-9.2 12.7-19.1 24.8-29.6 36.4zm130.7 30c-.9 12.2-6.9 23.6-16.5 31.3-15.9 9.2-49.8-2.8-86.4-34.2-4.2-3.6-8.4-7.5-12.7-11.5 15.3-16.9 29.4-34.8 42.2-53.6 22.9-1.9 45.7-5.4 68.2-10.5 1 4.1 1.9 8.2 2.7 12.2 4.9 21.6 5.7 44.1 2.5 66.3zm18.2-107.5c-2.8.9-5.6 1.8-8.5 2.6-7-21.8-15.6-43.1-25.5-63.8 9.6-20.4 17.7-41.4 24.5-62.9 5.2 1.5 10.2 3.1 15 4.7 46.6 16 79.3 39.8 79.3 58 0 19.6-34.9 44.9-84.8 61.4zm-149.7-15c25.3 0 45.8-20.5 45.8-45.8s-20.5-45.8-45.8-45.8c-25.3 0-45.8 20.5-45.8 45.8s20.5 45.8 45.8 45.8z" />
      </svg>
    );
  }
  if (t.includes("js") || t.includes("javascript")) {
    return (
      <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 24 24" height="15" width="15" style={{ color: "#F7DF1E" }}>
        <path d="M3 3h18v18H3V3zm16.525 13.707c-.131-.821-.666-1.511-2.252-2.155-.552-.259-1.165-.438-1.349-.854-.068-.248-.078-.382-.034-.529.113-.484.687-.629 1.137-.495.293.09.563.315.732.676.775-.507.775-.507 1.316-.844-.203-.314-.304-.451-.439-.586-.473-.528-1.103-.798-2.126-.775l-.528.067c-.507.124-.991.395-1.283.754-.855.968-.608 2.655.427 3.354 1.023.765 2.521.933 2.712 1.653.18.878-.652 1.159-1.475 1.058-.607-.136-.945-.439-1.316-1.002l-1.372.788c.157.359.337.517.607.832 1.305 1.316 4.568 1.249 5.153-.754.021-.067.18-.528.056-1.237l.034.049zm-6.737-5.434h-1.686c0 1.453-.007 2.898-.007 4.354 0 .924.047 1.772-.104 2.033-.247.517-.886.451-1.175.359-.297-.146-.448-.349-.623-.641-.047-.078-.082-.146-.095-.146l-1.368.844c.229.473.563.879.994 1.137.641.383 1.502.507 2.404.305.588-.17 1.095-.519 1.358-1.059.384-.697.302-1.553.299-2.509.008-1.541 0-3.083 0-4.635l.003-.042z" />
      </svg>
    );
  }
  if (t.includes("nest")) {
    return <span className="font-bold text-[10px] text-[#E0234E]">N</span>;
  }
  if (t.includes("postgres")) {
    return <span className="font-bold text-[10px] text-[#4169E1]">PG</span>;
  }
  if (t.includes("prisma")) {
    return <span className="font-bold text-[10px] text-emerald-400">PR</span>;
  }
  if (t.includes("fastify")) {
    return <span className="font-bold text-[10px] text-neutral-200">FA</span>;
  }
  if (t.includes("discord")) {
    return <span className="font-bold text-[10px] text-[#5865F2]">DC</span>;
  }
  return <span className="uppercase font-bold text-[9px] text-neutral-500">{tech.slice(0, 2)}</span>;
}

const CATEGORIES = ["All", "Client Healthcare", "Systems & Streaming"] as const;

export function ProjectsPreview() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? siteConfig.projects
      : siteConfig.projects.filter(
          (project) => project.category === selectedCategory
        );

  return (
    <div className="border w-full border-b border-neutral-100 dark:border-neutral-800 dark:bg-[#202023]">
      <div className="w-full max-w-2xl lg:max-w-5xl mx-auto px-3 border-x border-neutral-200 dark:border-neutral-900 py-6">
        {/* Header Title with Counter & View All Direct Link */}
        <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <h2 className="relative font-display text-2xl inline-block font-semibold text-neutral-900 dark:text-neutral-100">
              Projects
            </h2>
            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-medium bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
              {filteredProjects.length} of {siteConfig.projects.length}
            </span>
          </div>

          <Link
            href="/projects"
            className="text-xs font-mono font-medium text-emerald-600 dark:text-emerald-400 hover:underline flex items-center gap-1 group"
          >
            <span>View all {siteConfig.projects.length} projects</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
          </Link>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? siteConfig.projects.length
                : siteConfig.projects.filter(
                    (p) => p.category === cat
                  ).length;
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

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {filteredProjects.map((project) => {
            const isLive = project.status === "Live";
            const visibleTechs = project.technologies.slice(0, 3);
            const extraTechCount = project.technologies.length - 3;

            return (
              <div
                key={project.id}
                className="w-full justify-between flex flex-col items-start group dark:bg-[#202023] bg-white cursor-pointer transition-all duration-200 border border-neutral-200/80 dark:border-neutral-800/80 rounded-xl overflow-hidden hover:border-neutral-300 dark:hover:border-neutral-700"
              >
                {/* Image Banner Box */}
                <Link href={`/projects/${project.id}`} className="w-full block">
                  <div className="relative h-40 w-full dark:bg-neutral-900 bg-neutral-50 overflow-hidden">
                    <div className="absolute inset-0 dotted-background opacity-50" />

                    {/* Top Background Image Layer */}
                    <div className="absolute opacity-0 translate-y-5 scale-70 group-hover:scale-100 group-hover:blur-none group-hover:opacity-100 group-hover:translate-y-0 transition duration-200 top-0 right-0 inset-0">
                      <Image
                        src={project.bgImage || project.image || "/avatar.jpg"}
                        alt={project.name}
                        width={800}
                        height={450}
                        className="object-cover w-full h-full"
                      />
                    </div>

                    {/* Main Floating Mockup Card */}
                    <div className="absolute overflow-hidden transition duration-500 bg-gray-50 dark:bg-neutral-800 rounded-md bottom-0 translate-y-12 group-hover:translate-y-4 w-[80%] border border-neutral-300 dark:border-neutral-700 h-32 left-1/2 -translate-x-1/2 shadow-sm">
                      <Image
                        src={project.image || "/avatar.jpg"}
                        alt={project.name}
                        width={800}
                        height={450}
                        className="object-cover w-full h-full"
                      />
                    </div>

                    {/* Tag Pill */}
                    <span className="absolute top-2.5 dark:text-neutral-300 dark:group-hover:text-neutral-200 left-2.5 group-hover:left-1/2 group-hover:-translate-x-1/2 transition-all duration-300 text-xs text-neutral-500 group-hover:text-neutral-800 group-hover:bg-white group-hover:dark:bg-neutral-900 border border-transparent group-hover:border-neutral-200 group-hover:dark:border-neutral-700 rounded-md group-hover:px-2.5 py-1 whitespace-nowrap shadow-xs">
                      {project.tag || "Web App"}
                    </span>
                  </div>
                </Link>

                {/* Info Text Area */}
                <div className="px-3 pt-3.5 pb-3 w-full">
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-3">
                      <Link href={`/projects/${project.id}`}>
                        <p className="text-base sm:text-lg relative items-center flex gap-2 font-semibold text-neutral-900 dark:text-neutral-100 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">
                          {project.name}
                          <span className="h-0.5 left-0.4 bottom-0.5 w-0 transition-all duration-700 group-hover:w-full absolute bg-neutral-500" />
                        </p>
                      </Link>
                      {project.link && project.link !== "#" && (
                        <a target="_blank" rel="noreferrer" href={project.link} title="Visit Live Site" aria-label={`Visit ${project.name} live site`}>
                          <span>
                            <Link2 className="w-4 h-4 text-neutral-600 hover:text-blue-500 transition duration-200 scale-0 group-hover:scale-100" />
                          </span>
                        </a>
                      )}
                    </div>

                    {/* Status Pill */}
                    {isLive ? (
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

                  <p className="text-xs text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-300 transition mb-1 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack & View Project Action Row */}
                <div className="flex items-center justify-between px-3 py-2 w-full mt-auto border-t border-neutral-100 dark:border-neutral-800/60 bg-neutral-50/40 dark:bg-neutral-900/40">
                  {/* Avatar Tech Stack */}
                  <div className="flex items-center">
                    {visibleTechs.map((tech, idx) => (
                      <div
                        key={idx}
                        className="w-6 h-6 rounded-full border-2 border-white dark:border-neutral-900 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-medium text-neutral-500"
                        style={{ marginLeft: idx === 0 ? 0 : -6 }}
                        title={tech}
                      >
                        <TechIcon tech={tech} />
                      </div>
                    ))}
                    {extraTechCount > 0 && (
                      <div
                        className="w-6 h-6 rounded-full border-2 border-white dark:border-neutral-900 bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[10px] font-medium text-neutral-500"
                        style={{ marginLeft: -6 }}
                      >
                        +{extraTechCount}
                      </div>
                    )}
                  </div>

                  {/* View Project Button */}
                  <Link href={`/projects/${project.id}`}>
                    <button className="flex group/btn cursor-pointer items-center gap-1 text-xs text-neutral-500 group-hover:text-neutral-900 dark:text-neutral-400 dark:group-hover:text-neutral-100 transition duration-200">
                      View Project
                      <ArrowUpRight className="size-0 scale-0 group-hover:scale-100 group-hover:size-4 transition" />
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}




