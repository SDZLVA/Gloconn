"use client";

import { useEffect, useMemo, useState } from "react";
import { FilterCheck, FilterList, FilterMoneyInput, FilterPanel, FilterRadios, FilterSection } from "@/components/filters/FilterPanel";
import { FiltersAside, MobileResultsBar, useMobileFilters } from "@/components/filters/MobileFilters";
import { buildOmioResultsLink, type OmioTravelMode } from "@/lib/affiliate/omio";
import type { OmioApiMode, OmioJourney, OmioSearchResult } from "@/features/omioApi/map";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

const ICON: Record<OmioApiMode, string> = { train: "🚆", bus: "🚌", flight: "✈", ferry: "⛴" };
const NAME: Record<OmioApiMode, string> = { train: "Train", bus: "Bus", flight: "Flight", ferry: "Ferry" };
const PLURAL: Record<OmioApiMode, string> = { train: "trains", bus: "buses", flight: "flights", ferry: "ferries" };
const TRAVEL_MODE: Record<OmioApiMode, OmioTravelMode> = { train: "TRAIN", bus: "BUS", flight: "FLIGHT", ferry: "FERRY" };

type Sort = "cheapest" | "fastest" | "departure";
const SORTS: { value: Sort; label: string }[] = [
  { value: "cheapest", label: "Cheapest" },
  { value: "fastest", label: "Fastest" },
  { value: "departure", label: "Departure time" },
];
const STOP_OPTIONS: { value: number | null; label: string }[] = [
  { value: null, label: "Any number of changes" },
  { value: 0, label: "Direct only" },
  { value: 1, label: "1 change or fewer" },
];

type Filters = { modes: OmioApiMode[]; maxStops: number | null; operators: string[]; maxPrice: number | null; sort: Sort };

const money = (amount: number, currency: string) => {
  try {
    return new Intl.NumberFormat("en-GB", { style: "currency", currency, maximumFractionDigits: amount < 100 ? 2 : 0 }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
};
const hm = (m: number) => `${Math.floor(m / 60)}h${m % 60 ? ` ${String(m % 60).padStart(2, "0")}m` : ""}`;
// Omio sends local times with an offset ("2027-01-10T10:30:00.000+01:00"): read the wall-clock part as sent.
const clock = (iso: string) => /T(\d{2}:\d{2})/.exec(iso)?.[1] ?? "";
function dayLabel(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return "";
  return new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))).toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" });
}
const nextDay = (from: string, to: string) => {
  const d = Math.round((Date.parse(`${to.slice(0, 10)}T00:00:00Z`) - Date.parse(`${from.slice(0, 10)}T00:00:00Z`)) / 86_400_000);
  return d > 0 ? `+${d}` : "";
};

function applyFilters(journeys: OmioJourney[], f: Filters): OmioJourney[] {
  const list = journeys.filter((j) => {
    if (!f.modes.includes(j.mode)) return false;
    if (f.maxStops !== null && j.stops > f.maxStops) return false;
    if (f.operators.length > 0 && !f.operators.includes(j.carrier)) return false;
    if (f.maxPrice && j.price > f.maxPrice) return false;
    return true;
  });
  if (f.sort === "fastest") return [...list].sort((a, b) => a.durationMinutes - b.durationMinutes || a.price - b.price);
  if (f.sort === "departure") return [...list].sort((a, b) => a.departure.localeCompare(b.departure));
  return [...list].sort((a, b) => a.price - b.price || a.durationMinutes - b.durationMinutes);
}

/** Carrier logo from Omio; a mode icon when it is missing or fails to load (never a guessed logo). */
function CarrierLogo({ journey }: { journey: OmioJourney }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-white text-lg" aria-hidden="true">
      {journey.carrierLogo && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={journey.carrierLogo} alt="" width={36} height={36} loading="lazy" className="h-full w-full object-contain p-0.5" onError={() => setFailed(true)} />
      ) : (
        ICON[journey.mode]
      )}
    </span>
  );
}

