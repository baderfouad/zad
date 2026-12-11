import type { DayRecord, Dish, Leftover } from './types';

/** One meal is 0.45 kg. Use only for "≈ meals" labels. */
export const MEAL_KG = 0.45;

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);
const mean = (xs: number[]) => (xs.length ? sum(xs) / xs.length : 0);

/** Cost per kg weighted by how much of each dish a guest eats. */
export function weightedCostPerKg(dishes: Dish[]): number {
  const g = sum(dishes.map((d) => d.gramsPerGuest));
  return g ? sum(dishes.map((d) => d.gramsPerGuest * d.costPerKg)) / g : 0;
}

/** Waste share for a set of days: total wasted ÷ total prepared. */
export const wasteRate = (days: DayRecord[]) => {
  const p = sum(days.map((d) => d.preparedKg));
  return p ? sum(days.map((d) => d.wastedKg)) / p : 0;
};

export interface Savings {
  daysWithZad: number;
  daysBefore: number;
  avgWasteBeforeKg: number;
  avgWasteWithKg: number;
  savedKg: number;      // waste avoided since Zad started
  savedQar: number;
  savedMeals: number;
  rateBefore: number;
  rateWith: number;
  avgPreparedBeforeKg: number;
  avgPreparedWithKg: number;
  zadStart: string | null;
}

/** Waste avoided since Zad started = Σ over Zad days of (average daily waste before Zad − that day's waste). */
export function savings(history: DayRecord[], dishes: Dish[]): Savings {
  const before = history.filter((h) => h.period === 'Before Zad');
  const withZ = history.filter((h) => h.period === 'With Zad');
  const avgB = mean(before.map((h) => h.wastedKg));
  const savedKg = before.length ? sum(withZ.map((h) => avgB - h.wastedKg)) : 0;
  return {
    daysWithZad: withZ.length,
    daysBefore: before.length,
    avgWasteBeforeKg: avgB,
    avgWasteWithKg: mean(withZ.map((h) => h.wastedKg)),
    savedKg,
    savedQar: savedKg * weightedCostPerKg(dishes),
    savedMeals: savedKg / MEAL_KG,
    rateBefore: wasteRate(before),
    rateWith: wasteRate(withZ),
    avgPreparedBeforeKg: mean(before.map((h) => h.preparedKg)),
    avgPreparedWithKg: mean(withZ.map((h) => h.preparedKg)),
    zadStart: withZ[0]?.date ?? null,
  };
}

/** Accuracy of the forecasts Zad logged in history.csv (guests_forecast vs guests_actual). */
export function loggedAccuracy(history: DayRecord[], lastN = 14) {
  const days = history.filter((h) => h.guestsForecast !== null && h.guestsActual > 0).slice(-lastN);
  const mape = mean(days.map((h) => Math.abs(h.guestsForecast! - h.guestsActual) / h.guestsActual));
  return { days, mape, accuracy: days.length ? 1 - mape : 0 };
}

export interface Funnel { cooked: number; eaten: number; leftover: number; donated: number; thrown: number }

/** Where the food went over a set of days. `donatedShare` is 0–1 (from settings.csv). */
export function funnel(days: DayRecord[], donatedShare: number): Funnel {
  const cooked = sum(days.map((d) => d.preparedKg));
  const leftover = sum(days.map((d) => d.wastedKg));
  const donated = leftover * donatedShare;
  return { cooked, eaten: cooked - leftover, leftover, donated, thrown: leftover - donated };
}

/** Split total waste by source, normalising the shares from settings.csv so they always add to 100%. */
export function wasteSources(totalKg: number, shares: { key: string; pct: number }[]) {
  const t = sum(shares.map((s) => Math.max(0, s.pct)));
  return shares.map((s) => ({ key: s.key, share: t ? Math.max(0, s.pct) / t : 0, kg: t ? (totalKg * Math.max(0, s.pct)) / t : 0 }));
}

export interface LeftoverEntry { dishId: string; leftKg: number; heldSafely: boolean }

/** Today's leftovers for a venue: the rows on the latest date in leftovers.csv. */
export function latestLeftovers(rows: Leftover[], venueId: string, dishes: Dish[]): { date: string | null; entries: LeftoverEntry[] } {
  const mine = rows.filter((r) => r.venueId === venueId);
  const date = mine.reduce<string | null>((a, r) => (a === null || r.date > a ? r.date : a), null);
  const entries = dishes.map((d) => {
    const r = mine.find((x) => x.date === date && x.dishId === d.id);
    return { dishId: d.id, leftKg: r?.leftKg ?? 0, heldSafely: r?.heldSafely ?? false };
  });
  return { date, entries };
}

