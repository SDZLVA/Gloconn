import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-28): Harbin Ice and Snow World, winter 2026/27.
 * Facts checked 2026-12-28 against Xinhua (opening 16 Dec 2026, 1.25 million m2, 400,000 m3), Consumer Reports / Stockstar (17 Dec: adult ticket 328 yuan, New Year's Eve day tickets sold out, Frozen tie-up), Asia News Network (10 Dec: presale and booking growth), The Paper (buses, taxi distances) and The China Journey (dates, Sun Island prices, foreign-visitor tickets).
 * The festival ceremony on 5 Jan 2027 is planned, not confirmed. No fares are written in the text: flight prices come from the live search the buttons open.
 */

const HARBIN = { code: "HRB", name: "Harbin", country: "China", slug: "harbin" } as const;
const SEOUL = { code: "SEL", name: "Seoul", country: "South Korea", slug: "seoul" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = HARBIN): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });

const FACTS = [
  { label: "Opened", value: "16 Dec 2026, 10:00" },
  { label: "Edition", value: "28th" },
  { label: "Area", value: "1.25 million m²" },
  { label: "Ice and snow", value: "400,000 m³" },
  { label: "Adult ticket", value: "¥328 standard" },
  { label: "Ceremony", value: "5 Jan 2027 (planned)" },
];

const EVENT = [
  "Harbin Ice and Snow World, in Songbei on the north bank of the Songhua River, opened its 28th edition on 16 December 2026 at 10:00. It covers a record 1.25 million square metres and uses 400,000 cubic metres of ice and snow (Xinhua).",
  "The standard adult ticket is ¥328, unchanged from last year. A lower ¥298 price applied from 16 to 23 December (Consumer Reports, The China Journey).",
  "New this year: a tie-up with Disney's Frozen and a bigger ice slide (Consumer Reports). The park's official tickets for New Year's Eve day have sold out, so choose another day.",
  "Demand is high. Tongcheng Travel reported presales up more than 168% on last year and searches up more than 286% on the month before (Asia News Network, 10 December). Meituan reported flight bookings to Harbin for 1 to 3 January up 42% on last year.",
  "The official festival opening ceremony is planned for 5 January 2027 in the park. That date is planned, not confirmed, so check it before you build a trip around it.",
];

const SPECIAL = [
  { icon: "🧊", title: "Ice towers at night", text: "Huge ice buildings lit in colour. Guides suggest arriving around 15:00 so you see the park in daylight and stay for the lights." },
  { icon: "🎡", title: "Frozen and the ice slide", text: "A new Frozen-themed area and an upgraded ice slide. The slide had a queue on opening day (Consumer Reports)." },
  { icon: "❄️", title: "Sun Island Snow Expo", text: "Giant snow sculptures, best in daylight. It started a trial opening on 23 December at ¥128, and the regular adult price is announced as ¥198. Check the price for your date." },
  { icon: "🏮", title: "Zhaolin Park ice lanterns", text: "A city-centre park near Central Street. It closed on 17 December for construction and the reopening date was not confirmed, so check first." },
  { icon: "🏛️", title: "Central Street and Saint Sophia", text: "The old Russian-style quarter, good for an evening when you need to warm up." },
  { icon: "🔥", title: "A cold you must plan for", text: "Typical winter temperatures are about -25°C to -10°C before wind chill (China Highlights)." },
];

const PLACES = [
  { name: "Ice and Snow World", line1: "The main ice park", line2: "¥328 standard adult", note: "Allow about 4 hours. Go in the afternoon and stay for the lights." },
  { name: "Sun Island Snow Expo", line1: "Snow sculptures", line2: "¥198 regular adult (announced)", note: "A separate site and ticket. Go in daylight and check that dates and price match your visit." },
  { name: "Zhaolin Park", line1: "City-centre ice lanterns", line2: "Reopening not confirmed", note: "Close to Central Street. Look for current news before you plan on it." },
  { name: "Central Street", line1: "Old town and Saint Sophia Cathedral", line2: "Free to walk", note: "Shops, cafés and warm places between outdoor visits." },
];

const STAY = [
  "Near the park: hotels within about 3 km of Ice and Snow World are in high demand, especially rooms with views and free shuttles (Asia News Network).",
  "In the old town: Central Street is about 20 to 30 minutes by car from the park (China Highlights) and has restaurants and indoor stops.",
  "Book early for January and keep free cancellation if you can. Demand for the New Year period is very high.",
];

