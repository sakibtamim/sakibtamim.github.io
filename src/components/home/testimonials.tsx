import { siteConfig } from "@/config/site";

export function Testimonials() {
  if (!siteConfig.testimonials || siteConfig.testimonials.length === 0) {
    return null;
  }

  return (
    <div className="border w-full border-b border-neutral-100 dark:border-neutral-800 dark:bg-[#202023]">
      <div className="mx-auto border-b py-1 px-4 relative w-full max-w-2xl lg:max-w-5xl border-neutral-200 dark:border-neutral-900 border-r border-l">
        <p className="text-3xl text-neutral-900 dark:text-neutral-100 font-semibold tracking-tight">
          Endorsements
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-2xl lg:max-w-5xl border-x border-neutral-200 p-4 sm:p-6 dark:border-neutral-900 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {siteConfig.testimonials.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/30 flex flex-col justify-between"
          >
            <p className="text-xs text-neutral-600 dark:text-neutral-300 italic leading-relaxed mb-4">
              &ldquo;{item.quote}&rdquo;
            </p>
            <div className="border-t border-neutral-100 dark:border-neutral-800/80 pt-2.5">
              <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                {item.author}
              </h3>
              <p className="text-[11px] font-mono text-neutral-500 leading-normal">
                {item.role}
              </p>
              {"company" in item && item.company && (
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 leading-normal">
                  {item.company}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}