function FilterCard({
  filters,
  onChange,
  result,
  currency,
}: {
  filters: Filters;
  onChange: (next: Filters) => void;
  result: OmioSearchResult;
  currency: string;
}) {
  const [draft, setDraft] = useState(filters);
  useEffect(() => setDraft(filters), [filters]);
  const allModes = result.modes.map((m) => m.mode);
  const operators = useMemo(() => [...new Set(result.journeys.map((j) => j.carrier).filter(Boolean))].sort(), [result.journeys]);
  const dirty =
    (draft.maxPrice ?? null) !== (filters.maxPrice ?? null) ||
    draft.maxStops !== filters.maxStops ||
    draft.operators.join("|") !== filters.operators.join("|") ||
    draft.modes.join("|") !== filters.modes.join("|");
  const activeCount =
    (draft.maxStops !== null ? 1 : 0) + (draft.operators.length > 0 ? 1 : 0) + (draft.maxPrice ? 1 : 0) + (draft.modes.length < allModes.length ? 1 : 0);
  return (
    <FilterPanel
      activeCount={activeCount}
      dirty={dirty}
      onConfirm={() => onChange({ ...filters, modes: draft.modes, maxStops: draft.maxStops, operators: draft.operators, maxPrice: draft.maxPrice })}
      onClear={() => onChange({ ...filters, modes: allModes, maxStops: null, operators: [], maxPrice: null })}
    >
      <FilterSection title="Your budget" hint="Max price for the journey">
        <FilterMoneyInput
          id="omio-max-price"
          label="Max price"
          currency={currency}
          value={draft.maxPrice ? String(draft.maxPrice) : ""}
          onChange={(value) => setDraft({ ...draft, maxPrice: value ? Number(value) : null })}
          placeholder="Any price"
        />
      </FilterSection>
      <FilterSection title="Ways to travel">
        {result.modes.map((m) => (
          <FilterCheck
            key={m.mode}
            label={
              <>
                <span aria-hidden="true">{ICON[m.mode]}</span> {NAME[m.mode]}
              </>
            }
            hint={`from ${money(m.cheapest ?? 0, result.currency)}`}
            checked={draft.modes.includes(m.mode)}
            onChange={(on) => setDraft({ ...draft, modes: on ? [...draft.modes, m.mode] : draft.modes.filter((x) => x !== m.mode) })}
          />
        ))}
      </FilterSection>
      <FilterSection title="Changes">
        <FilterRadios name="omio-stops" value={draft.maxStops} options={STOP_OPTIONS} onChange={(maxStops) => setDraft({ ...draft, maxStops })} />
      </FilterSection>
      {operators.length > 0 && (
        <FilterSection title="Operators">
          <FilterList>
            {operators.map((name) => (
              <FilterCheck
                key={name}
                label={name}
                checked={draft.operators.includes(name)}
                onChange={(on) => setDraft({ ...draft, operators: on ? [...draft.operators, name] : draft.operators.filter((x) => x !== name) })}
              />
            ))}
          </FilterList>
        </FilterSection>
      )}
    </FilterPanel>
  );
}

function JourneyCard({
  journey,
  cheapest,
  currency,
  href,
  modeHref,
}: {
  journey: OmioJourney;
  cheapest: boolean;
  currency: string;
  href: string | null;
  modeHref: string | null;
}) {
  const shift = nextDay(journey.departure, journey.arrival);
  return (
    <article className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm sm:grid-cols-[minmax(0,1fr)_220px]">
      <div className="space-y-3 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-3">
          <CarrierLogo journey={journey} />
          <p className="font-semibold text-slate-900">{journey.carrier || "Operator shown on Omio"}</p>
          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
            <span aria-hidden="true">{ICON[journey.mode]}</span> {NAME[journey.mode]}
          </span>
          {cheapest && <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-bold text-white">Cheapest</span>}
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Outbound · {dayLabel(journey.departure)}</p>
          <div className="mt-1 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
            <p className="min-w-0 text-right">
              <span className="block text-lg font-extrabold leading-tight text-slate-900">{clock(journey.departure)}</span>
              <span className="block truncate text-xs font-semibold text-slate-500" title={journey.from}>
                {journey.from}
              </span>
            </p>
            <div className="min-w-[88px] text-center text-xs">
              <p className="font-semibold text-slate-700">{hm(journey.durationMinutes)}</p>
              <div className="my-1 h-px bg-slate-300" aria-hidden="true" />
              <p className={journey.stops === 0 ? "font-semibold text-emerald-700" : "text-slate-600"}>
                {journey.stops === 0 ? "Direct" : `${journey.stops} change${journey.stops > 1 ? "s" : ""}`}
              </p>
            </div>
            <p className="min-w-0">
              <span className="block text-lg font-extrabold leading-tight text-slate-900">
                {clock(journey.arrival)}
                {shift && <sup className="ml-0.5 text-[10px] font-bold text-red-600">{shift}</sup>}
              </span>
              <span className="block truncate text-xs font-semibold text-slate-500" title={journey.to}>
                {journey.to}
              </span>
            </p>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center justify-between gap-3 border-t border-dashed border-slate-300 bg-slate-50 p-4 sm:flex-col sm:items-stretch sm:justify-center sm:border-l sm:border-t-0">
        <div>
          <p className="text-2xl font-extrabold text-slate-900">{money(journey.price, currency)}</p>
          <p className="text-xs text-slate-500">one way · from price</p>
        </div>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer nofollow sponsored"
            className={cn("inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-4 text-center text-sm font-bold text-white hover:bg-brand-800", focusRing)}
          >
            Book on Omio ↗
          </a>
        )}
        {modeHref && (
          <a href={modeHref} target="_blank" rel="noopener noreferrer nofollow sponsored" className="text-center text-xs font-semibold text-brand-700 hover:text-brand-900">
            All {PLURAL[journey.mode]} on Omio ↗
          </a>
        )}
      </div>
    </article>
  );
}

