/**
 * Nuitee (LiteAPI) flights — turns the POST /v3.0/flights/rates answer into
 * Glooconn flights. Pure (no network), so it can be tested.
 * Shape (from Nuitee's reference): data[0].journeys[] → offers[] (price in
 * pricing.display.total, whole group) and segments[] (direction, times, carrier).
 */

import type { DataFlightsSearch } from "@/features/flightsData/map";
import { googleExactFlightUrl, type GoogleSegment } from "@/features/flightsFallback/googleLink";
import type { Flight, FlightLeg } from "@/types/models/flight";

type Json = Record<string, unknown>;
const obj = (v: unknown): Json => (v && typeof v === "object" && !Array.isArray(v) ? (v as Json) : {});
const list = (v: unknown): Json[] => (Array.isArray(v) ? v.map(obj) : []);
const str = (v: unknown): string | null => (typeof v === "string" && v.trim() ? v.trim() : null);
const num = (v: unknown): number | null => {
  const n = typeof v === "number" ? v : typeof v === "string" ? Number(v) : NaN;
  return Number.isFinite(n) ? n : null;
};

/** "2027-03-15T16:10:00" → "2027-03-15 16:10" (Glooconn flight time format). */
function localTime(iso: unknown): string {
  const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}:\d{2})/.exec(str(iso) ?? "");
  return m ? `${m[1]} ${m[2]}` : "";
}
const stamp = (iso: unknown): number => {
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(str(iso) ?? "");
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]) : NaN;
};
const mins = (v: unknown): number | null => num(obj(v).minutes);

function legOf(segments: Json[]): (FlightLeg & { stops: number; from: string | null; to: string | null; carrier: Json }) | null {
  const first = segments[0];
  const last = segments[segments.length - 1];
  if (!first || !last) return null;
  const departure = localTime(first.departureTime);
  if (!departure) return null;
  const airports = [str(first.originCode), ...segments.map((s) => str(s.destinationCode))].filter((a): a is string => Boolean(a));
  const layovers: { airport: string; minutes: number }[] = [];
  let total = 0;
  for (let i = 0; i < segments.length; i++) {
    total += mins(segments[i].duration) ?? 0;
    if (i > 0) {
      const wait = Math.round((stamp(segments[i].departureTime) - stamp(segments[i - 1].arrivalTime)) / 60000);
      const airport = str(segments[i].originCode);
      if (airport && Number.isFinite(wait) && wait >= 0) {
        layovers.push({ airport, minutes: wait });
        total += wait;
      }
    }
  }
  const carrier = obj(first.carrier);
  const code = str(carrier.marketingCode);
  const arrival = localTime(last.arrivalTime);
  return {
    ...(code && /^[A-Z0-9]{2}$/.test(code) ? { airlineCode: code } : {}),
    ...(str(carrier.marketingName) ? { airline: str(carrier.marketingName) as string } : {}),
    departureTime: departure,
    ...(arrival ? { arrivalTime: arrival } : {}),
    durationMinutes: total,
    airports: airports.length >= 2 ? airports : [str(first.originCode) ?? "", str(last.destinationCode) ?? ""],
    layovers,
    flightNumbers: segments
      .map((s) => `${str(obj(s.carrier).marketingCode) ?? ""}${str(obj(s.flight).marketingNumber) ?? ""}`)
      .filter(Boolean),
    stops: Math.max(0, segments.length - 1),
    from: str(first.originCode),
    to: str(last.destinationCode),
    carrier,
  };
}

export function mapNuiteeFlights(raw: unknown, search: DataFlightsSearch, destinationId = ""): Flight[] {
  const payers = Math.max(1, search.adults + search.children);
  const flights: Flight[] = [];
  const first = obj(list(obj(raw).data)[0]);
  for (const journey of list(first.journeys)) {
    // Cheapest offer of the journey.
    let best: { id: string; total: number; currency: string; offer: Json } | null = null;
    for (const offer of list(journey.offers)) {
      const display = obj(obj(offer.pricing).display);
      const total = num(display.total);
      const id = str(offer.offerId);
      const currency = str(display.currency);
      if (!id || total === null || total <= 0 || !currency) continue;
      if (!best || total < best.total) best = { id, total, currency, offer };
    }
    if (!best) continue;
    const segments = list(journey.segments);
    const outSeg = segments.filter((s) => (str(s.direction) ?? "OUTBOUND").toUpperCase() !== "INBOUND");
    const backSeg = segments.filter((s) => (str(s.direction) ?? "").toUpperCase() === "INBOUND");
    const out = legOf(outSeg);
    const back = legOf(backSeg);
    if (!out) continue;
    if (search.returnDate && !back) continue;
    const gSegs: GoogleSegment[] = outSeg.map((g) => ({
      from: str(g.originCode) ?? "",
      to: str(g.destinationCode) ?? "",
      date: (localTime(g.departureTime).split(" ")[0] ?? ""),
      airline: str(obj(g.carrier).marketingCode) ?? "",
      number: String(str(obj(g.flight).marketingNumber) ?? "").replace(/^\D+/, "").replace(/^0+(?=\d)/, ""),
    }));
    const exactUrl = googleExactFlightUrl(
      { departureDate: search.departureDate, returnDate: search.returnDate, adults: search.adults, children: search.children, infants: search.infants, currency: search.currency },
      gSegs,
    );
    const bags = obj(best.offer.baggage);
    const terms = obj(best.offer.terms);
    const toLeg = (l: NonNullable<typeof out>): FlightLeg => {
      const { stops: _s, from: _f, to: _t, carrier: _c, ...leg } = l;
      return leg;
    };
    flights.push({
      id: `nui-${str(journey.journeyKey) ?? best.id.slice(0, 24)}`,
      destinationId,
      price: Math.round((best.total / payers) * 100) / 100,
      currency: best.currency as Flight["currency"],
      rating: 0,
      airline: out.airline ?? "Airline",
      ...(out.airlineCode ? { airlineCode: out.airlineCode } : {}),
      departureTime: out.departureTime,
      arrivalTime: out.arrivalTime ?? "",
      durationMinutes: out.durationMinutes,
      stops: out.stops,
      cabin: str(obj(best.offer.fare).family) ?? "Economy",
      originAirport: out.from ?? search.origin,
      destinationAirport: out.to ?? search.destination,
      ...(back ? { returnDepartureTime: back.departureTime, returnStops: back.stops, returnDurationMinutes: back.durationMinutes, returnLeg: toLeg(back) } : {}),
      outboundLeg: toLeg(out),
      checkedBags: typeof bags.hasCheckedBag === "boolean" ? (bags.hasCheckedBag ? 1 : 0) : null,
      carryOnBags: typeof bags.hasCarryOnBag === "boolean" ? (bags.hasCarryOnBag ? 1 : 0) : null,
      refundable: typeof terms.refundable === "boolean" ? terms.refundable : null,
      changeable: typeof terms.changeable === "boolean" ? terms.changeable : null,
      source: "nuitee",
      ...(exactUrl ? { sourceUrl: exactUrl, sourceExact: true } : {}),
    } as Flight);
  }
  return flights.sort((a, b) => a.price - b.price).slice(0, 30);
}
