import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-11-30): Rovaniemi and Santa Claus Village, winter 2026/27. Facts checked 2026-11-30 against
 * santaclausvillage.info (opening hours and FAQ), santaclausoffice.com, visitrovaniemi.fi (village, flights, public transport,
 * getting around, SantaPark, northern lights, food), Finavia and Time Out (new routes). No fares are written in the text except
 * published local bus fares; flight and hotel prices come from the live searches the buttons open.
 * Not verified: village entry fee, Santa photo prices and queue rules, Santa's Express/Airport Express fare and journey time,
 * Bus 8 journey minutes, parking prices at the airport and village, winter tyre rules, train journey times, 2026 origin demand data.
 */

const ROVANIEMI = { code: "RVN", name: "Rovaniemi", country: "Finland", slug: "rovaniemi" } as const;
const BERLIN = { code: "BER", name: "Berlin", country: "Germany", slug: "berlin" } as const;
const HELSINKI = { code: "HEL", name: "Helsinki", country: "Finland", slug: "helsinki" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = ROVANIEMI): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const AMSTERDAM_ROUTE = route(ROUTE_CITIES.AMS);
const BERLIN_ROUTE = route(BERLIN);
const HELSINKI_ROUTE = route(HELSINKI);

const FACTS = [
  { label: "Santa Claus Office", value: "30 Nov – 3 Jan, 08:00–20:00" },
  { label: "Meet Santa", value: "Free of charge" },
  { label: "Arctic Circle line", value: "Free to cross" },
  { label: "Snowman World", value: "From 6 Dec, 10:00–20:00" },
  { label: "SantaPark", value: "To 23 Jan 2027" },
  { label: "From the city", value: "About 8 km north" },
];

const EVENT = [
  "Santa Claus Village is a cluster of shops, restaurants, hotels and Christmas attractions right on the Arctic Circle, about 8 km north of Rovaniemi, the capital of Finnish Lapland. The village says Santa lives there all year and welcomes visitors every day.",
  "History: the Roosevelt Cottage was finished on 11 June 1950 and became the first attraction in the village. Today the village says it gets more than half a million visitors a year.",
  "The Christmas season has already started. The Christmas House Santa Claus opened on 23 November, and the Santa Claus Office opens today, 30 November, and stays open daily to 3 January.",
  "What happens: you meet Santa at the Santa Claus Office, step over the Arctic Circle line in the central square, and post a card at Santa Claus Main Post Office, which the village calls the only official post office of Santa Claus.",
  "Not everything runs all year. Some services, like Snowman World and the reindeer and husky rides, depend on the snowy or Christmas season.",
];

const WHY_HOT = [
  { icon: "🎅", title: "Santa Claus Office opens today", text: "Daily 08:00 to 20:00 from 30 November to 3 January. From 4 January the hours are 09:00 to 18:00." },
  { icon: "✈️", title: "More flights", text: "Visit Rovaniemi lists direct flights from over 20 European cities. Finavia and Time Out name new routes from London Gatwick (British Airways), Newcastle (easyJet), Munich (Lufthansa) and Prague (Eurowings)." },
  { icon: "⛄", title: "Snowman World from 6 December", text: "Open daily 10:00 to 20:00 until 6 January, weather permitting." },
  { icon: "🎄", title: "Christmas Eve is open", text: "Christmas House Santa Claus is open 08:00 to 22:00 on 24 and 25 December. Some shops, like the Iittala store, are closed those two days." },
];

const SPECIAL = [
  { icon: "🦌", title: "Reindeer", text: "Santa Claus Reindeer is open daily 10:00 to 17:00 from 30 November to 10 January. Reindeer and sleigh rides are paid." },
  { icon: "🐕", title: "Husky rides", text: "Arctic Circle Husky Park is open 09:00 to 16:00 from 1 December to 28 February. Santa's Husky Rides in the village run 10:00 to 16:00 from 30 November." },
  { icon: "🍲", title: "Lappish food", text: "Local menus use reindeer, salmon and wild berries. Three Elves Restaurant in the village serves Lappish cuisine every day of the year." },
  { icon: "📮", title: "Arctic Circle stamp", text: "Santa Claus Main Post Office stamps cards with a special Santa Claus stamp that the village says is available only at the Arctic Circle. It is open 09:00 to 20:00 from 1 December to 6 January." },
  { icon: "🎢", title: "SantaPark", text: "An indoor Christmas theme park, open to 23 January 2027. Tickets are from €49 adult and €40 child (3 to 12), valid two consecutive days." },
];

