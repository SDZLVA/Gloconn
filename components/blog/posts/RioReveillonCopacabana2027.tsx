import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-28): Rio de Janeiro Réveillon 2027 (night of 31 Dec 2026).
 * Facts checked 2026-12-28 against Riotur (operational plan of 22 Dec 2026), Diário do Rio (hotel survey of HotéisRIO, metro, roads), Agência Brasil / Rio Times (metro passport) and Turismocity (flights from Buenos Aires).
 * No fares are written in the text: every price comes from the live search the buttons open.
 */

const RIO = ROUTE_CITIES.RIO;
const SAO = { code: "SAO", name: "São Paulo", country: "Brazil", slug: "sao-paulo" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = RIO): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });

const FACTS = [
  { label: "Night", value: "31 Dec 2026 into 1 Jan" },
  { label: "Main stage", value: "From 18:00" },
  { label: "Fireworks", value: "Midnight, 12 minutes" },
  { label: "Drones", value: "2,027, about 10 minutes" },
  { label: "Crowd expected", value: "2.5 million" },
  { label: "Entry", value: "Free" },
];

const EVENT = [
  "Rio's Réveillon is free. The city government (through Riotur) expects 2.5 million people on Copacabana beach and more than 5 million across the city (Riotur, 22 Dec).",
  "There are 13 stages and more than 70 acts across the city. Copacabana has three stages: Palco Rio, Palco Leme and the Brazilian stage. Announced names include Djavan, Simone Mendes, Xande de Pilares and Pedro Sampaio (SBT News, 19 Nov).",
  "At midnight, 24,000 fireworks shots are fired from 19 barges for about 12 minutes. A drone show with 2,027 drones follows, inspired by the new HBO series of Harry Potter (Riotur).",
  "Smaller firework shows also run at Flamengo, Penha, Parque Oeste in Inhoaíba and Parque Realengo (Riotur).",
  "Hotels were already busy: HotéisRIO measured 79.93% occupancy for the holiday period and 88.59% for New Year's Eve night on 15 Dec, and expected more last-minute bookings (Diário do Rio).",
];

const SPECIAL = [
  { icon: "🤍", title: "Everyone in white", text: "Wearing white is the classic way to see in the year on Copacabana, in a crowd that Guinness recognises as the world's biggest New Year's Eve party (Rio Times)." },
  { icon: "🎆", title: "Fireworks from the sea", text: "The show is fired from barges along the beach, so the whole four-kilometre bay sees it. It is synchronised with a soundtrack." },
  { icon: "🎶", title: "Samba to pop to gospel", text: "The programme runs from samba and pagode to pop and electronic music, with a stage dedicated to gospel music." },
  { icon: "🚁", title: "Drone show", text: "More than two thousand drones draw pictures over the sea after the fireworks, so do not leave straight after midnight." },
  { icon: "🏖️", title: "Beach all night", text: "The party lasts until early morning: the programme is planned to end around 05:00 on 1 January (Diário do Rio)." },
  { icon: "🌆", title: "Other fireworks", text: "If Copacabana is too crowded, Flamengo has its own fireworks on barges and smaller shows run in other districts." },
];

const PLACES = [
  { name: "Copacabana and Leme", line1: "The main party", line2: "Free, all night", note: "Three stages and the fireworks. It gets crowded early in the evening." },
  { name: "Ipanema and Leblon", line1: "Calmer beach side", line2: "Hotel and restaurant parties", note: "These two areas have the highest hotel occupancy for the night in the HotéisRIO survey (Ipanema and Leblon 83.02%)." },
  { name: "Sugarloaf Mountain", line1: "Cable car over the bay", line2: "Best on another day", note: "A good day trip before or after the New Year week." },
  { name: "Christ the Redeemer", line1: "On Corcovado", line2: "Book ahead in peak season", note: "Go early on 1 January or a later day when the city is quieter." },
];

const STAY = [
  "Sleeping near a metro station is the biggest help: roads close from the evening and the metro runs a special service.",
  "Ipanema, Leblon and Copacabana are the busiest areas, so book early with free cancellation if you can.",
  "Rental apartments were already above R$1,100 a night for Réveillon in November (Diário do Rio), so compare hotels too.",
];

const GOOD_TO_KNOW = [
  { icon: "🎫", title: "Metro passport first", text: "From 19:00 on 31 Dec only passport holders board the metro. Buy it online before you go." },
  { icon: "🥂", title: "No glass", text: "Glass bottles and glasses are banned at the Copacabana access points and are seized." },
  { icon: "🚫", title: "Leave these at the hotel", text: "Speakers, umbrellas, fireworks, selfie sticks, bikes, skates, drones, flags and posters are also on the banned list." },
  { icon: "🧒", title: "Children", text: "The city identifies children with wristbands at the party (3,523 last year, per Riotur). Agree a meeting point in the crowd." },
  { icon: "📱", title: "Check on the day", text: "Rules and closing times can change. Check the Riotur and MetrôRio announcements on 31 December." },
  { icon: "⏰", title: "Arrive early", text: "Plan to be in Copacabana before 21:00. Then the district closes to all vehicles." },
];

