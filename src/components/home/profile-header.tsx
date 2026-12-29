"use client";

import { useEffect, useState, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { FileText, X, Maximize2 } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import Typewriter from "typewriter-effect";
import { siteConfig } from "@/config/site";

export function ProfileHeader() {
  const [time, setTime] = useState<string>("");
  const [avatarSrc, setAvatarSrc] = useState<string>("/profile.png");
  const [isPhotoOpen, setIsPhotoOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const avatarTriggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const closePhotoModal = () => {
    setIsPhotoOpen(false);
    avatarTriggerRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhotoModal();
    };
    if (isPhotoOpen) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isPhotoOpen]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Dhaka",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      setTime(now.toLocaleTimeString("en-US", options));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full border-b border-neutral-200 dark:border-neutral-900">
      <div className="mx-auto border-x border-neutral-200 dark:border-neutral-900 w-full max-w-2xl lg:max-w-5xl px-2 sm:px-3 py-3 sm:py-4 relative flex justify-center">
        <div className="bg-white z-10 rounded-xl border -mt-8 sm:-mt-10 dark:bg-[#202023] border-neutral-200 dark:border-neutral-800 p-4 sm:p-5 w-full">
          <div className="flex flex-wrap sm:flex-nowrap items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              {/* Avatar with Light Sweep Animation & Click-to-Expand Lightbox */}
              <div className="relative shrink-0">
                <div
                  ref={avatarTriggerRef}
                  onClick={() => setIsPhotoOpen(true)}
                  className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 rounded-[14px] bg-zinc-100 dark:bg-zinc-800 relative border border-zinc-200 dark:border-neutral-700 overflow-hidden cursor-pointer group"
                  title="Click to view photo"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setIsPhotoOpen(true);
                  }}
                >
                  <div className="bg-white absolute h-full blur-lg w-2 profile-sweep left-4 pointer-events-none z-10" />
                  <Image
                    src={avatarSrc}
                    alt={siteConfig.name}
                    width={112}
                    height={112}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                    onError={() => setAvatarSrc("/avatar.jpg")}
                  />
                  {/* Subtle expand icon badge on hover */}
                  <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center pointer-events-none z-20">
                    <Maximize2 className="w-5 h-5 text-white drop-shadow-md" />
                  </div>
                </div>
                {/* Green Online Dot */}
                <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-white dark:border-black pointer-events-none" />
              </div>

              <div>
                {/* Shimmer Glossy Text */}
                <span className="inline-block text-[11px] uppercase tracking-[0.08em] font-semibold mb-0.5 text-shimmer-glossy">
                  ✨ Hola, I&apos;m
                </span>
                <h1 className="text-2xl sm:text-3xl font-display font-semibold dark:text-neutral-300 text-zinc-900 tracking-tight mb-0.5">
                  {siteConfig.name}
                </h1>
                <div className="text-[12px] sm:text-[13px] font-mono text-emerald-600 dark:text-emerald-400 flex items-center gap-1 font-medium">
                  <span className="text-emerald-500/80 font-bold select-none">&gt;_</span>
                  <Typewriter
                    options={{
                      strings: [
                        siteConfig.title,
                        "Building High-Performance Web Apps",
                        "React • Next.js • NestJS • Python",
                        "Full-Stack & Systems Specialist",
                      ],
                      autoStart: true,
                      loop: true,
                      delay: 45,
                      deleteSpeed: 25,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Live BDT Clock Pill */}
            <div className="flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] bg-zinc-50 dark:bg-neutral-900/60 border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-300 px-3 py-1 rounded-full shrink-0 shadow-sm backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span>{time ? `${time} BDT` : "--:-- -- BDT"}</span>
            </div>
          </div>

          {/* CTA Buttons Row */}
          <div className="flex flex-wrap gap-2 mt-3.5">
            {/* Authoritative Single Resume Access */}
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-grow sm:flex-grow-0"
            >
              <button className="w-full px-4 flex items-center justify-center gap-1.5 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 text-neutral-800 border border-neutral-200 text-[12px] font-medium py-2 rounded-[10px] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition cursor-pointer">
                <FileText className="w-3.5 h-3.5 text-emerald-500" />
                Resume
              </button>
            </a>

            {/* Social Icon Buttons */}
            <div className="flex gap-2 flex-grow sm:flex-grow-0">
              <a href={siteConfig.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <button className="dark:bg-neutral-900 dark:border-neutral-800 flex px-3 items-center justify-center bg-white border border-zinc-200 text-zinc-600 dark:text-zinc-300 text-[12px] font-medium py-2 rounded-[10px] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition cursor-pointer">
                  <FiLinkedin className="w-4 h-4 text-[#0A66C2]" />
                </button>
              </a>
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                <button className="dark:bg-neutral-900 dark:border-neutral-800 flex px-3 items-center justify-center bg-white border border-zinc-200 text-zinc-600 dark:text-zinc-300 text-[12px] font-medium py-2 rounded-[10px] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition cursor-pointer">
                  <FiGithub className="w-4 h-4" />
                </button>
              </a>
            </div>
          </div>

          {/* Status Bar */}
          <div className="mt-2.5 bg-zinc-100 dark:bg-neutral-900 rounded-[10px] px-3 py-2 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[11px] dark:text-neutral-300 text-zinc-600 font-mono">
                {siteConfig.status.building}
              </span>
            </div>
            <span className="text-[11px] text-zinc-400 font-mono">{siteConfig.status.collab}</span>
          </div>
        </div>
      </div>

      {/* Lightbox / Modal for Profile Avatar rendered into Portal */}
      {mounted &&
        createPortal(
          <AnimatePresence>
            {isPhotoOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={closePhotoModal}
                onWheel={(e) => e.stopPropagation()}
                onTouchMove={(e) => e.preventDefault()}
                role="dialog"
                aria-modal="true"
                aria-label={`${siteConfig.name}'s Profile Photo`}
                className="fixed inset-0 z-[10000000] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md cursor-zoom-out"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.88, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.88, y: 15 }}
                  transition={{ type: "spring", stiffness: 350, damping: 25 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-sm sm:max-w-md w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl overflow-hidden shadow-2xl cursor-default"
                >
                  {/* Close Button */}
                  <button
                    onClick={closePhotoModal}
                    aria-label="Close photo preview"
                    className="absolute top-3 right-3 z-30 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>

                  {/* Large Avatar Image */}
                  <div className="relative w-full aspect-square bg-neutral-950 flex items-center justify-center overflow-hidden">
                    <Image
                      src={avatarSrc}
                      alt={siteConfig.name}
                      fill
                      className="object-cover"
                      priority
                      onError={() => setAvatarSrc("/avatar.jpg")}
                    />
                  </div>

                  {/* Caption Header */}
                  <div className="p-4 flex items-center justify-between border-t border-neutral-200 dark:border-neutral-800 bg-neutral-50/80 dark:bg-neutral-900/80">
                    <div>
                      <h3 className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">
                        {siteConfig.name}
                      </h3>
                      <p className="text-xs text-neutral-500 font-mono">
                        {siteConfig.title}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/40">
                      Profile Photo
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}




