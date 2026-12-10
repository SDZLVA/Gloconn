import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-10): Stockholm in December 2026 (Nobel Week Lights, Gamla Stan Christmas market, Lucia).
 * Facts checked 2026-12-10 against nobelprize.org and nobelprizemuseum.se (Nobel Week 2026, Nobel Week Lights, award ceremony), visitstockholm.com
 * (Christmas market in Old Town 2026, Lucia, public transport), skansen.se and its press releases (Christmas market, Lucia), trafik.stockholm
 * (Gamla stan traffic rules), parkering.stockholm (tariff zones), arlandaexpress.com, Swedavia, Transportstyrelsen winter programme 2026/27, Seat61 and Visit Sweden.
 * No fares are written in the text except published local transport and parking prices; flight and hotel prices come from the live searches.
 * Not verified: Gamla Stan market opening hours (Visit Stockholm pages differ on the start date), Arlanda Express fare, taxi prices, origin ranking by passengers.
 */

const STOCKHOLM = { code: "STO", name: "Stockholm", country: "Sweden", slug: "stockholm" } as const;
const COPENHAGEN = { code: "CPH", name: "Copenhagen", country: "Denmark", slug: "copenhagen" } as const;
const HELSINKI = { code: "HEL", name: "Helsinki", country: "Finland", slug: "helsinki" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = STOCKHOLM): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const COPENHAGEN_ROUTE = route(COPENHAGEN);
const HELSINKI_ROUTE = route(HELSINKI);
const NEW_YORK_ROUTE = route(ROUTE_CITIES.NYC);

const FACTS = [
  { label: "Nobel Day", value: "10 Dec 2026" },
  { label: "Nobel Week Lights", value: "5 – 13 Dec, 16:00 – 22:00" },
  { label: "Old Town market", value: "Open to 23 Dec" },
  { label: "Lucia", value: "Sun 13 Dec" },
  { label: "Skansen market", value: "Fri – Sun, to 20 Dec" },
  { label: "Entry", value: "Lights and Old Town market free" },
];

const EVENT = [
  "10 December is Nobel Day. The Nobel Prize award ceremony is held every year on that date, the anniversary of Alfred Nobel's death, at the Stockholm Concert Hall. The ceremony is at 16:00 and the King of Sweden hands each laureate a diploma and a medal.",
  "Seats at the ceremony and banquet are very limited and not for general sale, so most visitors enjoy the city side of Nobel Week. Many Nobel Week events are streamed online (nobelprize.org).",
  "Nobel Week Lights is a free light-art festival with 19 artworks across the city, open 5 to 13 December, every day 16:00 to 22:00 (Nobel Prize Museum).",
  "The Nobel Prize Museum is on Stortorget 2 in the Old Town, the same square as the oldest Christmas market in Sweden.",
];

const SPECIAL = [
  { icon: "🎄", title: "Stortorget Christmas market", text: "Held in the Old Town square since 1837, with about 41 stalls of crafts, ceramics, sausages, game meat and caramels, plus mulled wine (Visit Stockholm)." },
  { icon: "🕯️", title: "Lucia, 13 December", text: "A candle-lit tradition: choirs in white walk in with candles and sing. Linked to Saint Lucy of Syracuse and older Nordic midwinter beliefs." },
  { icon: "🥐", title: "Lussekatter and glögg", text: "Saffron buns and spiced mulled wine are the classic Lucia treats (Visit Stockholm)." },
  { icon: "🏡", title: "Skansen Christmas market", text: "A market at the open-air museum since 1903, with candles, crafts and sweets, plus waffles, mulled wine and roasted almonds." },
  { icon: "💡", title: "Light art at night", text: "Walk from the City Hall to the Old Town after dark. The festival has installations in the centre and in Tensta." },
];

const PLACES = [
  { name: "Stortorget, Gamla Stan", line1: "Christmas market and Nobel Prize Museum", line2: "Free to walk through", note: "Visit Stockholm lists the market until 23 December. Opening hours were not confirmed, so check before a late visit." },
  { name: "Skansen, Djurgården", line1: "Christmas market, Fri to Sun to 20 December", line2: "Fri and Sat 10:00 – 17:00, Sun 10:00 – 16:00", note: "The market is part of the museum, so museum entry applies." },
  { name: "Lucia at Skansen", line1: "12 and 13 December, 14:00", line2: "Solliden stage", note: "A procession by music students, then a concert of traditional Lucia songs (Skansen)." },
  { name: "Lucia in Engelbrekt Church", line1: "12 and 13 December, 19:00 – 20:00", line2: "Engelbrektskyrkan", note: "Listed by Visit Stockholm. Check for tickets before you go." },
];

