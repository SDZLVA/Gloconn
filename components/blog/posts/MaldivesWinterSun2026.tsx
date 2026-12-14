import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-14): Maldives winter sun 2026/27, with a short Sri Lanka note. Facts checked 2026-12-14 against
 * velana.macl.aero (airport guide: arrival, transport, SIM), gov.uk FCDO entry requirements (updated 2026-12-09), the Maldives mission
 * visa page (2 July 2026), visitmaldives.com (cuisine, guesthouse and resort counts), tourism.gov.mv daily updates (Jan 2026 figures),
 * Air Journal 9 Dec 2026 (French bee, Air France), BA press centre 26 Oct 2026, Lonely Planet, TUI, Responsible Travel, Wego and
 * The Traveler (transfers). No fares are written in the text except the published MVR 15 airport ferry; transfer costs are given only as
 * rough ranges from secondary sources. Flight and hotel prices come from the live searches.
 * Not verified: visa fee, Green Tax amounts, seaplane cut-off (sources say arrive by 14:00 or 15:30), taxi and bus fares, whether the MVR 15
 * ferry goes to Malé or Hulhumalé, French bee weekly frequency (sources differ), Air France (single source), any 2026 arrivals after January,
 * whether any non-stop London to Malé flight runs.
 */

const male = ROUTE_CITIES.MLE;
const FRANKFURT = { code: "FRA", name: "Frankfurt", country: "Germany", slug: "frankfurt" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = male): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const ROME_ROUTE = route(ROUTE_CITIES.ROM);
const FRANKFURT_ROUTE = route(FRANKFURT);

const FACTS = [
  { label: "Season", value: "Dry season Dec – Apr" },
  { label: "New from Paris", value: "French bee from 19 Dec" },
  { label: "Air France", value: "From 18 Dec (one source)" },
  { label: "Visa", value: "On arrival, up to 30 days" },
  { label: "Online form", value: "Within 96 hours of arrival" },
  { label: "2025 arrivals", value: "2,246,516" },
];

const EVENT = [
  "The Maldives is a country of coral islands in the Indian Ocean, famous for overwater villas, clear lagoons and reefs you can snorkel straight from the beach. December is the start of the dry season, which runs to April, so it is peak time.",
  "Most visitors stay on private resort islands. Visit Maldives lists 175 resorts and 843 guesthouses, which are small hotels on local islands where people live, plus 16 hotels and 158 liveaboard boats.",
  "2025 was a record: the Ministry of Tourism counted 2,246,516 arrivals, up from 2,046,615 in 2024. The government aims for 2.4 million in 2026.",
  "In January 2026 the biggest source markets were Russia, Italy, China, the UK and Germany, per the Ministry. We found no later 2026 figures.",
];

const WHY_HOT = [
  { icon: "✈️", title: "New Paris flights without the Gulf", text: "French bee starts Paris-Orly to Malé and on to Colombo on 19 December 2026 on an A350, flying without a stop in the Gulf, says Air Journal. Weekly flights differ by period and by source, so check the timetable." },
  { icon: "🇫🇷", title: "Air France returns", text: "Air Journal says Air France flies Paris-CDG to Malé from 18 December 2026, twice a week until 7 March 2027. We found only this one source." },
  { icon: "☀️", title: "Dry season is starting", text: "TUI and Responsible Travel put the dry season at December to April. Lonely Planet says January to March has the best weather." },
  { icon: "💸", title: "Book early", text: "Lonely Planet says December is one of the more expensive months, and Responsible Travel says Christmas and New Year are busy. Book early and compare." },
];

