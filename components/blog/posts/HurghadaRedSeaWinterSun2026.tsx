import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-15): Hurghada, Red Sea winter sun 2026/27. Facts checked 2026-12-15 against the Amadeus press release
 * (8 Dec 2026), gov.uk FCDO Egypt entry requirements and travel advice (updated 4 Dec 2026), AeroRoutes (30 Jul 2026) and aviation.direct
 * (Condor), touristik aktuell and aerotelegraph (Air Cairo hub), touristik aktuell (Alltours, 9 Sep 2026), Jet2 news / GB News (Egypt from
 * Feb 2027), thetraveler.org (Air Cairo Oslo), Condor (flight time), Airport Transfer Portal, Kiwi, AppSavvy Traveller, Turkish Airlines,
 * Enterprise, Sixt and Green Motion (airport and driving), Thomas Cook, TUI and Jet2 (weather), Olympic Holidays (food), Pure Nile Tours
 * (Giftun). No fares are written in the text. Not verified: taxi fares (sources differ widely), parking prices, a public-transport fare,
 * low-emission or pedestrian-zone rules (none found), Giftun park fee (one source), whether ride-hailing apps work reliably (sources differ),
 * Air Cairo Oslo start date (one source), any non-stop London to Hurghada timetable beyond Jet2 from February 2027.
 */

const hurghada = { code: "HRG", name: "Hurghada", country: "Egypt", slug: "hurghada" } as const;
const FRANKFURT = { code: "FRA", name: "Frankfurt", country: "Germany", slug: "frankfurt" } as const;
const OSLO = { code: "OSL", name: "Oslo", country: "Norway", slug: "oslo" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = hurghada): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const FRANKFURT_ROUTE = route(FRANKFURT);
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const OSLO_ROUTE = route(OSLO);
const VIENNA_ROUTE = route(ROUTE_CITIES.VIE);

const FACTS = [
  { label: "Demand", value: "Hurghada +20% in 2026" },
  { label: "Condor Frankfurt", value: "11 a week to 10 Jan" },
  { label: "Flight time", value: "About 4 h 40 from Frankfurt" },
  { label: "Sea in winter", value: "About 22 – 23 °C" },
  { label: "Visa", value: "Needed (US$ 30 on arrival)" },
  { label: "Passport", value: "6 months valid" },
];

const EVENT = [
  "Hurghada is a long strip of resort towns on Egypt's Red Sea coast. It is known for warm winter sun, beaches and reefs you can snorkel or dive, so most visitors come for a beach or diving holiday and not for sights.",
  "The city stretches for about 40 km along the coast, says one transfer company. The old town is El Dahar, the marina and Sheraton Road area is Sakkala, and the tourist strip is El Mamsha.",
  "Giftun Island, about 8 km offshore, is part of Egypt's first marine national park, says Pure Nile Tours. It is reached by boat only, about 20 to 40 minutes from the marina.",
  "Winter weather: Thomas Cook gives an average of 23 °C in December, Jet2 says days of 22 to 26 °C from December to February, and TUI gives a sea temperature of 22 °C in January.",
];

const WHY_HOT = [
  { icon: "📈", title: "Fast-growing demand", text: "Amadeus (8 Dec 2026) says Hurghada grew 20% in 2026, against 4% for Cairo. Egypt overall grew 11% and ranks third among the fastest-growing destinations. For 19 to 31 December arrivals Egypt is up 8%." },
  { icon: "✈️", title: "More Condor flights over the holidays", text: "Condor raises Frankfurt to Hurghada from 7 to 11 flights a week from 12 December 2026 to 10 January 2027, and Stuttgart from 5 to 7 a week from 15 December to 8 January (AeroRoutes, aviation.direct)." },
  { icon: "🛫", title: "A new hub at Hurghada", text: "Air Cairo opened a connecting hub at Hurghada from 25 October 2026, with feeder flights from 10 airports in Germany, Austria and Switzerland, including Vienna, plus onward flights to Jeddah, Medina, Zanzibar and Nairobi." },
  { icon: "🇬🇧", title: "Jet2 arrives in February", text: "Jet2 plans Egypt flights and holidays from February 2027, with Hurghada from Birmingham, East Midlands, Glasgow, Leeds Bradford, London Stansted and Manchester (Jet2 news, GB News). Alltours also reports double-digit growth in Egypt bookings for winter 2026/27." },
];

