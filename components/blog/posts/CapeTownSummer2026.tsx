import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-06): Cape Town summer 2026. Facts checked 2026-12-08 against Weather2Travel, seatemperature.net and Holiday-Weather (December climate), Cape Town Tourism (capetown.travel), Time Out Cape Town, The Newspaper (festive highlights), MyCiTi and the Cape Town airport transfer guides (Welcome Pickups, Transfeero, AirConnect). Not verified: current MyCiTi fares, concert ticket prices and the exact Kirstenbosch dates beyond those listed.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const CAPETOWN = { code: "CPT", name: "Cape Town", country: "South Africa", slug: "cape-town" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = CAPETOWN): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const AMSTERDAM_ROUTE = route(ROUTE_CITIES.AMS);
const DUBAI_ROUTE = route(ROUTE_CITIES.DXB);
const DOHA_ROUTE = route(ROUTE_CITIES.DOH);

const FACTS = [
  { label: "Daytime high", value: "About 24 °C" },
  { label: "Night low", value: "About 14 °C" },
  { label: "Sunshine", value: "About 10 – 11 h a day" },
  { label: "Sea", value: "About 17 – 19 °C" },
  { label: "Daylight", value: "About 14 h" },
  { label: "Season", value: "Early summer" },
];

const EVENT = [
  "In December Cape Town averages about 24 °C in the day and about 14 °C at night, with 10 to 11 hours of sun and around 14 hours of daylight (Weather2Travel, seatemperature.net).",
  "Rainfall is among the lowest of the year, though a few showery days are normal.",
  "The sea is cold, at about 17 to 19 °C, so many visitors swim only briefly (Weather2Travel, Holiday-Weather).",
  "The Kirstenbosch Summer Sunset Concerts run on Sundays from 25 November 2026 to 29 March 2027 (Cape Town Tourism). The December shows start at 17:15, with gates at 16:00.",
  "The musical CATS runs at DHL Stadium from 10 December 2026 to 11 January 2027, and the Cape2Rio yacht race starts from Table Bay on 27 December (The Newspaper).",
];

const SPECIAL = [
  { icon: "⛰️", title: "Table Mountain", text: "The cableway runs on Christmas Eve and Christmas Day in recent years, but check the operator's page for 2026." },
  { icon: "🎵", title: "Kirstenbosch concerts", text: "Bring a picnic blanket and listen to live music on the lawns with the mountain behind you." },
  { icon: "🏖️", title: "Camps Bay and Clifton", text: "Clifton and Camps Bay are the classic summer beaches, busy in December, with a cold Atlantic." },
  { icon: "🏊", title: "Warmer water elsewhere", text: "Muizenberg and Fish Hoek on the False Bay side usually have warmer water than the Atlantic beaches." },
  { icon: "⛵", title: "Cape2Rio start", text: "On 27 December a yacht race to Rio de Janeiro sets sail from Table Bay." },
  { icon: "🎭", title: "Theatre and shows", text: "CATS plays at DHL Stadium from 10 December to 11 January." },
];

const PLACES = [
  { name: "Table Mountain", line1: "The city's landmark", line2: "Cableway or hike", note: "Go in the morning, when it is clearer, and check the wind before you plan the cableway." },
  { name: "Kirstenbosch Botanical Garden", line1: "Newlands, on the eastern slopes of the mountain", line2: "Garden and Sunday concerts", note: "Book tickets in advance for the concerts." },
  { name: "Camps Bay", line1: "Atlantic Seaboard", line2: "Beach and sunset spot", note: "A good place for a sunset drink, and busy in December." },
  { name: "V&A Waterfront", line1: "Harbour area", line2: "Shops, food and boat trips", note: "Reached by the MyCiTi bus from the airport line." },
];

const STAY = [
  "The City Bowl and the V&A Waterfront are central and close to the MyCiTi routes.",
  "Camps Bay and Sea Point are on the Atlantic side, with sunset views and a lively summer scene.",
  "December is peak season for Cape Town, so book early and choose free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧴", title: "Strong sun", text: "The UV index is extreme in December, so use high SPF and a hat." },
  { icon: "🧥", title: "Evenings are cooler", text: "Nights are around 14 °C, and wind from the south can be cool, so bring a layer." },
  { icon: "🌬️", title: "Wind and the mountain", text: "The cableway can close in strong wind, so keep a flexible day for it." },
  { icon: "💳", title: "Tip the driver", text: "Tipping 10 to 15 percent for taxi and transfer drivers is customary in South Africa." },
];
const TRANSPORT = [
  { icon: "🚌", title: "MyCiTi A01 airport bus", text: "The A01 runs from the airport to the Civic Centre station and on to the V&A Waterfront. The first bus leaves at 05:30 and then about every 20 minutes. The trip takes 30 to 45 minutes. You need a myconnect card, which you can buy at the airport station." },
  { icon: "🚕", title: "Airport taxi", text: "Use only the authorised taxis at the kiosks in the Central Terminal Building. A metered taxi to the city centre usually costs R300 to R400 and takes about 20 to 30 minutes (Cape Town Tourism)." },
  { icon: "📱", title: "Uber and Bolt", text: "Both are on the airport's authorised list and use pickup zones that are signposted at the airport. Uber has no flat rate from the airport, so the price depends on demand." },
  { icon: "🚐", title: "Pre-booked transfer", text: "A private car for up to three people starts at about R380 for the city centre, with a fixed price agreed at booking." },
  { icon: "🚗", title: "Hire car", text: "A car helps for the Cape Peninsula, but parking in Camps Bay and at the beaches is tight in summer. Drive on the left." },
  { icon: "⚠️", title: "Use official transport only", text: "Guides warn about taxi scams at the airport. Use MyCiTi, the authorised rank, Uber, Bolt or a pre-booked transfer, and avoid offers from strangers." },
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

export function CapeTownSummer2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "November"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Cape Town", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Cape Town." },
    { title: "From Amsterdam", r: AMSTERDAM_ROUTE, note: "Compare flights from Amsterdam to Cape Town." },
    { title: "From Dubai", r: DUBAI_ROUTE, note: "Compare flights from Dubai to Cape Town." },
    { title: "From Doha", r: DOHA_ROUTE, note: "Compare flights from Doha to Cape Town." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Cape Town, South Africa", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"December is early summer in Cape Town: long days, little rain and a festive calendar of outdoor concerts. The sea is cold, but the mountain, the gardens and the beaches are at their best. Here is the weather, what to do, and how to get from the airport into the city."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"December figures are long-term averages from several climate sites, so they differ a little. The Atlantic side of Cape Town is cold for swimming."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.capeTownCoast} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the trip</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Long summer days under Table Mountain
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
          What to see in Cape Town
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
                    {t.city} → Cape Town{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>


      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Cape Town: from the airport to the city
        </h2>
        <p className="text-sm text-slate-600">{"Cape Town International Airport is about 20 km from the city centre. Here are the main ways in. Prices are in South African rand (R) and may change, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: Uber, Bolt or a pre-booked transfer to your hotel. The cheapest is the MyCiTi A01 bus, if you travel light and arrive between about 05:30 and the evening."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: a metered taxi is about R300 to R400 to the city centre, and the MyCiTi A01 fare is roughly R80 to R120, plus the myconnect card. Prices change, so check the day."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.capeTownPeak} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Where to stay
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Cape Town hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Cape Town within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
