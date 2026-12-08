import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-02): Madeira New Year's Eve 2026. Facts checked 2026-12-08 against Visit Madeira (visitmadeira.com), Visit Portugal, Lusa and Times of Madeira (2025 fireworks reports), Madeira Island News, Pixidia (2026-27 calendar), Welcome Pickups, To and From the Airport, Living Tours and Portugal Getaways. Not verified: the 2026 fireworks figures (the numbers quoted are from 2025), the Aerobus fare, and where the viewing areas will be restricted.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const MADEIRA = { code: "FNC", name: "Funchal", country: "Portugal", slug: "funchal" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = MADEIRA): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LISBON_ROUTE = route(ROUTE_CITIES.LIS);
const PORTO_ROUTE = route(ROUTE_CITIES.OPO);
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const MADRID_ROUTE = route(ROUTE_CITIES.MAD);

const FACTS = [
  { label: "Fireworks", value: "31 Dec, at midnight" },
  { label: "Christmas lights", value: "1 Dec – 10 Jan" },
  { label: "Market Night", value: "23 Dec, Mercado dos Lavradores" },
  { label: "Last year's show", value: "8 min, 97,000 shots" },
  { label: "December high", value: "About 21 °C" },
  { label: "Hotels", value: "Near full at New Year" },
];

const EVENT = [
  "The fireworks start at midnight on 31 December. Last year's show lasted 8 minutes, with 97,000 shots from 58 launch sites and 22 tonnes of fireworks (Lusa, Times of Madeira).",
  "Funchal's Christmas lights run from 1 December 2026 to 10 January 2027, according to an official calendar that may change (Pixidia, Visit Madeira).",
  "On 23 December, the Noite do Mercado fills the streets around the Mercado dos Lavradores with Christmas shopping and carols (Visit Portugal).",
  "Last year more than 30,000 people gathered at the port, including about 22,000 cruise passengers, and hotels were near 100 percent full (Times of Madeira, Madeira Island News).",
];

const SPECIAL = [
  { icon: "🎆", title: "The fireworks", text: "Eight minutes of shots from sites all around the bay, best seen from the sea or the hillside above Funchal." },
  { icon: "💡", title: "Christmas lights", text: "Light corridors along the main avenues and the amphitheatre, switched on at nightfall on 1 December." },
  { icon: "🛒", title: "Noite do Mercado", text: "On 23 December, locals shop and sing carols around the Mercado dos Lavradores." },
  { icon: "🛳️", title: "Ships in the bay", text: "Cruise ships and sailing boats crowd the harbour on New Year's Eve, adding to the lights on the water." },
  { icon: "🎄", title: "Christmas market", text: "A Christmas market on Avenida Arriaga runs over the same weeks as the lights." },
  { icon: "☀️", title: "Mild winter", text: "December highs are around 21 °C in Funchal, but a rain jacket is wise." },
];

const PLACES = [
  { name: "Funchal harbour", line1: "The waterfront", line2: "Very busy on 31 December", note: "Arrive early, as the port and avenues fill up long before midnight." },
  { name: "Avenida Arriaga", line1: "Centre of Funchal", line2: "Christmas market and lights", note: "A good evening walk through the lights before the fireworks." },
  { name: "Mercado dos Lavradores", line1: "Old town", line2: "Night market on 23 Dec", note: "The market is busiest on 23 December." },
  { name: "Hillside viewpoints", line1: "Above the bay", line2: "Wide views", note: "Staying on the hillside gives you the amphitheatre view without the harbour crowds." },
];

const STAY = [
  "Hotels were close to 100 percent full at New Year last year, so book as early as you can.",
  "Staying near the harbour or on the hillside above puts the fireworks within walking distance.",
  "Choose free cancellation, as the programme and rules can change.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress in layers", text: "It is mild in the day, but the evening wait for midnight can be cool and damp." },
  { icon: "⏰", title: "Arrive early", text: "Streets near the harbour fill long before midnight." },
  { icon: "🌧️", title: "Weather can interfere", text: "Low cloud, wind and light rain affected visibility in parts of town at last year's show." },
  { icon: "💶", title: "Cash for the bus", text: "The Aerobus takes cash only." },
];
const TRANSPORT = [
  { icon: "🚌", title: "Aerobus", text: "The airport bus runs from outside arrivals to Funchal every 15 to 30 minutes from about 05:30 to 01:00, and takes about 30 minutes. It stops near most hotels. Pay in cash, as it does not take cards, and check the current fare with the operator because sources differ." },
  { icon: "🚕", title: "Taxi", text: "Taxis use a meter that starts at €4 on weekdays, with 20 percent more at night and on weekends and holidays. A luggage fee of €1.50 applies. The fare to central Funchal is around €30 and takes 20 to 30 minutes." },
  { icon: "🚗", title: "Pre-booked transfer", text: "A fixed-price transfer avoids bargaining and the night surcharge, which matters on New Year's Eve." },
  { icon: "🚶", title: "In Funchal", text: "The centre, the lights and the harbour are walkable. On 31 December, expect closures around the harbour and the avenues, so plan to walk." },
  { icon: "🚗", title: "Hire car", text: "A car helps for the rest of the island but is a hindrance on New Year's Eve, because of closures and parking." },
  { icon: "⚠️", title: "Book transport early", text: "Taxis are hard to find in the hours around midnight. Plan your return or stay within walking distance." },
];

