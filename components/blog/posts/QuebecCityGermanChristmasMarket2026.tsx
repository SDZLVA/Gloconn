import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-03): Quebec City German Christmas Market 2026. Facts checked 2026-12-08 against Québec City Tourism (quebec-cite.com), Bonjour Québec (the province's tourism site), Quebec Vacances, Radical Storage, Ultimate Christmas Markets, the RTC bus network and the Jean Lesage Airport site. Not verified: the exact opening hours (only one site lists them), parking prices and the train time from Montreal.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const QUEBEC = { code: "YQB", name: "Quebec City", country: "Canada", slug: "quebec-city" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = QUEBEC): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const NYC_ROUTE = route(ROUTE_CITIES.NYC);
const TORONTO_ROUTE = route(ROUTE_CITIES.YTO);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const LONDON_ROUTE = route(ROUTE_CITIES.LON);

const FACTS = [
  { label: "Dates", value: "19 Nov – 23 Dec 2026" },
  { label: "Open", value: "Thu – Sun, plus 21 – 23 Dec" },
  { label: "Hours", value: "Thu – Sat 11:00 – 21:00, Sun 11:00 – 18:00" },
  { label: "Entry", value: "Free" },
  { label: "Where", value: "Old Quebec, inside the walls" },
  { label: "Edition", value: "19th" },
];

const EVENT = [
  "The market runs from 19 November to 23 December 2026. It is open Thursday to Sunday each week, with extra days on 21, 22 and 23 December (Québec City Tourism).",
  "It is spread over five or six free sites in the upper town, around the Place de l'Hôtel-de-Ville, the Jardins de l'Hôtel-de-Ville, Rue Sainte-Anne, Place d'Armes and Place d'Youville. Some guides add the courtyard of the Holy Trinity cathedral.",
  "Tourism listings count about 125 exhibitors this year, and this is the market's 19th edition.",
  "The market stays outdoors in all weather unless safety is at risk, so it is a winter walk.",
];

const SPECIAL = [
  { icon: "🏘️", title: "A village in the old town", text: "Decorated wooden huts, lights and 17th and 18th-century buildings give a European feel without leaving North America." },
  { icon: "🎁", title: "Handmade gifts", text: "Exhibitors from Quebec, Germany and other European countries sell crafts, decorations and gift ideas." },
  { icon: "🍲", title: "Food and warm drinks", text: "The huts sell treats to eat while you walk. Check each hut for what is on offer on the day." },
  { icon: "🎶", title: "Free shows", text: "Live music, choirs and family activities run on the main sites." },
  { icon: "⛸️", title: "Skating at Place d'Youville", text: "The outdoor rink next to the market is a popular next stop after the huts." },
  { icon: "✨", title: "Kaléidoscopes, 27 – 31 Dec", text: "After the market closes, the same organiser presents a light and culture event in Old Quebec." },
];

const PLACES = [
  { name: "Place de l'Hôtel-de-Ville", line1: "The main square of the market", line2: "Free to enter", note: "A good place to start. Ask for directions to City Hall and you will find the centre of the market." },
  { name: "Place d'Youville", line1: "Just outside Porte Saint-Jean", line2: "Market and skating rink", note: "The easiest site to reach by bus, with paid parking close by." },
  { name: "Rue Sainte-Anne and Place d'Armes", line1: "Down towards the Château Frontenac", line2: "Free to walk", note: "Follow the street from City Hall to Place d'Armes to see the old town lit up." },
  { name: "Jardins de l'Hôtel-de-Ville", line1: "Behind City Hall", line2: "Free to enter", note: "A quieter site beside the main square." },
];

const STAY = [
  "Staying inside the walls means you can walk to every site and skip parking.",
  "Lower Town and the area near Gare du Palais are also close, and the Funiculaire links the lower and upper town.",
  "Weekends in December are busy, so book a room with free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress for real winter", text: "The market is outdoors, so wear warm layers, a hat, gloves and shoes with grip." },
  { icon: "📅", title: "Check the days", text: "The market is closed Monday to Wednesday until 20 December, then opens every day from 21 to 23 December." },
  { icon: "🌙", title: "Go after dark", text: "The lights are the point, so plan your visit for the evening, and note that Sunday closes earlier." },
  { icon: "♻️", title: "Bring a reusable cup", text: "Organisers encourage reusable containers for drinks and food to cut waste." },
];
const TRANSPORT = [
  { icon: "✈️", title: "From Jean Lesage Airport", text: "The airport is about 15 km from downtown. Bus 80 runs from the airport to the Saint-Roch area, where you change to Métrobus 800 or 801 for Old Quebec (RTC). A taxi from the airport to the city centre is a flat fare of $41.40 (Québec City Tourism)." },
  { icon: "🚆", title: "From the train and bus station", text: "Gare du Palais is at the foot of Old Quebec. Many visitors walk up to the old town, or you can take RTC route 800 or 1. The Sainte-Foy bus terminal is reached by routes 800 and 801." },
  { icon: "🚌", title: "By city bus", text: "A single RTC ride is $4 in exact change, paid on board. The 800-series Métrobuses run frequently. Children aged 12 and under ride free with an adult on a valid fare. Routes 800, 801 and 807 stop near the market." },
  { icon: "🚗", title: "By car", text: "Old Quebec has narrow streets and limited space. Park in a paid lot near the entrances, such as Place d'Youville or the Marie-Guyart building, then walk in. Motorcycles are not allowed inside the walls unless you have a hotel booking there." },
  { icon: "🅿️", title: "Where to park", text: "Underground lots at the Hôtel de Ville and Place d'Youville are close to the market sites. Prices vary, so check the sign at the entrance." },
  { icon: "⚠️", title: "Limits to know", text: "The upper town is hilly and icy in winter, so wear shoes with grip. Motorcycles are not allowed inside the walls without a hotel booking, and parking spaces fill up on busy evenings." },
];

