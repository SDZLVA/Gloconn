import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-11-30): Tallinn Christmas Market 2026/27. Facts checked 2026-11-30 against visittallinn.ee (Christmas page,
 * trams, parking, Christmas things to do, winter), visitestonia.com (Tallinn Christmas market, Christmas in Tallinn, winter, cuisine),
 * tallinn.ee (tourist tickets, Old Town parking, entry permits, paid parking), ERR news and airport.ee (routes), tallink.com.
 * No fares are written in the text except published local transport and parking prices; flight and hotel prices come from the live searches.
 * Not verified: market opening hours, whether entry is free, exact tree-lighting date, taxi and ride-hail prices, ferry crossing times,
 * low-emission zone and height limits, 2026/27 route lists and start dates, origin ranking, airport parking.
 */

const TALLINN = { code: "TLL", name: "Tallinn", country: "Estonia", slug: "tallinn" } as const;
const HELSINKI = { code: "HEL", name: "Helsinki", country: "Finland", slug: "helsinki" } as const;
const STOCKHOLM = { code: "STO", name: "Stockholm", country: "Sweden", slug: "stockholm" } as const;
const RIGA = { code: "RIX", name: "Riga", country: "Latvia", slug: "riga" } as const;
const FRANKFURT = { code: "FRA", name: "Frankfurt", country: "Germany", slug: "frankfurt" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = TALLINN): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const HELSINKI_ROUTE = route(HELSINKI);
const STOCKHOLM_ROUTE = route(STOCKHOLM);
const RIGA_ROUTE = route(RIGA);
const FRANKFURT_ROUTE = route(FRANKFURT);

const FACTS = [
  { label: "Market dates", value: "20 Nov – 6 Jan" },
  { label: "Where", value: "Town Hall Square" },
  { label: "Tree claim", value: "Since 1441" },
  { label: "Award", value: "Best in Europe 2019" },
  { label: "Airport to centre", value: "Tram T2, ~15 min" },
  { label: "Old Town cars", value: "Closed 10:00–06:00" },
];

const EVENT = [
  "The Tallinn Christmas Market fills Town Hall Square in the medieval Old Town, with a big Christmas tree in the middle and stalls, decorations and lights around it. In 2026 it runs from 20 November to 6 January 2027.",
  "History: Visit Estonia says a Christmas tree has stood on this square since 1441, and calls it the first Christmas tree displayed in Europe. That is the tourist board's claim, so treat it as a local boast. The same board says the market won Best Christmas Market in Europe in 2019.",
  "What happens: Visit Tallinn says the tree lights go on at the First Sunday of Advent, and the Old Town fills with stalls, hot drinks and music. Visit Estonia also lists a children's merry-go-round and weekend stage shows where Santa hosts in several languages.",
  "Most other squares in Tallinn have their own tree and events too, so you can see more than the Old Town.",
];

const WHY_HOT = [
  { icon: "🎄", title: "Market is open now", text: "Open from 20 November to 6 January, so you can go any weekend in December or over New Year." },
  { icon: "✈️", title: "UK flights in winter", text: "Jet2 ran Christmas flights from Manchester, Edinburgh and Birmingham last winter. ERR reported two more for winter 2026: London Gatwick and Leeds Bradford." },
  { icon: "🎅", title: "Weekend shows", text: "Santa hosts stage shows on weekends, and there is a merry-go-round for children, says Visit Estonia." },
  { icon: "🛍️", title: "More markets in December", text: "Balti Jaam market runs 20 Nov to 6 Jan. EKA Christmas Market and the Open Air Museum Christmas village are on 12 and 13 Dec. Telliskivi market is on 19 Dec." },
];

const SPECIAL = [
  { icon: "🌭", title: "Estonian Christmas food", text: "Black pudding (blood sausage) and sauerkraut, sausage with potatoes, and gingerbread are all on the Visit Estonia lists." },
  { icon: "🍷", title: "Glögi", text: "Hot mulled wine, with or without alcohol. Hot chocolate is popular too." },
  { icon: "🧶", title: "Handmade gifts", text: "Local merchants sell woollen mittens, sweaters and wooden ornaments." },
  { icon: "🍞", title: "Black bread and smoked fish", text: "Dark rye bread and smoked fish like herring are typical Estonian food, says Visit Estonia." },
  { icon: "🧖", title: "Winter swimming and sauna", text: "Noblessner and Pirita harbour are official winter swimming spots with a sauna on site, says Visit Tallinn." },
];

const STAY = [
  "Old Town: closest to the market. It is a medieval centre inside a defensive wall, so you walk everywhere. It is busy and noisy on December weekends.",
  "Near Balti Jaam or the city centre: the tram T2 stops at Balti Jaam, the bus station and Vanasadam, so you can ride to the Old Town edge.",
  "December and the New Year are busy. Book early and pick free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress warm", text: "Visit Estonia says winter lasts roughly late November to early March, and temperatures are usually below zero. Bring layers, a hat, a scarf and warm socks." },
  { icon: "❄️", title: "Snow not guaranteed", text: "Snow usually comes from December to March, but it is not certain at Christmas." },
  { icon: "⛸️", title: "Skating", text: "Visit Tallinn lists the Old Town Ice Rink on Harju Street and Harju Hill, and an ice rink at Telliskivi." },
  { icon: "🕒", title: "Check the hours", text: "We could not find the daily opening hours or whether entry is free. Check christmasmarket.ee before you go." },
];

