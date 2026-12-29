"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

export function QuoteBlock() {
  const [index, setIndex] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const quotes = siteConfig.quotes || [];
    if (quotes.length <= 1) return;

    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % quotes.length);
        setFade(true);
      }, 500); // Wait for fade-out to complete
    }, 8000); // Rotate every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const currentQuote = siteConfig.quotes?.[index] || {
    text: "Every bug has nine lives. 🐈",
    author: "Sakib Tamim",
  };

  return (
    <div className="w-full border-b border-neutral-100 dark:border-neutral-800 dark:bg-[#202023]">
      <div className="mx-auto w-full max-w-2xl lg:max-w-5xl p-4 sm:p-6">
        <div className="relative w-full overflow-hidden rounded-xl border border-neutral-200 bg-white px-9 pb-7 pt-8 dark:border-neutral-800 dark:bg-neutral-950">
          <span className="pointer-events-none absolute left-2 top-0 z-0 select-none font-extrabold leading-none tracking-[-2rem] text-[120px] text-neutral-200/30 dark:text-neutral-800/30">
            ,,
          </span>
          <div className={`transition-opacity duration-500 ${fade ? "opacity-100" : "opacity-0"}`}>
            <p className="relative z-10 mb-5 font-sans text-2xl font-bold italic tracking-wide text-neutral-800 dark:text-neutral-200">
              “{currentQuote.text}”
            </p>
            <p className="relative z-10 text-right text-[13px] tracking-wide text-neutral-500 not-italic dark:text-neutral-400">
              — {currentQuote.author}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}