const TRAINS: { city: string; time?: string }[] = [
  { city: "Montreal" },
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

export function QuebecCityGermanChristmasMarket2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "November"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Quebec City", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(NYC_ROUTE);
  const hotelsUrl = search(NYC_ROUTE, "hotels");
  const flightCards = [
    { title: "From New York", r: NYC_ROUTE, note: "Compare flights from New York to Quebec City." },
    { title: "From Toronto", r: TORONTO_ROUTE, note: "Compare flights from Toronto to Quebec City." },
    { title: "From Paris", r: PARIS_ROUTE, note: "Compare flights from Paris to Quebec City." },
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Quebec City." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Quebec City, Canada", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"The Quebec City German Christmas Market is in full swing and runs until 23 December. Wooden huts, lights and music fill the old walled town, and entry is free. Here are the dates, what to expect, and how to reach Old Quebec from the airport, the train station or by car."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates and opening days from Québec City Tourism. The daily hours come from one guide, so check the market's own site before a late visit."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.quebecSnowStreet} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the market</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            A German-style village inside the walls of Old Quebec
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
          What to see around the market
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
            <p className="mt-1 text-sm text-slate-700">Compare train and bus tickets from Montreal for the days of your trip.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TRAINS.map((t) => {
                const url = trainFrom(t.city);
                return url ? (
                  <ButtonLink key={t.city} href={url} external>
                    {t.city} → Quebec City{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>


      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Quebec City: how to reach the market
        </h2>
        <p className="text-sm text-slate-600">{"The market is inside the walls of Old Quebec, so the last part is on foot. Here is how to get close from the airport, the train and bus stations, and by car. Prices are in Canadian dollars and may change, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: arrive by train or airport taxi, drop your bags at the hotel inside or near the walls, then walk between the sites. If you drive, use a paid lot at Place d'Youville and walk in."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: a single bus ride is $4 CAD, and the airport taxi is a flat $41.40 CAD. Parking rates differ by lot and are not listed here."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.quebecCobbles} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay in or near Old Quebec
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Quebec City hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Quebec City within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