const SPECIAL = [
  { icon: "🛖", title: "Overwater villas", text: "The classic Maldives picture: wooden villas on stilts over a turquoise lagoon. Almost every resort decorates for Christmas, says Lonely Planet." },
  { icon: "🤿", title: "House reef snorkelling", text: "Lonely Planet rates January to March the best months for snorkelling and diving. Many resorts have their own house reef, so you can snorkel from the beach." },
  { icon: "🐟", title: "Mas huni and garudhiya", text: "Visit Maldives names mas huni (tuna, grated coconut, onion, chilli and lime, eaten with roshi flatbread) and garudhiya (fish soup with rice) as classics." },
  { icon: "🥟", title: "Short eats", text: "Evening snacks called hedhikaa include mas roshi, bajiyaa (small samosas) and kulhi boakibaa (spicy fish cakes), says Visit Maldives." },
  { icon: "🏝️", title: "Local islands", text: "Guesthouses on inhabited islands are cheaper and let you meet islanders. Visit Maldives says visitors can explore inhabited islands. The airport guide says alcohol is sold at resorts and hotels." },
];

const SRI_LANKA = [
  "Sri Lanka is the other new winter option: French bee's Paris route continues Malé to Colombo, and the first direct Paris-Colombo flight is on 11 January 2027, says Air Journal.",
  "British Airways has flown London Gatwick to Colombo three times a week since 23 October 2026, per BA's press centre.",
  "We could not find current official pages on Sri Lanka's December weather, so check before you plan beaches or tea country.",
];

const STAY = [
  "Resort island: the classic choice. Your transfer is arranged and sold by the resort and added to the bill, says The Traveler.",
  "Guesthouse on a local island: cheaper. Guesthouses often have no airport pickup, so you book the public speedboat or ferry yourself, says Maldives.com.",
  "Late arrival: if you land after the seaplane cut-off you usually sleep in Malé or Hulhumalé and go on the next morning.",
];

const GOOD_TO_KNOW = [
  { icon: "🛂", title: "Visa and passport", text: "Tourist visas are given on arrival. The UK government says 30 days, and the Maldives mission says the officer decides. Your passport needs at least one month of validity. We found no official fee, so check immigration.gov.mv." },
  { icon: "📝", title: "Online traveller form", text: "Fill in the free IMUGA declaration at imuga.immigration.gov.mv no earlier than 96 hours before you arrive. Every traveller needs one." },
  { icon: "🧳", title: "Return ticket and booking", text: "The airport and the mission say you need a confirmed return ticket and a paid booking at a registered place, or proof of funds. The officer has the final say." },
  { icon: "🚫", title: "Alcohol and pork", text: "The airport says importing alcohol or pork needs a permit, and duty-free alcohol bought on the way is confiscated. Alcohol is served at resorts. The UK government calls these items illegal, so do not bring them." },
];

const ORIGINS: { city: string; r: FlightRoute; note: string }[] = [
  { city: "Paris", r: PARIS_ROUTE, note: "French bee from Orly from 19 Dec and Air France from CDG from 18 Dec (single source). Check the weekly days and the end dates." },
  { city: "Rome", r: ROME_ROUTE, note: "Italy was the second biggest source market in January 2026 per the Ministry. We did not verify a non-stop flight, so compare routes." },
  { city: "Frankfurt", r: FRANKFURT_ROUTE, note: "Germany was the fifth biggest source market in January 2026. We did not verify a non-stop flight, so compare routes." },
  { city: "London", r: LONDON_ROUTE, note: "The UK was the fourth biggest source market. We did not verify a non-stop London to Malé flight. beOnd lists London to Malé with a stop in Dubai (business class)." },
];

