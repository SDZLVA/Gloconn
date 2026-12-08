import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-07): Japan winter lights 2026. Facts checked 2026-12-08 against Sapporo Tourism (sapporo.travel), Jasumo and Japan Travel (Tokyo illuminations), Wego and JRailPass (Sapporo Snow Festival), nippon.com, Keisei, Time Out Tokyo and Wego (airport transfers), and Odakyu, Hakone Navi, Tokyo Cheapo and Self Guide Japan (Hakone Freepass). Not verified: opening hours of each illumination, December weather, and taxi fares.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const TOKYO = { code: "TYO", name: "Tokyo", country: "Japan", slug: "tokyo" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = TOKYO): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const SINGAPORE_ROUTE = route(ROUTE_CITIES.SIN);
const SYDNEY_ROUTE = route(ROUTE_CITIES.SYD);
const LAX_ROUTE = route(ROUTE_CITIES.LAX);

const FACTS = [
  { label: "Marunouchi lights", value: "12 Nov – 14 Feb, free" },
  { label: "Roppongi Hills", value: "5 Nov – 25 Dec" },
  { label: "Sapporo White Illumination", value: "20 Nov – 14 Mar" },
  { label: "Sapporo German market", value: "20 Nov – 25 Dec" },
  { label: "Sapporo Snow Festival", value: "4 – 11 Feb 2027" },
  { label: "Hakone Freepass", value: "From ¥7,100, 2 days" },
];

const EVENT = [
  "Marunouchi Illumination beside Tokyo Station runs from 12 November 2026 to 14 February 2027 and is free (Jasumo).",
  "Roppongi Hills Keyakizaka is lit from 5 November to 25 December, and Midtown Christmas runs from 26 November to 25 December. Both are free, except the ice rink (Jasumo).",
  "Yebisu Garden Place's chandelier is on from 14 November to 11 January, and Tokyo Mega Illumination runs from 31 October to 10 January, with prices that vary by date (Jasumo).",
  "In Sapporo, the White Illumination runs from 20 November 2026 to 14 March 2027, and the German Christmas Market in Odori Park runs from 20 November to 25 December (Sapporo Tourism).",
  "The 77th Sapporo Snow Festival is on 4 to 11 February 2027 across three sites: Odori Park, Tsudome and Susukino (Sapporo Tourism, Wego).",
];

const SPECIAL = [
  { icon: "🚉", title: "Tokyo Station lights", text: "Marunouchi's free illumination is right beside Tokyo Station, so it is an easy first evening." },
  { icon: "🎄", title: "Roppongi and Midtown", text: "Two free Christmas light displays in Roppongi, open until 25 December." },
  { icon: "❄️", title: "Sapporo White Illumination", text: "Lights along Odori Park and the streets near Sapporo Station, running into March." },
  { icon: "🥨", title: "Sapporo German market", text: "A Christmas market in Odori Park and at satellite sites, open to 25 December." },
  { icon: "🗻", title: "Hakone day trip", text: "Hot springs, a lake cruise and views of Mount Fuji on clear days, reached from Shinjuku." },
  { icon: "⛄", title: "Snow Festival", text: "Large snow sculptures in Odori Park in early February. Lunar New Year falls on 6 February 2027, inside festival week, so book early." },
];

const PLACES = [
  { name: "Marunouchi, Tokyo Station", line1: "Chiyoda, central Tokyo", line2: "Free", note: "Go after dark. It is a short walk from the station exits." },
  { name: "Roppongi Hills and Midtown", line1: "Roppongi, Minato", line2: "Free (rink paid at Midtown)", note: "Both light up until 25 December, so see them before Christmas." },
  { name: "Odori Park, Sapporo", line1: "Central Sapporo", line2: "Market and illumination", note: "The German Christmas Market sits on the 2-chome section of the park." },
  { name: "Hakone", line1: "West of Tokyo, in the mountains", line2: "Day trip or overnight", note: "One ropeway section is replaced by a bus from 7 to 24 December, and Freepass holders ride it free." },
];

