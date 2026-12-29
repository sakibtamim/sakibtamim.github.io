import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ExternalLink,
  Github,
  Globe,
  Layers,
  ArrowUpRight,
  User,
  ListChecks,
  Sparkles,
  Lock,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageShell } from "@/components/layout/page-shell";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  return siteConfig.projects.map((project) => ({
    id: project.id,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = siteConfig.projects.find((p) => p.id === id);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.name} | ${siteConfig.name}`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = siteConfig.projects.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  const isLive = project.status === "Live";
  const hasExternalLink = project.link && project.link !== "#";

  return (
    <PageShell tagline={`${project.tag} • ${project.name}`}>
      <div className="w-full border-b border-neutral-200 dark:border-neutral-900">
        <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 dark:border-neutral-900">
          {/* Back Navigation */}
          <div className="px-4 sm:px-6 pt-5 pb-4">
            <Link href="/projects">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Projects</span>
              </div>
            </Link>
          </div>

          {/* Hero Section */}
          {!isLive ? (
            <div className="relative w-full h-56 sm:h-72 lg:h-80 overflow-hidden border-y border-neutral-200 dark:border-neutral-800 bg-neutral-950 flex items-center justify-center">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/project/waiting.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <div className="text-center">
                  <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 backdrop-blur-sm border border-neutral-700 text-xs font-mono font-semibold text-orange-400">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                    </span>
                    Under Development
                  </span>
                </div>
              </div>
            </div>
          ) : (
            project.image && (
              <div className="relative w-full h-56 sm:h-72 lg:h-80 overflow-hidden border-y border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900">
                <Image
                  src={project.bgImage || project.image}
                  alt={`${project.name} background`}
                  fill
                  className="object-cover opacity-40 blur-sm scale-105"
                  priority
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-[80%] sm:w-[70%] lg:w-[60%] h-[85%] rounded-xl overflow-hidden border border-neutral-300 dark:border-neutral-700 shadow-2xl">
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
              </div>
            )
          )}

          {/* Content Area */}
          <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Title Row */}
            <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <span className="px-2.5 py-1 rounded-md bg-neutral-100 dark:bg-neutral-900 text-[10px] font-mono font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider border border-neutral-200 dark:border-neutral-800">
                    {project.tag}
                  </span>
                  {isLive ? (
                    <span className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                      </span>
                      Live
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5 text-[10px] font-mono font-semibold text-orange-500">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-300 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400"></span>
                      </span>
                      Building
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                  {project.name}
                </h1>
              </div>
            </div>

            {/* Description + Role */}
            <div className="mb-6">
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-400 font-sans">
                {project.description}
              </p>
              {project.role && (
                <div className="mt-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 text-[10px] font-mono font-semibold text-neutral-600 dark:text-neutral-300">
                    <User className="w-3 h-3 text-neutral-400" />
                    My Role: {project.role}
                  </span>
                </div>
              )}
            </div>

            {/* Key Features */}
            {project.features && (
              <div className="mb-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/50 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <ListChecks className="w-3.5 h-3.5 text-neutral-500" />
                  <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    Key Features
                  </h3>
                </div>
                <ul className="space-y-2">
                  {project.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2.5 text-xs text-neutral-700 dark:text-neutral-300">
                      <span className="mt-1 flex-shrink-0 h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Highlights + Tech Stack Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
              {/* Highlights Card */}
              {project.highlights && (
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/50 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
                    <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                      Highlights
                    </h3>
                  </div>
                  <div className="space-y-2.5">
                    {project.highlights.map((h: { label: string; value: string }, idx: number) => (
                      <div key={idx} className="flex items-center justify-between">
                        <span className="text-xs text-neutral-500 font-mono">{h.label}</span>
                        <span className="text-xs font-medium text-neutral-800 dark:text-neutral-200">{h.value}</span>
                      </div>
                    ))}
                    <div className="flex items-center justify-between pt-1 border-t border-neutral-100 dark:border-neutral-800">
                      <span className="text-xs text-neutral-500 font-mono">Status</span>
                      <span className={`text-xs font-medium ${isLive ? "text-emerald-600 dark:text-emerald-400" : "text-orange-500"}`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Tech Stack Card */}
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/50 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Layers className="w-3.5 h-3.5 text-neutral-500" />
                  <h3 className="text-[10px] font-mono font-bold uppercase tracking-wider text-neutral-500">
                    Tech Stack
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 rounded-full border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 text-[11px] font-mono font-medium text-neutral-700 dark:text-neutral-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
              {hasExternalLink && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 text-xs font-semibold transition hover:opacity-90"
                >
                  <Globe className="w-3.5 h-3.5" />
                  Visit Live Site
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              )}

              {/* Real GitHub link for open source projects vs secure badge for private client platforms */}
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-xs font-semibold transition hover:bg-neutral-50 dark:hover:bg-neutral-800"
                >
                  <Github className="w-3.5 h-3.5" />
                  View on GitHub
                  <ExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900/70 text-neutral-600 dark:text-neutral-400 text-xs font-mono font-medium">
                  <Lock className="w-3.5 h-3.5 text-neutral-400" />
                  Enterprise Client Platform (Private)
                </div>
              )}

              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 text-xs font-semibold transition hover:bg-neutral-50 dark:hover:bg-neutral-800"
              >
                Back to Projects
              </Link>
            </div>
          </div>

          {/* Other Projects Section */}
          <div className="border-t border-neutral-200 dark:border-neutral-800 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-4">
              Other Projects
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {siteConfig.projects
                .filter((p) => p.id !== project.id)
                .slice(0, 3)
                .map((p) => (
                  <Link key={p.id} href={`/projects/${p.id}`}>
                    <div className="group rounded-xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 transition overflow-hidden bg-neutral-50/50 dark:bg-neutral-950/50">
                      {p.image && (
                        <div className="relative h-32 w-full overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                          <Image
                            src={p.image}
                            alt={p.name}
                            fill
                            className="object-cover group-hover:scale-105 transition duration-300"
                          />
                        </div>
                      )}
                      <div className="p-3">
                        <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                          {p.name}
                        </h3>
                        <p className="text-[10px] text-neutral-500 mt-0.5">
                          {p.tag}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
