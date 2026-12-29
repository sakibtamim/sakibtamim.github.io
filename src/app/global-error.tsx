"use client";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ reset }: GlobalErrorProps) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#0b0d14] text-[#f0f3fb] font-sans">
        <div className="flex min-h-screen flex-col items-center justify-center px-4">
          <div className="w-full max-w-xl rounded-2xl border border-[#a5b4fc]/20 bg-[#111522] p-8 text-center shadow-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#fb7185]">
              Critical Error
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#f0f3fb]">
              System Error
            </h1>
            <p className="mt-3 text-sm text-[#939fb7]">
              A critical error occurred while loading the application.
            </p>
            <button
              type="button"
              onClick={() => reset()}
              className="mt-6 rounded-full bg-[#757eff] px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-[#9098ff] cursor-pointer"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}
