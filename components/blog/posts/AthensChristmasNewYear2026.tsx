import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Blog post (written 2026-12-28): Athens at Christmas and New Year 2026/27.
 * Facts checked 2026-12-28 against the City of Athens tourism site (thisisathens.org: programme and New Year's Eve page), Greek City Times (villages, 4 Dec 2026), Athens International Airport (metro), To Vima (public transport, 24 Dec 2026) and Athens Tourism.
 * Google's holiday travel trends 2026 and HomeToGo's 2026 holiday report list Athens as the top trending Christmas destination.
 * No fares are written in the text: every price comes from the live search the buttons open.
 */

const ATHENS = ROUTE_CITIES.ATH;
const FRANKFURT = { code: "FRA", name: "Frankfurt", country: "Germany", slug: "frankfurt" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = ATHENS): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });

const FACTS = [
  { label: "Programme", value: "24 Nov 2026 – 10 Jan 2027" },
  { label: "New Year's Eve", value: "Thu 31 Dec, 22:00" },
  { label: "Main stage", value: "Syntagma Square" },
  { label: "Events", value: "130 in 45+ places" },
  { label: "Villages", value: "Open to 7 Jan" },
  { label: "Entry", value: "Mostly free" },
];

const EVENT = [
  "The city's festive programme is called Christmas in Athens: The Dance of the Stars. It runs from 24 November 2026 to 10 January 2027, with 130 events in more than 45 places, most of them free (City of Athens).",
  "The 21-metre tree on Syntagma Square has been lit since 24 November (Greek City Times). Live concerts take place on the square from 23 to 26 December.",
  "On New Year's Eve, Thursday 31 December, Syntagma Square welcomes 2027 from 22:00. The City of Athens Philharmonic opens, then four Greek stars perform: Panos Mouzourakis, Christos Mastoras, Elena Paparizou and Paola. The performers are giving their fees to charity, and Dalkance plays after midnight (City of Athens).",
  "The city's page does not mention fireworks. Last year's show used low-noise fireworks and a drone show (To Vima, 2025), so check the programme on the day.",
  "Athens is the top trending international Christmas and New Year destination in Google's 2026 holiday trends, and HomeToGo reports a very large rise in searches for it.",
];

const SPECIAL = [
  { icon: "🏛️", title: "Acropolis and old Athens", text: "Christmas lights and ruins in the same walk: the Parthenon on its hill above the old town, with the square a short metro ride away." },
  { icon: "🎄", title: "Christmas Village", text: "At Pedion tou Areos (28 Nov to 7 Jan), free, open 16:30 to 22:00 on weekdays and 10:00 to 22:00 at weekends. Eleni Foureira plays there on New Year's Eve and Peggy Zina on the closing night, 7 January (Greek City Times)." },
  { icon: "⛸️", title: "SNFCC Christmas World", text: "At the Stavros Niarchos Cultural Center in Kallithea (29 Nov to 7 Jan): an ice rink, concerts and a New Year's Eve countdown with fireworks. Public spaces are free, some activities need tickets." },
  { icon: "🏭", title: "Christmas Factory", text: "At Technopolis (21 Nov to 6 Jan). Ticketed, from €5 per person when two go together, with family packages from €36 on some dates." },
  { icon: "🍀", title: "A gouri for luck", text: "Greeks give each other a small good-luck charm called a gouri for the new year. It is a cheap souvenir (travel.gr)." },
  { icon: "🎶", title: "Free live music", text: "Most of the city's concerts have free admission, from Syntagma to community events in the Kypseli Municipal Market." },
];

const PLACES = [
  { name: "Syntagma Square", line1: "Tree, concerts and New Year's Eve", line2: "Free", note: "The main stage of the city's celebration, opposite the Parliament. It is the busiest place on 31 December." },
  { name: "Pedion tou Areos", line1: "Christmas Village", line2: "Free, to 7 January", note: "A large park with a children's village and its own New Year's Eve concert." },
  { name: "SNFCC, Kallithea", line1: "Ice rink and fireworks", line2: "Free public spaces", note: "A good choice if you want a calmer New Year's Eve away from Syntagma." },
  { name: "Acropolis and Plaka", line1: "The classic sights", line2: "Check opening times", note: "Opening hours and tickets change around holidays, so check the official site before you go." },
];

const STAY = [
  "Staying close to a metro station is the biggest help. Syntagma and Monastiraki are both on Line 3, the line from the airport.",
  "Streets around Syntagma are very busy on 31 December. A hotel a few metro stops away can be quieter and easier to book.",
  "Book early for New Year with free cancellation if you can. Dates are in demand.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Dress for winter", text: "December nights in Athens are cold and can be windy. A warm coat and a hat help on the square." },
  { icon: "🕙", title: "Buses finish early", text: "On New Year's Eve buses and trolleybuses start returning to their depots from 22:00 (To Vima). Plan your trip home before then or use the metro." },
  { icon: "📱", title: "Check the times", text: "Use the OASA Telematics app for live bus times. The metro times for the night are on the official metro site, stasy.gr." },
  { icon: "🔧", title: "Metro works", text: "The official Athens tourism pages warn about evening works on the metro. Check stasy.gr for the stations that affect your trip." },
  { icon: "🎟️", title: "Some venues are ticketed", text: "Syntagma and the Christmas Village are free. Technopolis and some activities at SNFCC need a ticket." },
  { icon: "🗓️", title: "After New Year", text: "The programme runs to 10 January, and the Christmas Village and SNFCC to 7 January, so a trip in the first week of January is still festive." },
];

