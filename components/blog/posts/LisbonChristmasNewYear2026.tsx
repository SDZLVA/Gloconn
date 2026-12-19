import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-19): Lisbon at Christmas and New Year 2026/27.
 * Facts checked 2026-12-19 against Turismo de Lisboa / visitlisboa.com (Christmas Lights'26, New Year's Eve Lisboa'26/27 programme, Wonderland listing,
 * Confeitaria Nacional / Bolo Rei), Visit Portugal (Natal em Lisboa, Wonderland 27 Nov to 3 Jan), The Portugal News (Publituris flight-search ranking for New Year 2025/26,
 * Transavia winter 2026/27), Smartwings / Aviation24 (Prague to Lisbon from 23 Oct 2026), discover-portugal.com and loudavymkrokem.cz (market dates), and
 * airport-transfer and parking guides (metro single fare, ZER, SABA garage listing).
 * Not verified: Wonderland exact hours (sources differ on Saturday closing), Rossio and Figueira end dates beyond secondary sources, parking prices (sources conflict),
 * low-emission-zone age limits (sources differ), direct flights from London and Amsterdam, NYE 2026/27 security rules and transport hours (2025/26 pattern only).
 * No fares are written in the text.
 */

const LISBON = ROUTE_CITIES.LIS;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = LISBON): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const AMSTERDAM_ROUTE = route(ROUTE_CITIES.AMS);
const PRAGUE_ROUTE = route(ROUTE_CITIES.PRG);

const FACTS = [
  { label: "Christmas lights", value: "29 Nov – 6 Jan" },
  { label: "Wonderland", value: "27 Nov – 3 Jan" },
  { label: "New Year's Eve", value: "Thu 31 Dec, free" },
  { label: "Fireworks", value: "00:00 over the Tagus" },
  { label: "Drone show", value: "23:55, 300 drones" },
  { label: "Rossio market", value: "Closes 21 Dec" },
];

const EVENT = [
  "The city switched on its Christmas lights on 29 November at Praça do Comércio (locals say Terreiro do Paço), and they stay on until 6 January (Turismo de Lisboa). Watching them costs nothing.",
  "The lights are part of a December programme of Christmas festivities run by the city culture body EGEAC. Old bulbs are being replaced by LED to save energy.",
  "On 31 December the same square hosts Lisbon's big free New Year party: M80 pop party from 21:30, a 300-drone light show at 23:55, fireworks over the River Tagus at midnight and a DJ set from 00:10 (Turismo de Lisboa, 2026/27 programme).",
  "Wonderland Lisboa fills Parque Eduardo VII with a Christmas village: eco-friendly ice rink, ferris wheel, giant tree, Santa's house and a craft and food market.",
];

const SPECIAL = [
  { icon: "🎂", title: "Bolo rei", text: "The crown-shaped Christmas cake with candied fruit and nuts. Confeitaria Nacional, on Praça da Figueira since 1829, is credited with bringing it to Portugal in 1870 (Turismo de Lisboa)." },
  { icon: "🍞", title: "Rabanadas", text: "Portugal's take on French toast: bread soaked and fried, then sugared. Look for them in pastry shops and at the Christmas stalls." },
  { icon: "🌰", title: "Castanhas assadas", text: "Roasted chestnuts sold hot from street carts and stalls in December." },
  { icon: "🍒", title: "Ginjinha", text: "A sour-cherry liqueur. The classic stop is the tiny bar just off Rossio, so you can pair it with the Rossio market." },
  { icon: "🍩", title: "Sonhos, filhoses and coscorões", text: "Fried Christmas sweets that Turismo de Lisboa lists next to bolo rei. Bakeries sell them across the city." },
];

const PLACES = [
  { name: "Praça do Comércio", line1: "Lights, big tree and the NYE party", line2: "Free, all season", note: "Lights to 6 Jan. On 31 Dec the programme starts at 21:30. Last year the square closed to the public at 18:00 for security checks, so check the 2026/27 rules." },
  { name: "Wonderland, Parque Eduardo VII", line1: "27 Nov to 3 Jan", line2: "Free entry, some rides are paid", note: "Hours change by day and on 24 Dec, 31 Dec and 1 Jan, so check the official page before you go. Metro: Parque or Marquês de Pombal." },
  { name: "Rossio Christmas market", line1: "Until 21 Dec", line2: "Free, with a free Christmas train", note: "Closing very soon, so go in the next two days. Hours were listed as 10:00 to 22:00 (23:00 on Fri and Sat) by a secondary source." },
  { name: "Figueira Christmas Gourmet", line1: "Praça da Figueira, until 20 Dec", line2: "Free, from 17:00", note: "Next to Confeitaria Nacional. Closing time not confirmed." },
];

const STAY = [
  "Baixa and Chiado: walk to Praça do Comércio, Rossio and the shops. Best for the lights and New Year, but noisy.",
  "Marquês de Pombal and Avenida da Liberdade: next to Wonderland, on the metro, and with a calmer night.",
  "Alfama and Graça: views over the river, but steep and far from the metro. Fireworks are seen from afar from the viewpoints.",
];