/**
 * Mixed Transport results from the Omio API (RapidAPI), laid out like the
 * Flights page: filters on the left, a sort menu, one card per journey with
 * the operator's logo. Reports whether it has results so the page can fall
 * back to 12Go. Booking happens on Omio through Glooconn's tracking link; Omio
 * cannot open one single journey, so each button opens results from that
 * journey's exact stations.
 */
export function OmioLiveOptions({
  from,
  to,
  date,
  returnDate = null,
  currency,
  adults,
  maxPrice = null,
  onStatus,
}: {
  from: string;
  to: string;
  date: string;
  returnDate?: string | null;
  currency: string;
  adults: number;
  /** The search budget (null = any). */
  maxPrice?: number | null;
  onStatus?: (status: "loading" | "found" | "none") => void;
}) {
  const [state, setState] = useState<{ status: "loading" | "done"; result: OmioSearchResult | null }>({ status: "loading", result: null });
  const [filters, setFilters] = useState<Filters>({ modes: [], maxStops: null, operators: [], maxPrice, sort: "cheapest" });
  const { open: sheetOpen, setOpen: setSheetOpen } = useMobileFilters();

  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading", result: null });
    onStatus?.("loading");
    const q = new URLSearchParams({ from, to, date, currency, adults: String(adults) });
    fetch(`/api/transport/omio?${q.toString()}`)
      .then((r) => r.json() as Promise<{ ok?: boolean; result?: OmioSearchResult | null }>)
      .catch(() => ({ ok: false, result: null }))
      .then((body) => {
        if (cancelled) return;
        const result = body.ok && body.result && body.result.journeys.length > 0 ? body.result : null;
        setState({ status: "done", result });
        if (result) setFilters((f) => ({ ...f, modes: result.modes.map((m) => m.mode), maxStops: null, operators: [], maxPrice }));
        onStatus?.(result ? "found" : "none");
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [from, to, date, currency, adults]);

  const result = state.result;
  const shown = useMemo(() => (result ? applyFilters(result.journeys, filters) : []), [result, filters]);

  if (state.status === "loading") {
    return (
      <div className="space-y-4" aria-label="Loading trains, buses and flights">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-32 animate-pulse rounded-2xl bg-slate-200 motion-reduce:animate-none" />
        ))}
      </div>
    );
  }
  if (!result) return null;

  const link = (m: OmioApiMode | null, fromStop?: string, toStop?: string) =>
    buildOmioResultsLink({ from, to, departureDate: date, returnDate, travelMode: m ? TRAVEL_MODE[m] : null, currency, fromStop, toStop });
  const activeCount =
    (filters.maxStops !== null ? 1 : 0) + (filters.operators.length > 0 ? 1 : 0) + (filters.maxPrice ? 1 : 0) + (filters.modes.length < result.modes.length ? 1 : 0);
  const sortSelect = (
    <label className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800">
      <span>Sort by:</span>
      <select
        value={filters.sort}
        onChange={(event) => setFilters({ ...filters, sort: event.target.value as Sort })}
        className="cursor-pointer border-0 bg-transparent p-0 font-semibold text-slate-900 focus:outline-none"
      >
        {SORTS.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-start">
      <MobileResultsBar
        filtersId="omio-filters"
        onOpenFilters={() => setSheetOpen(true)}
        activeFilterCount={activeCount}
        sortValue={filters.sort}
        sortOptions={SORTS}
        onSortChange={(value) => setFilters({ ...filters, sort: value as Sort })}
      />
      <FiltersAside id="omio-filters" open={sheetOpen} onClose={() => setSheetOpen(false)} className="lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
        <FilterCard
          filters={filters}
          onChange={(next) => {
            setFilters(next);
            setSheetOpen(false);
          }}
          result={result}
          currency={currency}
        />
      </FiltersAside>
      <div className="min-w-0 scroll-mt-24 space-y-4">
        <div className="hidden justify-end lg:flex">{sortSelect}</div>
        <p className="text-xs text-slate-500">
          Live prices from Omio (updated every few hours). Pick one to finish booking on Omio — the final price and seats are confirmed there.
        </p>
        {shown.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-6 text-sm text-slate-700">
            <p>No journeys match your filters. Try more changes, another way to travel or a higher budget.</p>
            {filters.modes.length === 1 && (() => {
              const m = filters.modes[0]!;
              const price = result.modes.find((x) => x.mode === m)?.cheapest;
              const href = link(m);
              return href && price ? (
                <a href={href} target="_blank" rel="noopener noreferrer nofollow sponsored" className={cn("mt-3 inline-flex min-h-11 items-center rounded-xl bg-brand-700 px-4 text-sm font-bold text-white hover:bg-brand-800", focusRing)}>
                  See all {PLURAL[m]} on Omio (from {money(price, result.currency)}) ↗
                </a>
              ) : null;
            })()}
          </div>
        ) : (
          shown.map((j, i) => (
            <JourneyCard
              key={j.id}
              journey={j}
              cheapest={filters.sort === "cheapest" && i === 0}
              currency={result.currency}
              href={link(j.mode, j.from, j.to)}
              modeHref={link(j.mode)}
            />
          ))
        )}
      </div>
    </div>
  );
}