const STAY = [
  "In the village: the Santa Claus Village site lists Arctic TreeHouse Hotel, Santa Claus Holiday Village, Glass Resort and Santa's Igloos Arctic Circle, with 71 glass igloos.",
  "In the city centre: for example Original Sokos Hotel Vaakuna. You are close to restaurants and the railway station, and Bus 8 runs to the village.",
  "December and the Christmas weeks are busy, so book early and pick free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress for deep cold", text: "It is outdoors at the Arctic Circle in winter. Bring warm boots, layers, a hat and gloves." },
  { icon: "🚫", title: "No drones", text: "The village is under 5 km from the airport. The village FAQ says you may not fly a drone without permission from air control." },
  { icon: "🏪", title: "Check each business", text: "The village has over 50 companies and each sets its own hours. Check the shop or ride you want." },
  { icon: "🌌", title: "Northern lights", text: "The season runs from late August to early April, and Finnish Lapland has around 150 nights a year with chances when the weather is clear. Book a guided aurora tour for the best view." },
];

const ORIGINS: { city: string; r: FlightRoute; note: string }[] = [
  { city: "London", r: LONDON_ROUTE, note: "Direct flights listed from Gatwick (easyJet, Norwegian, new British Airways) and Stansted (Ryanair, daily)." },
  { city: "Paris", r: PARIS_ROUTE, note: "Direct flights listed to Rovaniemi from Paris CDG (easyJet, Air France, Finnair in December and January)." },
  { city: "Amsterdam", r: AMSTERDAM_ROUTE, note: "KLM is listed with direct flights Amsterdam to Rovaniemi." },
  { city: "Berlin", r: BERLIN_ROUTE, note: "Direct flights listed with easyJet and Eurowings (Berlin Brandenburg)." },
  { city: "Helsinki", r: HELSINKI_ROUTE, note: "Finnair flies daily all year. Trains also run from Helsinki every day, and the night train has sleeping cabins." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Rovaniemi Airport", text: "Santa's Express and Airport Express buses run between the airport, Santa Claus Village and the railway station from November to March. You buy tickets on the bus, with no pre-booking. The airport is under 5 km from the village. We could not find the fare or journey time, so check airportbus.fi." },
  { icon: "🚌", title: "Bus 8 from the city", text: "Local Bus 8 runs year-round from Rovaniemi railway station to Santa Claus Village, about hourly. A single ticket is €3.60 cash from the driver, or €3.30 in the Waltti Mobile app. A 24-hour ticket is €9. We could not confirm the journey minutes." },
  { icon: "🚆", title: "From the railway station", text: "Trains arrive at Rovaniemi railway station (Ratakatu 3), which has a ticket machine but no service desk. Bus 8 starts here." },
  { icon: "🚌", title: "From the long-distance bus station", text: "Coaches use Rovaniemi bus station (Lapinkävijäntie 2). It has no service desk. Book on Matkahuolto and arrive 10 to 15 minutes early." },
  { icon: "🚕", title: "Taxi", text: "Taxis wait at the airport exit and in the city centre. By the village FAQ, the village is about 4 km from the airport and about 8 km from the city centre. Ask the price before you ride, and ride-hailing is not common." },
  { icon: "🚗", title: "By car", text: "Car rental desks at the airport include Avis, Sixt, Europcar and Green Motion. In the city centre parking is paid almost everywhere, €2 per hour at the machines. Those tickets are not valid at the airport or railway station. We could not verify parking at the village or winter tyre rules, so check with your rental company." },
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

export function RovaniemiSantaClausVillage2026({ today }: { today: string }) {
  // First Friday-Sunday weekend from tomorrow in December (Santa Claus Office is open to 3 January); January as a fallback.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2027-01", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}-${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "January"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Rovaniemi, Finland", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Santa Claus Village at the Arctic Circle is in full Christmas season, and the Santa Claus Office opens today, 30 November. Here are the dates, the flights from five cities, and how to reach the village from the airport, the station or by car."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates and hours from santaclausvillage.info, santaclausoffice.com and visitrovaniemi.fi. Each business sets its own hours, and they can change."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.rovaniemiCabinLights} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Santa Claus Village, Rovaniemi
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
        <p className="text-xs text-slate-500">{"The village pages we checked do not say whether entering the village is free, what Santa photos cost, or how queues work. Ask at the Santa Claus Office."}</p>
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
        <p className="text-xs text-slate-500">{"We picked these cities from the airlines listed by Visit Rovaniemi, not from 2026 visitor data, which we could not find. Routes and days can change. We found no train journey times, so check VR for the Helsinki trains."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Rovaniemi: how to reach Santa Claus Village
        </h2>
        <p className="text-sm text-slate-600">{"The village is on the Arctic Circle, about 8 km north of the city centre and under 5 km from the airport. Prices are indicative, so check them on the day."}</p>
        <CardGrid items={TRANSPORT} />
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Easiest way</p>
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: fly to Rovaniemi and take Santa's Express or Airport Express straight to the village. From the city, take Bus 8 from the railway station."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: Bus 8 about €3.60 one way (€3.30 in the app), 24-hour ticket €9; city-centre parking €2 per hour. We could not verify the airport bus fare or parking prices at the airport and the village."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.rovaniemiSnowCabins} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay in the village or in the city
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Rovaniemi hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Rovaniemi within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
