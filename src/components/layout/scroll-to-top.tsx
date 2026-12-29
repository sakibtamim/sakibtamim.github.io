"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.scrollY > 360);
    };

    window.addEventListener("scroll", toggleVisibility, { passive: true });
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className="fixed bottom-5 right-5 z-40 flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur-md text-[var(--ink-secondary)] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--sky)] hover:text-[var(--sky)] cursor-pointer"
      style={{
        backgroundColor: "var(--header-bg)",
        borderColor: "var(--border-strong)",
      }}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
