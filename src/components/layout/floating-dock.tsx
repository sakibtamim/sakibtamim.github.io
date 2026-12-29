"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { FolderKanban, Moon, Sun, FileText } from "lucide-react";
import { siteConfig } from "@/config/site";

// Web Audio API Synthesized Mechanical Click Sound
function playClickSound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(900, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.025);

    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.025);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.025);
  } catch (e) {
    // Ignore audio context errors
  }
}

// Web Audio API Synthesized Theme Toggle Sound (Distinct dual-tone chime)
function playThemeToggleSound(isCurrentlyDark: boolean) {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    if (isCurrentlyDark) {
      // Switching to Light Mode -> Bright ascending chime
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(520, now);
      osc1.frequency.exponentialRampToValueAtTime(1100, now + 0.06);
      osc2.frequency.setValueAtTime(780, now);
      osc2.frequency.exponentialRampToValueAtTime(1650, now + 0.06);
    } else {
      // Switching to Dark Mode -> Warm, deep descending tone
      osc1.type = "sine";
      osc2.type = "triangle";
      osc1.frequency.setValueAtTime(950, now);
      osc1.frequency.exponentialRampToValueAtTime(420, now + 0.06);
      osc2.frequency.setValueAtTime(630, now);
      osc2.frequency.exponentialRampToValueAtTime(280, now + 0.06);
    }

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.06);
    osc2.stop(now + 0.06);
  } catch (e) {
    // Ignore audio context errors
  }
}

export function FloatingDock() {
  const pathname = usePathname();
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [avatarSrc, setAvatarSrc] = useState<string>("/profile.png");

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleThemeToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    const currentTheme = resolvedTheme || theme;
    const isDark = currentTheme === "dark";
    playThemeToggleSound(isDark);
    const nextTheme = isDark ? "light" : "dark";

    if (
      typeof document === "undefined" ||
      !("startViewTransition" in document) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setTheme(nextTheme);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = (
      document as unknown as {
        startViewTransition: (cb: () => void) => { ready: Promise<void> };
      }
    ).startViewTransition(() => {
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      const clipPath = [
        `circle(0px at ${x}px ${y}px)`,
        `circle(${endRadius}px at ${x}px ${y}px)`,
      ];

      document.documentElement.animate(
        {
          clipPath,
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  const navItems = [
    { href: "/projects", label: "Projects", icon: FolderKanban },
  ];

  return (
    <nav className="fixed bottom-5 z-[500000] flex items-center gap-1.5 rounded-full border border-neutral-200/80 dark:border-neutral-800/80 bg-white/70 dark:bg-neutral-900/75 backdrop-blur-xl px-3.5 py-2 shadow-[0_12px_36px_rgba(0,0,0,0.12)] dark:shadow-[0_12px_36px_rgba(0,0,0,0.4)] transition-all duration-300 left-1/2 -translate-x-1/2">
      {/* Home / Avatar Pill */}
      <Link href="/" aria-label="Home" onClick={playClickSound}>
        <motion.div
          whileHover={{ scale: 1.15, y: -2 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="mr-1 relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-neutral-200 dark:border-neutral-700 bg-neutral-100 dark:bg-neutral-800 shadow-sm transition-colors cursor-pointer"
        >
          <Image
            src={avatarSrc}
            alt={siteConfig.name}
            width={36}
            height={36}
            className="object-cover w-full h-full"
            onError={() => setAvatarSrc("/avatar.jpg")}
          />
        </motion.div>
      </Link>

      <div className="mx-1 h-5 w-px bg-neutral-200 dark:bg-neutral-800" />

      {/* Navigation Items with Floating Tooltips & Click Sound */}
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={playClickSound}
            aria-label={item.label}
          >
            <motion.div
              whileHover={{ scale: 1.1, y: -2 }}
              whileTap={{ scale: 0.92 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className={`group relative flex cursor-pointer select-none items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "text-neutral-900 dark:text-neutral-100 bg-neutral-100 dark:bg-neutral-800 shadow-sm"
                  : "text-neutral-500 hover:bg-neutral-100/80 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100"
              }`}
            >
              {/* Tooltip Badge */}
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 translate-y-2 scale-75 rounded-full bg-neutral-900 dark:bg-neutral-100 px-3 py-1 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 pointer-events-none shadow-md">
                <p className="text-[11px] font-mono font-semibold text-white dark:text-neutral-900">
                  {item.label}
                </p>
              </div>

              <Icon className="w-4 h-4" />
            </motion.div>
          </Link>
        );
      })}

      {/* Resume Direct Shortcut */}
      <a
        href={siteConfig.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={playClickSound}
        aria-label="Resume / CV"
      >
        <motion.div
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
          className="group relative flex cursor-pointer select-none items-center gap-1.5 rounded-full px-3 py-2 text-sm font-medium transition-all duration-200 text-neutral-500 hover:bg-neutral-100/80 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100"
        >
          {/* Tooltip Badge */}
          <div className="absolute -top-9 left-1/2 -translate-x-1/2 translate-y-2 scale-75 rounded-full bg-neutral-900 dark:bg-neutral-100 px-3 py-1 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 pointer-events-none shadow-md">
            <p className="text-[11px] font-mono font-semibold text-white dark:text-neutral-900">
              Resume
            </p>
          </div>

          <FileText className="w-4 h-4" />
        </motion.div>
      </a>

      <div className="mx-1 h-5 w-px bg-neutral-200 dark:bg-neutral-800" />

      {/* Theme Toggle with Click Sound and Smooth Circle Reveal Transition */}
      <motion.button
        whileHover={{ scale: 1.15, y: -2 }}
        whileTap={{ scale: 0.9 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
        onClick={handleThemeToggle}
        aria-label="Toggle theme"
        className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100/80 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800/60 dark:hover:text-neutral-100 transition-colors cursor-pointer"
      >
        {mounted && ((resolvedTheme || theme) === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />)}
        {!mounted && <div className="w-4 h-4" />}
      </motion.button>
    </nav>
  );
}