import type { RankingEntry } from "@/lib/data/types";

/**
 * The short answer at the top of a month ranking: how many destinations clear
 * the criteria, which one leads on each continent, and the temperature and
 * wet-day spread of the highest-rated. Every figure is read from the published
 * ranking; nothing here scores, filters or re-orders it.
 */
export const SUMMARY_TOP = 10;

export interface MonthSummary {
  count: number;
  /** The highest-rated entry per continent, strongest continent first. */
  leaders: Array<{continent: string; entry: RankingEntry}>;
  /** Spread across the first SUMMARY_TOP entries; null when the ranking is empty. */
  top: {size: number; tempMinC: number; tempMaxC: number; wetMinPct: number; wetMaxPct: number} | null;
}

export function monthSummary(entries: Array<RankingEntry & {continent: string}>): MonthSummary {
  const leaders = new Map<string, RankingEntry>();
  for (const entry of entries) {
    if (!entry.continent) continue;
    const current = leaders.get(entry.continent);
    if (!current || entry.score > current.score) leaders.set(entry.continent, entry);
  }
  const top = entries.slice(0, SUMMARY_TOP);
  return {
    count: entries.length,
    leaders: [...leaders].map(([continent, entry]) => ({continent, entry}))
      .sort((a, b) => b.entry.score - a.entry.score || a.continent.localeCompare(b.continent)),
    top: top.length ? {
      size: top.length,
      tempMinC: Math.min(...top.map((entry) => entry.tempC)),
      tempMaxC: Math.max(...top.map((entry) => entry.tempC)),
      wetMinPct: Math.round(Math.min(...top.map((entry) => entry.wet)) * 100),
      wetMaxPct: Math.round(Math.max(...top.map((entry) => entry.wet)) * 100),
    } : null,
  };
}
