import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-11-28): Amsterdam Light Festival 2026/27 (15th edition). Facts checked 2026-11-28 against the festival site
 * (amsterdamlightfestival.com: edition 15, dates and hours, walk, cruise, history), I amsterdam (visitor pages on Schiphol, public transport,
 * driving and park and ride) and Stromma. No fares are written in the text except prices the festival itself publishes; other prices come from the live searches the buttons open.
 * Not verified: route start/end point, named edition-15 artworks, train journey times, centre parking tariffs.
 */

const AMSTERDAM = ROUTE_CITIES.AMS;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = AMSTERDAM): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const NEWYORK_ROUTE = route(ROUTE_CITIES.NYC);

const FACTS = [
  { label: "Dates", value: "26 Nov 2026 – 17 Jan 2027" },
  { label: "Edition", value: "15th, no set theme" },
  { label: "Lights on", value: "Daily 16:30 – 23:00" },
  { label: "New Year's Eve", value: "Lights off at 21:00" },
  { label: "Light Walk", value: "4.5 km, app €7.99" },
  { label: "Boat trip", value: "About 75 min" },
];

const EVENT = [
  "Amsterdam Light Festival is a winter show of light art along the canals of the city centre. The 15th edition runs from Thursday 26 November 2026 to Sunday 17 January 2027, and the lights are on every day from 16:30 to 23:00.",
  "The first edition ran in 2012-13 as a boat route along the Amstel river, with a work by the artist Janet Echelman. The festival grew from earlier Christmas canal events, and since then artists from the Netherlands and abroad have lit up the water.",
  "This year there is no theme. The tagline is \"See the city in a new light\". The organisers describe art above, beside and in the water, from an impossible waterfall to gossiping robots and neon fever dreams. Sources say 19 or 20 artworks.",
  "On 31 December the lights go out at 21:00. Three Light Nights (26 November, 12 December and 19 December) add pop-up performances, storytellers and workshops along the route.",
  "You can see it three ways: on foot with the festival app, from a boat, or by bike. The route is accessible but it crosses bridges and uneven old paving, and not every boat operator is wheelchair accessible.",
];

const WHY_HOT = [
  { icon: "🗓️", title: "It just opened", text: "The festival started on 26 November and runs for 53 days to 17 January, so the whole winter is open." },
  { icon: "🎉", title: "15th edition", text: "A birthday edition with artists from the Netherlands and abroad, and no fixed theme this year." },
  { icon: "🌃", title: "Light Nights", text: "Extra performances, storytellers and workshops on 26 November (done), 12 December and 19 December." },
  { icon: "🎄", title: "Winter break", text: "It runs through the Christmas holidays, with information points open daily from 19 December to 3 January (closed 25 and 31 December)." },
];

const SPECIAL = [
  { icon: "🌊", title: "Art on and in the water", text: "Works hang above canals, stand beside them and float in them. The best view is often from a bridge or from a boat." },
  { icon: "🚤", title: "Heated or open boats", text: "The festival sells a covered, heated canal cruise and an open boat with blankets, both from €29.75. A cruise with drinks is from €39.75." },
  { icon: "📱", title: "Audio guide in the app", text: "The Light Walk in the festival app has an audio guide voiced by actors, and shows where you are on the route. The text version is free to read in the app." },
  { icon: "🍽️", title: "Food and drink along the route", text: "The festival lists take-away food walks and culinary cruises, and the app offers deals from restaurants along the route." },
  { icon: "🚲", title: "Bike tours", text: "Guided bike tours of the route are sold separately. Amsterdam is easy to cross by bike, but wear lights and warm gloves." },
];

const STAY = [
  "Stay in or near the canal ring (Centrum, Nieuwmarkt, Jordaan) to walk to the route in a few minutes after dark.",
  "Hotels near Amsterdam Centraal are the easiest for trains and the airport link, and trams and the metro start there.",
  "Weekends, the Light Nights and the Christmas holidays are busy, so book a room with free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress very warm", text: "The walk and the open boat are outdoors in winter. Layers, a hat and gloves matter more than a good camera." },
  { icon: "🎟️", title: "App and tickets", text: "The guided Light Walk is a paid app (€7.99), and a Kids Walk is €3.99. The festival pages do not say whether walking the route without the app is free." },
  { icon: "ℹ️", title: "Information points", text: "Two points: inside Amstel 1 (Waterlooplein 6) and the Middenkom at Central Station, open Thursday to Sunday 16:30 to 21:00." },
  { icon: "📍", title: "Route map not out yet", text: "The official 2026-27 map was not published on the pages we checked. Use the festival app on the day." },
];

