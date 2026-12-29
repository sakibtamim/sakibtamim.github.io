"use client";

import { Code, MapPin, Mail, GraduationCap, Copy, Check, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { useToast } from "@/components/layout/gooey-toast";


// Synthesize a realistic mechanical clipboard copy sound (snappy double-click)
function playCopySound() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // First click tick (initial press)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(1200, now);
    osc1.frequency.exponentialRampToValueAtTime(300, now + 0.015);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.015);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + 0.015);

    // Second snappy click tick (clipboard confirmation, 20ms later)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(1600, now + 0.02);
    osc2.frequency.exponentialRampToValueAtTime(500, now + 0.035);
    gain2.gain.setValueAtTime(0.18, now + 0.02);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now + 0.02);
    osc2.stop(now + 0.035);
  } catch (e) {
    // Ignore audio context errors
  }
}

export function QuickInfo() {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    playCopySound();
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    showToast("Email address copied to clipboard!", "success");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full border-b font-mono tracking-tight dark:border-neutral-900 border-neutral-200">
      <div className="mx-auto border-x dark:border-neutral-900 border-neutral-200 p-3 sm:p-4 w-full max-w-2xl lg:max-w-5xl flex flex-col gap-1">
        {/* Role */}
        <div className="flex items-start justify-between px-3 py-2 rounded-lg hover:bg-neutral-100/80 dark:hover:bg-neutral-900/60 transition-colors group">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors shrink-0 mt-0.5">
              <Code className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-snug">
              {siteConfig.title}{" "}
              <span className="text-neutral-400 dark:text-neutral-500">at</span>
              <br />
              <a
                href={siteConfig.currentCompany.link}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-neutral-900 dark:text-neutral-100 hover:underline inline-flex items-center gap-0.5 mt-0.5"
              >
                @{siteConfig.currentCompany.name}
                <ArrowUpRight className="w-3 h-3 text-neutral-400 inline" />
              </a>
            </p>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-neutral-100/80 dark:hover:bg-neutral-900/60 transition-colors group">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors shrink-0">
              <MapPin className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 truncate">
              {siteConfig.location}
            </p>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-neutral-100/80 dark:hover:bg-neutral-900/60 transition-colors group">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors shrink-0">
              <Mail className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 truncate">
              {siteConfig.email}
            </p>
          </div>
          <button
            onClick={copyEmail}
            aria-label="Copy email"
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 transition-all duration-200 shrink-0 cursor-pointer ml-2 ${
              copied ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            }`}
          >
            {copied ? (
              <>
                <Check className="w-3 h-3 text-emerald-500" />
                <span className="text-emerald-500 font-medium text-[11px]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span className="text-[11px]">Copy</span>
              </>
            )}
          </button>
        </div>

        {/* Education */}
        <div className="flex items-center justify-between px-3 py-2 rounded-lg hover:bg-neutral-100/80 dark:hover:bg-neutral-900/60 transition-colors group">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-7 h-7 rounded bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-neutral-100 transition-colors shrink-0">
              <GraduationCap className="w-3.5 h-3.5" />
            </div>
            <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 truncate">
              {siteConfig.education}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}