export function leftoverTotals(entries: LeftoverEntry[]) {
  const total = sum(entries.map((e) => e.leftKg));
  const safe = sum(entries.filter((e) => e.heldSafely).map((e) => e.leftKg));
  return { total, safe, meals: safe / MEAL_KG };
}

/** Straight-line distance in km (haversine). */
export function distanceKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const R = 6371, rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad, dLon = (b.lon - a.lon) * rad;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Locations sorted nearest first, each with its distance from `from`. */
export function byDistance<T extends { lat: number; lon: number }>(from: { lat: number; lon: number }, places: T[]) {
  return places.map((p) => ({ place: p, km: distanceKm(from, p) })).sort((a, b) => a.km - b.km);
}

export interface PeriodStats { days: number; wasteKg: number; preparedKg: number; rate: number; guests: number; perGuestKg: number; wasteQar: number }
export interface Perf {
  before: PeriodStats;
  with: PeriodStats;
  change: { wasteKg: number; preparedKg: number; rate: number; perGuestKg: number; wasteQar: number }; // relative change, -0.69 = 69% less
  costPerKg: number;
  savedKg: number;
  savedQar: number;
  daily: { date: string; before: boolean; wasteKg: number; preparedKg: number; wasteQar: number; errPct: number | null }[];
  accuracy: number;          // 1 − MAPE of logged forecasts
  within5: number;           // forecast days within ±5% of actual
  forecastDays: number;
  donatedKg: number;
  thrownKg: number;
  donatedMeals: number;
}

function stats(days: DayRecord[], costPerKg: number): PeriodStats {
  const n = days.length || 1;
  const w = sum(days.map((d) => d.wastedKg)), p = sum(days.map((d) => d.preparedKg)), g = sum(days.map((d) => d.guestsActual));
  return { days: days.length, wasteKg: w / n, preparedKg: p / n, rate: p ? w / p : 0, guests: g / n, perGuestKg: g ? p / g : 0, wasteQar: (w / n) * costPerKg };
}
const rel = (a: number, b: number) => (a ? (b - a) / a : 0);

/** Everything the before/after dashboard shows, computed from history.csv. `donatedShare` is 0–1. */
export function perfSummary(history: DayRecord[], dishes: Dish[], donatedShare: number): Perf {
  const cost = weightedCostPerKg(dishes);
  const before = stats(history.filter((h) => h.period === 'Before Zad'), cost);
  const withZ = history.filter((h) => h.period === 'With Zad');
  const after = stats(withZ, cost);
  const s = savings(history, dishes);
  const fc = withZ.filter((h) => h.guestsForecast !== null && h.guestsActual > 0);
  const errs = fc.map((h) => Math.abs(h.guestsForecast! - h.guestsActual) / h.guestsActual);
  const wasted = sum(withZ.map((h) => h.wastedKg));
  return {
    before, with: after,
    change: {
      wasteKg: rel(before.wasteKg, after.wasteKg), preparedKg: rel(before.preparedKg, after.preparedKg),
      rate: rel(before.rate, after.rate), perGuestKg: rel(before.perGuestKg, after.perGuestKg), wasteQar: rel(before.wasteQar, after.wasteQar),
    },
    costPerKg: cost,
    savedKg: s.savedKg,
    savedQar: s.savedQar,
    daily: history.slice(-28).map((h) => ({
      date: h.date, before: h.period === 'Before Zad', wasteKg: h.wastedKg, preparedKg: h.preparedKg, wasteQar: h.wastedKg * cost,
      errPct: h.guestsForecast !== null && h.guestsActual > 0 ? (h.guestsForecast - h.guestsActual) / h.guestsActual : null,
    })),
    accuracy: errs.length ? 1 - mean(errs) : 0,
    within5: errs.filter((e) => e <= 0.05).length,
    forecastDays: errs.length,
    donatedKg: wasted * donatedShare,
    thrownKg: wasted * (1 - donatedShare),
    donatedMeals: (wasted * donatedShare) / MEAL_KG,
  };
}
