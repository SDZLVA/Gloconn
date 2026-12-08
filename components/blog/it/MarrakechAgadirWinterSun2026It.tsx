import Link from "next/link";
import { PHOTOS, Photo } from "@/components/blog/Photo";
import { weekendIn } from "@/lib/blog/dates";
import { MONTH_NAMES_IT } from "@/lib/destinations/it/ui";
import { buildBookingSearchUrl } from "@/lib/hotels/bookingSearchUrl";
import { buildOmioResultsLink } from "@/lib/affiliate/omio";
import { ROUTE_CITIES, routeSearchUrl, type FlightRoute } from "@/lib/routes/catalog";

/**
 * Italian version (milestone 95) of components/blog/posts/MarrakechAgadirWinterSun2026.tsx.
 * Same facts, figures, sources and buttons; the text is written in Italian, not machine-translated.
 * No prices are written in the text: every price comes from the live search the buttons open.
 */

const MARRAKECH = { code: "RAK", name: "Marrakech", country: "Morocco", slug: "marrakech" } as const;
const route = (from: FlightRoute["from"], to: FlightRoute["to"] = MARRAKECH): FlightRoute => ({ slug: `${from.slug}-to-${to.slug}`, from, to });
const LONDON_ROUTE = route(ROUTE_CITIES.LON);
const PARIS_ROUTE = route(ROUTE_CITIES.PAR);
const MADRID_ROUTE = route(ROUTE_CITIES.MAD);
const AMSTERDAM_ROUTE = route(ROUTE_CITIES.AMS);

const FACTS = [
  { label: "Temperatura di giorno", value: "Circa 19-20 °C" },
  { label: "Temperatura di notte", value: "Circa 6 °C" },
  { label: "Sole", value: "Circa 7 ore al giorno" },
  { label: "Mare ad Agadir", value: "Circa 18 °C" },
  { label: "Dall'aeroporto alla medina", value: "Bus 19 o taxi, 15-30 min" },
  { label: "Settimane più convenienti", value: "1-20 dicembre" },
];

const EVENT = [
  "A dicembre Marrakech ha in media circa 19-20 °C di giorno e circa 6 °C di notte, con circa 7 ore di sole al giorno (Weather2Travel, Thomas Cook).",
  "Agadir è simile: massime vicine ai 20 °C, circa 7 ore di sole e un mare intorno ai 18 °C. Va bene per una passeggiata in spiaggia, ma è fresco per fare il bagno (Weather2Travel, climatestotravel.com).",
  "La pioggia è rara, anche se qualche giornata di rovesci nel mese è normale.",
  "I prezzi degli hotel sono da media stagione a inizio dicembre e salgono intorno a Natale e Capodanno. Il periodo più conveniente è di solito dall'1 al 20 dicembre (Nomado Travel).",
];

const SPECIAL = [
  { icon: "🕌", title: "Medina e Jemaa el-Fna", text: "La città vecchia e la sua piazza principale sono il cuore di Marrakech. Molte attrazioni sono a 15-20 minuti a piedi dalla piazza." },
  { icon: "🛍️", title: "I souk", text: "Vicoli stretti pieni di artigianato, spezie e pelletteria. I prezzi si trattano, quindi accordati prima di comprare." },
  { icon: "🏖️", title: "La spiaggia di Agadir", text: "Una lunga spiaggia di sabbia e un lungomare. A dicembre l'Atlantico è fresco, quindi è più adatta alle passeggiate che al bagno." },
  { icon: "🚡", title: "La funivia di Agadir", text: "È l'unica funivia del Marocco: va dal ponte Tildi alla vecchia kasbah di Agadir Oufella, con vista sulla città e sul mare." },
  { icon: "🏃", title: "Maratona di Marrakech", text: "La prossima maratona è il 31 gennaio 2027, se stai pensando a un viaggio più lungo." },
  { icon: "☀️", title: "Una luce secca e brillante", text: "Vestiti a strati: a mezzogiorno il sole è caldo, la sera fa fresco." },
];

const PLACES = [
  { name: "Jemaa el-Fna", line1: "La piazza principale della medina", line2: "Ingresso libero", note: "Qui finisce il bus 19. La sera è vivace, con bancarelle di cibo e artisti di strada." },
  { name: "I souk", line1: "Accanto alla piazza principale", line2: "Passeggiata gratuita", note: "Vai al mattino, quando fa più fresco ed è più tranquillo." },
  { name: "Giardini della Menara", line1: "Sul lato della città verso l'aeroporto", line2: "Ci passa il bus 19", note: "Il bus 19 si ferma qui lungo il tragitto dall'aeroporto." },
  { name: "Kasbah di Agadir Oufella", line1: "Sulla collina sopra Agadir", line2: "Funivia dal ponte Tildi", note: "Un punto panoramico tranquillo sulla baia." },
];

const STAY = [
  "Un riad nella medina è la scelta classica, vicino ai souk e a Jemaa el-Fna.",
  "Gueliz è il quartiere più moderno, a circa 15-20 minuti a piedi dalla medina.",
  "I prezzi salgono a Natale e Capodanno: prenota presto per quelle date e scegli la cancellazione gratuita.",
];

