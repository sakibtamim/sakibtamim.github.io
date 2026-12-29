"use client";

import {
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiMongodb,
  SiDocker,
  SiGit,
  SiGithub,
  SiExpress,
  SiPrisma,
  SiRedux,
  SiFramer,
  SiVite,
  SiPython,
  SiThreedotjs,
  SiPnpm,
  SiVisualstudiocode,
  SiBootstrap,
  SiSass,
  SiHtml5,
  SiCss3,
  SiFigma,
  SiFastify,
  SiVitest,
  SiPlaywright,
  SiTurborepo,
  SiOpenai,
  SiGooglebard,
  SiVercel,
  SiLinux,
} from "react-icons/si";
import { Terminal, Workflow, Layers, Gauge, ShieldCheck, Database, Bot, Sparkles, Smartphone, Rocket } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ComponentType, CSSProperties } from "react";

interface TechMeta {
  icon: ComponentType<{ className?: string; style?: CSSProperties }>;
  color: string;
}

// Official Google Antigravity vector logo from antigravity.google
function AntigravityIcon({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="currentColor"
      className={className}
      style={style}
    >
      <path d="M144.248 149.062C151.748 154.688 162.998 150.938 152.685 140.625C121.748 110.625 128.31 28.125 89.8727 28.125C51.4352 28.125 57.9977 110.625 27.0602 140.625C15.8102 151.875 27.9977 154.688 35.4977 149.062C64.5602 129.375 62.6852 94.6875 89.8727 94.6875C117.06 94.6875 115.185 129.375 144.248 149.062Z" />
    </svg>
  );
}

