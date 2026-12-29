import { siteConfig } from "@/config/site";
import { getExperienceYears } from "@/lib/utils";

export function StatsStrip() {
  const yearsExp = getExperienceYears(siteConfig.experiences);
  const visibleServices = siteConfig.services.filter(
    (service) => service.id !== "full-stack-development"
  );

  const stats = [
    {
      value: `${yearsExp}+`,
      label: "Years Experience",
      accent: "var(--brand)",
    },
    {
      value: String(siteConfig.projects.length),
      label: "Projects Shipped",
      accent: "var(--sky)",
    },
    {
      value: String(visibleServices.length),
      label: "Core Services",
      accent: "var(--violet)",
    },
    {
      value: "B.Sc. CSE",
      label: "Computer Science",
      accent: "var(--ok)",
    },
  ];

  return (
    <section
      aria-label="Key highlights"
      className="w-full border-b"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="site-container py-6 sm:py-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="pdm-card flex flex-col items-start justify-center rounded-xl px-5 py-4"
            >
              <span
                className="font-mono text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: stat.accent }}
              >
                {stat.value}
              </span>
              <span className="mt-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--ink-muted)]">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
