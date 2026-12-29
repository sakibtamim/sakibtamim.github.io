"use client";

import { ReactNode } from "react";
import { GoeyToaster, goeyToast } from "goey-toast";

export type ToastType = "success" | "error";

const playToastSound = (type: ToastType) => {
  if (typeof window === "undefined") return;

  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    const ctx = new AudioContextClass();
    
    if (type === "success") {
      // Soft, high double chime (C5 then E5)
      const now = ctx.currentTime;
      
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(523.25, now);
      gain1.gain.setValueAtTime(0.08, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.25);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(659.25, now + 0.08);
      gain2.gain.setValueAtTime(0.08, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.33);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.33);
    } else {
      // Gentle warning slide (F#3 down to D3)
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(185.00, now);
      osc.frequency.exponentialRampToValueAtTime(146.83, now + 0.22);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.3);
    }
  } catch (e) {
    console.warn("Web Audio toast sound failed to play:", e);
  }
};

export function useToast() {
  return {
    showToast: (text: string, type: ToastType = "success") => {
      playToastSound(type);
      if (type === "success") {
        goeyToast.success(text);
      } else {
        goeyToast.error(text);
      }
    }
  };
}

export function GooeyToastProvider({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <GoeyToaster position="bottom-right" />
    </>
  );
}
