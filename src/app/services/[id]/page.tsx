import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Code2,
  Layers3,
  Sparkles,
  Gauge,
  DatabaseZap,
  Cloud,
  CheckCircle,
  ArrowRight,
  MessageSquare,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { PageShell } from "@/components/layout/page-shell";

interface ServicePageProps {
  params: Promise<{ id: string }>;
}

const iconMap: Record<string, React.ComponentType<any>> = {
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
  const accentColor = service.color;

  // Key outcomes/benefits customized per service category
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

  // Get other services for listing at the bottom (max 3)
  const otherServices = siteConfig.services
    .filter((s) => s.id !== service.id)
    .slice(0, 3);

  return (
    <PageShell tagline={`${service.footerLabel} • Services & Expertise`}>
      <div className="w-full border-b border-neutral-200 dark:border-neutral-900">
        <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 dark:border-neutral-900">
          
          {/* Back Navigation */}
          <div className="px-4 sm:px-6 pt-5 pb-4 border-b border-neutral-100 dark:border-neutral-900">
            <Link href="/">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Home</span>
              </div>
            </Link>
          </div>

          <div className="px-4 sm:px-8 py-8 sm:py-12">
            {/* Title & Icon Header */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 mb-8">
              <div 
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center border border-neutral-200 dark:border-neutral-800 shadow-sm"
                style={{
                  backgroundColor: `${accentColor}10`,
                  borderColor: `${accentColor}30`,
                }}
              >
                <IconComponent 
                  className="w-8 h-8 sm:w-10 sm:h-10" 
                  style={{ color: accentColor }}
                />
              </div>
              <div>
                <span 
                  className="text-[10px] font-mono font-bold uppercase tracking-wider mb-1.5 block"
                  style={{ color: accentColor }}
                >
                  {service.footerLabel}
                </span>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 leading-tight">
                  {service.title}
                </h1>
              </div>
            </div>

            {/* Main Overview Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb-10">
              {/* Detailed Description + Outcomes */}
              <div className="lg:col-span-3 space-y-6">
                <div>
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 mb-3">
                    Service Overview
                  </h2>
                  <p className="text-sm leading-relaxed text-neutral-700 dark:text-neutral-300 font-sans">
                    {service.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 mb-4">
                    Key Value & Deliverables
                  </h2>
                  <ul className="space-y-3">
                    {benefits.map((benefit, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3">
                        <CheckCircle 
                          className="w-4 h-4 mt-0.5 flex-shrink-0" 
                          style={{ color: accentColor }}
                        />
                        <span className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                          {benefit}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies Sidepanel */}
              <div className="lg:col-span-2 space-y-4">
                <div className="rounded-2xl border border-neutral-200 dark:border-[#1F2937] bg-neutral-50/50 p-5 dark:bg-neutral-950/50">
                  <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-4 pb-2 border-b border-neutral-200/60 dark:border-neutral-800">
                    Core Technologies
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {service.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 text-xs font-mono font-semibold text-neutral-700 dark:text-neutral-300 transition duration-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Consultation Card */}
                <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950/40 dark:to-neutral-950/80 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2 text-neutral-800 dark:text-neutral-200">
                      <MessageSquare className="w-4.5 h-4.5 text-neutral-400" />
                      <h3 className="text-sm font-semibold">Have a project?</h3>
                    </div>
                    <p className="text-xs text-neutral-500 leading-relaxed mb-4">
                      Let&apos;s discuss how to tailor this service to solve your business challenges.
                    </p>
                  </div>
                  <Link
                    href="/projects"
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 dark:bg-neutral-100 dark:hover:bg-neutral-200 text-white dark:text-neutral-900 text-xs font-semibold transition"
                  >
                    <span>Explore Projects</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Visual Process & System Architecture */}
            {(service.imageLight || service.imageDark) && (
              <div className="mt-4 mb-10 pt-8 border-t border-neutral-100 dark:border-neutral-800">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-neutral-400 mb-4">
                  Visual Process & System Architecture
                </h2>
                <div className="relative w-full aspect-square max-w-3xl mx-auto rounded-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-black flex items-center justify-center">
                  {service.imageLight && (
                    <Image
                      src={service.imageLight}
                      alt={`${service.title} Architecture Diagram`}
                      fill
                      className={`object-contain transition-transform duration-300 ${
                        service.imageDark ? "dark:hidden block" : "block"
                      }`}
                      priority
                    />
                  )}
                  {service.imageDark && (
                    <Image
                      src={service.imageDark}
                      alt={`${service.title} Architecture Diagram`}
                      fill
                      className="object-contain transition-transform duration-300 dark:block hidden"
                      priority
                    />
                  )}
                </div>
              </div>
            )}

            {/* Other Services Bottom Panel */}
            <div className="border-t border-neutral-100 dark:border-neutral-800 pt-8 sm:pt-10">
              <h2 className="text-sm font-bold font-mono uppercase tracking-wider text-neutral-500 mb-6">
                Other Areas of Expertise
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {otherServices.map((other) => {
                  const OtherIcon = iconMap[other.icon] || Code2;
                  return (
                    <Link key={other.id} href={`/services/${other.id}`}>
                      <div className="group rounded-2xl border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-white dark:bg-neutral-900/60 p-4 transition-all duration-200 h-full flex flex-col justify-between cursor-pointer">
                        <div>
                          <div 
                            className="w-8 h-8 rounded-lg flex items-center justify-center mb-3"
                            style={{ backgroundColor: `${other.color}15` }}
                          >
                            <OtherIcon className="w-4.5 h-4.5" style={{ color: other.color }} />
                          </div>
                          <h3 className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100 group-hover:text-emerald-500 transition-colors">
                            {other.title}
                          </h3>
                          <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2 leading-relaxed">
                            {other.description}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-[9px] font-mono font-bold text-neutral-400 group-hover:text-neutral-700 dark:group-hover:text-neutral-200 transition-colors mt-4">
                          <span>View service details</span>
                          <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </PageShell>
  );
}
