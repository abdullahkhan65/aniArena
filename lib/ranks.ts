export const RANKS = {
  GENIN:  { label: "Genin",  min: 0,     color: "#6b7280", emoji: "🌱" },
  CHUNIN: { label: "Chunin", min: 100,   color: "#22c55e", emoji: "⚡" },
  JONIN:  { label: "Jonin",  min: 500,   color: "#06b6d4", emoji: "🌊" },
  ANBU:   { label: "Anbu",   min: 1500,  color: "#a855f7", emoji: "🌙" },
  KAGE:   { label: "Kage",   min: 5000,  color: "#f59e0b", emoji: "👑" },
  SAGE:   { label: "Sage",   min: 15000, color: "#ef4444", emoji: "🔥" },
} as const;

export type RankKey = keyof typeof RANKS;

export function getRankFromPoints(points: number): RankKey {
  const entries = Object.entries(RANKS) as [RankKey, (typeof RANKS)[RankKey]][];
  let current: RankKey = "GENIN";
  for (const [key, data] of entries) {
    if (points >= data.min) current = key;
  }
  return current;
}

export function getNextRank(rank: RankKey): { rank: RankKey; pointsNeeded: number } | null {
  const keys = Object.keys(RANKS) as RankKey[];
  const idx = keys.indexOf(rank);
  if (idx === keys.length - 1) return null;
  const next = keys[idx + 1];
  return { rank: next, pointsNeeded: RANKS[next].min };
}
