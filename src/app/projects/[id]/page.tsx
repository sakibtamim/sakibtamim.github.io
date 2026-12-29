import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  Github,
  Globe,
  Layers,
  ListChecks,
  Lock,
  Sparkles,
  User,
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
    <PageShell>
      <main className="site-container py-10 sm:py-14">
        <Link
          href="/projects"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--sky)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Projects</span>
        </Link>

        <article className="pdm-card mt-6 overflow-hidden rounded-2xl">
          {/* Hero Media */}
          {project.image && (
            <div
              className="relative h-60 sm:h-80 lg:h-96 w-full overflow-hidden border-b bg-[var(--surface-well)]"
              style={{ borderColor: "var(--border)" }}
            >
              <Image
                src={project.bgImage || project.image}
                alt={`${project.name} background`}
                fill
                className="object-cover opacity-30 blur-sm scale-105"
                priority
              />
              <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8">
                <div
                  className="relative h-full w-full max-w-3xl overflow-hidden rounded-xl border shadow-2xl"
                  style={{ borderColor: "var(--border-strong)" }}
                >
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
          )}

          {/* Details Content */}
          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span
                className="rounded-full border px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--sky)]"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-well)",
                }}
              >
                {project.tag}
              </span>
              {isLive ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ok)]/30 bg-[var(--ok)]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--ok)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" />
                  Live
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--warn)]/30 bg-[var(--warn)]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--warn)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--warn)]" />
                  Building
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
              {project.name}
            </h1>

            <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {project.description}
            </p>

            {project.role && (
              <div className="mt-4">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-xs text-[var(--ink-secondary)]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-well)",
                  }}
                >
                  <User className="h-3.5 w-3.5 text-[var(--brand)]" />
                  Role: {project.role}
                </span>
              </div>
            )}

            {/* Features */}
            {project.features && (
              <div
                className="mt-8 rounded-2xl border p-5 sm:p-6"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-well)",
                }}
              >
                <div className="mb-4 flex items-center gap-2">
                  <ListChecks className="h-4 w-4 text-[var(--sky)]" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Key Features
                  </h2>
                </div>
                <ul className="space-y-2.5">
                  {project.features.map((feature: string, idx: number) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-[var(--ink-secondary)]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ok)]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Highlights + Stack */}
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.highlights && (
                <div
                  className="rounded-2xl border p-5"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-well)",
                  }}
                >
                  <div className="mb-4 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-[var(--violet)]" />
                    <h2 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                      Highlights
                    </h2>
                  </div>
                  <div className="space-y-3">
                    {project.highlights.map(
                      (h: { label: string; value: string }) => (
                        <div
                          key={h.label}
                          className="flex items-center justify-between gap-4 text-xs sm:text-sm"
                        >
                          <span className="font-mono text-[var(--ink-muted)]">
                            {h.label}
                          </span>
                          <span className="font-medium text-[var(--ink)] text-right">
                            {h.value}
                          </span>
                        </div>
                      )
                    )}
                    <div
                      className="flex items-center justify-between border-t pt-3 text-xs sm:text-sm"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <span className="font-mono text-[var(--ink-muted)]">
                        Status
                      </span>
                      <span
                        className={`font-semibold ${
                          isLive ? "text-[var(--ok)]" : "text-[var(--warn)]"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div
                className="rounded-2xl border p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-well)",
                }}
              >
                <div className="mb-4 flex items-center gap-2">
                  <Layers className="h-4 w-4 text-[var(--brand)]" />
                  <h2 className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[var(--ink-muted)]">
                    Tech Stack
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-3 py-1 font-mono text-xs font-medium text-[var(--ink-secondary)]"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface)",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div
              className="mt-8 flex flex-wrap items-center gap-3 border-t pt-6"
              style={{ borderColor: "var(--border)" }}
            >
              {hasExternalLink && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdm-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
                >
                  <Globe className="h-4 w-4" />
                  <span>Visit Live Site</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
                >
                  <Github className="h-4 w-4" />
                  <span>View on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5 opacity-75" />
                </a>
              ) : (
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2.5 font-mono text-xs text-[var(--ink-muted)]"
                  style={{
                    borderColor: "var(--border)",
                    backgroundColor: "var(--surface-well)",
                  }}
                >
                  <Lock className="h-3.5 w-3.5" />
                  Private Client Platform
                </span>
              )}

              <Link
                href="/projects"
                className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All Projects</span>
              </Link>
            </div>
          </div>
        </article>

        {/* Other Projects */}
        <section className="mt-14">
          <h2 className="font-display text-xl font-bold text-[var(--ink)] mb-5">
            Other Projects
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.projects
              .filter((p) => p.id !== project.id)
              .slice(0, 3)
              .map((p) => (
                <Link
                  key={p.id}
                  href={`/projects/${p.id}`}
                  className="pdm-card group overflow-hidden rounded-2xl hover:-translate-y-1"
                >
                  {p.image && (
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden border-b bg-[var(--surface-well)]"
                      style={{ borderColor: "var(--border)" }}
                    >
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-display text-base font-bold text-[var(--ink)] group-hover:text-[var(--sky)] transition-colors">
                      {p.name}
                    </h3>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-muted)]">
                      {p.tag}
                    </p>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
