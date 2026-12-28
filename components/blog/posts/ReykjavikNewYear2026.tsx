import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-21): Reykjavik at Christmas and New Year 2026/27 (Yule Lads, NYE bonfires and fireworks, getting around).
 * Facts checked 2026-12-21 against reykjavik.is (NYE bonfire notice 2025 edition, parking tariff page), visitreykjavik.is (parking),
 * kefairport.com and routesonline.com (KEF monthly reports 2026: most popular destinations), straeto.is (single fare 690 ISK from 6 Jan 2026),
 * icelandia.com (Flybus: 45 min to BSI, last BSI departure 22:30), iceland-highlights.com (Flybus fare), guidetoiceland.is (NYE guide, Dec 2026 parking article),
 * icelandtours.is (Christmas calendar), pixidia.com (Yule Lads 2026 calendar).
 * No fares are written in the text. ISK prices are indicative.
 * Not verified: the 2026 NYE bonfire list and times (2025 pattern used, the city decides on the day by wind), 2026 Strætó holiday timetable,
 * taxi fare from Keflavik, Laugavegur vehicle rules, winter-tyre rules, whether P1/P2 charging ends at 20:00 or 21:00 in late 2026,
 * 2026 museum hours, Christmas market dates, fireworks sale dates, direct-flight claims per airline.
 */

const REYKJAVIK = { code: "REK", name: "Reykjavik", country: "Iceland", slug: "reykjavik" } as const;
const COPENHAGEN = { code: "CPH", name: "Copenhagen", country: "Denmark", slug: "copenhagen" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = REYKJAVIK): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const COPENHAGEN_ROUTE = route(COPENHAGEN);
const NEWYORK_ROUTE = route(ROUTE_CITIES.NYC);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);

const FACTS = [
  { label: "New Year's Eve", value: "Thu 31 Dec 2026" },
  { label: "Bonfires", value: "10 in Reykjavik, from about 20:30" },
  { label: "Fireworks peak", value: "Around midnight" },
  { label: "Yule Lads", value: "Nightly to 24 Dec, last leaves 6 Jan" },
  { label: "Christmas Eve", value: "Bells at 18:00 on 24 Dec" },
  { label: "Cost to watch", value: "Free" },
];

const EVENT = [
  "Iceland celebrates the turn of the year outdoors. The city of Reykjavik runs ten community bonfires on New Year's Eve, two of them large (Geirsnef and Gufunes). In 2025 they were lit at 20:30, except Skerjafjörður at 21:00. Reykjavik has not published a 2026 list, so expect the same pattern and check reykjavik.is on 31 December.",
  "Wind decides. The city checks the forecast before noon and the bonfires are not lit if wind is over 10 m/s. Only unpainted wood may be burned. Fireworks and flares are banned at the bonfires, sparklers are allowed.",
  "Around 22:30 most homes switch on Áramótaskaupið, a satirical TV review of the year on RÚV that has aired since 1966. The streets are quiet, then the sky explodes from about 23:30. The main peak is at midnight, with church bells.",
  "Before that, Christmas: 13 Yule Lads arrive one per night from 12 December to 24 December. The last one leaves on 6 January 2027, which ends the season. On 24 December church bells ring at 18:00 and families sit down to dinner.",
];

const SPECIAL = [
  { icon: "🔥", title: "Bonfires to burn the old year", text: "Free, local and very Icelandic. Walk there: the city limits car access and urges people to go on foot (reykjavik.is). One bonfire at Ægisíða is reached by Strætó bus 11." },
  { icon: "🎆", title: "The people's fireworks", text: "Anyone can set them off, from a few days before New Year to 6 January. Locals buy them from the search-and-rescue teams (ICE-SAR), which is how the volunteers are funded. Bring safety glasses." },
  { icon: "🍖", title: "Hangikjöt", text: "Smoked lamb, the classic Christmas dinner. It is served on 24 December and again on 26 December (icelandtours.is)." },
  { icon: "🐟", title: "Skata on 23 December", text: "Fermented skate with potatoes and butter, eaten on Þorláksmessa. The smell is strong. Many restaurants offer it as a one-day special." },
  { icon: "🍺", title: "Jólabjór (Christmas beer)", text: "Seasonal beer sold in the Christmas season. One local guide says 6 January is the last day you can buy it." },
  { icon: "🐈", title: "Yule Cat", text: "The folklore cat that eats people with no new clothes at Christmas. A large lit Yule Cat sculpture stands in central Reykjavik in the festive season (one guide)." },
];