const STAY = [
  "Gamla Stan: the Old Town itself. The most atmospheric, but small and busy in December.",
  "Norrmalm: around the Central Station, so you can walk to the Old Town in about 10 minutes.",
  "Södermalm near Slussen: just across the bridge from the Old Town, often a good second choice.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress warm", text: "December averages about 2 °C by day and -1 °C at night in Stockholm, with short daylight." },
  { icon: "🎟️", title: "Skansen needs a ticket", text: "The Skansen market is inside the museum, so buy museum entry." },
  { icon: "🕐", title: "Lights end on 13 December", text: "Nobel Week Lights closes on Sunday 13 December, the same day as Lucia." },
  { icon: "💳", title: "Cards are everywhere", text: "Most Swedish shops and stalls take cards. Bus tickets cannot be paid in cash." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Arlanda Airport", text: "The Arlanda Express runs non-stop to Stockholm Central Station in about 18 minutes, with departures every 12 to 15 minutes. Flygbussarna airport coaches go to the Cityterminalen next to the station and take roughly 40 to 45 minutes. Authorised taxis wait outside the terminals." },
  { icon: "🚆", title: "From Stockholm Central Station", text: "The Old Town is about 8 to 12 minutes on foot across the Vasabron bridge, or one stop on the red metro line from T-Centralen to Gamla stan." },
  { icon: "🚌", title: "From the long-distance bus station", text: "Cityterminalen is next to the central station, so use the same walk or metro as from the train station." },
  { icon: "🚇", title: "To Skansen and the lights", text: "Skansen is on Djurgården island. Use the SL journey planner for the best bus or tram from where you stay. The light artworks are spread across the centre, so a walking route from the City Hall to the Old Town covers many of them." },
  { icon: "🚗", title: "By car", text: "In the inner Old Town all motor vehicles are banned from 11:00 to 06:00 without a permit, and from 06:00 to 11:00 only to reach a destination inside. Through traffic is not allowed and there is a 24-hour parking ban (City of Stockholm)." },
  { icon: "⚠️", title: "Limits for private vehicles", text: "Streets in the Old Town are pedestrian zones where drivers must go at walking pace. The city sets an 8 m length and 3.5 m height limit for tour buses in the inner zone. A Class 3 clean-air zone covers part of the central Norrmalm district, and a congestion charge applies to Swedish-registered cars, so park outside and use public transport." },
];

const TRAINS: { city: string; time?: string }[] = [{ city: "Copenhagen" }];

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

export function StockholmNobelChristmasLucia2026({ today }: { today: string }) {
  // First Friday–Sunday weekend from tomorrow (11–13 Dec is the Lucia weekend); later runs fall back to the next free weekend.
  const weekend = weekendIn("2026-12", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} December` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Stockholm", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "From Copenhagen", r: COPENHAGEN_ROUTE, note: "Busy Nordic link with several airlines. Compare flights from Copenhagen to Stockholm." },
    { title: "From Helsinki", r: HELSINKI_ROUTE, note: "One of the most frequent routes into Arlanda. Compare flights from Helsinki to Stockholm." },
    { title: "From London", r: LONDON_ROUTE, note: "Flights from Heathrow, Gatwick and Stansted are on the 2026/27 winter programme. Compare flights from London to Stockholm." },
    { title: "From New York", r: NEW_YORK_ROUTE, note: "Non-stop flights to Arlanda from New York JFK are on the winter schedule. Compare flights from New York to Stockholm." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Stockholm, Sweden", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Stockholm is at its most magical right now. Today, 10 December, the Nobel Prizes are handed out. The city is glowing with 19 light artworks until Sunday 13 December. The oldest Christmas market in Sweden is open in the Old Town, and on Sunday the country celebrates Lucia with candles and song. Here are the dates, what to try, and how to reach each place from the airport, the station or by car."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates from the Nobel Prize, the Nobel Prize Museum, Visit Stockholm and Skansen. Event listings can change, so check the organiser before you go."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.stockholmOldTown} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About Nobel Week</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Prizes, light and candles in the dark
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
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">🚆 By train</p>
          <p className="mt-1 text-sm text-slate-700">Stockholm Central is on the Swedish rail network. Compare train and bus tickets for the weekend of your trip.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TRAINS.map((t) => {
              const url = trainFrom(t.city);
              return url ? (
                <ButtonLink key={t.city} href={url} external>
                  {t.city} → Stockholm{t.time ? `, ${t.time}` : ""}
                </ButtonLink>
              ) : null;
            })}
          </div>
        </div>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Stockholm: how to reach the Old Town and the markets
        </h2>
        <p className="text-sm text-slate-600">{"Stortorget is in the Old Town (Gamla Stan), a small island where most streets are pedestrian zones, so the last part is on foot. Prices are indicative, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take the Arlanda Express (or any train) to Stockholm Central, then walk about 10 minutes or ride the red metro line one stop to Gamla stan. Leave the car at your hotel or outside the centre."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: an SL single ticket (75 minutes) is from about 43 SEK (Visit Stockholm). The city street-parking tariff zone that includes Gamla stan and Blasieholmen lists 31 SEK on weekdays 07:00 to 21:00 and 20 SEK at other times. The time unit is not stated on the city page, so read the sign. Check the Arlanda Express fare on its own website."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.stockholmWaterfront} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay in the Old Town, Norrmalm or Södermalm
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Stockholm hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Stockholm within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