const ORIGINS: { city: string; r: FlightRoute; note: string }[] = [
  { city: "London", r: LONDON_ROUTE, note: "Direct flights from Gatwick, Luton and Stansted are on the airport winter list for 2025/26. Jet2 has announced Gatwick for winter 2026. Check dates." },
  { city: "Helsinki", r: HELSINKI_ROUTE, note: "Direct flights are listed. Tallink also runs year-round ferries Helsinki to Tallinn. We could not find the crossing time." },
  { city: "Stockholm", r: STOCKHOLM_ROUTE, note: "Direct flights are listed. Tallink says its Baltic Queen sails Stockholm to Tallinn every other day." },
  { city: "Riga", r: RIGA_ROUTE, note: "Direct flights are on the airport winter list for 2025/26. Check the current schedule." },
  { city: "Frankfurt", r: FRANKFURT_ROUTE, note: "Direct flights are on the airport winter list for 2025/26. Check the current schedule." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Tallinn Airport", text: "Tram line T2 stops at the airport, on the city side of the terminal, a couple of minutes from departures. Visit Tallinn says the ride from the centre takes about 15 minutes. The stop closest to the Old Town is A. Laikmaa." },
  { icon: "🚢", title: "From the port", text: "The Vanasadam tram stop is in front of Terminal A. From Terminal D it is about a 10-minute walk to the stop. Take T2 from there." },
  { icon: "🚆", title: "Train and bus stations", text: "Balti Jaam railway station is a T2 stop, next to Balti Jaam Market. The bus station tram stop is about 200 metres from the bus station." },
  { icon: "🎟️", title: "Tickets", text: "A 1-hour ticket is €2 and a Smartcard day ticket is €3, but that page was last updated in 2024. Drivers do not sell tickets and you cannot pay cash. Use a contactless bank card, Apple Pay or the official app." },
  { icon: "🚕", title: "Taxi", text: "We could not verify taxi or ride-hail fares. Ask the price first, or use the tram." },
  { icon: "🚗", title: "By car", text: "The Old Town is a pedestrian area. Motor vehicles are closed to it from 10:00 to 06:00, and later entry needs a permit from the city. Tour coaches may stop for up to 15 minutes at Falgi tee near Pikk Hermann tower and on Mere puiestee. Park outside the Old Town and walk. We could not find a low-emission zone or height limits." },
];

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

function CardGrid({ items }: { items: { icon: string; title: string; text: string }[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {items.map((t) => (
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
  );
}

export function TallinnChristmasMarket2026({ today }: { today: string }) {
  // First Friday-Sunday weekend from tomorrow in December (market runs to 6 January); January as a fallback.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2027-01", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}-${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "January"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Tallinn, Estonia", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"The Tallinn Christmas Market is open on Town Hall Square until 6 January. Here are the dates, what to eat, flights and ferries from five cities, and how to reach the square from the airport, the port or by car."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates from visittallinn.ee and visitestonia.com. Opening hours were not on the pages we checked, so confirm them on the market site."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.tallinnAerialNight} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Tallinn Christmas Market
          </h2>
          <Bullets items={EVENT} />
        </div>
      </section>

      <section id="why-hot" aria-labelledby="hot-title" className="scroll-mt-24 space-y-4">
        <h2 id="hot-title" className="text-2xl font-extrabold text-slate-900">
          Why it is hot now
        </h2>
        <CardGrid items={WHY_HOT} />
      </section>

      <section id="special" aria-labelledby="special-title" className="scroll-mt-24 space-y-4">
        <h2 id="special-title" className="text-2xl font-extrabold text-slate-900">
          What makes it special
        </h2>
        <CardGrid items={SPECIAL} />
      </section>

      <section id="getting-there" aria-labelledby="getting-there-title" className="scroll-mt-24 space-y-4">
        <h2 id="getting-there-title" className="text-2xl font-extrabold text-slate-900">
          Getting there
        </h2>
        {when && <p className="text-sm text-slate-500">Buttons below are set for the weekend of {when}. Change the dates on the next page.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORIGINS.map((c) => (
            <div key={c.city} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">✈ From {c.city}</p>
              <p className="mt-2 flex-1 text-sm text-slate-700">{c.note}</p>
              <div className="mt-4">
                <ButtonLink href={search(c.r, "flights")} primary>
                  Compare flights
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500">{"We picked these cities from the Tallinn Airport winter list and the ferry operators, not from visitor data. The airport says it publishes no ranking of origin markets. Routes can change."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.tallinnFestiveLights} />
        <div className="space-y-4 p-5 sm:p-7">
          <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
            Getting around in Tallinn: how to reach Town Hall Square
          </h2>
          <p className="text-sm text-slate-600">{"The square is in the pedestrian Old Town. The easy way in is the tram to the edge of the Old Town, then a short walk. Prices are indicative, so check them on the day."}</p>
          <CardGrid items={TRANSPORT} />
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Easiest way</p>
            <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take tram T2 from the airport, the port, Balti Jaam or the bus station, get off at the stop nearest the Old Town (A. Laikmaa) and walk in. Leave the car outside the Old Town."}</p>
            <p className="mt-3 text-xs text-slate-500">{"Indicative costs: 1-hour ticket about €2, day ticket on the Smartcard about €3. Paid parking per hour: Old Town about €6, Downtown about €4.80, City Centre about €1.50 on weekdays 07:00 to 19:00 and Saturday 08:00 to 15:00 (we converted the per-minute prices). The first 15 minutes are free if you show a parking clock. We could not verify car park day prices."}</p>
          </div>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.tallinnMarketChurch} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay in the Old Town or near a tram stop
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Tallinn hotels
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
        <CardGrid items={GOOD_TO_KNOW} />
      </section>

      <section className="rounded-3xl bg-brand-900 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-extrabold">Flight + hotel in one search</h2>
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Tallinn within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
