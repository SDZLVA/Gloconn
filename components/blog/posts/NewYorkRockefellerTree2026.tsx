import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-01): New York, Rockefeller Center Christmas Tree lighting (2 Dec 2026) and the holiday season.
 * Facts checked 2026-12-01 against NBCUniversal (broadcast), Time Out New York (tree and ceremony guide), Rockefeller Center
 * (Top of the Rock holiday page and December guide), bryantpark.org and 6sqft (Winter Village), MTA (JFK and Newark guides, fares,
 * Congestion Relief Zone), Euronews/Expedia and Tripadvisor index via Travel Agent Central (demand), Euronews (new routes).
 * No fares are written for flights or hotels; prices come from the live searches the buttons open.
 * Not verified: nonstop service from Paris, Milan, Dublin and Toronto, flight durations, taxi fares, Midtown parking prices,
 * where the public may stand on the night, which subway lines other than the F stop at 47-50 Sts, 2026 street closures
 * (last year's pattern is described and labelled), Rockefeller rink prices and end date.
 */

const DUBLIN = { code: "DUB", name: "Dublin", country: "Ireland", slug: "dublin" } as const;
const NEW_YORK = ROUTE_CITIES.NYC;
const route = (from: FlightRoute["from"]): FlightRoute => ({ slug: `${from.slug}-to-${NEW_YORK.slug}`, from, to: NEW_YORK });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const MILAN_ROUTE = route(ROUTE_CITIES.MIL);
const DUBLIN_ROUTE = route(DUBLIN);
const TORONTO_ROUTE = route(ROUTE_CITIES.YTO);

const FACTS = [
  { label: "Tree lighting", value: "Wed 2 Dec 2026" },
  { label: "TV show (NBC)", value: "From 8pm ET" },
  { label: "Tree height", value: "76 ft Norway spruce" },
  { label: "Tree lit daily", value: "05:00 – midnight" },
  { label: "Lights go off", value: "9 Jan 2027" },
  { label: "Top of the Rock", value: "3 Dec – 3 Jan" },
];

const EVENT = [
  "Every year a big evergreen is put up in front of 30 Rockefeller Plaza in Midtown Manhattan, and a live TV show switches the lights on. The 2026 tree is a Norway spruce from West Edmeston, New York, 76 feet tall, and it arrived on 7 November.",
  "History: the Rockefeller Center tree tradition is much older than the TV show. We could not confirm the first-tree story from a source we trust, so we do not repeat it here.",
  "Lighting night is Wednesday 2 December. NBC shows the two-hour Christmas in Rockefeller Center live from 8pm Eastern, with a bonus hour from 7pm on local NBC stations. Cynthia Erivo hosts, with Kelly Clarkson, Alanis Morissette, Brad Paisley, the Radio City Rockettes and more.",
  "The tree is topped by a 900-pound Swarovski star. Time Out puts the lights at more than 50,000 LEDs, while NBC only says tens of thousands. After the season the tree goes to Habitat for Humanity and is milled into lumber.",
  "Time check for Europe: 8pm in New York is 01:00 in London and 02:00 in Italy, Germany and France, on the night of 2 to 3 December.",
];

const WHY_HOT = [
  { icon: "🎄", title: "The tree is lit tomorrow", text: "Wednesday 2 December. The tree then stays lit every day 05:00 to midnight (24 hours on Christmas Day, 05:00 to 21:00 on New Year's Eve) until 9 January 2027." },
  { icon: "🔎", title: "Top winter searches", text: "Expedia's winter outlook, reported by Euronews, puts New York in the top three most-searched winter destinations (with Paris and Amsterdam). Tripadvisor's early winter index lists New York as the number 1 US destination." },
  { icon: "📅", title: "Best day to book the flight", text: "Expedia says 4 December is one of the cheapest days to fly internationally, while 16 and 19 December are the most expensive." },
  { icon: "✈️", title: "More London flights", text: "American Airlines is adding a fourth daily JFK to London Heathrow flight from 28 March 2027, and Virgin Atlantic is strengthening its Heathrow to JFK service." },
];

const SPECIAL = [
  { icon: "⛸️", title: "Ice skating", text: "Bryant Park's Bank of America Winter Village has a free-entry rink (reserve a free timed ticket for own-skate sessions). Skate hire is extra. The Rockefeller Center rink is closed on 1 and 2 December for the lighting." },
  { icon: "🛍️", title: "Holiday shops", text: "The Winter Village shops at Bryant Park (more than 180 vendors) are open to 3 January: Mon to Fri 11:00 to 20:00, Sat and Sun 10:00 to 20:00." },
  { icon: "🪟", title: "Fifth Avenue windows", text: "Saks Fifth Avenue's holiday windows and light show started on 23 November. It is free to watch, and the Channel Gardens is the suggested viewing spot." },
  { icon: "🎭", title: "Radio City Christmas Spectacular", text: "Runs 4 November to 4 January with 230 shows, according to Rockefeller Center." },
  { icon: "🚂", title: "Holiday train shows", text: "The Grand Central train show opened 13 November. The New York Botanical Garden train show runs 14 November to 10 January." },
];

const STAY = [
  "Midtown (around Rockefeller Center, Bryant Park and Times Square): you can walk to the tree, the rink and the windows. It is the most expensive area, and the most crowded on lighting night.",
  "Other Manhattan areas and Brooklyn or Queens: usually easier on the wallet. Check how long the subway ride to Midtown takes before you book.",
  "Book early for December and use free cancellation. Hotels are busiest on 4 and 27 December and cheapest on 7 and 13 January, according to Expedia.",
];

const GOOD_TO_KNOW = [
  { icon: "🚧", title: "Expect closed streets", text: "Last year (3 December 2025) Time Out reported closures all day from 46th to 52nd Streets between Fifth and Sixth Avenues, and a police Gridlock Alert Day. Expect something similar this year, but we found no 2026 list. Check NYPD notices." },
  { icon: "🎟️", title: "Top of the Rock", text: "The holiday experience runs 3 December to 3 January, daily 08:00 to 24:00, last entry 23:10. Tickets start from $49. The entrance is on 50th Street between Fifth and Sixth Avenues. Rink skating needs a separate ticket." },
  { icon: "👀", title: "Crowds on the night", text: "Time Out tells visitors to prepare for crowds at the ceremony, at Rockefeller Center between 49th and 50th Streets. We found no official viewing zones or arrival times, so go early, or come on another evening when the tree is just as lit." },
  { icon: "🕯️", title: "Hanukkah", text: "Hanukkah begins at sundown on Friday 4 December." },
];

const ORIGINS: { city: string; r: FlightRoute; note: string }[] = [
  { city: "London", r: LONDON_ROUTE, note: "American Airlines and Virgin Atlantic fly Heathrow to JFK. American adds a fourth daily flight from 28 March 2027." },
  { city: "Paris", r: PARIS_ROUTE, note: "Paris is itself a top-searched winter city, and a major transatlantic origin. We could not confirm nonstop airlines, so compare nonstop and one-stop on the search." },
  { city: "Milan", r: MILAN_ROUTE, note: "Many Italians ask for New York at Christmas. We could not confirm nonstop service, so compare nonstop and one-stop options." },
  { city: "Dublin", r: DUBLIN_ROUTE, note: "A short hop across the Atlantic for Ireland. We could not confirm the airlines, so compare options on the search." },
  { city: "Toronto", r: TORONTO_ROUTE, note: "The nearest big origin on the list. We found no verified train or flight details, so compare flights on the search." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From JFK by subway or train", text: "AirTrain JFK to Jamaica, then the subway (from Sutphin Blvd-Archer Av-JFK Airport) for $11.75 in total including the AirTrain, per the MTA. Or AirTrain to Jamaica and the Long Island Rail Road to Penn Station or Grand Central: $14 off-peak or $16 peak, AirTrain included. From Penn Station or Grand Central, take the subway or walk or take a bus to Rockefeller Center." },
  { icon: "🛬", title: "From Newark (EWR)", text: "NJ Transit from Newark Airport station to New York Penn Station: $16.80 for most riders, AirTrain included, and about an hour by NJ Transit's estimate (MTA guide). Trains run about 05:00 to 01:00. From Penn Station continue by subway." },
  { icon: "🚇", title: "Subway to the tree", text: "The F line stops at 47-50 Sts-Rockefeller Center. Other lines stop nearby, so use the MTA trip planner for your start point. The subway fare is $3 with OMNY tap-and-ride." },
  { icon: "🚕", title: "Taxi and ride-hail", text: "Taxis and ride-hail cars can take you close, but not into the closed streets on lighting day. Yellow taxis pay a $0.75 per-trip charge into the Congestion Relief Zone and ride-hail $1.50, which the passenger pays. We could not verify the airport taxi fare." },
  { icon: "🚗", title: "By car", text: "Rockefeller Center is inside the Congestion Relief Zone (Manhattan south of and including 60th Street). A car with E-ZPass pays $9 once a day at peak (05:00 to 21:00 weekdays, 09:00 to 21:00 weekends) or $2.25 overnight. Tolls by Mail is up to 50% higher. Streets near the tree are closed on lighting day. We could not verify Midtown garage prices or vehicle height limits." },
  { icon: "🚶", title: "On foot", text: "Once you are in Midtown the tree, the rink, Saks windows and Top of the Rock are all within a short walk around Fifth Avenue. The Channel Gardens is the viewing spot for the Saks light show." },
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

export function NewYorkRockefellerTree2026({ today }: { today: string }) {
  // First Friday-Sunday weekend from tomorrow in December; the tree stays lit to 9 January, so January is a fallback.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2027-01", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}-${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "January"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "New York, United States", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"The Rockefeller Center Christmas Tree is lit tomorrow, Wednesday 2 December, and New York is one of the most-searched winter trips this year. Here are the dates, five flight origins, and how to reach the tree from the airports, the subway or by car."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates and times from NBCUniversal, Time Out New York and Rockefeller Center. Times are New York time (ET)."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.newYorkRockefellerSkating} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            The Rockefeller Center Christmas Tree lighting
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
        <p className="text-xs text-slate-500">{"Winter Village dates differ by source (rink to 28 Feb on bryantpark.org, 1 March on 6sqft), so check before a late-winter trip."}</p>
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
        <p className="text-xs text-slate-500">{"These origins are likely routes, not 2026 visitor data, which we could not find. We found no verified flight durations. Routes and days can change."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in New York: how to reach the Rockefeller Center tree
        </h2>
        <p className="text-sm text-slate-600">{"The tree stands at Rockefeller Center in Midtown Manhattan, between 49th and 50th Streets. Prices are indicative, so check them on the day."}</p>
        <CardGrid items={TRANSPORT} />
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Easiest way</p>
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take AirTrain and the subway or train into Manhattan and finish on foot or by subway. Do not drive into Midtown on lighting day."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: subway $3 a ride; JFK by AirTrain and subway $11.75, by AirTrain and LIRR $14 to $16; Newark by NJ Transit $16.80; car toll into the zone from $9 at peak with E-ZPass. We could not verify parking and taxi prices."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.newYork} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Midtown for the lights, outer areas for the budget
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare New York hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for New York within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
