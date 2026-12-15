/**
 * GET /api/transport/omio?from=Milan, Italy&to=Rome, Italy&date=2027-01-10&currency=EUR&adults=1
 * Live Omio trains, buses, flights and ferries (prices one way, per person
 * group as Omio quotes them) for the Mixed Transport page. See
 * features/omioApi/client.ts. Always answers 200 with { ok, result } so the
 * page can quietly fall back to the plain Omio link cards.
 */

import { checkRateLimitCustom, getClientIp } from "@/lib/api/rateLimit";
import { placeFromLabel } from "@/features/liveHotels/liteapi/location";
import { searchOmio } from "@/features/omioApi/client";

export const maxDuration = 30;

const NAME = /^[\p{L}\p{M}0-9 .'’()-]{2,60}$/u;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const from = placeFromLabel(url.searchParams.get("from") ?? "");
  const to = placeFromLabel(url.searchParams.get("to") ?? "", from?.countryCode);
  const date = url.searchParams.get("date") ?? "";
  const currencyParam = url.searchParams.get("currency") ?? "";
  const currency = /^[A-Z]{3}$/.test(currencyParam) ? currencyParam : "EUR";
  const adults = Math.min(9, Math.max(1, Number.parseInt(url.searchParams.get("adults") ?? "1", 10) || 1));
  const today = new Date().toISOString().slice(0, 10);
  if (!from || !to || !NAME.test(from.cityName) || !NAME.test(to.cityName) || !DATE.test(date) || date < today) {
    return json({ ok: false, result: null }, 400);
  }
  const rate = checkRateLimitCustom(`omio:${getClientIp(request)}`, 12, 60);
  if (!rate.allowed) return json({ ok: false, result: null }, 429);
  const trace: string[] = [];
  const result = await searchOmio({ from, to, date, currency, adults }, trace);
  // ?debug=1 shows why a search had no answer (HTTP statuses only, never the key).
  return json({ ok: Boolean(result), result, ...(url.searchParams.get("debug") === "1" ? { trace } : {}) });
}
