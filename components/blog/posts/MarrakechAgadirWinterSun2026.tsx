import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-04): Marrakech and Agadir winter sun 2026. Facts checked 2026-12-08 against Weather2Travel, Thomas Cook and TUI climate pages, Weather-and-Climate.com, climatestotravel.com, Nomado Travel (Marrakech in December and transfers), travelguide-marrakech.com, Welcome Pickups, Swedavia (Agadir) and Finishers (Marrakech Marathon). Not verified: taxi fares from Agadir airport, parking prices, and the exact winter bus timetable.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const MARRAKECH = { code: "RAK", name: "Marrakech", country: "Morocco", slug: "marrakech" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = MARRAKECH): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const MADRID_ROUTE = route(ROUTE_CITIES.MAD);
const AMSTERDAM_ROUTE = route(ROUTE_CITIES.AMS);

const FACTS = [
  { label: "Daytime high", value: "About 19 – 20 °C" },
  { label: "Night low", value: "About 6 °C" },
  { label: "Sunshine", value: "About 7 h a day" },
  { label: "Agadir sea", value: "About 18 °C" },
  { label: "Airport to medina", value: "Bus 19 or taxi, 15 – 30 min" },
  { label: "Cheapest weeks", value: "1 – 20 Dec" },
];

const EVENT = [
  "In December Marrakech averages about 19 to 20 °C in the day and about 6 °C at night, with around 7 hours of sun a day (Weather2Travel, Thomas Cook).",
  "Agadir is similar, with highs near 20 °C, about 7 hours of sun, and a sea temperature around 18 °C. That is fine for a walk on the beach, and cool for swimming (Weather2Travel, climatestotravel.com).",
  "Rain is rare, though a few showery days in the month are normal.",
  "Hotel prices are mid-season in early December and rise around Christmas and New Year. The best value is usually 1 to 20 December (Nomado Travel).",
];

const SPECIAL = [
  { icon: "🕌", title: "Medina and Jemaa el-Fna", text: "The old town and its main square are the heart of Marrakech. Many key sights are a 15 to 20 minute walk from the square." },
  { icon: "🛍️", title: "The souks", text: "Narrow lanes of crafts, spices and leather. Prices are negotiable, so agree before you buy." },
  { icon: "🏖️", title: "Agadir beach", text: "A long sandy beach and a promenade. The Atlantic is cool in December, so it suits walking more than swimming." },
  { icon: "🚡", title: "Agadir cable car", text: "The only cable car in Morocco runs from the Tildi bridge up to the old kasbah of Agadir Oufella, with views over the city and the sea." },
  { icon: "🏃", title: "Marrakech Marathon", text: "The next marathon is on 31 January 2027, if you are planning a longer trip." },
  { icon: "☀️", title: "Dry, bright light", text: "Dress in layers: the sun is warm at midday, and the evenings are cool." },
];

const PLACES = [
  { name: "Jemaa el-Fna", line1: "The main square of the medina", line2: "Free to visit", note: "Bus 19 ends here. It is lively in the evening, with food stalls and performers." },
  { name: "The souks", line1: "Next to the main square", line2: "Free to walk", note: "Go in the morning, when it is cooler and calmer." },
  { name: "Menara Gardens", line1: "Near the airport side of the city", line2: "Bus 19 stops nearby", note: "Bus 19 stops here on the way in from the airport." },
  { name: "Agadir Oufella kasbah", line1: "On the hill above Agadir", line2: "Cable car from Tildi bridge", note: "A quiet viewpoint over the bay." },
];

