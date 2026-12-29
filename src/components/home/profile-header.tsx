"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { AnimatePresence, motion } from "framer-motion";
import Typewriter from "typewriter-effect";
import { siteConfig } from "@/config/site";
import { useToast } from "@/components/layout/gooey-toast";
import { getExperienceYears } from "@/lib/utils";

export function ProfileHeader() {
  const { showToast } = useToast();
  const [time, setTime] = useState<string>("");
  const [avatarSrc, setAvatarSrc] = useState<string>("/profile.png");
  const [isPhotoOpen, setIsPhotoOpen] = useState<boolean>(false);
  const [mounted, setMounted] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const avatarTriggerRef = useRef<HTMLDivElement>(null);

  const yearsExp = getExperienceYears(siteConfig.experiences);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Dhaka",
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const closePhotoModal = () => {
    setIsPhotoOpen(false);
    avatarTriggerRef.current?.focus();
  };

  useEffect(() => {
    if (!isPhotoOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePhotoModal();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [isPhotoOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    showToast("Email address copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative w-full overflow-hidden border-b border-[var(--border)]">
      {/* Dual radial ambient glows (indigo + cyan) */}
      <div
        aria-hidden="true"
        className="pdm-hero-glow pointer-events-none absolute inset-0"
      />

      <div className="site-container relative z-10 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Intro + CTAs + Highlights */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* Eyebrow pill */}
            <span
              className="mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--sky)]"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
              }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--ok)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--ok)]" />
              </span>
              SOFTWARE ENGINEER · DHAKA, BD
            </span>

            {/* Display H1 */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold leading-[1.08] tracking-tight text-[var(--ink)]">
              Hi, I&apos;m{" "}
              <span className="pdm-gradient-text">{siteConfig.name}</span>
            </h1>

            {/* Animated Mono Prompt Subtitle */}
            <div className="mt-4 flex items-center gap-2 font-mono text-sm sm:text-base font-medium text-[var(--sky)]">
              <span className="font-bold text-[var(--brand)] select-none">
                &gt;_
              </span>
              <span className="min-h-[1.5rem]">
                <Typewriter
                  options={{
                    strings: [
                      siteConfig.title,
                      "Next.js • React • TypeScript • Tailwind CSS",
                      "Clean UI Architecture & Core Web Vitals",
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 45,
                    deleteSpeed: 24,
                  }}
                />
              </span>
            </div>

            {/* Concise Bio */}
            <p className="mt-5 max-w-xl text-sm sm:text-base leading-relaxed text-[var(--ink-secondary)]">
              {siteConfig.about[0]}
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="#projects"
                className="pdm-btn-primary inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold"
              >
                <span>View Projects</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pdm-btn-ghost inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold"
              >
                <FileText className="h-4 w-4 text-[var(--sky)]" />
                <span>Resume PDF</span>
              </a>

              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="pdm-btn-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              >
                <FiGithub className="h-4 w-4" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="pdm-btn-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)]"
              >
                <FiLinkedin className="h-4 w-4 text-[#0A66C2]" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
              </a>
            </div>

            {/* Subtle emerald-check highlight pills derived from siteConfig */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[var(--ink-secondary)]">
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ok)]" />
                {yearsExp}+ yrs experience
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ok)]" />
                {siteConfig.currentCompany.name}
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface)",
                }}
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--ok)]" />
                B.Sc. CSE
              </span>
            </div>
          </div>

          {/* Right Column: Framed macOS-style Window Card */}
          <div className="lg:col-span-5">
            <div className="pdm-card overflow-hidden rounded-2xl">
              {/* macOS Titlebar */}
              <div
                className="flex items-center justify-between border-b px-4 py-3"
                style={{
                  borderColor: "var(--border)",
                  backgroundColor: "var(--surface-well)",
                }}
              >
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fb7185]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#fbbf24]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#34d399]" />
                  <span className="ml-2 font-mono text-[11px] text-[var(--ink-muted)]">
                    sakib@portfolio:~
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ok)]/30 bg-[var(--ok)]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ok)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--ok)]" />
                  Online
                </span>
              </div>

              {/* Card Body */}
              <div className="p-5 sm:p-6">
                {/* Profile Image + Clock */}
                <div className="flex items-center gap-4">
                  <div
                    ref={avatarTriggerRef}
                    onClick={() => setIsPhotoOpen(true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setIsPhotoOpen(true);
                      }
                    }}
                    title="Click to expand photo"
                    className="group relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface-well)]"
                  >
                    <div className="profile-sweep pointer-events-none absolute left-4 z-10 h-full w-2 bg-white/30 blur-md" />
                    <Image
                      src={avatarSrc}
                      alt={siteConfig.name}
                      width={96}
                      height={96}
                      priority
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      onError={() => setAvatarSrc("/avatar.jpg")}
                    />
                    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/40 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4 text-white" />
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-bold text-[var(--ink)] truncate">
                      {siteConfig.name}
                    </p>
                    <p className="font-mono text-xs text-[var(--ink-muted)] mt-0.5 truncate">
                      {siteConfig.status.collab}
                    </p>
                    <div
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] text-[var(--ink-secondary)]"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-well)",
                      }}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--sky)]" />
                      {time ? `${time} BDT` : "--:-- -- BDT"}
                    </div>
                  </div>
                </div>

                {/* Quick Info List */}
                <div
                  className="mt-5 space-y-2.5 border-t pt-4 font-mono text-xs"
                  style={{ borderColor: "var(--border)" }}
                >
                  <div className="flex items-center gap-3 text-[var(--ink-secondary)]">
                    <Building2 className="h-3.5 w-3.5 shrink-0 text-[var(--brand)]" />
                    <a
                      href={siteConfig.currentCompany.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 truncate hover:text-[var(--sky)] transition-colors"
                    >
                      <span className="truncate">
                        {siteConfig.currentCompany.name}
                      </span>
                      <ArrowUpRight className="h-3 w-3 shrink-0 opacity-70" />
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-[var(--ink-secondary)]">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-[var(--sky)]" />
                    <span className="truncate">{siteConfig.location}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[var(--ink-secondary)]">
                    <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[var(--violet)]" />
                    <span className="truncate">{siteConfig.education}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[var(--ink-secondary)]">
                    <div className="flex items-center gap-3 min-w-0">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[var(--ok)]" />
                      <span className="truncate">{siteConfig.email}</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[10px] font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--ink)] shrink-0 cursor-pointer"
                      style={{
                        borderColor: "var(--border)",
                        backgroundColor: "var(--surface-well)",
                      }}
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-[var(--ok)]" />
                          <span className="text-[var(--ok)]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Profile Photo */}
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
                role="dialog"
                aria-modal="true"
                aria-label={`${siteConfig.name}'s Profile Photo`}
                className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md cursor-zoom-out"
              >
                <motion.div
                  initial={{ opacity: 0, scale: 0.92, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  onClick={(e) => e.stopPropagation()}
                  className="relative w-full max-w-sm overflow-hidden rounded-2xl border shadow-2xl cursor-default"
                  style={{
                    borderColor: "var(--border-strong)",
                    backgroundColor: "var(--surface-card)",
                  }}
                >
                  <button
                    type="button"
                    onClick={closePhotoModal}
                    aria-label="Close photo preview"
                    className="absolute right-3 top-3 z-30 rounded-full bg-black/60 p-2 text-white backdrop-blur-md transition hover:bg-black/80 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>

                  <div className="relative aspect-square w-full bg-[var(--surface-well)]">
                    <Image
                      src={avatarSrc}
                      alt={siteConfig.name}
                      fill
                      className="object-cover"
                      priority
                      onError={() => setAvatarSrc("/avatar.jpg")}
                    />
                  </div>

                  <div
                    className="flex items-center justify-between border-t p-4"
                    style={{ borderColor: "var(--border)" }}
                  >
                    <div>
                      <h3 className="text-sm font-bold text-[var(--ink)]">
                        {siteConfig.name}
                      </h3>
                      <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                        {siteConfig.title}
                      </p>
                    </div>
                    <span className="rounded-full border border-[var(--ok)]/30 bg-[var(--ok)]/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ok)]">
                      Profile
                    </span>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}