const skillMap: Record<string, TechMeta> = {
  // Frontend
  "TypeScript": { icon: SiTypescript, color: "#3178C6" },
  "JavaScript": { icon: SiJavascript, color: "#F7DF1E" },
  "Python": { icon: SiPython, color: "#3776AB" },
  "React": { icon: SiReact, color: "#61DAFB" },
  "React.js": { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#000000" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  "shadcn/ui": { icon: Layers, color: "#000000" },
  "Shadcn UI": { icon: Layers, color: "#000000" },
  "Redux": { icon: SiRedux, color: "#764ABC" },
  "Redux Toolkit": { icon: SiRedux, color: "#764ABC" },
  "Bootstrap": { icon: SiBootstrap, color: "#7952B3" },
  "Sass": { icon: SiSass, color: "#CC6699" },
  "HTML5": { icon: SiHtml5, color: "#E34F26" },
  "HTML": { icon: SiHtml5, color: "#E34F26" },
  "CSS3": { icon: SiCss3, color: "#1572B6" },
  "CSS": { icon: SiCss3, color: "#1572B6" },
  "Responsive Web Design": { icon: Smartphone, color: "#3B82F6" },
  "Core Web Vitals": { icon: Gauge, color: "#10B981" },
  "Web Accessibility (a11y)": { icon: ShieldCheck, color: "#8B5CF6" },
  "Framer Motion": { icon: SiFramer, color: "#0055FF" },
  "Zustand": { icon: Layers, color: "#E37839" },
  "Three.js": { icon: SiThreedotjs, color: "#000000" },

  // Backend & Databases
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  "NestJS": { icon: SiNestjs, color: "#E0234E" },
  "Fastify": { icon: SiFastify, color: "#000000" },
  "Express.js": { icon: SiExpress, color: "#000000" },
  "PostgreSQL": { icon: SiPostgresql, color: "#4169E1" },
  "Prisma": { icon: SiPrisma, color: "#2D3748" },
  "Prisma ORM": { icon: SiPrisma, color: "#2D3748" },
  "Drizzle ORM": { icon: Database, color: "#C5F74F" },
  "MongoDB": { icon: SiMongodb, color: "#47A248" },
  "SQL": { icon: Database, color: "#00758F" },
  "REST APIs": { icon: Terminal, color: "#10B981" },
  "RESTful APIs": { icon: Terminal, color: "#10B981" },

  // AI & Developer Velocity
  "Google Antigravity": { icon: AntigravityIcon, color: "#3186FF" },
  "Google Antigravity Agent": { icon: AntigravityIcon, color: "#3186FF" },
  "Gemini": { icon: SiGooglebard, color: "#4285F4" },
  "Google Gemini": { icon: SiGooglebard, color: "#4285F4" },
  "ChatGPT": { icon: SiOpenai, color: "#10A37F" },
  "Claude": { icon: Bot, color: "#D97706" },
  "GitHub Copilot": { icon: SiGithub, color: "#181717" },
  "Agentic SWE Workflows": { icon: Workflow, color: "#10B981" },
  "n8n AI": { icon: Workflow, color: "#FF6584" },

  // Tools & Engineering Workflow
  "Linux": { icon: SiLinux, color: "#FCC624" },
  "Git": { icon: SiGit, color: "#F05032" },
  "GitHub": { icon: SiGithub, color: "#181717" },
  "GitHub Actions": { icon: SiGithub, color: "#181717" },
  "Antigravity": { icon: AntigravityIcon, color: "#3186FF" },
  "VS Code": { icon: SiVisualstudiocode, color: "#007ACC" },
  "Turborepo": { icon: SiTurborepo, color: "#EF4444" },
  "pnpm": { icon: SiPnpm, color: "#F69220" },
  "Vite": { icon: SiVite, color: "#646CFF" },
  "Vitest": { icon: SiVitest, color: "#FCC72B" },
  "Playwright": { icon: SiPlaywright, color: "#2EAD33" },
  "Vercel": { icon: SiVercel, color: "#000000" },
  "Figma": { icon: SiFigma, color: "#F24E1E" },
  "Docker": { icon: SiDocker, color: "#2496ED" },
};

export function SkillsGrid() {
  return (
    <div className="border w-full border-b border-neutral-100 dark:border-neutral-800 dark:bg-[#202023]">
      {/* Section Header */}
      <div className="mx-auto border-b py-1 px-4 relative w-full max-w-2xl lg:max-w-5xl border-neutral-200 dark:border-neutral-900 border-r border-l">
        <p className="text-2xl p-2 text-neutral-900 dark:text-neutral-100 font-semibold tracking-tight">
          Skills & Technologies
        </p>
      </div>

      {/* Categorized Skills List */}
      <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 p-4 sm:p-6 dark:border-neutral-900 flex flex-col gap-6">
        {siteConfig.skills.map((catGroup, cIdx) => {
          const isTestingWorkflow =
            catGroup.category.includes("Testing") ||
            catGroup.category.includes("Tools") ||
            catGroup.category.includes("Workflow");

          return (
            <div
              key={cIdx}
              className={`flex flex-col gap-2.5 transition-all duration-300 ${
                isTestingWorkflow
                  ? "p-4 rounded-xl border border-emerald-500/30 dark:border-emerald-500/35 bg-gradient-to-r from-emerald-500/5 via-teal-500/5 to-transparent dark:from-emerald-950/25 dark:via-teal-950/15 dark:to-transparent shadow-[0_0_24px_rgba(16,185,129,0.06)]"
                  : ""
              }`}
            >
              <h3
                className={`text-xs font-mono font-semibold uppercase tracking-wider flex items-center gap-1.5 ${
                  isTestingWorkflow
                    ? "text-emerald-600 dark:text-emerald-400 font-bold"
                    : "text-neutral-400 dark:text-neutral-500"
                }`}
              >
                {isTestingWorkflow && <Rocket className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                // {catGroup.category}
              </h3>

              <div className="flex flex-wrap gap-2 items-center">
                {catGroup.items.map((skill, sIdx) => {
                  const meta = skillMap[skill];
                  const IconComponent = meta?.icon;

                  return (
                    <div
                      key={sIdx}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono font-medium transition-all cursor-default ${
                        isTestingWorkflow
                          ? "border-emerald-500/30 dark:border-emerald-500/40 bg-white/90 dark:bg-neutral-900/90 text-neutral-800 dark:text-neutral-100 hover:border-emerald-500 hover:shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                          : "border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/80 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700"
                      }`}
                    >
                      {IconComponent && (
                        <IconComponent
                          className="w-3.5 h-3.5 shrink-0"
                          style={{ color: meta.color }}
                        />
                      )}
                      <span>{skill}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}