const STAY = [
  "A riad in the medina is the classic choice, close to the souks and Jemaa el-Fna.",
  "Gueliz is the newer district, about a 15 to 20 minute walk from the medina.",
  "Prices climb at Christmas and New Year, so book early for those dates and choose free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Pack layers", text: "Days are warm, but nights are cool at about 6 °C, so bring a jacket." },
  { icon: "🧴", title: "Bring sun cream", text: "December sun at midday is stronger than it looks." },
  { icon: "💵", title: "Carry some cash", text: "Many stalls and taxis prefer dirhams in cash." },
  { icon: "🌧️", title: "A showery day is possible", text: "Keep a light rain layer and a plan for the museums and cafés." },
];
const TRANSPORT = [
  { icon: "🚌", title: "Airport bus 19", text: "The ALSA line 19 runs from the airport to Jemaa el-Fna about every 20 to 30 minutes, roughly 06:00 to 23:30. A one-way ticket is about 30 MAD, or 50 MAD return, and the trip takes 30 to 40 minutes. It stops at the train station and Gueliz on the way." },
  { icon: "🚕", title: "Airport taxi", text: "Taxis wait at the rank with fixed-fare boards. Reported daytime fares to the medina are roughly 70 to 150 MAD, so confirm the price before you get in. It takes 15 to 20 minutes in light traffic." },
  { icon: "🚶", title: "Inside the medina", text: "Cars and taxis stop at the medina gates, and the final stretch to a riad is on foot. Bus 19 ends at Jemaa el-Fna, which leaves a walk of several minutes to most riads." },
  { icon: "✈️", title: "Agadir Al Massira Airport", text: "The airport is about 28 km from the centre of Agadir. Local bus 22 runs to Inezgane, then buses 20, 24 or 28 go to the centre. Check the last departure, because it is early in the evening, and a taxi is the easier option for late arrivals." },
  { icon: "🚗", title: "Hire car", text: "You can reach both cities by road, but the medina streets are narrow and best done on foot. Pick a hotel with parking outside the walls and walk in." },
  { icon: "⚠️", title: "Late arrivals", text: "Bus 19 is less practical for late-night arrivals and big groups. Agree on the taxi price first or book a transfer through your hotel." },
];

const TRAINS: { city: string; time?: string }[] = [
  { city: "Casablanca" },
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

export function MarrakechAgadirWinterSun2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "November"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Marrakech", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Marrakech." },
    { title: "From Paris", r: PARIS_ROUTE, note: "Compare flights from Paris to Marrakech." },
    { title: "From Madrid", r: MADRID_ROUTE, note: "Compare flights from Madrid to Marrakech." },
    { title: "From Amsterdam", r: AMSTERDAM_ROUTE, note: "Compare flights from Amsterdam to Marrakech." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Marrakech, Morocco", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"If you want sun in December without a long flight, Morocco is a strong choice. Marrakech has bright, mild days for the medina and souks, and Agadir adds a beach with a cool Atlantic. Here is what the weather is really like, how to get from the airport into the medina, and when hotels get expensive."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Weather figures are long-term December averages from several climate sites, and they differ a little between sources. A cold night or a rainy day is still possible."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.marrakechCarving} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the trip</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Mild days, cool nights and a lot of sun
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
          What to see in Marrakech and Agadir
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
            <p className="mt-1 text-sm text-slate-700">Marrakech has a main railway station on the national network. Compare train and bus tickets for your dates.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TRAINS.map((t) => {
                const url = trainFrom(t.city);
                return url ? (
                  <ButtonLink key={t.city} href={url} external>
                    {t.city} → Marrakech{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>


      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Marrakech: from the airport to the medina
        </h2>
        <p className="text-sm text-slate-600">{"Marrakech Menara Airport is only about 6 km from Jemaa el-Fna, so the journey is short. Here is how to reach the medina and Agadir. Prices are in Moroccan dirhams (MAD) and may change, so confirm before you go."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take a taxi at a fixed price if you are two or more, or bus 19 if you are alone and travelling light, then walk the last part. In Agadir, a taxi from the airport is simplest."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: bus 19 is about 30 MAD one-way and 50 MAD return. Airport taxi prices reported by travellers range from about 70 to 150 MAD, so confirm before boarding."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.marrakechBuilding} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay inside the medina or in Gueliz
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Marrakech hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Marrakech within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
