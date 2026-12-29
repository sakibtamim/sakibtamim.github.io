import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Cloud,
  Code2,
  DatabaseZap,
  Gauge,
  Layers3,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageShell } from "@/components/layout/page-shell";

interface ServicePageProps {
  params: Promise<{ id: string }>;
}

const iconMap: Record<
  string,
  React.ComponentType<{ className?: string; style?: React.CSSProperties }>
> = {
  Code2,
  Layers3,
  Sparkles,
  Gauge,
  DatabaseZap,
  Cloud,
};

export async function generateStaticParams() {
  return siteConfig.services.map((service) => ({
    id: service.id,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { id } = await params;
  const service = siteConfig.services.find((s) => s.id === id);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} | ${siteConfig.name}`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { id } = await params;
  const service = siteConfig.services.find((s) => s.id === id);

  if (!service) {
    notFound();
  }

  const IconComponent = iconMap[service.icon] || Code2;
  const accentColor = service.darkColor || service.color;

  const benefitsMap: Record<string, string[]> = {
    "frontend-development": [
      "Modern Single Page Applications (SPA) with React & Next.js",
      "Sleek and smooth interface animations with Framer Motion",
      "Pixel-perfect responsive design tailored for mobile, tablet, and desktop",
      "Optimized production bundle size and asset loading pipelines",
      "High scores in accessibility, usability, and modern web standards",
    ],
    "full-stack-development": [
      "Secure and robust RESTful API servers using NestJS or Node.js",
      "Type-safe database transactions and query building with Prisma ORM",
      "Relational database schemas designed for PostgreSQL or MySQL",
      "Secure JWT token and OAuth authentication procedures",
      "Containerized development environments with Docker configurations",
    ],
    "ui-ux-implementation": [
      "Accurate Figma-to-code conversions matching exact design dimensions",
      "Structured design systems with reusable components and CSS classes",
      "Fluid micro-animations and micro-interactions for enhanced UX",
      "Semantic HTML structures and strict SEO validation",
      "Clean CSS layouts using Flexbox, CSS Grid, and custom variables",
    ],
    "performance-optimization": [
      "Drastic increases in Google Lighthouse & Core Web Vitals scores",
      "Advanced server caching and dynamic database indexing configurations",
      "Optimal asset sizes through modern formats and lazy loading",
      "Code splitting, bundle analysis, and client bundle reduction",
      "Advanced SEO strategies and site-indexing optimizations",
    ],
    "api-integration": [
      "Efficient server state synchronization using TanStack Query",
      "Secure payment processing integrations (Stripe, SSLCommerz)",
      "Robust state management systems with Redux or Context API",
      "Third-party integrations (OAuth, Firebase, Firebase Auth)",
      "Comprehensive error handling and offline synchronization fallbacks",
    ],
    "deployment-devops": [
      "Automated CI/CD pipelines via GitHub Actions and workflows",
      "Production-ready environments on Vercel, Netlify, or VPS",
      "DNS configuration and secure global caching with Cloudflare",
      "Robust server management with secure SSH and Linux configurations",
      "Containerization orchestration with Docker files and setups",
    ],
  };

  const benefits = benefitsMap[service.id] || [
    "High-performance, production-ready source code",
    "Clean, modular, and maintainable software architecture",
    "Comprehensive documentation and post-project handover support",
  ];

  const otherServices = siteConfig.services
    .filter((s) => s.id !== service.id)
    .slice(0, 3);

  return (
    <PageShell>
      <main className="site-container py-10 sm:py-14">
        <Link
          href="/#services"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] transition-colors hover:text-[var(--sky)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Services</span>
        </Link>

        <article className="pdm-card mt-6 rounded-2xl p-6 sm:p-8 lg:p-10">
          {/* Header */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center mb-8">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border"
              style={{
                backgroundColor: `${accentColor}15`,
                borderColor: `${accentColor}40`,
              }}
            >
              <IconComponent className="h-8 w-8" style={{ color: accentColor }} />
            </div>
            <div>
              <span
                className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: accentColor }}
              >
                {service.footerLabel}
              </span>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--ink)]">
                {service.title}
              </h1>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
            <div className="lg:col-span-3 space-y-6">
              <div>
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-3">
                  {"// Overview"}
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                  {service.description}
                </p>
              </div>

              <div
                className="border-t pt-6"
                style={{ borderColor: "var(--border)" }}
              >
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-4">
                  {"// Key Deliverables"}
                </h2>
                <ul className="space-y-3">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <CheckCircle
                        className="mt-0.5 h-4 w-4 shrink-0"
                        style={{ color: accentColor }}
                      />
                      <span className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {benefit}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-2 space-y-4">
              <div
                className="rounded-2xl border p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-well)",
                }}
              >
                <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-4 border-b pb-2.5" style={{ borderColor: "var(--border)" }}>
                  Core Technologies
                </h2>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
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

              <div
                className="rounded-2xl border p-5"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-well)",
                }}
              >
                <h3 className="font-display text-base font-bold text-[var(--ink)]">
                  Explore Related Work
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)] mb-4">
                  Browse shipped applications and open-source projects using
                  these tools.
                </p>
                <Link
                  href="/projects"
                  className="pdm-btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-semibold"
                >
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {(service.imageLight || service.imageDark) && (
            <div
              className="mt-10 border-t pt-8"
              style={{ borderColor: "var(--border)" }}
            >
              <h2 className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)] mb-4">
                {"// System Architecture"}
              </h2>
              <div
                className="relative mx-auto aspect-video max-w-3xl overflow-hidden rounded-2xl border bg-[var(--surface-well)]"
                style={{ borderColor: "var(--border)" }}
              >
                {service.imageLight && (
                  <Image
                    src={service.imageLight}
                    alt={`${service.title} diagram`}
                    fill
                    className={`object-contain ${
                      service.imageDark ? "block dark:hidden" : "block"
                    }`}
                    priority
                  />
                )}
                {service.imageDark && (
                  <Image
                    src={service.imageDark}
                    alt={`${service.title} diagram`}
                    fill
                    className="hidden object-contain dark:block"
                    priority
                  />
                )}
              </div>
            </div>
          )}
        </article>

        {/* Other Services */}
        <section className="mt-14">
          <h2 className="font-display text-xl font-bold text-[var(--ink)] mb-5">
            Other Areas of Expertise
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => {
              const OtherIcon = iconMap[other.icon] || Code2;
              const otherAccent = other.darkColor || other.color;
              return (
                <Link
                  key={other.id}
                  href={`/services/${other.id}`}
                  className="pdm-card group flex flex-col justify-between rounded-2xl p-5 hover:-translate-y-1"
                >
                  <div>
                    <div
                      className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-well)",
                      }}
                    >
                      <OtherIcon className="h-4 w-4" style={{ color: otherAccent }} />
                    </div>
                    <h3 className="font-display text-base font-bold text-[var(--ink)] group-hover:text-[var(--sky)] transition-colors">
                      {other.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                      {other.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-[var(--sky)]">
                    <span>View details</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
