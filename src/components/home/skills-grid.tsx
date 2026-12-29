"use client";

import {
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiGithub,
  SiPrisma,
  SiRedux,
  SiFramer,
  SiVite,
  SiPnpm,
  SiHtml5,
  SiCss3,
  SiFigma,
  SiVitest,
  SiPlaywright,
  SiTurborepo,
  SiVercel,
  SiLinux,
} from "react-icons/si";
import {
  Terminal,
  Layers,
  Gauge,
  Database,
  Smartphone,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ComponentType, CSSProperties } from "react";

interface TechMeta {
  icon: ComponentType<{ className?: string; style?: CSSProperties }>;
  color: string;
  monoAdapt?: boolean;
}

const skillMap: Record<string, TechMeta> = {
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  JavaScript: { icon: SiJavascript, color: "#F7DF1E" },
  HTML5: { icon: SiHtml5, color: "#E34F26" },
  CSS3: { icon: SiCss3, color: "#1572B6" },
  SQL: { icon: Database, color: "#22d3ee" },
  "Next.js": { icon: SiNextdotjs, color: "currentColor", monoAdapt: true },
  "React.js": { icon: SiReact, color: "#61DAFB" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "shadcn/ui": { icon: Layers, color: "currentColor", monoAdapt: true },
  "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
  Zustand: { icon: Layers, color: "#E37839" },
  "Framer Motion": { icon: SiFramer, color: "#757eff" },
  "Responsive Web Design": { icon: Smartphone, color: "#38bdf8" },
  "Core Web Vitals": { icon: Gauge, color: "#34d399" },
  "RESTful APIs": { icon: Terminal, color: "#34d399" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
  "Prisma ORM": { icon: SiPrisma, color: "currentColor", monoAdapt: true },
  "Drizzle ORM": { icon: Database, color: "#C5F74F" },
  Linux: { icon: SiLinux, color: "#FCC624" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Git: { icon: SiGit, color: "#F05032" },
  GitHub: { icon: SiGithub, color: "currentColor", monoAdapt: true },
  Turborepo: { icon: SiTurborepo, color: "#EF4444" },
  pnpm: { icon: SiPnpm, color: "#F69220" },
  Playwright: { icon: SiPlaywright, color: "#2EAD33" },
  Vitest: { icon: SiVitest, color: "#FCC72B" },
  Vite: { icon: SiVite, color: "#757eff" },
  Vercel: { icon: SiVercel, color: "currentColor", monoAdapt: true },
  Figma: { icon: SiFigma, color: "#F24E1E" },
};

export function SkillsGrid() {
  return (
    <section id="skills" className="w-full py-16 sm:py-20">
      <div className="site-container">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
            {"// Tech Stack"}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
            Skills &amp; Technologies
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
            Core languages, frontend architecture, backend integration, and
            testing tools used across production projects.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {siteConfig.skills.map((catGroup) => (
            <div
              key={catGroup.category}
              className="pdm-card flex flex-col gap-4 rounded-2xl p-6"
            >
              <div className="flex items-center justify-between gap-2 border-b pb-3" style={{ borderColor: "var(--border)" }}>
                <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[var(--brand-hover)]">
                  {"// "}
                  {catGroup.category}
                </h3>
                <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                  {catGroup.items.length} tools
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {catGroup.items.map((skill) => {
                  const meta = skillMap[skill];
                  const IconComponent = meta?.icon;

                  return (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 font-mono text-xs font-medium text-[var(--ink-secondary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:text-[var(--ink)]"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-well)",
                      }}
                    >
                      {IconComponent && (
                        <IconComponent
                          className="h-3.5 w-3.5 shrink-0"
                          style={
                            meta.monoAdapt
                              ? { color: "var(--ink)" }
                              : { color: meta.color }
                          }
                        />
                      )}
                      <span>{skill}</span>
                    </span>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