const TRAINS: { city: string; note: string }[] = [
  { city: "London", note: "Direct Eurostar trains run to Amsterdam." },
  { city: "Paris", note: "Direct Eurostar trains run to Amsterdam." },
  { city: "Berlin", note: "ICE trains to Amsterdam are sold through NS International." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Schiphol Airport", text: "Trains run about eight times an hour from Schiphol to Amsterdam Centraal, in about 17 minutes. The listed fare is about €4.90 one way, so check ns.nl for today's price." },
  { icon: "🚆", title: "From Amsterdam Centraal", text: "International trains arrive at Centraal. The festival has an information point there (Middenkom). Many trams start or end at Centraal, and the metro leaves from it." },
  { icon: "🚤", title: "Boats near the station", text: "Stromma boats leave from Central Station Bridge and Damrak, close to the station. Trams 2, 4, 12 and 17 stop nearby." },
  { icon: "🚋", title: "Tram, metro and bus", text: "GVB trams, buses and the metro take contactless bank cards and OVpay. The daily charge is capped at €10.50. Many routes start at Centraal." },
  { icon: "🚗", title: "By car", text: "Amsterdam has a low emission zone for diesel vehicles. It starts when you leave the A10 ring road, and petrol cars can enter without restriction. We could not confirm the rules for vans and campers, so check before you drive. Every street inside the A10 is paid parking, and a towed car costs €452." },
  { icon: "🅿️", title: "Park and ride", text: "Leave the car at a P+R lot on the edge of the city: about €6 for 24 hours off-peak, or €13 if you arrive Monday to Friday before 10:00. The price includes public transport into the centre for the driver and passengers, for up to 4 days (24 hours at P+R RAI)." },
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

export function AmsterdamLightFestival2026({ today }: { today: string }) {
  // First Friday-Sunday weekend from tomorrow, inside the festival dates and before the Christmas rush; January as a fallback.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2027-01", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}-${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "January"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Amsterdam", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Amsterdam." },
    { title: "From Paris", r: PARIS_ROUTE, note: "Compare flights from Paris to Amsterdam." },
    { title: "From New York", r: NEWYORK_ROUTE, note: "Compare flights from New York to Amsterdam." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Amsterdam, Netherlands", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Amsterdam Light Festival is on now, until 17 January. Light art fills the canals every evening from 16:30 to 23:00. Here are the dates, how to see it, and how to reach the canals from the airport, the station or by car."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates, hours and prices from the festival site (amsterdamlightfestival.com). Prices are the festival's own and can change."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.amsterdamBridgeTree} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Light art on the canals of Amsterdam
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
        <p className="text-xs text-slate-500">{"The official pages name no edition-15 artworks and no specific dishes, so we list none. Check the festival app for the artwork list."}</p>
      </section>

      <section id="getting-there" aria-labelledby="getting-there-title" className="scroll-mt-24 space-y-4">
        <h2 id="getting-there-title" className="text-2xl font-extrabold text-slate-900">
          Getting there
        </h2>
        {when && <p className="text-sm text-slate-500">Buttons below are set for the weekend of {when}. Change the dates on the next page.</p>}
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">🚆 By train</p>
          <p className="mt-1 text-sm text-slate-700">Amsterdam Centraal is the hub for international trains, right at the start of the canal ring.</p>
          <ul className="mt-3 space-y-2 text-sm text-slate-700">
            {TRAINS.map((t) => (
              <li key={t.city}>
                <span className="font-bold text-slate-900">{t.city}.</span> {t.note}
              </li>
            ))}
          </ul>
          <div className="mt-3 flex flex-wrap gap-2">
            {TRAINS.map((t) => {
              const url = trainFrom(t.city);
              return url ? (
                <ButtonLink key={t.city} href={url} external>
                  {t.city} → Amsterdam
                </ButtonLink>
              ) : null;
            })}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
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
        <p className="text-xs text-slate-500">{"We picked these starting cities from the main rail and air links, not from 2026 visitor data, which we could not find. We did not verify train journey times, so check them on the booking page."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Amsterdam: how to reach the canal route
        </h2>
        <p className="text-sm text-slate-600">{"The route runs through the old centre, close to Amsterdam Centraal. The official start and end points were not published on the pages we checked, so use Centraal or the Amstel information point as your base. Prices are indicative, so check them on the day."}</p>
        <CardGrid items={TRANSPORT} />
        <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Easiest way</p>
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take the train from Schiphol to Amsterdam Centraal, then walk or take a tram. Leave the car at a park and ride lot, because all streets inside the A10 are paid parking."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: Schiphol to Centraal about €4.90 one way; GVB contactless travel is capped at €10.50 a day; park and ride about €6 per 24 hours off-peak or €13 at peak, with public transport included. We could not verify the hourly parking tariff in the centre."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.amsterdamCanalDusk} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay near the canal ring
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Amsterdam hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Amsterdam within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
