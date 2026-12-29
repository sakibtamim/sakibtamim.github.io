import { ReactNode } from "react";
import { SiteNavbar } from "@/components/layout/site-navbar";
import { Footer } from "@/components/layout/footer";

interface PageShellProps {
  children: ReactNode;
  showFooter?: boolean;
}

export function PageShell({ children, showFooter = true }: PageShellProps) {
  return (
    <div className="relative flex min-h-screen flex-col bg-[var(--bg)] text-[var(--ink)] font-sans">
      {/* Subtle fixed 1px architectural grid overlay */}
      <div
        aria-hidden="true"
        className="pdm-grid-bg pointer-events-none fixed inset-0 z-0 opacity-100"
      />

      <SiteNavbar />

      <div className="relative z-10 flex-1 w-full">{children}</div>

      {showFooter && (
        <div className="relative z-10 w-full">
          <Footer />
        </div>
      )}
    </div>
  );
}