const GOOD_TO_KNOW = [
  { icon: "🧥", title: "Porta qualcosa a strati", text: "Le giornate sono calde, ma le notti sono fresche, intorno ai 6 °C: porta una giacca." },
  { icon: "🧴", title: "Porta la crema solare", text: "A mezzogiorno il sole di dicembre è più forte di quanto sembri." },
  { icon: "💵", title: "Tieni un po' di contanti", text: "Molte bancarelle e molti taxi preferiscono i dirham in contanti." },
  { icon: "🌧️", title: "Può capitare una giornata di rovesci", text: "Tieni un impermeabile leggero e un piano per musei e caffè." },
];

const TRANSPORT = [
  { icon: "🚌", title: "Bus 19 dall'aeroporto", text: "La linea ALSA 19 va dall'aeroporto a Jemaa el-Fna circa ogni 20-30 minuti, più o meno dalle 06:00 alle 23:30. Un biglietto di sola andata costa circa 30 MAD, 50 MAD andata e ritorno, e il viaggio dura 30-40 minuti. Lungo il tragitto ferma alla stazione ferroviaria e a Gueliz." },
  { icon: "🚕", title: "Taxi dall'aeroporto", text: "I taxi aspettano al posteggio, con i cartelli delle tariffe fisse. Le tariffe diurne segnalate per la medina sono circa 70-150 MAD, quindi conferma il prezzo prima di salire. Con poco traffico ci vogliono 15-20 minuti." },
  { icon: "🚶", title: "Dentro la medina", text: "Auto e taxi si fermano alle porte della medina e l'ultimo tratto fino al riad si fa a piedi. Il bus 19 finisce a Jemaa el-Fna, da cui per la maggior parte dei riad restano alcuni minuti a piedi." },
  { icon: "✈️", title: "Aeroporto Al Massira di Agadir", text: "L'aeroporto è a circa 28 km dal centro di Agadir. Il bus locale 22 va a Inezgane, poi i bus 20, 24 o 28 vanno in centro. Controlla l'ultima partenza, perché è presto la sera: per gli arrivi tardi il taxi è l'opzione più semplice." },
  { icon: "🚗", title: "Auto a noleggio", text: "Puoi raggiungere entrambe le città anche in auto, ma le strade della medina sono strette ed è meglio percorrerle a piedi. Scegli un hotel con parcheggio fuori dalle mura ed entra a piedi." },
  { icon: "⚠️", title: "Arrivi a tarda ora", text: "Il bus 19 è meno pratico per gli arrivi a tarda notte e per i gruppi numerosi. Concorda prima il prezzo del taxi o prenota un transfer tramite l'hotel." },
];

const TRAINS: { city: string; time?: string }[] = [{ city: "Casablanca" }];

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