const TRAINS: { city: string; time?: string }[] = [];

const linkRel = "noopener noreferrer sponsored nofollow";

function ButtonLink({ href, children, external = false, primary = false }: { href: string; children: React.ReactNode; external?: boolean; primary?: boolean }) {
  const cls = primary
    ? "inline-flex min-h-10 items-center justify-center rounded-xl bg-brand-700 px-4 text-sm font-bold text-white hover:bg-brand-800"
    : "inline-flex min-h-10 items-center justify-center rounded-xl border border-slate-300 bg-white px-4 text-sm font-bold text-slate-800 hover:border-brand-700 hover:text-brand-700";
  return external ? (
    <a href={href} target="_blank" rel={linkRel} className={cls}>
      {children} ↗
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((p) => (
        <li key={p} className="flex gap-2 text-slate-700">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-700" />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}

export function MadeiraNewYearsEve2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "November"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Funchal", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(LISBON_ROUTE);
  const hotelsUrl = search(LISBON_ROUTE, "hotels");
  const flightCards = [
    { title: "From Lisbon", r: LISBON_ROUTE, note: "Compare flights from Lisbon to Funchal." },
    { title: "From Porto", r: PORTO_ROUTE, note: "Compare flights from Porto to Funchal." },
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Funchal." },
    { title: "From Madrid", r: MADRID_ROUTE, note: "Compare flights from Madrid to Funchal." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Funchal, Portugal", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Madeira has one of the most famous New Year's Eve fireworks in Europe, set in the natural amphitheatre of Funchal Bay. The whole island is lit up from 1 December, and hotels fill up well ahead. Here is what to expect, how to get from the airport to Funchal, and when to book."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"The fireworks figures are from the 2025 show, and the 2026 programme may change. Dates for the lights come from a 2026-27 calendar that notes it may be updated."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.madeiraBay} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Midnight over the amphitheatre of Funchal
          </h2>
          <Bullets items={EVENT} />
        </div>
      </section>

      <section id="special" aria-labelledby="special-title" className="scroll-mt-24 space-y-4">
        <h2 id="special-title" className="text-2xl font-extrabold text-slate-900">
          What makes it special
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {SPECIAL.map((t) => (
            <li key={t.title} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-bold text-slate-900">
                <span aria-hidden="true" className="mr-2">
                  {t.icon}
                </span>
                {t.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="places-title" className="space-y-4">
        <h2 id="places-title" className="text-2xl font-extrabold text-slate-900">
          Where to watch and walk
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {PLACES.map((m) => (
            <li key={m.name} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-extrabold text-slate-900">{m.name}</p>
              <p className="mt-1 text-sm font-semibold text-brand-700">{m.line1}</p>
              <p className="text-sm text-slate-600">{m.line2}</p>
              <p className="mt-1 text-sm text-slate-700">{m.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="getting-there" aria-labelledby="getting-there-title" className="scroll-mt-24 space-y-4">
        <h2 id="getting-there-title" className="text-2xl font-extrabold text-slate-900">
          Getting there
        </h2>
        {when && <p className="text-sm text-slate-500">Buttons below are set for the weekend of {when}. Change the dates on the next page.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {flightCards.map((c) => (
            <div key={c.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">✈ {c.title}</p>
              <p className="mt-2 flex-1 text-sm text-slate-700">{c.note}</p>
              <div className="mt-4">
                <ButtonLink href={search(c.r, "flights")} primary>
                  Compare flights
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
        {TRAINS.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">🚆 By train</p>
            <p className="mt-1 text-sm text-slate-700"></p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TRAINS.map((t) => {
                const url = trainFrom(t.city);
                return url ? (
                  <ButtonLink key={t.city} href={url} external>
                    {t.city} → Funchal{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>


      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Funchal: from the airport to the city
        </h2>
        <p className="text-sm text-slate-600">{"Madeira airport is about 20 minutes by road from Funchal, and on New Year's Eve traffic and closures can slow the way in. Here is how to get to the city. Prices are in euros and may change, so check them on the day."}</p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {TRANSPORT.map((t) => (
            <li key={t.title} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-bold text-slate-900">
                <span aria-hidden="true" className="mr-2">
                  {t.icon}
                </span>
                {t.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">{t.text}</p>
            </li>
          ))}
        </ul>
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Easiest way</p>
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take a taxi or pre-booked transfer from the airport, stay within walking distance of the harbour or the hillside viewpoint, and walk on New Year's Eve."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: a taxi to Funchal is around €30 (more at night and on weekends), with €1.50 per bag. Check the Aerobus fare before you travel."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.madeiraPalms} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Book early and stay central
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Madeira hotels
            </ButtonLink>
            {bookingUrl && (
              <ButtonLink href={bookingUrl} external>
                See on Booking.com
              </ButtonLink>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="good-title" className="space-y-4">
        <h2 id="good-title" className="text-2xl font-extrabold text-slate-900">
          Good to know
        </h2>
        <ul className="grid gap-3 sm:grid-cols-2">
          {GOOD_TO_KNOW.map((t) => (
            <li key={t.title} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="font-bold text-slate-900">
                <span aria-hidden="true" className="mr-2">
                  {t.icon}
                </span>
                {t.title}
              </p>
              <p className="mt-1 text-sm text-slate-600">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-3xl bg-brand-900 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-extrabold">Flight + hotel in one search</h2>
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Madeira within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
