import { Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Testimonials() {
  if (!siteConfig.testimonials || siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <section
      className="w-full border-t py-16 sm:py-20"
      style={{
        borderColor: "var(--border)",
        backgroundColor: "var(--bg-subtle)",
      }}
    >
      <div className="site-container">
        <div className="mb-8">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--sky)]">
            {"// Endorsements"}
          </span>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--ink)]">
            What Colleagues Say
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {siteConfig.testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="pdm-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-7"
            >
              <div>
                <Quote className="mb-4 h-6 w-6 text-[var(--brand)] opacity-80" />
                <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <footer
                className="mt-6 border-t pt-4"
                style={{ borderColor: "var(--border)" }}
              >
                <p className="font-display text-sm font-bold text-[var(--ink)]">
                  {item.author}
                </p>
                <p className="font-mono text-[11px] text-[var(--sky)]">
                  {item.role}
                </p>
                {"company" in item && item.company && (
                  <p className="font-mono text-[11px] text-[var(--ink-muted)] mt-0.5">
                    {item.company}
                  </p>
                )}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