const SPECIAL = [
  { icon: "🤿", title: "Reefs and Giftun Island", text: "Snorkel trips go to Giftun, and Mahmya is a small beach island next to it, says Pure Nile Tours. Standard boat tours do not include scuba, so book a dive centre if you want to dive. Do not touch the coral." },
  { icon: "🍚", title: "Koshari", text: "Egypt's national dish: rice, pasta, lentils, chickpeas, crispy onions and spiced tomato sauce (Olympic Holidays)." },
  { icon: "🐟", title: "Grilled Red Sea fish", text: "Fresh seafood is the local highlight. Pick your fish at a harbour or marina restaurant and agree the price by weight before it is grilled, says a local guide site. Grilled fish is often served with rice and salad." },
  { icon: "🫘", title: "Ful and ta'ameya", text: "Ful medames is slow-cooked fava beans, often a breakfast dish, and ta'ameya is fava-bean falafel in flatbread with salad and tahini (Olympic Holidays)." },
  { icon: "🍮", title: "Sweets and karkadeh", text: "Try umm ali (bread pudding with milk and nuts), konafa and baklava, and karkadeh, a hibiscus tea served hot or cold. Stella and Sakara beer are served in hotels, bars and restaurants." },
];

const STAY = [
  "Sakkala: the marina, Sheraton Road, restaurants and nightlife. Good if you want to walk to cafes and boat trips.",
  "El Dahar: the old town with local markets and the long-distance bus terminal. Cheaper and more local.",
  "El Mamsha: the tourist strip along the Village Road, closest to the airport of the three.",
  "Beach resort areas outside the city: Sahl Hasheesh is about 23 km, El Gouna 25 km and Makadi Bay 30 km from the airport, and Soma Bay is about 45 km south of the city. These are resort blocks, so plan transfers.",
];

const GOOD_TO_KNOW = [
  { icon: "🛂", title: "Visa", text: "The UK government says British passport holders need a visa for Hurghada. The Sharm El-Sheikh free-stamp rule does not cover it. A visa on arrival costs US$ 30 in cash and lasts up to 30 days, and the e-visa is valid for up to 3 months. Other nationalities differ, so check yours." },
  { icon: "📘", title: "Passport", text: "The UK government says your passport must be valid for at least 6 months after arrival and have at least one blank page." },
  { icon: "💵", title: "Money and customs", text: "You may carry up to 5,000 Egyptian pounds in or out. Foreign currency above US$ 10,000 must be declared. Satellite phones and radio equipment may be confiscated without clearance." },
  { icon: "🩺", title: "Health", text: "The UK government's 4 December update adds information on recent cases of illness among British people returning from Egypt, on its Health page. Read it before you go." },
  { icon: "🌊", title: "Sea and sun", text: "Winter sea is cooler than summer, about 22 to 26 °C, says Pure Nile Tours. Jet2 notes the water can feel cool for swimming. Bring a light jacket for evenings." },
  { icon: "💬", title: "Safety advice", text: "The UK government page lists areas it advises against, and Hurghada is not among the areas we saw listed. Check the official page again before you travel." },
];

const ORIGINS: { city: string; r: FlightRoute; note: string }[] = [
  { city: "Frankfurt", r: FRANKFURT_ROUTE, note: "Condor flies it, with 11 flights a week from 12 Dec to 10 Jan, in about 4 h 40 (Condor, AeroRoutes). Air Cairo also feeds its Hurghada hub from Frankfurt." },
  { city: "London", r: LONDON_ROUTE, note: "Jet2 starts Hurghada flights from London Stansted in February 2027, so compare airlines and routes for earlier dates. We did not verify any other London non-stop timetable." },
  { city: "Oslo", r: OSLO_ROUTE, note: "Air Cairo plans weekly Oslo to Hurghada flights for winter 2026/27, per The Traveler. We found one source and no start date, so check the airline." },
  { city: "Vienna", r: VIENNA_ROUTE, note: "Air Cairo lists Vienna among the 10 airports feeding its Hurghada hub from 25 October 2026 (touristik aktuell). We did not verify days or times." },
];

