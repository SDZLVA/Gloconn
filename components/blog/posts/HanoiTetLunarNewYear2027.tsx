import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-31): Hanoi for Tet, Lunar New Year 2027. Facts checked 2026-12-31 against VnExpress and Tuoi Tre (holiday decision), Vietnam Tourism, In Your Pocket Hanoi, Hanoi Times and VietnamNet (flower market and Tet customs), Vietnam Airlines / Air India / Vietnam News (routes), Legend Travel Group (metro hours, trains).
 * No fares are written in the text: every price comes from the live search the buttons open.
 */

const HANOI = { code: "HAN", name: "Hanoi", country: "Vietnam", slug: "hanoi" } as const;
const SEOUL = { code: "SEL", name: "Seoul", country: "South Korea", slug: "seoul" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = HANOI): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const SEOUL_ROUTE = route(SEOUL);
const SINGAPORE_ROUTE = route(ROUTE_CITIES.SIN);
const DELHI_ROUTE = route(ROUTE_CITIES.DEL);
const AMSTERDAM_ROUTE = route(ROUTE_CITIES.AMS);

const FACTS = [
  { label: "Tet day 1", value: "Sat 6 Feb 2027" },
  { label: "Tet Eve", value: "Fri 5 Feb" },
  { label: "Official break", value: "4 – 10 Feb" },
  { label: "Year of the", value: "Goat (Đinh Mùi)" },
  { label: "Kitchen Gods day", value: "Sat 30 Jan" },
  { label: "Weather", value: "About 10–20 °C, often damp" },
];

const WHY_HOT = [
  "Tet is the biggest holiday in Vietnam. In 2027 it starts on Saturday 6 February, and the government approved a 7-day public break from 4 to 10 February (VnExpress).",
  "Hanoi is one of Google's top trending international Christmas and New Year destinations for 2026.",
  "Flights are growing: Vietnam Airlines started a nonstop Hanoi–Amsterdam route on 16 June 2026, Air India started Delhi–Hanoi on 1 May 2026, and Vietnam Airlines has been adding Seoul flights.",
];

const EVENT = [
  "Tet Nguyen Dan is the Vietnamese Lunar New Year. It is a time for family reunions, ancestor worship and the biggest shopping rush of the year.",
  "Around 30 January families send off the Kitchen Gods (carp are released into water). On Tet Eve, 5 February, families have dinner together and many cities set off fireworks at midnight; In Your Pocket lists Hoan Kiem Lake among the places in Hanoi. 2027 firework sites were not published when we checked.",
  "6 February is the quietest day of the year: most family-run shops and restaurants are closed, and pagodas are full. Big hotels, chains and main sights usually stay open.",
  "In the weeks before Tet, Hanoi's Old Quarter turns into a flower market. In 2026 it ran from 30 January to 16 February around Hang Luoc street, with peach blossom, kumquat trees and bonsai. The 2027 dates were not announced yet.",
];

const SPECIAL = [
  { icon: "🌸", title: "Peach blossom and kumquat", text: "Northern families decorate with a blossoming peach branch or a kumquat tree, both symbols of luck and prosperity. Look for them at the Hang Luoc flower market in the Old Quarter." },
  { icon: "🍙", title: "Bánh chưng", text: "A square sticky-rice cake with mung bean and pork, wrapped in leaves and boiled for hours. It is the centrepiece of the northern Tet table. Many families now buy it ready-made from shops and markets." },
  { icon: "🧧", title: "Lucky money", text: "Children get small red envelopes (lì xì) from elders. You will see red envelopes and decorations sold everywhere." },
  { icon: "🛕", title: "Pagoda visits", text: "On the first days of the year families visit pagodas and temples. They are open but very crowded." },
  { icon: "🏮", title: "Hang Ma street", text: "This street next to Hang Luoc blazes with colour before Tet and is part of the same Old Quarter market area." },
];

const PLACES = [
  { name: "Hang Luoc flower market", line1: "Old Quarter, Hoan Kiem", line2: "Free to walk through", note: "In 2026 the market also spread over Hang Khoai, Hang Ruoi, Hang Ma and the Phung Hung mural street, with parking set aside on Phung Hung and nearby roads." },
  { name: "Hoan Kiem Lake and Turtle Tower", line1: "Centre of the old city", line2: "Free", note: "The walking streets around the lake are closed to traffic at weekends. A good place for the Tet Eve crowd." },
  { name: "Temple of Literature", line1: "West of the centre", line2: "Spring calligraphy fair at Tet", note: "In Your Pocket mentions a spring calligraphy fair. In 2026 it closed from noon on Tet Eve, so check hours." },
  { name: "Peach and Kumquat Road", line1: "Nghi Tam, Quang Ba, Nhat Tan, Phu Thuong", line2: "Around West Lake", note: "The big flower-growing streets, where locals buy their trees (VietnamNet)." },
];

const STAY = [
  "Old Quarter and the streets around Hoan Kiem Lake: you can walk to the flower market and the lake, and hotels stay open at Tet.",
  "West Lake (Tay Ho): quieter and good if you want space and cafes, about a short ride from the Old Quarter.",
  "Book early: Tet 2026 hotels were reported 50–60 percent full, and trains and flights sell out weeks ahead. Choose free cancellation.",
];

const GOOD_TO_KNOW = [
  { icon: "🏪", title: "Many places close", text: "Family restaurants, street stalls and markets often close for three days or more. Banks and offices close for the whole break, so take cash before 4 February." },
  { icon: "🚆", title: "Transport sells out", text: "Trains and buses are booked up, especially from Ho Chi Minh City to the north (about 27 Jan–3 Feb) and back south (9–13 Feb). Book internal travel now." },
  { icon: "🚇", title: "Metro and buses", text: "Reported: free on the Hanoi metro and buses 4–10 Feb, with shorter hours on Tet Eve (to 7 pm) and Tet day (10 am–6 pm). Check updates." },
  { icon: "🌧️", title: "Pack layers", text: "Hanoi in early February is about 10–20 °C and often damp." },
  { icon: "📅", title: "Flexible dates?", text: "If you do not want closures, arrive after 13 February when most businesses are back." },
];