const PLACES = [
  { name: "Skólavörðuholt and Hallgrímskirkja", line1: "The classic fireworks view", line2: "Hill above the Old Town", note: "Local guides name the area around the Leifur Eriksson statue as a prime spot. Arrive early and wrap up warm." },
  { name: "Harpa and the Sun Voyager", line1: "Waterfront", line2: "Harbour side of the centre", note: "Wide open sky over the bay. Guides also list Perlan and the seaside as viewpoints." },
  { name: "Geirsnef and Gufunes", line1: "The two large bonfires", line2: "East Reykjavik", note: "Bonfires there were the largest in 2025. Roads near the sites are restricted, so check reykjavik.is/aramotabrennur." },
  { name: "Fireworks cruise", line1: "From the harbour", line2: "Faxaflói Bay", note: "A boat trip sees fireworks from the water. One operator listed a 22:30 departure on 31 December from about ISK 25,850. Prices change." },
];

const STAY = [
  "Central Reykjavik (101): walk to Laugavegur, Hallgrímskirkja and the harbour. Best for the night itself, but hotels sell out around New Year.",
  "Near Hlemmur: the main city-bus hub at the east end of Laugavegur, handy for buses to the bonfires.",
  "Outside the centre: cheaper and quieter, but check the last bus. Strætó ran a Saturday timetable with the last buses around 15:00 on 24 and 31 December in 2024/25, and the 2026 notice was not found.",
];