const TRANSPORT = [
  { icon: "🚇", title: "Metro (the easiest way)", text: "MetrôRio runs a special service from 19:00 on 31 Dec to 05:00 on 1 Jan. You need a special passport (R$15.80 for the round trip, per Agência Brasil), sold only in the MetrôRio app or on its website until 18:00 on 31 Dec or until sold out, up to 10 per purchase. Choose one of five outbound time slots between 19:00 and midnight. Siqueira Campos is the recommended station." },
  { icon: "🎟️", title: "Return wristband", text: "Scan your passport QR code when you go out and you get a return wristband. You need it for the trip back after the party. Return boarding after midnight is at Cardeal Arcoverde, Siqueira Campos, Cantagalo, General Osório and Jardim Oceânico stations." },
  { icon: "💳", title: "Normal cards stop at 19:00", text: "From 19:00 on 31 Dec, regular metro cards and contactless payment are not accepted at the metro until 18:59 the next day (Riotur). Do not rely on your usual card." },
  { icon: "🚌", title: "Buses", text: "Between 18:00 and 21:00, 19 city and intermunicipal bus lines run special routes to Copacabana, dropping passengers on Avenida Princesa Isabel. After 21:00 return buses leave from the Enseada de Botafogo terminal." },
  { icon: "🚗", title: "By car or taxi", text: "Do not plan on driving. Parking is banned from 18:00 on 30 Dec in Copacabana, Ipanema, Lagoa, Urca and Botafogo. From 19:00 on 31 Dec 32 access points to Copacabana close (buses and taxis may enter until 21:00), and from 21:00 the district is closed to all vehicles, including taxis and buses." },
  { icon: "🌅", title: "Leaving on 1 January", text: "Access to Copacabana and Leme reopens at 05:00, but Avenida Atlântica stays closed for longer. The seafront road reopens at 10:00 and everything is back to normal by 19:00. The metro runs on holiday hours (07:00 to 23:00) on 1 January." },
];

const ORIGINS = [
  { title: "From Buenos Aires", r: route(ROUTE_CITIES.BUE), note: "Direct flights exist with Aerolíneas Argentinas, GOL, LATAM and JetSMART, about 3 hours (Turismocity)." },
  { title: "From São Paulo", r: route(SAO), note: "The busiest domestic route to Rio. Compare flights and check the Réveillon dates." },
  { title: "From Santiago", r: route(ROUTE_CITIES.SCL), note: "Compare flights from Santiago to Rio for New Year." },
  { title: "From Lisbon", r: route(ROUTE_CITIES.LIS), note: "Compare flights from Lisbon to Rio for New Year." },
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

export function RioReveillonCopacabana2027({ today }: { today: string }) {
  // Dates inside the event: arrive 30 Dec, leave 3 Jan. If 30 Dec has passed, buttons open the general search.
  const dates = today < "2026-12-30" ? { departureDate: "2026-12-30", returnDate: "2027-01-03" } : null;
  const when = dates ? "30 December to 3 January" : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const base = route(ROUTE_CITIES.BUE);
  const packagesUrl = search(base);
  const hotelsUrl = search(base, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Rio de Janeiro, Brazil", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Rio's New Year's Eve is on Thursday 31 December, and the city expects 2.5 million people on Copacabana beach. The party is free: three stages, 12 minutes of fireworks from barges at midnight and a drone show with 2,027 drones. Here are the facts from the city's own plan, how to reach the beach by metro with the special passport, and which roads close."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Details from Riotur's operational plan of 22 December 2026. Individual show times were not published when we checked, and some Riotur pages differ on a few times, so check the official Riotur page on the day."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.rioCopacabanaSkyline} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            The biggest New Year&apos;s Eve party on the beach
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
        {when && <p className="text-sm text-slate-500">Buttons below are set for {when}. Change the dates on the next page.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ORIGINS.map((c) => (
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
        <p className="text-xs text-slate-500">{"Flights around New Year are very busy, so book as early as you can. Trains do not cover Rio from abroad, so the buttons show flights and hotels."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Rio: how to reach Copacabana on New Year&apos;s Eve
        </h2>
        <p className="text-sm text-slate-600">{"Copacabana closes to traffic during the evening, so plan the last part by metro or on foot. These are the city's rules for 2026/27. Prices are indicative and rules can change, so check on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: stay near a metro station, buy the MetrôRio passport online before the evening, ride in before 21:00 and keep your return wristband. Cars, taxis and buses are blocked from 21:00."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: the metro passport is R$15.80 for the round trip (Agência Brasil). We could not confirm a taxi or parking price for the night, so we do not give one."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.rioSugarloafCableCar} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay near a metro station
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Rio hotels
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

      <section className="overflow-hidden rounded-3xl bg-brand-900 text-white">
        <Photo photo={PHOTOS.rioChristSunset} />
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Flight + hotel in one search</h2>
          <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Rio within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
          <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
            {when ? `Plan ${when}` : "Plan your trip"}
          </Link>
        </div>
      </section>
    </div>
  );
}
