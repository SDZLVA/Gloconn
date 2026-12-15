import "server-only";

/**
 * Bright Data engine — the only place that talks to Bright Data. Every call:
 *   1. needs BRIGHTDATA_API_KEY and BRIGHTDATA_ENGINE != "off",
 *   2. reads the shared Supabase cache first (free),
 *   3. then takes one unit of the paid allowance (claimCall "brightdata", daily + monthly cap),
 *   4. calls Bright Data with a timeout, and caches a good answer.
 * Errors never include the key. Mapping to flights / hotels / transport lives in
 * features/brightdata/<product>.ts files that call these two functions.
 */

import { claimCall, readCache, writeCache } from "@/features/flightsFallback/store";
import { ZONE_REQUEST_URL, brightdataCaps, brightdataConfigured, cacheKey, datasetScrapeUrl, zoneRequestBody } from "@/features/brightdata/config";

const TIMEOUT_MS = 40_000;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

export class BrightDataError extends Error {
  constructor(message: string, readonly status = 0) {
    super(message);
    this.name = "BrightDataError";
  }
}

export type BrightDataResult<T> = { ok: true; data: T; cached: boolean } | { ok: false; reason: "off" | "capped" | "error"; message: string };

async function post(url: string, body: unknown): Promise<unknown> {
  const key = process.env.BRIGHTDATA_API_KEY?.trim();
  if (!key) throw new BrightDataError("not configured");
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json", authorization: `Bearer ${key}` },
      body: JSON.stringify(body),
      signal: controller.signal,
      cache: "no-store",
    });
    const text = await response.text();
    if (!response.ok) throw new BrightDataError(`HTTP ${response.status} ${text.slice(0, 160).replace(key, "***")}`, response.status);
    try {
      return JSON.parse(text);
    } catch {
      return text;
    }
  } catch (error) {
    if (error instanceof BrightDataError) throw error;
    throw new BrightDataError((error as Error)?.name === "AbortError" ? "timeout" : "network error");
  } finally {
    clearTimeout(timer);
  }
}

async function guarded<T>(key: string, run: () => Promise<unknown>): Promise<BrightDataResult<T>> {
  if (!brightdataConfigured()) return { ok: false, reason: "off", message: "Bright Data engine is off" };
  const saved = await readCache<T>(key);
  if (saved !== null) return { ok: true, data: saved, cached: true };
  const caps = brightdataCaps();
  if (!(await claimCall("brightdata", caps.daily, caps.monthly))) return { ok: false, reason: "capped", message: "Bright Data allowance used up for now" };
  try {
    const data = (await run()) as T;
    await writeCache(key, data, CACHE_TTL_MS);
    return { ok: true, data, cached: false };
  } catch (error) {
    console.error("[brightdata] request failed", (error as BrightDataError).status || (error as Error).name);
    return { ok: false, reason: "error", message: (error as Error).message };
  }
}

/** Web Unlocker / SERP API: fetch one page through a zone (POST https://api.brightdata.com/request). */
export function fetchViaZone<T = unknown>(opts: { url: string; zone?: string; format?: "raw" | "json" }): Promise<BrightDataResult<T>> {
  const zone = opts.zone ?? process.env.BRIGHTDATA_ZONE?.trim() ?? "";
  if (!zone) return Promise.resolve({ ok: false, reason: "error", message: "No Bright Data zone set (BRIGHTDATA_ZONE)" });
  return guarded<T>(cacheKey("zone", { zone, url: opts.url, format: opts.format ?? "raw" }), () =>
    post(ZONE_REQUEST_URL, zoneRequestBody(zone, opts.url, opts.format ?? "raw")),
  );
}

/** Scraper API / dataset: synchronous scrape of the given inputs (POST /datasets/v3/scrape). */
export function scrapeDataset<T = unknown>(opts: { datasetId: string; inputs: Record<string, unknown>[] }): Promise<BrightDataResult<T>> {
  return guarded<T>(cacheKey("dataset", { id: opts.datasetId, inputs: JSON.stringify(opts.inputs) }), () =>
    post(datasetScrapeUrl(opts.datasetId), { input: opts.inputs }),
  );
}
