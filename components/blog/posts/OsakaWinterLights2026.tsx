import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-21, late Sunday run for the 20 Dec slot): Osaka winter lights 2026/27.
 * Facts checked 2026-12-21 against the City of Osaka press release (Festival of Lights 2026: 3 Nov to 31 Jan, Midosuji 3 Nov to 31 Dec, Hikari Renaissance 11 to 25 Dec),
 * todolist-japan, watabi, travelclassroom, metronine.osaka and In Your Pocket (hours, route, markets, crowds), Kansai Airport (train times), Osaka Info (parking, city bus fare),
 * Osaka Convention and Tourism Bureau via Kintetsu and the Osaka prefecture leaflet (food, flight times), JNTO / MLIT 2025 (top source markets), Amadeus press release 8 Dec 2026 (Osaka +38%),
 * lucua.jp (Osaka Station City garage) and a hotel FAQ (Midosuji Car Pit size limits).
 * Not verified: official hours of Hikari Renaissance (official page says they vary by content; hours come from guides), Midosuji line fare between Umeda and Namba, taxi fares, direct-flight claims
 * per airline, exact walking minutes from each station to the avenue, Umeda illumination dates, parking at weekends. No fares are written in the text.
 */

const OSAKA = { code: "OSA", name: "Osaka", country: "Japan", slug: "osaka" } as const;
const SEOUL = { code: "SEL", name: "Seoul", country: "South Korea", slug: "seoul" } as const;
const TAIPEI = { code: "TPE", name: "Taipei", country: "Taiwan", slug: "taipei" } as const;
const HONG_KONG = { code: "HKG", name: "Hong Kong", country: "Hong Kong", slug: "hong-kong" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = OSAKA): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const SEOUL_ROUTE = route(SEOUL);
const TAIPEI_ROUTE = route(TAIPEI);
const HONG_KONG_ROUTE = route(HONG_KONG);
const LA_ROUTE = route(ROUTE_CITIES.LAX);

const FACTS = [
  { label: "Midosuji lights", value: "To 31 Dec, free" },
  { label: "Hours", value: "About 17:00 – 01:00" },
  { label: "Length", value: "About 4 km" },
  { label: "Hikari Renaissance", value: "11 – 25 Dec" },
  { label: "Projection show", value: "17:30 – 21:30" },
  { label: "Festival of Lights", value: "3 Nov – 31 Jan" },
];

const EVENT = [
  "The Osaka Festival of Lights has run every winter since 2013. In 2026 it officially runs from 3 November to 31 January, but after 1 January only some local programmes continue (City of Osaka).",
  "It has two main parts. The Midosuji Illumination lights the trees along Osaka's main boulevard from 3 November to 31 December, about 17:00 to 01:00 (City of Osaka).",
  "The second part is OSAKA Hikari Renaissance on Nakanoshima island, the riverside area between the city's two rivers. Its main programme runs 11 to 25 December, so there are only a few nights left.",
  "Highlight 1: the Midosuji lights stretch about 4 km, from Hanshin-mae in front of Umeda to Namba Nishiguchi in the south, and cost nothing. Walking all of it takes about an hour without stops.",
  "Highlight 2: a projection show on the red-brick Central Public Hall, about every 12 minutes from 17:30 to 21:30 (last show 21:20), plus a market with food and drink stalls from 16:00 to 22:00. Times come from guides, because the official page says hours vary by programme.",
  "Highlight 3: the City Hall front and the Nakanoshima Illumination Street (an arched light tunnel) are lit until 31 December, 17:00 to 01:00.",
];

