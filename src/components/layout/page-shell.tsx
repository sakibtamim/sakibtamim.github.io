import { ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  tagline?: string;
}

export function PageShell({ children, tagline }: PageShellProps) {
  return (
    <div className="flex flex-col min-h-screen items-center justify-center font-sans bg-white dark:bg-[#202023] text-neutral-900 dark:text-neutral-100 selection:bg-blue-500 selection:text-white">
      {/* Top Dotted Banner Area */}
      <div className="w-full border-y z-0 items-center justify-center flex border-neutral-200 dark:border-neutral-900">
        <div className="max-w-2xl lg:max-w-5xl w-full relative mx-auto border-x border-neutral-200 dark:border-neutral-900">
          {/* Top Corner Markers */}
          <div className="w-2 h-2 bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 -top-1 -left-1 absolute border" />
          <div className="w-2 h-2 bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 -top-1 -right-1 absolute border" />

          <div className="dotted-background w-full h-[12.5rem] flex items-center justify-center p-12">
            {tagline && (
              <p className="font-mono dark:bg-[#202023] bg-white text-center text-xs px-3.5 py-1.5 rounded border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200">
                {tagline.includes(".") ? (
                  tagline.split(".").filter(Boolean).map((part, i, arr) => (
                    <span key={i}>
                      {part.trim()}.
                      {i < arr.length - 1 && <br />}
                    </span>
                  ))
                ) : (
                  tagline
                )}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area (Sections span full width with inner max-w-2xl lg:max-w-5xl border-x) */}
      <div className="w-full relative font-mono tracking-tight flex flex-col items-center">
        {children}
      </div>

      {/* Bottom Dotted Area */}
      <div className="w-full flex items-center justify-center border-neutral-200 dark:border-neutral-900">
        <div className="max-w-2xl lg:max-w-5xl w-full relative mx-auto border-x border-neutral-200 dark:border-neutral-900">
          <div className="dotted-background w-full h-[12.5rem]" />
          <div className="w-2 h-2 bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 -bottom-1 -left-1 absolute border" />
          <div className="w-2 h-2 bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 -bottom-1 -right-1 absolute border" />
        </div>
      </div>
    </div>
  );
}