const GOOD_TO_KNOW = [
  { icon: "🧤", title: "Dress for extreme cold", text: "Thermal underwear, insulated boots, gloves, a hat and a face covering. Phone and camera batteries can last about half as long in the cold, so keep them inside your jacket (China Highlights)." },
  { icon: "🎟️", title: "Tickets for foreign visitors", text: "Use Trip.com or the on-site ticket halls. Enter your passport details exactly and bring the same original passport to the gate (The China Journey). We could not confirm that the park's own app accepts foreign cards." },
  { icon: "📅", title: "Pick your day early", text: "Official tickets for New Year's Eve day have sold out. Weekdays in January are quieter than the New Year period." },
  { icon: "🛂", title: "Check entry rules", text: "Visa rules depend on your passport. Check the official rules for your country before you book." },
  { icon: "💳", title: "Paying locally", text: "Harbin is almost fully cashless (You.co guide). Set up a mobile payment app that works with foreign cards before you arrive." },
  { icon: "📆", title: "Season length", text: "The city's winter programme runs to March 2027, but the ice and snow parks open later and close earlier, so confirm dates for each site." },
];

const TRANSPORT = [
  { icon: "🚇", title: "Metro Line 2", text: "Several guides say Metro Line 2 has an Ice and Snow World station by the park. It takes about 20 to 30 minutes from the centre and costs about ¥3 to ¥5 (Trip.com). One guide calls public transport to the venues difficult, so check the current map on the day." },
  { icon: "🚌", title: "Airport bus Line 4", text: "Airport bus Line 4 from Harbin Taiping International Airport is among the buses that reach the park (The Paper). Trip.com says it takes about an hour and leaves when full." },
  { icon: "🚕", title: "Taxi or ride-hailing", text: "From Harbin Railway Station the park is about 10 km, around 22 minutes by car. From Harbin West it is about 13 km, around 30 minutes (The Paper). In the evening taxis get very busy." },
  { icon: "🚆", title: "By train", text: "High-speed trains from northern China such as Beijing take up to about 5 hours (China Highlights). Harbin Railway Station is the easiest for the old town." },
  { icon: "🕙", title: "Evening rush", text: "After 21:00 the metro and taxis get very busy, so plan your return early. One guide gives 22:30 as a reference last train, but check it for your station." },
  { icon: "💴", title: "Taxi price", text: "We could not confirm an official airport taxi fare, so we do not give one. Use the metro or the airport bus." },
];

const ORIGINS = [
  { title: "From Singapore", r: route(ROUTE_CITIES.SIN), note: "Compare flights from Singapore to Harbin and check whether they are direct." },
  { title: "From Seoul", r: route(SEOUL), note: "Compare flights from Seoul to Harbin for your dates." },
  { title: "From Bangkok", r: route(ROUTE_CITIES.BKK), note: "Compare flights from Bangkok to Harbin and check the connections." },
  { title: "From Kuala Lumpur", r: route(ROUTE_CITIES.KUL), note: "Compare flights from Kuala Lumpur to Harbin and check the connections." },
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

export function HarbinIceSnowWorld2027({ today }: { today: string }) {
  // 3 to 7 Jan covers the planned 5 Jan ceremony while it is ahead; afterwards the next free weekend (the parks run to late February).
  const dates = today < "2027-01-02" ? { departureDate: "2027-01-03", returnDate: "2027-01-07" } : (weekendIn("2027-01", today) ?? weekendIn("2027-02", today));
  const when = dates ? (dates.departureDate === "2027-01-03" ? "3 to 7 January" : `${Number(dates.departureDate.slice(8))} ${new Date(dates.departureDate + "T00:00:00Z").toLocaleString("en-GB", { month: "long", timeZone: "UTC" })} to ${Number(dates.returnDate.slice(8))} ${new Date(dates.returnDate + "T00:00:00Z").toLocaleString("en-GB", { month: "long", timeZone: "UTC" })}`) : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const base = route(ROUTE_CITIES.SIN);
  const packagesUrl = search(base);
  const hotelsUrl = search(base, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Harbin, China", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Harbin Ice and Snow World, the largest ice park in the world, opened its 28th edition on 16 December 2026 with a record 1.25 million square metres. Bookings are surging: presales are up more than 168% on last year. Here are the dates, prices and how to get to the park."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Facts from Xinhua and Consumer Reports. The ceremony date is planned, not confirmed. Check the park's official ticket page before you book."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.harbinIceFerrisWheel} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Harbin Ice and Snow World 2026/27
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
        <p className="text-xs text-slate-500">{"These four cities are popular routes, not an official ranking. Check whether each flight is direct."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Harbin: how to reach Ice and Snow World
        </h2>
        <p className="text-sm text-slate-600">{"The park is on the north bank of the river in Songbei. Guides disagree on how easy the public transport is, so check the current options on the day. Prices are indicative."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: Metro Line 2 from the centre if the Ice and Snow World station is running, or ride-hailing from the old town. From the airport use airport bus Line 4 or a taxi. Plan your return before the evening rush."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: metro about ¥3 to ¥5 (Trip.com). We could not confirm an official airport taxi fare or a metro last-train time, so we do not give them."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.harbinSaintSophia} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay near the park or in the old town
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Harbin hotels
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
        <Photo photo={PHOTOS.harbinIceCastle} />
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Flight + hotel in one search</h2>
          <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Harbin within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
          <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
            {when ? `Plan ${when}` : "Plan your trip"}
          </Link>
        </div>
      </section>
    </div>
  );
}
