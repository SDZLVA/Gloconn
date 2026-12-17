import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-16): Kraków Christmas market 2026 (Rynek Główny, szopki, food, getting around).
 * Facts checked 2026-12-16 against krakow.pl (Kraków city: SCT low-emission zone, szopki UNESCO news), ich.unesco.org (szopka inscription 2018),
 * the City of Kraków market dates as reported by WAUG (27 Nov to 1 Jan, opening 28 Nov 12:00), loudavymkrokem.cz (programme, hours, closures),
 * visitkrakow.com (airport train, Zone A car ban), inyourpocket.com, Lonely Planet, cestee.com, Polish Civil Aviation Authority (ULC) 2025 city-pair
 * statistics, Ryanair corporate news (Kraków winter 2026) and aviation24.be (passenger figures).
 * No fares are written in the text. Only the airport-train fare (about 20 zl, several sources agree) is given as indicative.
 * Not verified: stall opening hours (sources conflict: 9:00-22:00/23:00 vs 10:00-20:00), 24/25/26 Dec market hours, Mały Rynek end date
 * (3 Jan vs 6 Jan), city ticket prices (sources differ), parking tariffs, taxi fares, coach and camper rules, direct-flight claims per airline.
 */

const KRAKOW = ROUTE_CITIES.KRK;
const OSLO = { code: "OSL", name: "Oslo", country: "Norway", slug: "oslo" } as const;
const FRANKFURT = { code: "FRA", name: "Frankfurt", country: "Germany", slug: "frankfurt" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = KRAKOW): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const MILAN_ROUTE = route(ROUTE_CITIES.MIL);
const OSLO_ROUTE = route(OSLO);
const FRANKFURT_ROUTE = route(FRANKFURT);

const FACTS = [
  { label: "Main market", value: "27 Nov – 1 Jan 2027" },
  { label: "Where", value: "Rynek Główny, Old Town" },
  { label: "Stalls", value: "About 100" },
  { label: "Entry", value: "Free" },
  { label: "Carol parade", value: "Sat 19 Dec" },
  { label: "Christmas Eve", value: "24 Dec is a public holiday" },
];

const EVENT = [
  "Kraków's Christmas market (Jarmark Bożonarodzeniowy) fills the Main Market Square, one of the largest medieval squares in Europe. Wooden stalls stand between the Cloth Hall and St. Mary's Basilica, and the Old Town has been UNESCO-listed since 1978.",
  "The City of Kraków lists the market from 27 November 2026 to 1 January 2027, with the official opening on Saturday 28 November at 12:00. Traders come from Poland and several other countries, and the city counts about 100 stalls.",
  "Saturday 19 December: a carol parade walks from the Barbican to the market stage (programme listed by one source, so check the day before).",
  "Early December is szopki season: the 84th Kraków nativity-scene contest was held on 3 December at the Adam Mickiewicz monument. The winning cribs are shown in an exhibition at Krzysztofory Palace (Museum of Kraków) that runs into early 2027.",
];

const SPECIAL = [
  { icon: "🏰", title: "Szopki: crib art on UNESCO's list", text: "A szopka is a lightweight crib with the nativity scene framed by Kraków's towers and houses. The tradition dates to the 19th century and was inscribed by UNESCO in 2018 (City of Kraków, UNESCO)." },
  { icon: "🧀", title: "Grilled oscypek", text: "Smoked highland sheep cheese, usually served hot with cranberry jam. Look for it at the food stalls on the square." },
  { icon: "🥟", title: "Pierogi and hot snacks", text: "Dumplings, kiełbasa sausage, zapiekanka (a long toasted baguette) and obwarzanek (ring-shaped bread) are listed among the market classics." },
  { icon: "🍷", title: "Grzaniec (mulled wine)", text: "Warm spiced wine in a cup, the standard drink of the market. Most stands also sell hot chocolate." },
  { icon: "🎄", title: "Glass baubles and crafts", text: "Hand-made glass decorations, wax candles, embroidered cloths and wooden toys. A neighbouring craft market runs on Mały Rynek." },
];

const PLACES = [
  { name: "Rynek Główny", line1: "The main market, to 1 January 2027", line2: "Between the Cloth Hall and St. Mary's Basilica", note: "Hours differ between sources, so check krakow.pl before a late visit. Stall hours on 24 to 26 December were not published." },
  { name: "Mały Rynek", line1: "Second, smaller craft market", line2: "From 30 November, about 64 stalls", note: "Close to the main square. The end date is given as 3 January by one source and 6 January by another." },
  { name: "Krzysztofory Palace", line1: "Szopki exhibition", line2: "Museum of Kraków, Rynek Główny 35", note: "Winning cribs from the December contest. Check the museum for opening days over Christmas." },
  { name: "Kazimierz", line1: "Old Jewish quarter", line2: "About 20 to 25 minutes on foot from the Rynek", note: "A quieter place to eat after the crowds of the main square." },
];

const STAY = [
  "Old Town: walk to the market in minutes. Best atmosphere, busiest and priciest in December.",
  "Near Kraków Główny station: the Old Town edge, about a 10 to 15 minute walk from the Rynek, handy for the airport train.",
  "Kazimierz: about 20 to 25 minutes on foot or by tram from the Rynek, with many restaurants.",
];

