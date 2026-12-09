import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-08): Tomorrowland Thailand 2026. Facts checked 2026-12-08 against Tomorrowland (tomorrowland.com), Tourism Authority of Thailand, Bangkok Post, Nation Thailand, Pattaya Mail, Rome2Rio, Klook and Thailand Tourism news. Not verified: current ticket availability, the exact venue shuttle schedules and fares, and final taxi and van prices.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const PATTAYA = { code: "BKK", name: "Pattaya", country: "Thailand", slug: "pattaya" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = PATTAYA): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const SINGAPORE_ROUTE = route(ROUTE_CITIES.SIN);
const KL_ROUTE = route(ROUTE_CITIES.KUL);
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const SYDNEY_ROUTE = route(ROUTE_CITIES.SYD);

const FACTS = [
  { label: "Dates", value: "11-13 Dec 2026 (Fri-Sun)" },
  { label: "Venue", value: "Wisdom Valley, Chonburi" },
  { label: "Theme", value: "Consciencia" },
  { label: "Stages", value: "6, incl. Mainstage and CORE" },
  { label: "Expected crowd", value: "50,000+ a day" },
  { label: "Camping", value: "None on site" },
];

const EVENT = [
  "The festival runs from Friday 11 to Sunday 13 December 2026 at Wisdom Valley, in Khao Mai Kaew, Bang Lamung District, Chonburi, close to Pattaya (Tomorrowland, Bangkok Post).",
  "It has six stages, including the Mainstage, CORE and FREEDOM, and the theme is Consciencia (Tomorrowland, Nation Thailand).",
  "Reports expect more than 50,000 visitors a day, and the venue is described as around 237 acres, though some sources give a larger figure (Pattaya Mail, Thailand Tourism news).",
  "There is no camping on site. Visitors stay in hotels around Pattaya, Chon Buri and Rayong, and official hotel and shuttle packages exist. There is no same-day re-entry (Tomorrowland).",
];

const SPECIAL = [
  { icon: "🌏", title: "First in Asia", text: "The first full-scale Tomorrowland held in Asia." },
  { icon: "🎶", title: "Six stages", text: "Mainstage, CORE, FREEDOM and others, over three days." },
  { icon: "🌿", title: "Wisdom Valley", text: "A large purpose-built site in the countryside outside Pattaya." },
  { icon: "🏨", title: "Hotel packages", text: "Official hotel and shuttle packages are offered, as there is no camping." },
  { icon: "🏖️", title: "Beach before or after", text: "Pattaya's beaches and the Sanctuary of Truth are easy add-ons around the festival." },
  { icon: "☀️", title: "Dry season", text: "December is the cooler, drier season in this part of Thailand, but it is still hot in the day." },
];

const PLACES = [
  { name: "Wisdom Valley", line1: "Khao Mai Kaew, Chonburi", line2: "Festival site", note: "No same-day re-entry, so plan what you carry in." },
  { name: "Sanctuary of Truth", line1: "Pattaya", line2: "Carved wooden temple", note: "A good daytime visit before the festival." },
  { name: "Pattaya bay", line1: "City centre", line2: "Beach and boats", note: "Boat trips leave from the waterfront." },
  { name: "Bangkok", line1: "75 km north", line2: "Suvarnabhumi airport", note: "Most visitors fly into Bangkok and continue by road." },
];

const STAY = [
  "There is no camping, so you need a hotel. Official hotels are around Pattaya, Chon Buri and Rayong.",
  "Hotels with a festival shuttle save the road queues at the end of each night.",
  "Choose free cancellation, as plans can change.",
];

const GOOD_TO_KNOW = [
  { icon: "🎟️", title: "Tickets", text: "Tickets needed pre-registration. Check the official site for what is still available." },
  { icon: "🧴", title: "Sun and water", text: "Plan for heat and sun during the day." },
  { icon: "🚪", title: "No re-entry", text: "You cannot leave and return on the same day." },
  { icon: "🕒", title: "Leave time to travel", text: "Allow extra time between the airport and Pattaya." },
];
const TRANSPORT = [
  { icon: "🚌", title: "Bus", text: "A direct bus from the airport to Pattaya takes about 2 hours and costs around 190 baht (roughly €5), according to Rome2Rio and bus operators." },
  { icon: "🚕", title: "Taxi", text: "A taxi takes about 1 hour to 1 hour 15 and costs roughly €28 to €38 for the whole car. Agree the price or use the meter before you leave." },
  { icon: "🚐", title: "Van", text: "Shared vans are cheaper than a taxi and run between Bangkok and Pattaya." },
  { icon: "🚆", title: "Train", text: "A slow train runs from Lat Krabang near the airport to Pattaya for around 35 baht, but it is not practical with luggage." },
  { icon: "🚌", title: "Festival shuttles", text: "Official hotel and shuttle packages include transfers to the venue. Check the official site for schedules, which are not confirmed here." },
  { icon: "⚠️", title: "Expect queues", text: "Roads to the venue will be busy on 11 to 13 December, so leave early at the end of each night." },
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

export function TomorrowlandThailand2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "November"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Pattaya", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(SINGAPORE_ROUTE);
  const hotelsUrl = search(SINGAPORE_ROUTE, "hotels");
  const flightCards = [
    { title: "From Singapore", r: SINGAPORE_ROUTE, note: "Compare flights from Singapore to Bangkok." },
    { title: "From Kuala Lumpur", r: KL_ROUTE, note: "Compare flights from Kuala Lumpur to Bangkok." },
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Bangkok." },
    { title: "From Sydney", r: SYDNEY_ROUTE, note: "Compare flights from Sydney to Bangkok." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Pattaya, Thailand", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Tomorrowland arrives in Asia for the first time, with a full-scale festival from 11 to 13 December at Wisdom Valley, near Pattaya. It is a short trip from Bangkok's main airport, but there is no camping on site, so the hotel and the transfers matter. Here is what to know."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Crowd and venue-size figures come from press reports and differ between sources. Check the official site for tickets and the latest rules."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.tmlBay} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Tomorrowland&apos;s first full festival in Asia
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
          Around Pattaya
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
                    {t.city} → Pattaya{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>


      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Pattaya: from Bangkok airport to the festival
        </h2>
        <p className="text-sm text-slate-600">{"Most international visitors land at Bangkok's Suvarnabhumi airport, about 75 km from Pattaya. Prices are in euros or baht and may change, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: book an official hotel and shuttle package, and take a taxi or pre-booked van from the airport to Pattaya."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: bus around 190 baht, taxi roughly €28 to €38, train around 35 baht. Check the festival shuttle prices on the official site."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.tmlSkyline} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Book a hotel with shuttle access
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Pattaya hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Pattaya within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
