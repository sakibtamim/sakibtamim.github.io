"use client";
// agyis: allow-shrink — simplified 3D tilt wrapper into clean PDM-style glass cards

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Cloud,
  Code2,
  DatabaseZap,
  Gauge,
  Layers3,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/config/site";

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

export function ServicesOverview() {
  const visibleServices = siteConfig.services.filter(
    (service) => service.id !== "full-stack-development"
  );

  return (
    <section id="services" className="w-full py-16 sm:py-20">
      <div className="site-container">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
            {"// Capabilities"}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
            Services &amp; Expertise
          </h2>
          <p className="mt-2 max-w-xl text-sm text-[var(--ink-muted)]">
            End-to-end frontend engineering, UI/UX implementation, performance
            optimization, API integration, and deployment workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleServices.map((service) => {
            const IconComponent = iconMap[service.icon] || Code2;

            return (
              <Link
                key={service.id}
                href={`/services/${service.id}`}
                className="pdm-card group flex h-full flex-col overflow-hidden rounded-2xl hover:-translate-y-1"
              >
                {(service.imageLight || service.imageDark) && (
                  <div
                    className="relative aspect-[16/9] w-full overflow-hidden border-b bg-[var(--surface-well)]"
                    style={{ borderColor: "var(--border)" }}
                  >
                    {service.imageLight && (
                      <Image
                        src={service.imageLight}
                        alt={service.title}
                        fill
                        className={`object-cover transition-transform duration-500 group-hover:scale-105 ${
                          service.imageDark ? "block dark:hidden" : "block"
                        }`}
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    )}
                    {service.imageDark && (
                      <Image
                        src={service.imageDark}
                        alt={service.title}
                        fill
                        className="hidden object-cover transition-transform duration-500 group-hover:scale-105 dark:block"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-well)",
                      }}
                    >
                      <IconComponent
                        className="h-4 w-4"
                        style={{ color: service.darkColor || service.color }}
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--sky)] truncate">
                        {service.title}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                        {service.footerLabel}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)] line-clamp-3">
                    {service.description}
                  </p>

                  <div
                    className="mt-auto flex items-center justify-between border-t pt-4 mt-5 font-mono text-xs"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <span className="text-[10px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                      {service.technologies.slice(0, 2).join(" · ")}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--sky)] transition-transform group-hover:translate-x-0.5">
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