const TRANSPORT = [
  { icon: "🛬", title: "Arrival at Velana airport", text: "Velana (MLE) is on Hulhulé island next to Malé, and it takes about 99% of tourists, says the Ministry. Your resort usually has a pickup counter in the arrivals hall." },
  { icon: "🚤", title: "Speedboat", text: "Resorts near Malé use speedboats. Rides run from about 10 minutes to under 2 hours, says The Traveler. Boats go from the airport jetty and depend on sea weather." },
  { icon: "🛩️", title: "Seaplane", text: "Seaplanes fly in daylight only, from a separate terminal reached by shuttle. Flights take about 25 to 60 minutes. Luggage is 20 kg checked plus 5 kg hand, says Wego quoting the airline. Arrive by about 14:00 to 15:30 for a same-day flight, sources differ." },
  { icon: "🛫", title: "Domestic flight and boat", text: "Far atolls use a short domestic flight, then a boat. Airlines named are Maldivian, Manta Air and Villa Air. Allow 3 to 4 hours door to door, says The Traveler." },
  { icon: "⛴️", title: "To Malé and Hulhumalé", text: "A public ferry runs from the airport for MVR 15, about every 10 to 15 minutes from 05:30 to midnight. Taxis and RTL buses also run, and Malé and Hulhumalé are linked by a bridge." },
  { icon: "🚗", title: "Private car", text: "There are no private cars to resorts, which are on their own islands. On Malé and Hulhumalé you use taxis (Avas Ride, Nala Taxi, Malé Taxi Line) or buses. We found no parking or low-emission rules." },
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

function addDays(iso: string, n: number) {
  const d = new Date(`${iso}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const label = (iso: string) => `${Number(iso.slice(8))} ${MONTHS[Number(iso.slice(5, 7)) - 1]}`;

export function MaldivesWinterSun2026({ today }: { today: string }) {
  // First Friday from tomorrow in January 2027 (dry season), then 9 nights; February as a fallback.
  const weekend = weekendIn("2027-01", today) ?? weekendIn("2027-02", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: addDays(weekend.departureDate, 9) } : null;
  const when = dates ? `${label(dates.departureDate)} to ${label(dates.returnDate)}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(PARIS_ROUTE);
  const hotelsUrl = search(PARIS_ROUTE, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Maldives", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"The Maldives dry season starts in December, and new Paris flights that skip the Gulf start this week. Here are the flights, the entry rules, how to reach your island from Malé airport, and a short note on Sri Lanka."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Flight dates from Air Journal (9 Dec 2026). Entry rules from the Velana airport guide, the UK government and the Maldives mission. Rules change, so check the official sites before you go."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.maldivesLagoon} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the destination</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Maldives winter sun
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

      <section id="sri-lanka" aria-labelledby="sl-title" className="scroll-mt-24 space-y-3">
        <h2 id="sl-title" className="text-2xl font-extrabold text-slate-900">
          Sri Lanka as an add-on
        </h2>
        <Bullets items={SRI_LANKA} />
        <div className="pt-1">
          <ButtonLink href={search(route(ROUTE_CITIES.LON, ROUTE_CITIES.CMB), "flights")}>Compare London to Colombo</ButtonLink>
        </div>
      </section>

      <section id="getting-there" aria-labelledby="getting-there-title" className="scroll-mt-24 space-y-4">
        <h2 id="getting-there-title" className="text-2xl font-extrabold text-slate-900">
          Getting there
        </h2>
        {when && <p className="text-sm text-slate-500">Buttons below are set for {when}. Change the dates on the next page.</p>}
        <div className="grid gap-4 sm:grid-cols-2">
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
        <p className="text-xs text-slate-500">{"Paris is chosen from the new route news. Rome, Frankfurt and London are chosen from the Ministry's January 2026 source-market ranking, not from route data. Many travellers also connect via the Gulf, India or Colombo."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.maldivesWHotel} />
        <div className="space-y-4 p-5 sm:p-7">
          <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
            Getting around in the Maldives: how to reach your island from Malé
          </h2>
          <p className="text-sm text-slate-600">{"Your resort sits on its own island, so the last leg is by boat or plane, and the resort usually arranges and charges for it. Prices are indicative."}</p>
          <CardGrid items={TRANSPORT} />
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Easiest way</p>
            <p className="mt-1 text-sm text-slate-800">{"Easiest overall: book a resort that sends a speedboat from the airport jetty, and land early in the day. If your resort uses a seaplane, land by early afternoon or plan a night in Malé or Hulhumalé."}</p>
            <p className="mt-3 text-xs text-slate-500">{"Indicative costs: airport ferry to Malé MVR 15 one way. Resort transfers are set by each resort. Lonely Planet gives about USD 300 to 900 round trip by seaplane, and Lonely Planet gives a public speedboat to Maafushi at about USD 25 one way. We could not verify taxi or bus fares."}</p>
          </div>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.maldivesVillas} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Resort island or local guesthouse
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Maldives hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for the Maldives within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
