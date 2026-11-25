export type Stats = { users: number; ok: number; fail: number; searches: number; videos: number };
export const PLATFORMS = ["Instagram", "YouTube", "TikTok", "Facebook", "Snapchat", "Likee", "Pinterest"] as const;
const PATTERNS: Record<string, RegExp> = {
  Instagram: /instagram\.com|instagr\.am/, YouTube: /youtube\.com|youtu\.be/, TikTok: /tiktok\.com/, Facebook: /facebook\.com|fb\.watch/,
  Snapchat: /snapchat\.com/, Likee: /likee\.(video|com)|l\.likee/, Pinterest: /pinterest\.|pin\.it/,
};
export function detectPlatform(url: string): string | null {
  for (const p of PLATFORMS) if (PATTERNS[p]?.test(url.toLowerCase())) return p;
  return null;
}
const base: Stats = { users: 12480, ok: 58210, fail: 1342, searches: 21907, videos: 7630 };
export function getStats(): Stats {
  if (typeof window === "undefined") return base;
  try { return { ...base, ...JSON.parse(localStorage.getItem("stats") || "{}") }; } catch { return base; }
}
export function bump(k: keyof Stats) { const s = getStats(); s[k]++; localStorage.setItem("stats", JSON.stringify(s)); }
export function resetStats() { localStorage.removeItem("stats"); }
export function getToggles(): Record<string, boolean> {
  const d = Object.fromEntries(PLATFORMS.map((p) => [p, true]));
  if (typeof window === "undefined") return d;
  try { return { ...d, ...JSON.parse(localStorage.getItem("toggles") || "{}") }; } catch { return d; }
}
export function setToggles(t: Record<string, boolean>) { localStorage.setItem("toggles", JSON.stringify(t)); }