const TRANSPORT = [
  { icon: "🚇", title: "From the airport by metro", text: "Metro Line 3 (blue) runs from Athens International Airport to Syntagma Square in about 40 minutes. A one-way ticket is €9 (€16 return) according to the airport. Trains run about every 30 minutes from 06:30 to 23:30 (Athens tourism). The ticket also covers 90 minutes of onward travel in the city." },
  { icon: "🚌", title: "From the airport by bus", text: "The X95 express bus runs 24 hours to Syntagma and costs €5.50 (Athens Tourism). It is the better choice for a late arrival after the last metro. Journey time depends on traffic." },
  { icon: "🚕", title: "Taxi", text: "Taxis wait at the airport arrivals level. We found different fixed fares on different sites, so we do not give one: ask the driver for the fixed price before you go." },
  { icon: "🚇", title: "Inside the city", text: "Syntagma has both Line 2 and Line 3. The metro runs daily from 05:00 to midnight, and Lines 2 and 3 run until 02:00 on Fridays and all night on Saturdays (City of Athens). New Year's Eve falls on a Thursday, so check the special times for the night." },
  { icon: "🌙", title: "New Year's Eve timetable", text: "Buses and trolleybuses start returning to their depots from 22:00, so service thins out through the evening. Airport buses keep running, and the usual night buses run after midnight. For the exact times use OASA Telematics." },
  { icon: "🚗", title: "By car", text: "We did not find official parking or vehicle-restriction details for 31 December around Syntagma, so we do not give any. The square is in the busiest part of the centre, so use the metro or a taxi instead of driving." },
];

const ORIGINS = [
  { title: "From London", r: route(ROUTE_CITIES.LON), note: "Compare flights from London to Athens for the New Year week." },
  { title: "From Paris", r: route(ROUTE_CITIES.PAR), note: "Compare flights from Paris to Athens for the New Year week." },
  { title: "From Frankfurt", r: route(FRANKFURT), note: "Compare flights from Frankfurt to Athens for the New Year week." },
  { title: "From Rome", r: route(ROUTE_CITIES.ROM), note: "Compare flights from Rome to Athens for the New Year week." },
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

export function AthensChristmasNewYear2026({ today }: { today: string }) {
  // Dates inside the programme: 30 Dec to 3 Jan while it is still ahead, otherwise the first January weekend (programme runs to 10 Jan).
  const dates = today < "2026-12-30" ? { departureDate: "2026-12-30", returnDate: "2027-01-03" } : weekendIn("2027-01", today);
  const when = dates ? (dates.departureDate === "2026-12-30" ? "30 December to 3 January" : `${Number(dates.departureDate.slice(8))}–${Number(dates.returnDate.slice(8))} January`) : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const base = route(ROUTE_CITIES.LON);
  const packagesUrl = search(base);
  const hotelsUrl = search(base, "hotels");
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Athens, Greece", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Athens is the number one trending international Christmas and New Year destination in Google's 2026 holiday trends. The city's festive programme runs until 10 January, the tree on Syntagma Square is lit, and on 31 December a free concert on the square welcomes 2027. Here are the dates, what is free, and how to reach Syntagma from the airport and on New Year's Eve."}</p>

      <section aria-label="Quick facts">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"Dates from the City of Athens tourism site and Greek City Times. Programmes can change, so check Culture is Athens (cultureisathens.gr) before you go."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.athensAcropolisGolden} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">About the event</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Christmas in Athens: The Dance of the Stars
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
        <p className="text-xs text-slate-500">{"These four cities are popular routes, not an official ranking. The buttons show flights and hotels."}</p>
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Getting around in Athens: how to reach Syntagma Square
        </h2>
        <p className="text-sm text-slate-600">{"Syntagma Square sits on the metro, so the metro is the easiest way for most trips. Prices are indicative and times can change around the holidays, so check on the day."}</p>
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
          <p className="mt-1 text-sm text-slate-800">{"Easiest overall: take Metro Line 3 from the airport straight to Syntagma, and plan your trip home on the metro before buses thin out after 22:00. For a very late arrival use the 24-hour X95 bus."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Indicative costs: airport metro ticket €9 one-way (Athens International Airport); X95 bus €5.50 (Athens Tourism). We could not confirm a parking or taxi price for the night, so we do not give one."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.athensSyntagmaParliament} />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Where to stay</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Stay near a metro station
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Compare Athens hotels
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
        <Photo photo={PHOTOS.athensParthenonHill} />
        <div className="p-6 sm:p-8">
          <h2 className="text-2xl font-extrabold">Flight + hotel in one search</h2>
          <p className="mt-2 text-brand-100">{"Glooconn shows flight + hotel packages for Athens within your budget. Change your home city on the next page. You book each part directly with our partners."}</p>
          <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
            {when ? `Plan ${when}` : "Plan your trip"}
          </Link>
        </div>
      </section>
    </div>
  );
}