const GOOD_TO_KNOW = [
  { icon: "🕓", title: "It gets dark early", text: "In early to mid December the sun sets around 15:40 (sunset time from one source), so the lights are on before 16:00." },
  { icon: "🎁", title: "24 to 26 December", text: "24 December is a public holiday in Poland, and shops are closed from 24 to 26 December. Museums are closed on 24 and 25, a few open on 26. Check stall hours before you go." },
  { icon: "🧂", title: "Salt mine day trip", text: "The Wieliczka Salt Mine is reached by SKA1 train from Kraków Główny in about 20 to 30 minutes. One source lists it closed on 24 and 25 Dec and 1 Jan." },
  { icon: "🧥", title: "Dress warm", text: "It is cold and often wet in Kraków in winter. Wear shoes with grip: the Rynek is paved with stone." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Kraków Airport (Balice)", text: "The SKA1 train takes about 17 to 20 minutes to Kraków Główny, with trains about every 30 minutes (Koleje Małopolskie). Buses 208 and 209 by day and night bus 902 also go to the station. A taxi or Uber/Bolt takes about 20 to 30 minutes to the Old Town." },
  { icon: "🚆", title: "From Kraków Główny station", text: "The station is at the north-east edge of the Old Town. Walk about 10 to 15 minutes (around 1 km) through Galeria Krakowska, past St. Florian's Gate, to the Rynek." },
  { icon: "🚌", title: "From the long-distance bus station", text: "The MDA bus station is next to the train station, so the walk to the Rynek is the same: about 1 km." },
  { icon: "🚋", title: "By tram or bus", text: "Trams do not run through the Rynek. They stop on the Planty ring around the Old Town, then you walk a few minutes. Trams run roughly 5:00 to 23:00, and night buses replace them after that (visitkrakow.com)." },
  { icon: "🚗", title: "By private car", text: "The Rynek and most streets around it are in Zone A, where car traffic is prohibited. The Old Town is largely closed to non-residents. Park outside and walk or take a tram. A low-emission zone (SCT) has covered about 60% of the city, including the centre, since 1 January 2026. Cars with foreign plates must register online at sct.zdmk.krakow.pl before entering, even if compliant (City of Kraków)." },
  { icon: "⚠️", title: "Other limits", text: "I found no verified rule on campers or coaches, so check with your hotel. Paid parking is zone-based, enforced and often hard to find in the centre. Park-and-ride lots exist on the edge of the city." },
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

/** Fixed windows inside the market season (it ends on 1 Jan); the first one that starts after today. */
const WINDOWS = [
  { departureDate: "2026-12-17", returnDate: "2026-12-20" },
  { departureDate: "2026-12-28", returnDate: "2026-12-31" },
] as const;

export function KrakowChristmasMarket2026({ today }: { today: string }) {
  const win = WINDOWS.find((w) => w.departureDate > today) ?? null;
  const dates = win ? { departureDate: win.departureDate, returnDate: win.returnDate } : null;
  const when = win ? `${Number(win.departureDate.slice(8))}–${Number(win.returnDate.slice(8))} December` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From London", r: LONDON_ROUTE, note: "London is the No. 1 city link of Kraków airport (Polish Civil Aviation Authority, 2025). Compare flights from London to Kraków." },
    { title: "From Milan", r: MILAN_ROUTE, note: "Milan was No. 2 in 2025, ahead of Rome. Compare flights from Milan to Kraków." },
    { title: "From Oslo", r: OSLO_ROUTE, note: "Oslo was No. 4 in 2025 and is a long-time Kraków route. Compare flights from Oslo to Kraków." },
    { title: "From Frankfurt", r: FRANKFURT_ROUTE, note: "Frankfurt was No. 5 in 2025. Compare flights from Frankfurt to Kraków." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Kraków, Poland", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Kraków's Christmas market is open right now. It runs on the Main Square until 1 January 2027, with a carol parade on Saturday 19 December. It is also a busy winter airport: Kraków handled nearly 12.7 million passengers in the first ten months of 2026, and Ryanair has 67 routes there this winter. Here are the dates, what to eat, and how to reach the square from the airport, the station or by car."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates from the City of Kraków and local guides. Daily stall hours differ between sources, so check krakow.pl before you go."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.krakowChristmasTree} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the market</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stalls, carols and cribs on a medieval square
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
          Where to go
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
        <p className="text-sm text-slate-600">{"Origins are the biggest city links of Kraków airport in 2025 (Polish Civil Aviation Authority). Kraków has no rail link from these cities that is worth comparing, so use flights."}</p>
        {when && <p className="text-sm text-slate-500">Buttons below are set for {when}, inside the market season. Change the dates on the next page.</p>}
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
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Kraków: how to reach the Main Square
        </h2>
        <p className="text-sm text-slate-600">{"The market is on Rynek Główny, inside a pedestrian Old Town. Every route ends on foot. Prices are indicative, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take the SKA1 train from the airport to Kraków Główny, then walk 10 to 15 minutes to the Rynek. Leave the car outside the centre."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: the airport train single is from about 20 zł (several sources agree). Trains need their own ticket: city tram and bus tickets are not valid on them. City tram and bus single tickets cost a few złoty, but the sources differ, so buy at the stop or in the ticket app. I found no reliable parking tariff for the centre."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.krakowTownHall} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Sleep in the Old Town, near the station or in Kazimierz
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Kraków hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Kraków within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
