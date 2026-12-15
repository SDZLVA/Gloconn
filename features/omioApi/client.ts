import "server-only";

/**
 * Omio API through RapidAPI (host omio2.p.rapidapi.com, provider RapidAPI-Org)
 * for the Mixed Transport tab: live trains, buses, flights and ferries with
 * prices. Unofficial — Omio does not run this API and its own partner API is
 * closed to us (Omio, 2026-11-10). Bookings still happen on Omio, through
 * Glooconn's Impact tracking link.
 *
 * Key: RAPIDAPI_KEY (the same Vercel Secret as Booking.com / Agoda).
 * Kill switch: OMIO_API=off. Every HTTP call first takes one unit of quota
 * (claimCall); over the cap, or no Supabase store → no call, and the page
 * shows the plain Omio link cards as before. Caps default to a small number
 * because the free BASIC plan is small: set OMIO_DAILY_CAP / OMIO_MONTHLY_CAP
 * in Vercel to the plan's real limit.
 */

import { mapOmioSearch, mergeOmioMode, pickOmioPlace, type OmioApiMode, type OmioSearchResult } from "@/features/omioApi/map";
import { rapidApiKey } from "@/features/liveHotels/bookingcom/client";
import { claimCall, readCache, storeConfigured, writeCache } from "@/features/flightsFallback/store";

const HOST = "omio2.p.rapidapi.com";
const PLACES_PATH = "/api/omio/v1/locations/search";
const JOURNEYS_PATH = "/api/omio/v1/journeys/search";
const TIMEOUT_MS = 20_000;
const PLACE_TTL_MS = 30 * 24 * 60 * 60_000;
const SEARCH_TTL_MS = 6 * 60 * 60_000;
const EMPTY_TTL_MS = 60 * 60_000;

/** The free plan answers 429 when calls arrive together: keep at least this long between calls (per server instance). */
const GAP_MS = 1_300;
let lastCallAt = 0;
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
async function spacing(): Promise<void> {
  const wait = lastCallAt + GAP_MS - Date.now();
  lastCallAt = Math.max(Date.now(), lastCallAt + GAP_MS);
  if (wait > 0) await sleep(wait);
}

function cap(name: string, fallback: number): number {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : fallback;
}
export const omioCaps = () => ({ daily: cap("OMIO_DAILY_CAP", 10), monthly: cap("OMIO_MONTHLY_CAP", 60) });

export function omioApiConfigured(): boolean {
  return Boolean(rapidApiKey()) && storeConfigured() && process.env.OMIO_API !== "off";
}

async function call(path: string, params: Record<string, string>, trace?: string[]): Promise<unknown | null> {
  const key = rapidApiKey();
  if (!key) {
    trace?.push("no RAPIDAPI_KEY");
    return null;
  }
  const { daily, monthly } = omioCaps();
  if (!(await claimCall("omio", daily, monthly))) {
    trace?.push(`${path}: over the cap (or no store) — skipped`);
    return null;
  }
  for (let attempt = 0; attempt < 2; attempt++) {
    await spacing();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    try {
      const response = await fetch(`https://${HOST}${path}?${new URLSearchParams(params).toString()}`, {
        headers: { "x-rapidapi-key": key, "x-rapidapi-host": HOST, accept: "application/json" },
        signal: controller.signal,
        cache: "no-store",
      });
      if (response.status === 429 && attempt === 0) {
        trace?.push(`${path}: HTTP 429 — retrying once`);
        await sleep(1_500);
        continue;
      }
      if (!response.ok) {
        console.error("[omio] HTTP", response.status, path);
        const body = trace ? await response.text().catch(() => "") : "";
        trace?.push(`${path}: HTTP ${response.status} ${body.slice(0, 200)}`);
        return null;
      }
      return (await response.json().catch(() => null)) as unknown;
    } catch (error) {
      console.error("[omio] call failed", path, error instanceof Error ? error.name : "error");
      trace?.push(`${path}: ${error instanceof Error ? error.name : "error"}`);
      return null;
    } finally {
      clearTimeout(timer);
    }
  }
  return null;
}

async function placeId(cityName: string, countryCode: string, trace?: string[]): Promise<number | null> {
  const cacheKey = `omio:place:v1:${countryCode}:${cityName.toLowerCase()}`;
  const hit = await readCache<{ id: number | null }>(cacheKey);
  if (hit && hit.id !== null) return hit.id;
  const raw = await call(PLACES_PATH, { query: cityName, locale: "en" }, trace);
  if (raw === null) return null;
  const id = pickOmioPlace(raw, cityName, countryCode);
  if (id === null) trace?.push(`place ${cityName}/${countryCode}: no match in ${Array.isArray(raw) ? raw.length : typeof raw} results`);
  if (id !== null) await writeCache(cacheKey, { id }, PLACE_TTL_MS);
  return id;
}

export type OmioSearchInput = {
  from: { cityName: string; countryCode: string };
  to: { cityName: string; countryCode: string };
  date: string; // YYYY-MM-DD
  currency: string;
  adults: number;
};

/** Null when the API is off, over its cap, or has nothing for this trip. */
export async function searchOmio(input: OmioSearchInput, trace?: string[]): Promise<OmioSearchResult | null> {
  if (!omioApiConfigured()) {
    trace?.push("not configured (no key, no store, or OMIO_API=off)");
    return null;
  }
  const cacheKey = `omio:search:v1:${input.from.countryCode}:${input.from.cityName.toLowerCase()}>${input.to.countryCode}:${input.to.cityName.toLowerCase()}:${input.date}:${input.currency}:${input.adults}`;
  const hit = await readCache<{ result: OmioSearchResult | null }>(cacheKey);
  if (hit) return hit.result;
  const fromId = await placeId(input.from.cityName, input.from.countryCode, trace);
  const toId = fromId === null ? null : await placeId(input.to.cityName, input.to.countryCode, trace);
  if (fromId === null || toId === null || fromId === toId) return null;
  const raw = await call(JOURNEYS_PATH, {
    from: String(fromId),
    to: String(toId),
    date: input.date,
    adults: String(input.adults),
    currency: input.currency,
    sort: "price",
    locale: "en",
  }, trace);
  if (raw === null) return null;
  let result = mapOmioSearch(raw, input.currency);
  if (result) {
    // The first page holds the cheapest answers overall, so a dearer mode (usually flights) can have a price but no rows.
    const missing = (["flight", "train", "bus", "ferry"] as OmioApiMode[]).find((m) => result!.modes.some((x) => x.mode === m) && !result!.journeys.some((j) => j.mode === m));
    if (missing) {
      const more = await call(
        JOURNEYS_PATH,
        { from: String(fromId), to: String(toId), date: input.date, adults: String(input.adults), currency: input.currency, sort: "price", locale: "en", mode: missing },
        trace,
      );
      const extra = more === null ? null : mapOmioSearch(more, input.currency);
      if (extra) result = mergeOmioMode(result, extra);
    }
  }
  if (!result) trace?.push(`journeys: answer not usable (${JSON.stringify(raw)?.slice(0, 160)})`);
  await writeCache(cacheKey, { result }, result ? SEARCH_TTL_MS : EMPTY_TTL_MS);
  return result;
}
