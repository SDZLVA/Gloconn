import "server-only";

/**
 * Nuitee (LiteAPI) flights, server side only. Key: LITEAPI_API_KEY (the same
 * key as hotels; "sand_" = sandbox, "prod_" = production, flights must be
 * activated by Nuitee). Safe by design:
 *   - NUITEE_FLIGHTS=off is a kill switch.
 *   - Sandbox flight prices are not real, so they only show on Vercel Preview;
 *     visitors on the real site only get production (prod_) flight prices.
 *   - Every HTTP call takes one unit of a daily/monthly allowance (NUITEE_FLIGHTS_DAILY_CAP / _MONTHLY_CAP).
 *   - Answers are saved 6 h (1 h when empty).
 */

import { liteApiKey } from "@/features/liveHotels/liteapi/client";
import { claimCall, readCache, writeCache } from "@/features/flightsFallback/store";
import type { DataFlightsSearch } from "@/features/flightsData/map";
import { mapNuiteeFlights } from "@/features/nuiteeFlights/map";
import type { Flight } from "@/types/models/flight";

const URL_ = "https://api.liteapi.travel/v3.0/flights/rates";
const TIMEOUT_MS = 25_000;
const TTL_MS = 6 * 60 * 60_000;
const EMPTY_TTL_MS = 60 * 60_000;

const cap = (name: string, fallback: number) => {
  const n = Number(process.env[name]);
  return Number.isFinite(n) && n >= 0 ? n : fallback;
};

export function nuiteeFlightsEnabled(): boolean {
  if (process.env.NUITEE_FLIGHTS?.trim().toLowerCase() === "off") return false;
  const key = liteApiKey();
  if (!key) return false;
  return key.startsWith("prod_") || process.env.VERCEL_ENV === "preview";
}

export async function searchNuiteeFlights(search: DataFlightsSearch, destinationId = "", trace?: string[]): Promise<Flight[]> {
  if (!nuiteeFlightsEnabled()) return [];
  const key = liteApiKey() as string;
  const cacheKey = `nuitee-flights:v1:${key.slice(0, 5)}:${search.origin}:${search.destination}:${search.departureDate}:${search.returnDate ?? "ow"}:${search.adults}-${search.children}-${search.infants}:${search.currency}`;
  const cached = await readCache<Flight[]>(cacheKey);
  if (cached) return cached;
  const daily = cap("NUITEE_FLIGHTS_DAILY_CAP", 40);
  const monthly = cap("NUITEE_FLIGHTS_MONTHLY_CAP", 600);
  if (!(await claimCall("nuitee-flights", daily, monthly))) {
    trace?.push("nuitee: over the cap (or no store) — skipped");
    return [];
  }
  const legs = [{ origin: search.origin, destination: search.destination, date: search.departureDate, direction: "OUTBOUND" }];
  if (search.returnDate) legs.push({ origin: search.destination, destination: search.origin, date: search.returnDate, direction: "INBOUND" });
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(URL_, {
      method: "POST",
      headers: { "X-API-Key": key, accept: "application/json", "content-type": "application/json" },
      body: JSON.stringify({
        legs,
        adults: Math.max(1, search.adults),
        ...(search.children > 0 ? { children: search.children, childrenAges: Array.from({ length: search.children }, () => 8) } : {}),
        ...(search.infants > 0 ? { infants: search.infants, infantAges: Array.from({ length: search.infants }, () => 1) } : {}),
        currency: search.currency,
        sort: { sortBy: "price", sortOrder: "asc" },
      }),
      signal: controller.signal,
      cache: "no-store",
    });
    if (!response.ok) {
      trace?.push(`nuitee: HTTP ${response.status}`);
      return [];
    }
    const raw: unknown = await response.json().catch(() => null);
    const flights = mapNuiteeFlights(raw, search, destinationId);
    await writeCache(cacheKey, flights, flights.length > 0 ? TTL_MS : EMPTY_TTL_MS);
    return flights;
  } catch (e) {
    trace?.push(`nuitee: ${(e as Error)?.name === "AbortError" ? "timeout" : "failed"}`);
    return [];
  } finally {
    clearTimeout(timer);
  }
}
