import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getExperienceYears(
  experiences: ReadonlyArray<{ period: string }>
): number {
  const starts = experiences
    .map((exp) => {
      const [start] = exp.period.split(/\s*[-–—]\s*/);
      const parsed = new Date(start);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    })
    .filter((d): d is Date => Boolean(d));

  const ends = experiences
    .map((exp) => {
      const [, end] = exp.period.split(/\s*[-–—]\s*/);
      if (!end || end.toLowerCase() === "present") return new Date();
      const parsed = new Date(end);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
    })
    .filter((d): d is Date => Boolean(d));

  if (!starts.length || !ends.length) return 0;
  const earliest = new Date(Math.min(...starts.map((d) => d.getTime())));
  const latest = new Date(Math.max(...ends.map((d) => d.getTime())));
  const months =
    (latest.getFullYear() - earliest.getFullYear()) * 12 +
    (latest.getMonth() - earliest.getMonth());
  return Math.max(1, Math.floor(months / 12));
}