export function MarrakechAgadirWinterSun2026It({ today }: { today: string }) {
  // First Friday to Sunday weekend from tomorrow, before the pre-Christmas rush.
  const weekend = weekendIn("2026-12", today) ?? weekendIn("2026-11", today);
  const dates = weekend ? { departureDate: weekend.departureDate, returnDate: weekend.returnDate } : null;
  const when = weekend ? `${Number(weekend.departureDate.slice(8))}-${Number(weekend.returnDate.slice(8))} ${MONTH_NAMES_IT[Number(weekend.departureDate.slice(5, 7)) - 1]}` : null;

  const search = (r: FlightRoute, mode?: "flights" | "hotels") => (dates ? (mode ? routeSearchUrl(r, dates, mode) : routeSearchUrl(r, dates)) : `/?mode=${mode ?? "packages"}`);
  const trainFrom = (city: string) => (dates ? buildOmioResultsLink({ from: city, to: "Marrakech", ...dates, travelMode: "TRAIN" }) : null);
  const packagesUrl = search(LONDON_ROUTE);
  const hotelsUrl = search(LONDON_ROUTE, "hotels");
  const flightCards = [
    { title: "Da Londra", r: LONDON_ROUTE, note: "Confronta i voli da Londra a Marrakech." },
    { title: "Da Parigi", r: PARIS_ROUTE, note: "Confronta i voli da Parigi a Marrakech." },
    { title: "Da Madrid", r: MADRID_ROUTE, note: "Confronta i voli da Madrid a Marrakech." },
    { title: "Da Amsterdam", r: AMSTERDAM_ROUTE, note: "Confronta i voli da Amsterdam a Marrakech." },
  ];
  const bookingUrl = dates
    ? buildBookingSearchUrl({ destination: "Marrakech, Morocco", ...dates, travelers: { adults: 2, children: 0, infants: 0, rooms: 1 } })
    : null;

  return (
    <div className="space-y-10">
      <p className="text-lg leading-relaxed text-slate-700">{"Se a dicembre vuoi un po' di sole senza un volo lungo, il Marocco è una buona scelta. Marrakech ha giornate luminose e miti per la medina e i souk, e Agadir aggiunge una spiaggia con un Atlantico fresco. Ecco com'è davvero il tempo, come andare dall'aeroporto alla medina e quando gli hotel diventano cari."}</p>

      <section aria-label="Dati rapidi">
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {FACTS.map((f) => (
            <li key={f.label} className="rounded-2xl border border-slate-200 bg-white p-4">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">{f.label}</p>
              <p className="mt-1 font-extrabold text-slate-900">{f.value}</p>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-xs text-slate-500">{"I dati sul tempo sono medie di dicembre di lungo periodo, prese da diversi siti di clima, e differiscono un po' da una fonte all'altra. Una notte fredda o una giornata di pioggia restano possibili."}</p>
      </section>

      <section id="about-the-event" aria-labelledby="about-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.marrakechCarving} label="Foto" />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Sul viaggio</p>
          <h2 id="about-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Giornate miti, notti fresche e tanto sole
          </h2>
          <Bullets items={EVENT} />
        </div>
      </section>

      <section id="special" aria-labelledby="special-title" className="scroll-mt-24 space-y-4">
        <h2 id="special-title" className="text-2xl font-extrabold text-slate-900">
          Cosa lo rende speciale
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
          Cosa vedere a Marrakech e ad Agadir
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
          Come arrivare
        </h2>
        {when && <p className="text-sm text-slate-500">I pulsanti qui sotto sono impostati sul weekend del {when}. Puoi cambiare le date nella pagina successiva.</p>}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {flightCards.map((c) => (
            <div key={c.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-widest text-brand-700">✈ {c.title}</p>
              <p className="mt-2 flex-1 text-sm text-slate-700">{c.note}</p>
              <div className="mt-4">
                <ButtonLink href={search(c.r, "flights")} primary>
                  Confronta i voli
                </ButtonLink>
              </div>
            </div>
          ))}
        </div>
        {TRAINS.length > 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-bold uppercase tracking-widest text-brand-700">🚆 In treno</p>
            <p className="mt-1 text-sm text-slate-700">Marrakech ha una stazione ferroviaria principale sulla rete nazionale. Confronta i biglietti di treno e bus per le tue date.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {TRAINS.map((t) => {
                const url = trainFrom(t.city);
                return url ? (
                  <ButtonLink key={t.city} href={url} external>
                    {t.city} → Marrakech{t.time ? `, ${t.time}` : ""}
                  </ButtonLink>
                ) : null;
              })}
            </div>
          </div>
        )}
      </section>

      <section id="getting-around" aria-labelledby="around-title" className="scroll-mt-24 space-y-4">
        <h2 id="around-title" className="text-2xl font-extrabold text-slate-900">
          Come muoversi a Marrakech: dall&apos;aeroporto alla medina
        </h2>
        <p className="text-sm text-slate-600">{"L'aeroporto di Marrakech Menara è a soli 6 km circa da Jemaa el-Fna, quindi il tragitto è breve. Ecco come raggiungere la medina e Agadir. I prezzi sono in dirham marocchini (MAD) e possono cambiare, quindi confermali prima di partire."}</p>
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
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Il modo più semplice</p>
          <p className="mt-1 text-sm text-slate-800">{"Il più semplice in generale: prendi un taxi a prezzo fisso se non sei da solo, oppure il bus 19 se viaggi da solo e leggero, poi fai l'ultimo tratto a piedi. Ad Agadir, il taxi dall'aeroporto è la soluzione più comoda."}</p>
          <p className="mt-3 text-xs text-slate-500">{"Costi indicativi: il bus 19 costa circa 30 MAD l'andata e 50 MAD andata e ritorno. I prezzi dei taxi dall'aeroporto segnalati dai viaggiatori vanno da circa 70 a 150 MAD, quindi conferma il prezzo prima di salire."}</p>
        </div>
      </section>

      <section id="where-to-stay" aria-labelledby="stay-title" className="scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <Photo photo={PHOTOS.marrakechBuilding} label="Foto" />
        <div className="p-5 sm:p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-brand-700">Dove dormire</p>
          <h2 id="stay-title" className="mt-1 text-2xl font-extrabold text-slate-900">
            Dormi dentro la medina o a Gueliz
          </h2>
          <Bullets items={STAY} />
          <div className="mt-5 flex flex-wrap gap-2">
            <ButtonLink href={hotelsUrl} primary>
              Confronta gli hotel a Marrakech
            </ButtonLink>
            {bookingUrl && (
              <ButtonLink href={bookingUrl} external>
                Vedi su Booking.com
              </ButtonLink>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="good-title" className="space-y-4">
        <h2 id="good-title" className="text-2xl font-extrabold text-slate-900">
          Da sapere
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
        <h2 className="text-2xl font-extrabold">Volo + hotel in un&apos;unica ricerca</h2>
        <p className="mt-2 text-brand-100">{"Glooconn mostra pacchetti volo + hotel per Marrakech nel tuo budget. Nella pagina successiva puoi cambiare la città di partenza. Prenoti ogni parte direttamente con i nostri partner."}</p>
        <Link href={packagesUrl} className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-white px-5 text-sm font-bold text-brand-900 hover:bg-brand-50">
          {when ? `Pianifica il ${when}` : "Pianifica il tuo viaggio"}
        </Link>
      </section>
    </div>
  );
}
