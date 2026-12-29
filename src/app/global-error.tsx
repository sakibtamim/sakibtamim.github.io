"use client";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({
  error,
  reset,
}: GlobalErrorProps) {
  return (
    <html>
      <body className="bg-white dark:bg-[#202023]">
        <div className="flex min-h-screen flex-col items-center justify-center px-4">
          <div className="w-full max-w-2xl lg:max-w-5xl rounded-2xl border border-neutral-200 bg-neutral-50/70 p-8 text-center dark:border-neutral-800 dark:bg-neutral-900/50">
            <div className="mb-6">
              <p className="font-mono text-sm tracking-widest text-neutral-500 uppercase">
                Critical Error
              </p>
              <h1 className="mt-4 text-5xl font-bold text-neutral-900 dark:text-neutral-100">
                System Error
              </h1>
            </div>

            <p className="mb-8 text-neutral-600 dark:text-neutral-300">
              A critical error occurred. Please refresh the page or contact support.
            </p>

            <button
              onClick={() => reset()}
              className="rounded-xl bg-neutral-900 px-6 py-3 font-semibold text-white transition hover:opacity-90 dark:bg-neutral-100 dark:text-neutral-900"
            >
              Refresh Page
            </button>
          </div>
        </div>
      </body>
    </html>
  );
}




