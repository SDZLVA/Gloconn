/**
 * Omio API (RapidAPI, host omio2.p.rapidapi.com) — pure helpers, no network.
 * Unofficial: Omio does not run this API. Shapes taken from the provider's
 * documented example answers (2026-12-15): /locations/search and
 * /journeys/search.
 */

export type OmioApiMode = "train" | "bus" | "flight" | "ferry";

export type OmioJourney = {
  id: string;
  mode: OmioApiMode;
  from: string;
  to: string;
  departure: string; // ISO with offset, as Omio sends it
  arrival: string;
  durationMinutes: number;
  stops: number;
  price: number;
  carrier: string;
  carrierLogo: string | null;
};

export type OmioModeSummary = { mode: OmioApiMode; cheapest: number | null; count: number };

export type OmioSearchResult = {
  currency: string;
  modes: OmioModeSummary[];
  journeys: OmioJourney[]; // cheapest first, trimmed
};

const MODES: OmioApiMode[] = ["train", "bus", "flight", "ferry"];

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);
const num = (v: unknown): number | null => (typeof v === "number" && Number.isFinite(v) ? v : null);
const str = (v: unknown): string => (typeof v === "string" ? v : "");

/** The place id to search with: the city itself when there is one, else the first searchable hit. */
export function pickOmioPlace(raw: unknown, cityName: string, countryCode: string): number | null {
  if (!Array.isArray(raw)) return null;
  const hits = raw.filter((p): p is Obj => isObj(p) && num(p.id) !== null && p.searchable !== false);
  const want = cityName.trim().toLowerCase();
  const sameCountry = (p: Obj) => str(p.country_code).toUpperCase() === countryCode.toUpperCase();
  const ranked = [
    hits.find((p) => p.type === "location" && sameCountry(p) && (str(p.name).toLowerCase() === want || str(p.city).toLowerCase() === want)),
    hits.find((p) => p.type === "location" && sameCountry(p)),
    hits.find((p) => p.type === "location" && (str(p.name).toLowerCase() === want || str(p.city).toLowerCase() === want)),
  ];
  const best = ranked.find(Boolean);
  return best ? (num(best.id) as number) : null;
}

function mapJourney(raw: unknown): OmioJourney | null {
  if (!isObj(raw)) return null;
  const mode = str(raw.mode) as OmioApiMode;
  const price = num(raw.price);
  const durationMinutes = num(raw.duration_minutes);
  if (!MODES.includes(mode) || price === null || price <= 0 || durationMinutes === null) return null;
  if (raw.status !== undefined && raw.status !== "available") return null;
  const dep = isObj(raw.departure) ? raw.departure : {};
  const arr = isObj(raw.arrival) ? raw.arrival : {};
  const company = isObj(raw.company) ? raw.company : {};
  const departure = str(raw.departure_time);
  const arrival = str(raw.arrival_time);
  if (!departure || !arrival) return null;
  return {
    id: str(raw.key) || `${mode}-${departure}-${price}`,
    mode,
    from: str(dep.name),
    to: str(arr.name),
    departure,
    arrival,
    durationMinutes,
    stops: num(raw.stops) ?? 0,
    price,
    carrier: str(company.name),
    carrierLogo: str(company.logo) || null,
  };
}

/** Outbound journeys of a /journeys/search answer, cheapest first. `limit` per mode keeps every way to travel visible. */
export function mapOmioSearch(raw: unknown, fallbackCurrency: string, perMode = 8): OmioSearchResult | null {
  if (!isObj(raw) || !Array.isArray(raw.outbound)) return null;
  const all = raw.outbound.map(mapJourney).filter((j): j is OmioJourney => j !== null);
  const currency = str(raw.currency) || fallbackCurrency;
  const modes: OmioModeSummary[] = MODES.map((mode) => {
    const list = all.filter((j) => j.mode === mode);
    const apiMode = isObj(raw.modes) && isObj(raw.modes[mode]) ? (raw.modes[mode] as Obj) : null;
    const apiCheapest = apiMode ? num(apiMode.cheapest_price) : null;
    const apiCount = apiMode ? num(apiMode.results) : null;
    const own = list.length ? Math.min(...list.map((j) => j.price)) : null;
    return { mode, cheapest: apiCheapest ?? own, count: apiCount ?? list.length };
  }).filter((m) => m.cheapest !== null && m.count > 0);
  const journeys = MODES.flatMap((mode) =>
    all
      .filter((j) => j.mode === mode)
      .sort((a, b) => a.price - b.price || a.durationMinutes - b.durationMinutes)
      .slice(0, perMode),
  ).sort((a, b) => a.price - b.price);
  if (modes.length === 0) return null;
  return { currency, modes, journeys };
}

/** Adds the rows of a mode-only search (e.g. flights) to a result; the cheapest first. */
export function mergeOmioMode(base: OmioSearchResult, extra: OmioSearchResult): OmioSearchResult {
  const seen = new Set(base.journeys.map((j) => j.id));
  const journeys = [...base.journeys, ...extra.journeys.filter((j) => !seen.has(j.id))].sort((a, b) => a.price - b.price);
  return { currency: base.currency, modes: base.modes, journeys };
}