const SPECIAL = [
  { icon: "🐙", title: "Takoyaki", text: "Battered octopus balls cooked in a dimpled pan. The classic Osaka street snack, sold from stalls and shops all over the city." },
  { icon: "🥞", title: "Okonomiyaki", text: "A savoury pancake with cabbage and pork, squid or prawns, cooked on a hot plate and topped with sauce. The name means grilled as you like it." },
  { icon: "🍢", title: "Kushikatsu", text: "Meat and vegetables on skewers, breadcrumbed and deep-fried. The Shinsekai district around Tsutenkaku Tower is famous for it." },
  { icon: "🍽️", title: "Kuidaore", text: "Osaka's food motto, roughly eat till you drop. Locals are known to spend freely on food, and the Kuromon Ichiba market is a popular place to graze." },
  { icon: "🏮", title: "Dotonbori", text: "The canal-side street of giant neon signs and food stalls. It is not part of the light festival, but most visitors pair it with the lights." },
];

const PLACES = [
  { name: "Midosuji Illumination", line1: "Until 31 Dec, about 17:00 to 01:00", line2: "Free, no tickets", note: "Join at Umeda, Yodoyabashi, Hommachi, Shinsaibashi or Namba. Guides suggest walking north to south and finishing in Namba. No toilets or rest areas along the route." },
  { name: "Nakanoshima: Hikari Renaissance", line1: "Main show 11 to 25 Dec", line2: "Core areas are free", note: "City Hall to Central Public Hall is a 5 to 10 minute walk. Guides say the riverside is colder than the avenue." },
  { name: "Umeda lights", line1: "Dates set by each venue", line2: "Osaka Station City, Grand Front and others", note: "Not one event. Each venue announces its own lights, so check before you go." },
  { name: "Shinsekai and Tsutenkaku", line1: "Food district, not a light event", line2: "Kushikatsu and neon", note: "Good for dinner after the lights. Allow time for queues at popular places." },
];

const STAY = [
  "Umeda (Kita): the north end of Midosuji, with the big station, shops and the Osaka Station City lights close by. Good for trains to Kyoto and Kobe.",
  "Namba and Shinsaibashi (Minami): the south end, next to Dotonbori and the food streets. Best if you want to eat late after the lights.",
  "Any hotel on the Midosuji Metro Line works, because the line runs along the whole avenue. Rooms get tight in the last days of December, so book early.",
];