const TRANSPORT = [
  { icon: "✈️", title: "From Noi Bai Airport", text: "The airport is about 30 km north of the Old Quarter, 40 minutes to 1 hour by road. Express Bus 86 runs from both terminals to the Old Quarter and Hanoi Railway Station; fare 45,000 dong, paid on board. A Grab or Be car is usually 200,000–300,000 dong. Use the meter or the app, not fixed prices offered in the terminal." },
  { icon: "🚆", title: "From Hanoi Railway Station", text: "The station is on Le Duan Street, southwest of Hoan Kiem Lake. The Old Quarter is about 2 km away: take a taxi or ride-hail, or walk. Bus 86 also stops at the station." },
  { icon: "🚇", title: "Metro", text: "Neither metro line serves the Old Quarter. Line 2A runs Cat Linh–Ha Dong and Line 3 runs Nhon–Cau Giay; the section to the main station is not finished yet. Use taxis, ride-hail or walking in the centre." },
  { icon: "🚕", title: "Taxi and ride-hail", text: "The easiest way in the city. A short motorbike or car ride across the centre is usually under or around 50,000 dong. Taxis are mostly cash only." },
  { icon: "🚗", title: "By private car or motorbike", text: "Hoan Kiem's lakeside walking streets are closed to traffic at weekends, and the flower market area has traffic diversions. In 2026 parking was set aside on Phung Hung street and nearby roads. We could not verify parking prices or height limits." },
  { icon: "⚠️", title: "Rental rules", text: "Renting a motorbike usually needs an International Driving Permit valid in Vietnam as well as your home licence. Riding without the correct licence can void travel insurance." },
];

const ORIGINS = [
  { title: "From Seoul", r: SEOUL_ROUTE, note: "South Korea was Vietnam's second-biggest source market in the first half of 2026 (2.16 million arrivals). Vietnam Airlines and Sun PhuQuoc Airways both fly Hanoi–Seoul." },
  { title: "From Singapore", r: SINGAPORE_ROUTE, note: "Arrivals from Singapore rose 29.8 percent in the first nine months of 2026. Vietnam Airlines flies Hanoi–Singapore 14 times a week." },
  { title: "From Delhi", r: DELHI_ROUTE, note: "Air India has flown Delhi–Hanoi nonstop since 1 May 2026, five times a week." },
  { title: "From Amsterdam", r: AMSTERDAM_ROUTE, note: "Vietnam Airlines flies nonstop Hanoi–Amsterdam on Tuesday, Thursday and Saturday, started 16 June 2026. Journey about 12 hours." },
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

export function HanoiTetLunarNewYear2027({ today }: { today: string }) {
  // Tet window if still ahead; otherwise the next normal weekend in February or March.
  const tet = today < "2027-02-04" ? { departureDate: "2027-02-04", returnDate: "2027-02-08" } : null;
  const weekend = tet ?? weekendIn("2027-02", today) ?? weekendIn("2027-03", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = tet ? "4–8 February (Tet)" : weekend ? `${Number(weekend.departureDate.slice(8))}–${Number(weekend.returnDate.slice(8))} ${weekend.departureDate.slice(5, 7) === "02" ? "February" : "March"}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const packagesUrl = search(AMSTERDAM_ROUTE);
  const hotelsUrl = search(AMSTERDAM_ROUTE, "hotels");
  const bookingUrl = dates ? buildBookingSearchUrl({ destination: "Hanoi, Vietnam", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } }) : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Tet, the Vietnamese Lunar New Year, starts on Saturday 6 February 2027, and Hanoi fills with flower markets, peach blossom and family dinners. It is also the quietest and trickiest time to visit: many small shops close and transport sells out. Here is why Hanoi is hot now, what happens, what to eat and see, and how to get around the city."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates from the Vietnamese government holiday decision as reported by VnExpress and Tuoi Tre. Check closures again close to your trip."}</p>
      </section>

      <section aria-labelledby="why-title" className="space-y-3">
        <h2 id="why-title" className="text-2xl font-extrabold text-slate-900">
          Why Hanoi is hot right now
        </h2>
        <Bullets items={WHY_HOT} />
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.hanoiRedPagoda} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About Tet</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Vietnam&apos;s biggest holiday, in the capital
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
          Where to go at Tet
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
        <p className="text-xs text-slate-500">{"Route facts from Vietnam Airlines, Air India and Vietnamese media. Flights around Tet are busy: book early. Origins are chosen from the fastest-growing markets and new routes, not from a full route list."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Hanoi: how to reach the Old Quarter flower market
        </h2>
        <p className="text-sm text-slate-600">{"The flower market is in the Old Quarter, so the last part is on foot. Here is how to get close from the airport and the station. Prices are indicative, so check them on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take a Grab or Be from the airport to your Old Quarter hotel, then walk. Bus 86 is the cheap option. Inside the city, use ride-hail or walk. Skip driving in the Old Quarter."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: bus 86 from about 45,000 dong; ride-hail from the airport from about 200,000 dong; metro single ticket from about 9,000 dong (but it does not reach the Old Quarter). We did not find verified parking prices, so none are given."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.hanoiGoldenHour} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay in the Old Quarter or by the lake
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Hanoi hotels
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
        <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Hanoi within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Plan ${when}` : "Plan your trip"}
        </Link>
      </section>
    </div>
  );
}