const GOOD_TO_KNOW = [
  { icon: "🎆", title: "Book early for 31 Dec", text: "Hotels near the square fill up first. Compare areas before you pick one." },
  { icon: "🛡️", title: "NYE entry rules", text: "Last year: security checks at six entrances, no glass, umbrellas or consumer fireworks, and no children under 3. 2026/27 rules were not published yet." },
  { icon: "🚇", title: "Metro hours", text: "Last year the metro ran until 01:00 on NYE and Terreiro do Paço station closed at 17:00. Night buses and night trains to Sintra and Cascais ran too. Check the 2026/27 plan." },
  { icon: "🏛️", title: "1 January is a holiday", text: "Last year supermarkets and many monuments (Jerónimos, Belém Tower) were closed. The Oceanário and the zoo were open." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From the airport", text: "Humberto Delgado airport is about 7 km north of the centre. The Aeroporto metro station is at the terminal. Take the Red Line, then change at Alameda to the Green Line for Baixa-Chiado or Rossio, or at São Sebastião to the Blue Line for Parque and Marquês de Pombal (Wonderland)." },
  { icon: "🚕", title: "Taxi and ride-hail", text: "Taxis, Uber and Bolt run from the airport. The drive is about 20 minutes in normal traffic. On 31 Dec, expect road closures around the Baixa from the afternoon (last year from about 16:00)." },
  { icon: "🚆", title: "From the train stations", text: "Trains arrive at Oriente (a few stops from the airport on the Red Line) and Santa Apolónia. Use the metro from there. For Baixa, one change is usually enough." },
  { icon: "🚇", title: "To the squares", text: "Praça do Comércio is a short walk from Baixa-Chiado, Rossio and Cais do Sodré. Terreiro do Paço metro station (Blue Line) is next to the square, but it closed early on NYE last year. Wonderland is by Parque and Marquês de Pombal stations." },
  { icon: "🚗", title: "By car: low-emission zone", text: "The Avenida-Baixa-Chiado low-emission zone (ZER) applies on weekdays from 07:00 to 21:00 and bans older vehicles. Sources differ on the exact age limits, so check zer.lisboa.pt before driving in. Street parking in the centre is run by EMEL." },
  { icon: "⚠️", title: "Parking limits", text: "A covered garage 260 m from Praça do Comércio (SABA Praça do Município) lists a 2.10 m height limit. Prices differ by garage and zone, so read the sign or the ePark EMEL app. Large coaches and campers are not suited to the Baixa." },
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

export function LisbonChristmasNewYear2026({ today }: { today: string }) {
  // Fixed trip inside the event: 29 Dec to 2 Jan (New Year's Eve in the middle). After 28 Dec the buttons open the plain search.
  const dates = today < "2026-12-29" ? { departureDate: "2026-12-29", returnDate: "2027-01-02" } : null;
  const when = dates ? "29 December to 2 January" : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From London", r: LONDON_ROUTE, note: "UK travellers ranked Lisbon first in New Year flight searches last year (Publituris, via The Portugal News). Compare flights from London to Lisbon." },
    { title: "From Paris", r: PARIS_ROUTE, note: "French travellers also ranked Lisbon first. Transavia says Paris-Orly is its main Portugal link this winter. Compare flights from Paris to Lisbon." },
    { title: "From Amsterdam", r: AMSTERDAM_ROUTE, note: "Lisbon ranked second for Dutch travellers in the same ranking. Compare flights from Amsterdam to Lisbon." },
    { title: "From Prague", r: PRAGUE_ROUTE, note: "Smartwings started direct Prague to Lisbon flights on 23 October 2026, on Mondays, Wednesdays and Fridays. Compare flights from Prague to Lisbon." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Lisbon, Portugal", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Lisbon is a smart pick for the holidays. The streets are lit until 6 January, Wonderland is open until 3 January, and on 31 December there is a free party, a drone show and fireworks over the river. Hotel searches for Portugal are up this Christmas, and Lisbon was the top New Year flight search for British and French travellers last year. Here are the dates, what to eat, and how to reach each place."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates from Turismo de Lisboa and Visit Portugal. Event details can change, so check the organiser before you go."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.lisbonRossioMarket} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Lights, a Christmas village and a free New Year party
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
        {when && <p className="text-sm text-slate-500">Buttons below are set for {when}, so you are in Lisbon on New Year&apos;s Eve. Change the dates on the next page.</p>}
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
          Getting around in Lisbon: how to reach Praça do Comércio and Wonderland
        </h2>
        <p className="text-sm text-slate-600">{"Lisbon is hilly and the Baixa is mostly flat and walkable. Costs are indicative, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: metro from the airport, then walk. Skip the car in the Baixa, especially on 31 December when roads close."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: a metro single ticket is from about 1.90 euro, plus 0.50 euro the first time for the reusable card (tariff in force since 1 January 2026, per two guides). Parking prices differ by zone and garage and are not listed here."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.lisbonXmasTree} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay in the Baixa, near Marquês de Pombal or in Alfama
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Lisbon hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Lisbon within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