const GOOD_TO_KNOW = [
  { icon: "🕖", title: "Avoid the peak", text: "Guides say 19:00 to 21:00 is the busiest, especially Fridays, Saturdays and near Christmas. Arrive at about 17:30 on weekdays or leave after 22:00 for calmer photos." },
  { icon: "📷", title: "Photo rules", text: "Tripods are discouraged on Midosuji, and drones are not allowed in the city-centre event areas, according to one local guide." },
  { icon: "🎆", title: "Last night: 31 December", text: "The lights stay on until about 01:00 on the last night. Crowds gather around Dotonbori and Ebisubashi. Both main programmes are off from 1 January." },
  { icon: "🌧️", title: "Check the day", text: "Light rain does not automatically cancel events, but shows can pause. The organisers say content may change, so check hikari-kyoen.com on the day." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Kansai Airport (KIX)", text: "Nankai Rapi:t express to Namba takes about 34 minutes (Rapi:t α) or 39 minutes (Rapi:t β). Namba is the south end of the lights. JR Haruka reaches Shin-Osaka in about 50 minutes and Tennoji in about 30 minutes. The JR Kansai Airport Rapid reaches Osaka Station (Umeda) in about 65 minutes." },
  { icon: "🚇", title: "From Namba, Shin-Osaka or Umeda to the lights", text: "The Osaka Metro Midosuji Line (red) runs straight under the avenue and links Shin-Osaka, Umeda, Hommachi, Shinsaibashi and Namba. Step out at any station and you are on the lights, so you can start and stop where you like." },
  { icon: "🏝️", title: "To Nakanoshima", text: "Yodoyabashi station (Midosuji Line or Keihan Main Line), Exit 1, then about 5 minutes on foot across the bridge to City Hall. Naniwabashi (Keihan Nakanoshima Line) is right at the market area." },
  { icon: "🚕", title: "Taxi and ride-hail", text: "Taxis are available at the airport and the big stations. The avenue is a main road with heavy traffic in the evening, so the Metro is usually quicker than a taxi along Midosuji." },
  { icon: "🚗", title: "By car: parking and limits", text: "Osaka's tourism site says there are many car parks between Umeda and Namba but they are often full at weekends and holidays, and city traffic and the Hanshin Expressway loop get congested. A car park near Shinsaibashi (Midosuji Car Pit) lists 104 spaces and a 2.05 m height limit. No low-emission zone or road closure for the lights was found, apart from one daytime closure on 23 November that has passed." },
  { icon: "🚌", title: "Coaches and groups", text: "The city sets aside tourist-coach parking areas and a drop-off space near Dotonbori. Some drop-off spots need a booking and a fee, so coach groups should check with the City of Osaka before the trip." },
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

export function OsakaWinterLights2026({ today }: { today: string }) {
  // Fixed trip inside the lights: 27 Dec to 2 Jan (the Midosuji lights end on 31 Dec). After 26 Dec the buttons open the plain search.
  const dates = today < "2026-12-27" ? { departureDate: "2026-12-27", returnDate: "2027-01-02" } : null;
  const when = dates ? "27 December to 2 January" : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(SEOUL_ROUTE);
  const hotelsUrl = search(SEOUL_ROUTE, "hotels");
  const flightCards = [
    { title: "From Seoul", r: SEOUL_ROUTE, note: "South Korea is Japan's biggest source market (about 9.5 million visitors in 2025, JNTO). Osaka's tourism leaflet lists about 2 hours by air. Compare flights from Seoul to Osaka." },
    { title: "From Taipei", r: TAIPEI_ROUTE, note: "Taiwan was Japan's third-biggest market in 2025 (about 6.8 million, JNTO). The leaflet lists about 3 hours by air. Compare flights from Taipei to Osaka." },
    { title: "From Hong Kong", r: HONG_KONG_ROUTE, note: "Hong Kong was fifth in 2025 (about 2.5 million, JNTO), about 4 hours by air per the leaflet. Compare flights from Hong Kong to Osaka." },
    { title: "From Los Angeles", r: LA_ROUTE, note: "The US was fourth in 2025 (about 3.3 million, JNTO), about 11 hours by air per the leaflet. Compare flights from Los Angeles to Osaka." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Osaka, Japan", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Osaka is one of the hottest places to be this December. Amadeus data says it is the fastest-growing city for arrivals from 19 to 31 December, up 38 percent on last year. The big draw is a free light walk down a 4 km boulevard that ends on 31 December. Here are the dates, what to eat and how to reach the lights."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates from the City of Osaka. Hours come from local guides and can change, so check the organiser before you go."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.osakaTreesLights} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Osaka Festival of Lights: a free walk of light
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
        {when && <p className="text-sm text-slate-500">Buttons below are set for {when}, so you catch the last nights of the Midosuji lights. Change the dates on the next page.</p>}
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
          Getting around in Osaka: how to reach Midosuji and Nakanoshima
        </h2>
        <p className="text-sm text-slate-600">{"Osaka has two centres: Kita around Umeda in the north and Minami around Namba in the south. The Midosuji Line joins them. Costs are indicative, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: train from the airport to Namba or Umeda, then ride the Midosuji Line and walk. Leave the car at the hotel."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: Osaka Metro single tickets start from about 190 yen and rise with distance; the city bus is a flat 210 yen on most routes. A garage at Osaka Station City (South Gate building) lists about 360 yen per 30 minutes, open 6:00 to 24:00. Check current prices before you go."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.osakaDotonboriLanterns} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay in Umeda or Namba, on the Midosuji Line
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Osaka hotels
            </ButtonLink>
            {bookingUrl && (
              <ButtonLink href={bookingUrl} external>
                See on Booking.com
              </ButtonLink>
            )}
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.osakaTsutenkaku} />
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Osaka within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
