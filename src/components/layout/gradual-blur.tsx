"use client";

export function GradualBlur() {
  return (
    <div 
      aria-hidden="true" 
      className="pointer-events-none fixed bottom-0 left-0 right-0 z-[1100] h-16 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-[#202023] dark:via-[#202023]/80 dark:to-transparent backdrop-blur-[2px]" 
    />
  );
}