const TRANSPORT = [
  { icon: "🛬", title: "Airport", text: "Hurghada International (HRG) has Terminal 2 for international flights and Terminal 1 for domestic flights and some charters. Sources say it is about 5 km from the centre (Kiwi) or 12 to 13 km depending on where you go, and a taxi to Sakkala, El Dahar or El Mamsha takes about 10 to 25 minutes." },
  { icon: "🚕", title: "Taxi", text: "Taxis wait outside arrivals. They are not metered, so agree the price before you get in, and pay cash. Fares quoted by different sites vary a lot, so we give no price. Ride-hailing apps: sources disagree on whether they work reliably." },
  { icon: "🚌", title: "Public transport", text: "There is no bus from the airport to the city, says Turkish Airlines, and Airport Transfer Portal agrees. In town, local minibuses run along the main roads, and long-distance buses (for example Go Bus from Luxor) use a terminal in El Dahar." },
  { icon: "🚐", title: "Pre-booked transfer", text: "A shared or private transfer is the simplest. Airport Transfer Portal shows a sedan to Hurghada city centre from EUR 11 per car, and EUR 13 to El Gouna, EUR 15 to Sahl Hasheesh and EUR 16 to Makadi Bay. These are live prices and change by date." },
  { icon: "🚗", title: "Hire car", text: "Enterprise, National and Sixt have desks at the airport. Drive on the right. Police checkpoints are common, and Green Motion advises an International Driving Permit. Enterprise says do not drive at night because of animals on the road." },
  { icon: "🅿️", title: "Parking and limits", text: "Enterprise describes parking as informal, and some hotels have their own spaces. We found no low-emission zone, height limit or pedestrian-zone rules for the tourist areas, and no parking prices, so ask your hotel." },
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

export function HurghadaRedSeaWinterSun2026({ today }: { today: string }) {
  // First Friday from tomorrow in January 2027 (inside the Condor extra-flight window), then 7 nights; February as a fallback.
  const weekend = weekendIn("2027-01", today) ?? weekendIn("2027-02", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: addDays(weekend.departureDate, 7) } : null;
  const when = dates ? `${label(dates.departureDate)} to ${label(dates.returnDate)}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(FRANKFURT_ROUTE);
  const hotelsUrl = search(FRANKFURT_ROUTE, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Hurghada, Egypt", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Hurghada is one of the fastest-growing winter-sun cities this year, and airlines are adding flights for Christmas and New Year. Here is why it is hot, which cities fly there, what to eat and see, and how to get around once you land."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Demand from Amadeus (8 Dec 2026). Flights from AeroRoutes and Condor. Entry rules from the UK government (updated 4 Dec 2026) and may differ for your passport. Rules change, so check the official sites before you go."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.hurghadaAerial} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the destination</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Hurghada, Red Sea winter sun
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

      <section id="special" aria-labelledby="special-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.hurghadaReef} />
        <div className="space-y-4 p-5 sm:p-7">
          <h2 id="special-title" className="text-2xl font-extrabold text-slate-900">
            What makes it special
          </h2>
          <CardGrid items={SPECIAL} />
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
        <p className="text-xs text-slate-500">{"These four cities are chosen from the route news above (Condor, Air Cairo, Jet2), not from a ranking of origin cities. Travellers from many other cities also fly to Hurghada, so change your home city on the next page."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="space-y-4 p-5 sm:p-7">
          <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
            Getting around in Hurghada: how to reach your hotel from the airport
          </h2>
          <p className="text-sm text-slate-600">{"The city is a long coastal strip, so where you sleep decides how you get there. We found no train service. Prices are indicative and unverified unless stated."}</p>
          <CardGrid items={TRANSPORT} />
          <div className="rounded-2xl border border-brand-200 bg-brand-50 p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Easiest way</p>
            <p className="mt-1 text-sm text-slate-800">{"Easiest overall: book a pre-arranged transfer to your hotel, so you do not have to bargain at the taxi rank after landing. If you take a taxi, agree the price first."}</p>
            <p className="mt-3 text-xs text-slate-500">{"Indicative costs: a pre-booked sedan from the airport to the city centre from EUR 11 per car (Airport Transfer Portal, live prices). We could not verify taxi fares, parking per hour or day, or a bus ticket price."}</p>
          </div>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.hurghadaResort} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Town or beach resort
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Hurghada hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Hurghada within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
