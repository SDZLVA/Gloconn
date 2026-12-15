/**
 * Bright Data engine — settings (pure, no secrets logged). A separate, removable engine.
 *
 *   BRIGHTDATA_API_KEY   Vercel secret (Sensitive). Without it the engine is off.
 *   BRIGHTDATA_ENGINE    "off" switches the engine off everywhere (default: on when a key exists).
 *   BRIGHTDATA_ZONE      optional default zone (Web Unlocker / SERP API zone name).
 *   BRIGHTDATA_DAILY_CAP / BRIGHTDATA_MONTHLY_CAP   hard caps on paid requests (defaults below).
 */

export const DEFAULT_DAILY_CAP = 20;
export const DEFAULT_MONTHLY_CAP = 300;

/** Positive whole number from an env string, else the fallback. */
export function capFromEnv(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 && n <= 100_000 ? n : fallback;
}

export function engineSwitchedOff(env: Record<string, string | undefined> = process.env): boolean {
  return (env.BRIGHTDATA_ENGINE ?? "").trim().toLowerCase() === "off";
}

export function brightdataConfigured(env: Record<string, string | undefined> = process.env): boolean {
  return Boolean(env.BRIGHTDATA_API_KEY?.trim()) && !engineSwitchedOff(env);
}

export function brightdataCaps(env: Record<string, string | undefined> = process.env): { daily: number; monthly: number } {
  return {
    daily: capFromEnv(env.BRIGHTDATA_DAILY_CAP, DEFAULT_DAILY_CAP),
    monthly: capFromEnv(env.BRIGHTDATA_MONTHLY_CAP, DEFAULT_MONTHLY_CAP),
  };
}

/** Stable cache key: same request → same key (no secrets in it). */
export function cacheKey(kind: string, parts: Record<string, string | number | null | undefined>): string {
  const body = Object.keys(parts)
    .sort()
    .map((k) => `${k}=${String(parts[k] ?? "")}`)
    .join("&");
  return `brightdata:v1:${kind}:${body}`.slice(0, 400);
}

/** Request bodies for Bright Data's two REST entry points (documented API shapes). */
export function zoneRequestBody(zone: string, url: string, format: "raw" | "json" = "raw"): Record<string, string> {
  return { zone, url, format };
}

export function datasetScrapeUrl(datasetId: string): string {
  return `https://api.brightdata.com/datasets/v3/scrape?dataset_id=${encodeURIComponent(datasetId)}&format=json`;
}

export const ZONE_REQUEST_URL = "https://api.brightdata.com/request";