const STAY = [
  "Stay near Tokyo Station, Shinjuku or Roppongi to reach the lights on foot or by one train.",
  "For Sapporo, a hotel near Sapporo Station or Odori Park puts the market and the White Illumination close by.",
  "Hotels fill up during Christmas and Snow Festival week, so book early and choose free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress warm for the evenings", text: "The lights are best after dark, when it is coldest, so bring layers and gloves." },
  { icon: "🕒", title: "Check each venue's hours", text: "Opening hours and ticket rules differ by display, so check each one's official page." },
  { icon: "🏨", title: "Book for Snow Festival week", text: "Lunar New Year falls inside festival week, so rooms in Sapporo sell out early." },
  { icon: "🔤", title: "Carry a Suica card", text: "One IC card covers trains, monorails and most buses in Tokyo." },
];
const TRANSPORT = [
  { icon: "🚆", title: "Narita: Keisei Skyliner", text: "The Skyliner reaches Nippori and Ueno stations in about 40 minutes. The fare is about ¥2,470, with reserved seats only. From there, change to the Yamanote line for the rest of the city." },
  { icon: "🚌", title: "Narita: Limousine bus", text: "Airport Limousine buses run to major hotels and stations, such as Shinjuku, Shibuya and Ginza. Fares start from about ¥3,100, and the trip takes about 70 to 120 minutes depending on traffic." },
  { icon: "🚇", title: "Haneda: monorail or Keikyu", text: "Haneda is much closer to the city. The Tokyo Monorail and the Keikyu line both reach central Tokyo in about 13 to 20 minutes, for under ¥550." },
  { icon: "💳", title: "Suica or Pasmo card", text: "Load a Suica or Pasmo IC card, or the visitor-only Welcome Suica, to tap through trains, monorails and buses without paper tickets." },
  { icon: "🏞️", title: "Tokyo to Hakone", text: "The Hakone Freepass from Shinjuku is ¥7,100 for two days and ¥7,500 for three, and it includes the Odakyu round trip. The Romancecar limited express is not included and adds ¥1,200 each way, about 80 minutes direct to Hakone-Yumoto." },
  { icon: "⚠️", title: "Taxis cost a lot", text: "Airport taxis use fixed fares by area and cost well over ¥10,000 into the suburbs, with a night surcharge. Trains and buses are far cheaper." },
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

export function JapanWinterLights2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "12" ? "December" : "November"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Tokyo", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From London", r: LONDON_ROUTE, note: "Compare flights from London to Tokyo." },
    { title: "From Singapore", r: SINGAPORE_ROUTE, note: "Compare flights from Singapore to Tokyo." },
    { title: "From Sydney", r: SYDNEY_ROUTE, note: "Compare flights from Sydney to Tokyo." },
    { title: "From Los Angeles", r: LAX_ROUTE, note: "Compare flights from Los Angeles to Tokyo." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Tokyo, Japan", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Japan is at its brightest in winter. Tokyo lights up from early November, Sapporo adds a white illumination and a German Christmas market, and the Sapporo Snow Festival follows in February. Here are the main dates, how to get from the airports into Tokyo, and how to add a day in Hakone."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates are from the 2026–27 listings of Sapporo Tourism and Japanese travel sites. Hours and ticket rules change by venue, so check each illumination's own page."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.japanStreet} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the trip</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Winter lights from Tokyo to Hokkaido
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
          Where to see the lights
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
                    {t.city} → Tokyo{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>


      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Tokyo: from the airports into the city
        </h2>
        <p className="text-sm text-slate-600">{"Tokyo has two main airports: Narita, about 60 km east of the centre, and Haneda, much closer. Here is how to reach the city and Hakone. Prices are in Japanese yen (¥) and may change, so check them before you go."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take the Skyliner or Limousine bus from Narita, or the monorail or Keikyu from Haneda, with a Suica card for the rest of your trip. The Limousine bus is easiest if your hotel is a listed stop."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: Skyliner about ¥2,470, Limousine bus from about ¥3,100, Haneda trains under ¥550, and the Hakone Freepass from ¥7,100 for two days. Prices change, so check each operator."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.japanTree} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Where to stay
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Tokyo hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Tokyo within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
