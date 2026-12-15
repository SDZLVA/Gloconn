"use client";

import { useEffect, useState } from "react";
import { buildOmioResultsLink, type OmioTravelMode } from "@/lib/affiliate/omio";
import type { OmioApiMode, OmioJourney, OmioSearchResult } from "@/features/omioApi/map";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const ICON: Record<OmioApiMode, string> = { train: "🚆", bus: "🚌", flight: "✈", ferry: "⛴" };
const NAME: Record<OmioApiMode, string> = { train: "Train", bus: "Bus", flight: "Flight", ferry: "Ferry" };
const TRAVEL_MODE: Record<OmioApiMode, OmioTravelMode> = { train: "TRAIN", bus: "BUS", flight: "FLIGHT", ferry: "FERRY" };

const money = (amount: number, currency: string) => {
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: amount < 100 ? 2 : 0 }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
};
const dur = (m: number) => (m < 60 ? `${m}m` : `${Math.floor(m / 60)}h${m % 60 ? ` ${String(m % 60).padStart(2, "0")}m` : ""}`);
// Omio sends local times with an offset ("2027-01-10T10:30:00.000+01:00"): show the wall-clock part as sent.
const clock = (iso: string) => /T(\d{2}:\d{2})/.exec(iso)?.[1] ?? "";

/**
 * Live trains, buses, flights and ferries with prices, from the Omio API
 * (RapidAPI). Shown above the plain Omio link cards; renders nothing when the
 * API has no answer, so the page works exactly as before. Booking happens on
 * Omio through Glooconn's tracking link.
 */
export function OmioLiveOptions({
  from,
  to,
  date,
  returnDate = null,
  currency,
  adults,
  maxPrice = null,
}: {
  from: string;
  to: string;
  date: string;
  returnDate?: string | null;
  currency: string;
  adults: number;
  /** The search budget = max ticket price per person (null = any). */
  maxPrice?: number | null;
}) {
  const [state, setState] = useState<{ status: "loading" | "done"; result: OmioSearchResult | null }>({ status: "loading", result: null });
  const [mode, setMode] = useState<OmioApiMode | "all">("all");

  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading", result: null });
    setMode("all");
    const q = new URLSearchParams({ from, to, date, currency, adults: String(adults) });
    fetch(`/api/transport/omio?${q.toString()}`)
      .then((r) => r.json() as Promise<{ ok?: boolean; result?: OmioSearchResult | null }>)
      .catch(() => ({ ok: false, result: null }))
      .then((body) => {
        if (!cancelled) setState({ status: "done", result: body.ok && body.result ? body.result : null });
      });
    return () => {
      cancelled = true;
    };
  }, [from, to, date, currency, adults]);

  if (state.status === "loading") {
    return (
      <div className="space-y-3" aria-label="Loading live trains, buses and flights">
        {[0, 1].map((i) => (
          <div key={i} className="h-20 animate-pulse rounded-2xl bg-slate-200 motion-reduce:animate-none" />
        ))}
      </div>
    );
  }
  const result = state.result;
  if (!result) return null;

  const shown: OmioJourney[] = result.journeys.filter((j) => (mode === "all" || j.mode === mode) && (maxPrice === null || j.price <= maxPrice));
  const link = (m: OmioApiMode | null, fromStop?: string, toStop?: string) =>
    buildOmioResultsLink({ from, to, departureDate: date, returnDate, travelMode: m ? TRAVEL_MODE[m] : null, currency, fromStop, toStop });

  return (
    <section className="space-y-4" aria-labelledby="omio-live-title">
      <div>
        <h2 id="omio-live-title" className="text-lg font-bold text-slate-900">
          Live prices: trains, buses and flights
        </h2>
        <p className="text-sm text-slate-600">One-way prices for the outbound day. Pick one to finish booking on Omio.</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by way to travel">
        <button
          type="button"
          onClick={() => setMode("all")}
          aria-pressed={mode === "all"}
          className={cn("min-h-11 rounded-full border px-4 text-sm font-semibold", mode === "all" ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300 bg-white text-slate-800", focusRing)}
        >
          All
        </button>
        {result.modes.map((m) => (
          <button
            key={m.mode}
            type="button"
            onClick={() => setMode(m.mode)}
            aria-pressed={mode === m.mode}
            className={cn("min-h-11 rounded-full border px-4 text-sm font-semibold", mode === m.mode ? "border-brand-700 bg-brand-700 text-white" : "border-slate-300 bg-white text-slate-800", focusRing)}
          >
            <span aria-hidden="true">{ICON[m.mode]}</span> {NAME[m.mode]} from {money(m.cheapest ?? 0, result.currency)}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        (() => {
          // The list holds the cheapest answers overall, so a dearer mode (often flights) can have a price but no rows here.
          const chosen = mode === "all" ? null : result.modes.find((m) => m.mode === mode);
          const href = chosen && maxPrice === null ? link(chosen.mode) : null;
          if (chosen && href) {
            return (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <p className="text-sm text-slate-700">
                  {NAME[chosen.mode]}s from <span className="text-xl font-extrabold text-slate-900">{money(chosen.cheapest ?? 0, result.currency)}</span> — see every time on Omio.
                </p>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer nofollow sponsored"
                  className={cn("inline-flex min-h-11 items-center rounded-xl bg-brand-700 px-4 text-sm font-bold text-white hover:bg-brand-800", focusRing)}
                >
                  See {NAME[chosen.mode].toLowerCase()}s on Omio ↗
                </a>
              </div>
            );
          }
          return (
            <p className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-950">
              {maxPrice !== null ? `Nothing here fits your ${money(maxPrice, currency)} budget per person. Try another way to travel or raise the budget.` : "Nothing found for this way to travel."}
            </p>
          );
        })()
      ) : (
        <ul className="space-y-3">
          {shown.map((j) => {
            const href = link(j.mode, j.from, j.to);
            return (
              <li key={j.id} className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-xl" aria-hidden="true">
                  {ICON[j.mode]}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900">
                    {clock(j.departure)} → {clock(j.arrival)} <span className="font-normal text-slate-600">· {dur(j.durationMinutes)}</span>
                  </p>
                  <p className="truncate text-sm text-slate-600">
                    {NAME[j.mode]} · {j.carrier || "Operator on Omio"} · {j.stops === 0 ? "direct" : `${j.stops} change${j.stops > 1 ? "s" : ""}`}
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    {j.from} → {j.to}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xl font-extrabold text-slate-900">{money(j.price, result.currency)}</span>
                  {href && (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer nofollow sponsored"
                      className={cn("inline-flex min-h-11 items-center rounded-xl bg-brand-700 px-4 text-sm font-bold text-white hover:bg-brand-800", focusRing)}
                    >
                      Book on Omio ↗
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