const GOOD_TO_KNOW = [
  { icon: "🕓", title: "Book early", text: "Many restaurants close on New Year's Eve. Reserve a table in advance. Pharmacies are closed on 1 January." },
  { icon: "🛒", title: "Shops on 24 December", text: "Krónan closes at 15:00 and Hagkaup (Skeifan, Garðabær) at 16:00 on 24 Dec 2026. Other chains were not confirmed. 25 and 26 December are public holidays." },
  { icon: "🌬️", title: "Dress for wind", text: "Wear wool layers, warm shoes and gloves. Safety glasses are sensible because fireworks come from all sides." },
  { icon: "😷", title: "Air quality", text: "Smoke is heavy after midnight. The city advises people with heart or lung problems, and children, to stay indoors with windows shut around midnight." },
  { icon: "🏛️", title: "Museums", text: "Holiday hours for 2026 were not confirmed. In 2024/25 the Maritime Museum was closed 24 to 26 December. Check before you go." },
  { icon: "♻️", title: "After the party", text: "Fireworks debris goes in the city's debris containers. Unexploded fireworks go to the hazardous waste containers at SORPA recycling centres." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Keflavík Airport (KEF)", text: "The Flybus meets arriving flights and takes about 45 minutes to the BSÍ bus terminal in Reykjavik. Fare from about ISK 3,999 for adults one way (booking sites, mid-2026). A Flybus+ ticket adds a minibus to a stop near your hotel for about 30 more minutes. The last Flybus to the airport leaves BSÍ at 22:30 (Icelandia). Strætó route 55 also links the airport and the capital area." },
  { icon: "🚕", title: "Taxi from the airport", text: "Taxis run around the clock, but I found no verified fare, so ask for a price before you get in. Expect it to cost far more than the Flybus." },
  { icon: "🚌", title: "From BSÍ to the centre", text: "BSÍ is about a 15-minute walk from the Old Town. A city bus or a short taxi covers it. Hlemmur is the main city-bus hub for the east end of Laugavegur." },
  { icon: "🎫", title: "City buses", text: "A Strætó single costs ISK 690 for adults (price list from 6 January 2026) and is valid for 75 minutes. Pay in the Klapp app or with a contactless card. Children under 11 travel free." },
  { icon: "🚗", title: "By private car", text: "Centre street parking is split into zones. P1 (the core, around Laugavegur) is ISK 660 an hour with a three-hour maximum. P2 is ISK 240 an hour. P3 and P4 are charged on weekdays only. Pay by meter or the Parka and EasyPark apps. Charging hours in P1 and P2 run until 20:00 or 21:00 depending on the source, and New Year's Eve is a paid day." },
  { icon: "🅿️", title: "Car parks and limits", text: "Covered car parks include Stjörnuport (Laugavegur 94), Traðarkot (Hverfisgata 20), Kolaport and Vitatorg. Prices were not listed. I found no verified Laugavegur vehicle ban, so follow the signs. Winter-tyre rules are unverified: check umferdin.is and vedur.is. Do not park in resident-only bays." },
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

/** Fixed windows around New Year's Eve (the first one that starts after today). */
const WINDOWS = [
  { departureDate: "2026-12-29", returnDate: "2027-01-02", label: "29 December – 2 January" },
  { departureDate: "2027-01-02", returnDate: "2027-01-06", label: "2–6 January" },
] as const;

export function ReykjavikNewYear2026({ today }: { today: string }) {
  const win = WINDOWS.find((w) => w.departureDate > today) ?? null;
  const dates = win ? { departureDate: win.departureDate, returnDate: win.returnDate } : null;
  const when = win ? win.label : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From London", r: LONDON_ROUTE, note: "London is a top destination in Keflavík Airport's monthly 2026 reports and the busiest city in 2025. Compare flights from London to Reykjavik." },
    { title: "From Copenhagen", r: COPENHAGEN_ROUTE, note: "Copenhagen airport was the airport most used from Keflavík in 2025. Compare flights from Copenhagen to Reykjavik." },
    { title: "From New York", r: NEWYORK_ROUTE, note: "New York is among the most popular destinations from Keflavík in 2026, and Americans are the largest foreign group leaving Iceland. Compare flights from New York to Reykjavik." },
    { title: "From Paris", r: PARIS_ROUTE, note: "Paris is regularly in the top five in Keflavík's 2026 reports, including November. Compare flights from Paris to Reykjavik." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Reykjavik, Iceland", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Reykjavik is in full Christmas mode, and New Year's Eve is 10 days away. The Yule Lads arrive every night until 24 December, and on 31 December the whole city lights bonfires and fires off fireworks for free. Here are the dates, what to eat and how to reach the city from Keflavík Airport."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Bonfire times are the 2025 pattern. The city had not published the 2026 list when this was written, so check reykjavik.is on the day."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.reykjavikColourful} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the celebration</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Yule Lads, bonfires and a sky full of fireworks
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
          Where to watch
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
        <p className="text-sm text-slate-600">{"Origins come from Keflavík Airport's own 2026 reports, which rank London, Copenhagen, New York and Paris among the most popular destinations. Iceland is an island, so you fly."}</p>
        {when && <p className="text-sm text-slate-500">Buttons below are set for {when}, around New Year. Change the dates on the next page.</p>}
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
          Getting around in Reykjavik: how to reach the centre and the bonfires
        </h2>
        <p className="text-sm text-slate-600">{"The airport is on the Reykjanes peninsula, about 45 minutes from the city by coach. In town, most sights are walkable. Prices are indicative, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: fly in, take the Flybus (with the hotel drop-off option) and stay in the centre. Then walk, and go to the bonfires on foot. Skip the rental car unless you plan day trips."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: Flybus from about ISK 3,999, city-bus single ISK 690, street parking in the core from ISK 660 an hour (P1, three-hour maximum) and ISK 240 an hour in P2. Car-park prices were not listed."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.reykjavikSunset} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Sleep in the centre, close to the fireworks
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Reykjavik hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Reykjavik within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
