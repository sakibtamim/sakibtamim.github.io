"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="w-full border-b dark:border-neutral-900 border-neutral-200">
      <div className="max-w-2xl lg:max-w-5xl p-3 relative gap-3 flex justify-between items-center w-full mx-auto dark:border-neutral-900 border-neutral-200 border-x">
        {/* Bottom Corner Markers */}
        <div className="w-2 h-2 bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 -bottom-1 -left-1 absolute border" />
        <div className="w-2 h-2 bg-white dark:bg-black border-neutral-200 dark:border-neutral-800 -bottom-1 -right-1 absolute border" />

        {/* Text Content */}
        <div>
          <p className="text-xs font-mono text-neutral-900 dark:text-neutral-300">
            © {siteConfig.name}
          </p>
          <p className="text-xs font-mono text-neutral-900 dark:text-neutral-300">
            Built with Chai & ❤️
          </p>
        </div>

        {/* Animated Coder GIF */}
        <div className="h-14 w-14 cursor-grab select-none" draggable={false}>
          <Image
            src="/gifs/deskbreak-coder-idle.gif"
            alt="Coding GIF"
            width={56}
            height={56}
            className="-scale-x-100 pointer-events-none w-full h-full object-contain"
            unoptimized
            priority
          />
        </div>
      </div>
    </footer>
  );
}




