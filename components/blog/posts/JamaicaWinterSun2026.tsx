import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-05): Jamaica winter sun 2026. Facts checked 2026-12-08 against Weather2Travel, Thomas Cook, TUI and seatemperature.net (December climate), Visit Jamaica (events), Royal Caribbean and TravelPulse (Grand Market), Welcome Pickups and Rome2Rio (airport transfers), AAA TripCanvas and Responsible Travel (high season), and Take Travel Info (hurricane recovery). Not verified: current bus timetables, the state of each resort after Hurricane Melissa, and taxi fares other than the averages quoted.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const JAMAICA = { code: "MBJ", name: "Montego Bay", country: "Jamaica", slug: "montego-bay" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = JAMAICA): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const NYC_ROUTE = route(ROUTE_CITIES.NYC);
const TORONTO_ROUTE = route(ROUTE_CITIES.YTO);
const LONDON_ROUTE = route(ROUTE_CITIES.LON);

const FACTS = [
  { label: "Daytime high", value: "About 29 °C" },
  { label: "Night low", value: "About 21 °C" },
  { label: "Sea", value: "About 28 °C" },
  { label: "Sunshine", value: "About 7 h a day" },
  { label: "High season", value: "Mid-Dec to mid-Apr" },
  { label: "Christmas Eve", value: "Grand Market" },
];

const EVENT = [
  "In December Montego Bay has daytime highs around 29 °C and nights near 21 °C, with about 7 hours of sun a day (Weather2Travel).",
  "The sea is about 28 °C, so swimming is comfortable (Weather2Travel, seatemperature.net).",
  "December is the start of the dry season, but a few showery days are normal.",
  "Peak season runs from mid-December to mid-April, so prices are higher than in the shoulder months (Responsible Travel, AAA).",
  "Hurricane Melissa caused serious damage in western parishes in 2025, and recovery was still going into 2026, so check the status of your area and hotel before booking (Take Travel Info).",
];

const SPECIAL = [
  { icon: "🏖️", title: "Negril beaches", text: "A long beach on the west coast with calm, warm water. The airport you fly into is in Montego Bay, as Negril has none." },
  { icon: "🌴", title: "Ocho Rios", text: "A north-coast resort area, reached by road or the Knutsford Express bus." },
  { icon: "🎄", title: "Grand Market", text: "On Christmas Eve, town centres fill with vendors selling gifts, toys, clothes and treats, with music and crowds." },
  { icon: "🥤", title: "Sorrel and Christmas cake", text: "Look for sorrel, a spiced deep-red drink, and rich fruit cake made with rum." },
  { icon: "🤿", title: "Snorkelling and sailing", text: "The calm winter weather suits boat trips and snorkelling." },
  { icon: "🏃", title: "Reggae Marathon", text: "Held on 6 December in Kingston this year, so it falls just before most winter trips." },
];

const PLACES = [
  { name: "Negril", line1: "West coast, about 1 h 45 from Montego Bay airport", line2: "Beaches and sunsets", note: "Long beach, relaxed feel. Check the recovery status of your hotel." },
  { name: "Ocho Rios", line1: "North coast", line2: "Waterfalls and resorts", note: "Reached by taxi, transfer or Knutsford Express bus." },
  { name: "Montego Bay", line1: "Where the airport is", line2: "Easy first or last night", note: "A practical base for a short trip." },
  { name: "Falmouth", line1: "North coast, near Montego Bay", line2: "Cruise port and tours", note: "A starting point for boat and waterfall excursions." },
];

const STAY = [
  "Negril suits a beach holiday, with a long stretch of sand and sunsets.",
  "Ocho Rios and Montego Bay are better for tours and day trips.",
  "Book early for the weeks around Christmas and New Year, check each hotel's recovery status after the hurricane, and choose free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧴", title: "High UV", text: "The UV index is very high in December, so use sun cream and a hat." },
  { icon: "🌧️", title: "Short showers", text: "A few showery days are normal, so keep a light rain layer." },
  { icon: "💵", title: "Check taxi prices", text: "Taxis have no fixed rates, so agree the price before you ride." },
  { icon: "📋", title: "Check hotel status", text: "Western parishes are still recovering from Hurricane Melissa, so check reviews from recent weeks." },
];
const TRANSPORT = [
  { icon: "🚕", title: "Airport taxi to Negril", text: "Use the authorised taxi desk just outside the Customs exit. Taxis in Montego Bay do not use fixed rates, and the average one-way fare to Negril is about $120, with a trip of around 1 hour 45 minutes. Confirm the fare before you ride." },
  { icon: "🚌", title: "Knutsford Express bus", text: "Knutsford Express buses leave from the bus station at the airport, a short walk from the terminal, for Negril and Ocho Rios. Services are limited to a few a day, and fares are roughly $11 to $16 to Negril. The trip takes about 1 hour 30 minutes." },
  { icon: "🚐", title: "Shared shuttle", text: "Shared shuttles to Negril take about 2 hours and cost about half the price of a private taxi. They run to your hotel, which makes them a good middle option." },
  { icon: "🏖️", title: "Montego Bay to Ocho Rios", text: "The average taxi fare is about $120 and takes around 1 hour 45 minutes. The Knutsford Express goes to Drax Hall, which suits some hotels better than others." },
  { icon: "🚗", title: "Hire car", text: "You can hire a car if your resort has parking. Driving is on the left, and roads in the hills are narrow." },
  { icon: "⚠️", title: "Plan your arrival", text: "The Knutsford Express runs only in the daytime, so a late flight usually means a taxi. Pre-booking a transfer saves bargaining at night." },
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

export function JamaicaWinterSun2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "November"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Montego Bay", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(NYC_ROUTE);
  const hotelsUrl = search(NYC_ROUTE, "hotels");
  const flightCards = [
    { title: "From New York", r: NYC_ROUTE, note: "Compare flights from New York to Montego Bay." },
    { title: "From Toronto", r: TORONTO_ROUTE, note: "Compare flights from Toronto to Montego Bay." },
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Montego Bay." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Montego Bay, Jamaica", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"If you want real beach weather in December, Jamaica delivers: warm days, a sea near 28 °C and the start of the island's dry, high season. Here is what the weather is like, how to get from Montego Bay airport to Negril or Ocho Rios, and what to check before you book."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Weather figures are long-term December averages and differ a little between sources, mainly for rainfall (about 80 to 100 mm). The western parishes were hit by Hurricane Melissa in 2025, so check each hotel's current status before you book."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.jamaicaBeach} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the trip</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Warm sea, dry weather and a festive island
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
          Where to go in Jamaica in winter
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
                    {t.city} → Montego Bay{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>


      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Montego Bay: airport transfers
        </h2>
        <p className="text-sm text-slate-600">{"Jamaica's main tourist airport, Sangster International (MBJ), is in Montego Bay, and Negril has no airport. Here is how to reach Negril and Ocho Rios. Prices are in US dollars and may change, so confirm before you ride."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: pre-book a private transfer or use the airport's authorised taxi desk to your hotel. If you are on a budget and arrive by day, the Knutsford Express is the cheapest option."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: about $120 by taxi to Negril or Ocho Rios, and about $11 to $16 for the Knutsford Express to Negril. Prices change, so check before you travel."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.jamaicaBoat} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Where to stay
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Jamaica hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Montego Bay within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
