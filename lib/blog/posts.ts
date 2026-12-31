/**
 * Milestone 63 — the travel blog (/blog). Each post's text lives in
 * components/blog/posts/*; this list holds what the index, the sitemap and
 * the page <head> need. Newest first.
 */

import type { PhotoKey } from "@/lib/blog/photos";

/** Milestone 64: a card on the home page "Travel ideas" (a city inside a post). */
export type BlogHighlight = { title: string; anchor: string; photo: PhotoKey };

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  published: string;
  updated?: string;
  readMinutes: number;
  tags: string[];
  /** Milestone 64: card photo (home page + blog index). */
  photo: PhotoKey;
  /** Milestone 64: extra home-page cards that open a section of the post. */
  highlights?: BlogHighlight[];
};

export const BLOG_POSTS: readonly BlogPostMeta[] = [
  {
    slug: "hanoi-tet-lunar-new-year-2027",
    title: "Hanoi for Tet 2027: Lunar New Year on 6 Feb, flower markets, closures and how to get around",
    description:
      "Tet starts 6 Feb 2027 with a 7-day break. Hanoi flower market, what closes, new direct flights and how to reach the Old Quarter from the airport.",
    published: "2026-12-31",
    readMinutes: 6,
    tags: ["Hanoi", "Vietnam", "Tet", "Lunar New Year", "Asia", "City break"],
    photo: "hanoiTurtleTower",
  },
  {
    slug: "athens-christmas-new-year-2026",
    title: "Athens at Christmas and New Year 2026/27: free Syntagma concert, villages to 7 Jan and how to get there",
    description:
      "Athens is a top trending Christmas and New Year pick. Free Syntagma concert on 31 Dec, villages to 7 Jan, airport metro and what to check before you go.",
    published: "2026-12-28",
    readMinutes: 6,
    tags: ["Athens", "Greece", "Christmas", "New Year", "Winter", "City break"],
    photo: "athensAcropolisGolden",
  },
  {
    slug: "rio-reveillon-copacabana-2027",
    title: "Rio New Year's Eve 2027: Copacabana plan, metro passport, road closures and what to bring",
    description:
      "Rio expects 2.5 million on Copacabana on 31 Dec: free stages, 12 minutes of fireworks and 2,027 drones. Metro passport, closures and banned items.",
    published: "2026-12-28",
    readMinutes: 6,
    tags: ["Rio de Janeiro", "Brazil", "New Year", "Réveillon", "Copacabana", "Winter sun"],
    photo: "rioCopacabanaSkyline",
  },
  {
    slug: "harbin-ice-snow-world-2027",
    title: "Harbin Ice and Snow World 2026/27: dates, ¥328 tickets, Frozen zone and how to get to the park",
    description:
      "Harbin Ice and Snow World opened on 16 Dec 2026, bigger than ever. Ticket prices, New Year's Eve sellout, Sun Island, cold tips and how to reach the park.",
    published: "2026-12-28",
    readMinutes: 6,
    tags: ["Harbin", "China", "Ice festival", "Winter", "Asia"],
    photo: "harbinIceFerrisWheel",
  },
  {
    slug: "osaka-winter-lights-2026",
    title: "Osaka winter lights 2026: free Midosuji walk to 31 Dec, Nakanoshima shows to 25 Dec and what to eat",
    description:
      "Osaka is a top December pick. Free 4 km Midosuji lights to 31 Dec, Nakanoshima shows to 25 Dec, street food and how to reach the lights by metro.",
    published: "2026-12-21",
    readMinutes: 6,
    tags: ["Osaka", "Japan", "Winter lights", "Illumination", "New Year", "Winter"],
    photo: "osakaTreesLights",
  },
  {
    slug: "reykjavik-new-year-2026",
    title: "Reykjavik New Year's Eve 2026: bonfires, fireworks, Yule Lads and how to get from the airport",
    description:
      "Reykjavik's free New Year's Eve: ten bonfires, midnight fireworks, Yule Lads to 24 Dec. Dates, food, flights and how to reach the centre from Keflavík.",
    published: "2026-12-21",
    readMinutes: 6,
    tags: ["Reykjavik", "Iceland", "New Year", "Christmas", "Winter", "City break"],
    photo: "reykjavikSkyline",
  },
  {
    slug: "lisbon-christmas-new-year-2026",
    title: "Lisbon at Christmas and New Year 2026/27: lights to 6 Jan, Wonderland and free NYE fireworks",
    description:
      "Lisbon Christmas lights run to 6 Jan, Wonderland to 3 Jan, plus a free New Year party with drones and fireworks. Dates, food, flights and how to get around.",
    published: "2026-12-19",
    readMinutes: 6,
    tags: ["Lisbon", "Portugal", "Christmas", "New Year", "Christmas markets", "Winter"],
    photo: "lisbonWonderland",
  },
  {
    slug: "krakow-christmas-market-2026",
    title: "Kraków Christmas market 2026: open to 1 Jan, szopki, what to eat and how to reach the Main Square",
    description:
      "Kraków's Christmas market runs on the Main Square to 1 Jan 2027. Dates, szopki, food, flights and how to reach the Old Town by train, tram or car.",
    published: "2026-12-16",
    readMinutes: 6,
    tags: ["Christmas markets", "Kraków", "Poland", "Winter", "City break"],
    photo: "krakowMainSquareNight",
  },
  {
    slug: "hurghada-red-sea-winter-sun-2026",
    title: "Hurghada winter sun 2026/27: more flights for Christmas, entry rules and how to get around",
    description:
      "Hurghada demand is up 20% in 2026. Extra Condor flights to 10 Jan, Air Cairo's new hub, visa rules, Giftun Island and how to reach your hotel from the airport.",
    published: "2026-12-15",
    readMinutes: 7,
    tags: ["Hurghada", "Egypt", "Winter sun", "Red Sea", "Beach", "Winter"],
    photo: "hurghadaAerial",
  },
  {
    slug: "maldives-winter-sun-2026",
    title: "Maldives winter sun 2026/27: new Paris flights, entry rules and how to reach your island",
    description:
      "Dry season starts in December. New French bee and Air France flights from Paris, entry rules, and how to get from Malé airport to your resort.",
    published: "2026-12-14",
    readMinutes: 7,
    tags: ["Maldives", "Winter sun", "Beach", "Sri Lanka", "Winter"],
    photo: "maldivesLagoon",
  },
  {
    slug: "stockholm-nobel-week-christmas-lucia-2026",
    title: "Stockholm in December 2026: Nobel Week Lights, Old Town Christmas market and Lucia on 13 Dec",
    description:
      "Stockholm this week: Nobel Day on 10 Dec, 19 free light artworks to 13 Dec, the Old Town Christmas market and Lucia. How to get there and reach the Old Town.",
    published: "2026-12-10",
    readMinutes: 6,
    tags: ["Christmas markets", "Stockholm", "Sweden", "Nobel Week", "Lucia"],
    photo: "stockholmNight",
  },
  {
    slug: "marrakech-agadir-winter-sun-december-2026",
    title: "Marrakech and Agadir winter sun: December weather, airport transfers and where to stay",
    description:
      "Marrakech and Agadir in December: about 20 °C days and 7 hours of sun. How to reach the medina from the airport by bus or taxi, plus hotel tips.",
    published: "2026-12-04",
    readMinutes: 6,
    tags: ["Winter sun", "Marrakech", "Agadir", "Morocco"],
    photo: "marrakechMarket",
  },
  {
    slug: "new-york-rockefeller-tree-2026",
    title: "New York Rockefeller Christmas Tree 2026: lighting on 2 Dec, flights and how to reach the tree",
    description:
      "Rockefeller tree lit Wed 2 Dec, then nightly to 9 Jan. Flights from five cities, plus how to reach it from JFK, Newark, the subway or by car.",
    published: "2026-12-01",
    readMinutes: 6,
    tags: ["New York", "USA", "Christmas", "City break", "Winter"],
    photo: "newYorkTreeNight",
  },
  {
    slug: "madeira-new-years-eve-fireworks-funchal-2026",
    title: "Madeira New Year's Eve 2026: Funchal fireworks, Christmas lights and airport transfers",
    description:
      "Madeira's Funchal fireworks at midnight on 31 Dec, plus Christmas lights from 1 Dec. How to plan: airport to Funchal by Aerobus or taxi, and where to stay.",
    published: "2026-12-02",
    readMinutes: 6,
    tags: ["New Year", "Madeira", "Funchal", "Portugal"],
    photo: "madeiraCity",
  },
  {
    slug: "quebec-city-german-christmas-market-2026",
    title: "Quebec City German Christmas Market 2026: dates, sites and how to get there",
    description:
      "Quebec City's German Christmas Market runs 19 Nov to 23 Dec 2026 in Old Quebec. Dates, sites, and how to reach it from the airport, by train or by car.",
    published: "2026-12-03",
    readMinutes: 6,
    tags: ["Christmas markets", "Quebec City", "Canada", "City break"],
    photo: "quebecCastle",
  },
  {
    slug: "jamaica-winter-sun-december-2026",
    title: "Jamaica winter sun: December weather, airport transfers to Negril and Ocho Rios",
    description:
      "Jamaica in December: about 29 °C days, a 28 °C sea and peak-season prices. How to reach Negril and Ocho Rios from Montego Bay airport by taxi or bus.",
    published: "2026-12-05",
    readMinutes: 6,
    tags: ["Winter sun", "Jamaica", "Caribbean", "Beach"],
    photo: "jamaicaAerial",
  },
  {
    slug: "cape-town-summer-december-2026",
    title: "Cape Town in December: summer weather, events and how to reach the city from the airport",
    description:
      "Cape Town in December: about 24 °C, 11 hours of sun and long evenings. Summer concerts, events, and how to reach the city from the airport by bus, taxi or app.",
    published: "2026-12-06",
    readMinutes: 6,
    tags: ["Summer sun", "Cape Town", "South Africa", "City break"],
    photo: "capeTownMountain",
  },
  {
    slug: "japan-winter-lights-tokyo-sapporo-2026",
    title: "Japan winter lights 2026: Tokyo and Sapporo illuminations, and how to get there",
    description:
      "Tokyo and Sapporo light up for winter: dates for the main illuminations and the Sapporo Snow Festival, plus airport transfers and a Hakone day trip.",
    published: "2026-12-07",
    readMinutes: 7,
    tags: ["Winter lights", "Tokyo", "Sapporo", "Japan"],
    photo: "japanLights",
  },
  {
    slug: "tomorrowland-thailand-pattaya-december-2026",
    title: "Tomorrowland Thailand 2026: Wisdom Valley, Pattaya, and how to get there from Bangkok airport",
    description:
      "Tomorrowland Thailand, 11-13 Dec 2026 at Wisdom Valley near Pattaya. Plan it: Bangkok airport to Pattaya by bus, taxi or van, where to stay and what to know.",
    published: "2026-12-08",
    readMinutes: 6,
    tags: ["Festival", "Tomorrowland", "Pattaya", "Thailand"],
    photo: "tmlSanctuary",
  },
  {
    slug: "rovaniemi-santa-claus-village-2026",
    title: "Rovaniemi Santa Claus Village 2026/27: dates, flights and how to reach the Arctic Circle",
    description:
      "Santa Claus Office opens 30 Nov, daily 08:00 to 20:00 to 3 Jan. Flights from London, Paris, Berlin and more, and how to reach the village from the airport.",
    published: "2026-11-30",
    readMinutes: 6,
    tags: ["Lapland", "Rovaniemi", "Finland", "Christmas", "Winter"],
    photo: "rovaniemiCabinLights",
  },
  {
    slug: "amsterdam-light-festival-2026",
    title: "Amsterdam Light Festival 2026/27: dates, how to see it and how to reach the canals",
    description:
      "Amsterdam Light Festival runs 26 Nov to 17 Jan, lights on 16:30 to 23:00. Walk, boat or bike, and how to reach the canal route from Schiphol or by car.",
    published: "2026-11-28",
    readMinutes: 6,
    tags: ["Light festival", "Amsterdam", "Netherlands", "City break", "Winter"],
    photo: "amsterdamZuiderkerk",
  },
  {
    slug: "tallinn-christmas-market-2026",
    title: "Tallinn Christmas Market 2026/27: dates, food, flights and how to reach Town Hall Square",
    description:
      "Market open 20 Nov to 6 Jan on Town Hall Square. What to eat, flights and ferries from five cities, and how to reach the Old Town by tram or car.",
    published: "2026-11-29",
    readMinutes: 6,
    tags: ["Tallinn", "Estonia", "Christmas", "Markets", "Winter"],
    photo: "tallinnAerialNight",
  },
  {
    slug: "brussels-winter-wonders-2026",
    title: "Brussels Winter Wonders 2026: dates, what to try and how to reach the Grand-Place",
    description:
      "Brussels Winter Wonders runs 27 Nov to 3 Jan, free to walk. Light show, big wheel, food to try, and how to reach the Grand-Place by train, metro or car.",
    published: "2026-11-26",
    readMinutes: 7,
    tags: ["Christmas markets", "Brussels", "Belgium", "City break"],
    photo: "brusselsMontDesArts",
  },
  {
    slug: "nuremberg-christkindlesmarkt-2026",
    title: "Nuremberg Christkindlesmarkt 2026: dates, how to reach the market and where to park",
    description:
      "Nuremberg's Christmas market runs 27 Nov to 24 Dec 2026. Hours, what to eat, and how to reach it from the airport, station or by car, with parking.",
    published: "2026-11-25",
    readMinutes: 7,
    tags: ["Christmas markets", "Nuremberg", "Germany", "City break"],
    photo: "nurembergNight",
  },
  {
    slug: "dubai-shopping-festival-2026-27",
    title: "Dubai Shopping Festival 2026/27: dates, what to try and how to get there",
    description:
      "Dubai Shopping Festival's 32nd edition runs 4 Dec to 17 Jan. Opening concerts, light shows, what to eat and how to fly in from London, Mumbai, Delhi and Paris.",
    published: "2026-11-24",
    readMinutes: 4,
    tags: ["Dubai", "Shopping", "Winter sun", "Festival", "UAE"],
    photo: "dubaiFireworks",
  },
  {
    slug: "edinburgh-christmas-hogmanay-2026",
    title: "Edinburgh Christmas and Hogmanay 2026: dates, what to try and how to get there",
    description:
      "Edinburgh's Christmas runs 14 Nov to 3 Jan; Hogmanay 29 Dec to 1 Jan. Dates, what to eat and see, how to get there from London, Paris, Amsterdam and New York.",
    published: "2026-11-22",
    readMinutes: 5,
    tags: ["Christmas markets", "Hogmanay", "Edinburgh", "Scotland", "Winter"],
    photo: "edinburghNight",
  },
  {
    slug: "dolomites-ski-season-2026-world-cup",
    title: "Dolomites ski season 2026/27: opening dates, World Cup and how to get there",
    description:
      "Dolomiti Superski opens 28 Nov, with Val Gardena and Alta Badia on 4 Dec. World Cup races 18–21 Dec. How to get there from London, Amsterdam and Paris.",
    published: "2026-11-21",
    readMinutes: 6,
    tags: ["Skiing", "Dolomites", "Italy", "Winter"],
    photo: "dolomitesRoccaPietore",
  },
  {
    slug: "tenerife-winter-sun-2026",
    title: "Tenerife in winter 2026: weather, what to eat and how to get there",
    description:
      "Tenerife stays around 20 °C in winter. What the weather is really like, what to eat, hikes and how to fly there from London, Amsterdam, Frankfurt and Dublin.",
    published: "2026-11-21",
    readMinutes: 5,
    tags: ["Winter sun", "Tenerife", "Canary Islands", "Beach"],
    photo: "tenerifeCoast",
  },
  {
    slug: "budapest-christmas-markets-2026",
    title: "Budapest Christmas markets 2026: dates, what to eat and how to get there",
    description:
      "Budapest's Christmas markets run to 31 Dec (Vörösmarty tér) and 1 Jan (Basilica). Dates, hours, chimney cake, how to get there from London, Paris and more.",
    published: "2026-11-21",
    readMinutes: 5,
    tags: ["Christmas markets", "Budapest", "Winter", "City break"],
    photo: "budapestBasilica",
  },
  {
    slug: "tromso-polar-night-northern-lights-2026",
    title: "Tromsø polar night 2026: northern lights, what to do and how to get there",
    description:
      "Tromsø's polar night runs about 27 Nov to 15 Jan. Northern lights season, what to do and eat, and how to get there from London, Paris and more.",
    published: "2026-11-21",
    readMinutes: 5,
    tags: ["Northern lights", "Tromsø", "Winter", "Arctic"],
    photo: "tromsoAurora",
  },
  {
    slug: "vienna-christmas-markets-2026",
    title: "Vienna Christmas markets 2026: dates, hours and how to get there",
    description:
      "Vienna's Christmas markets are open now: Rathausplatz to 26 Dec, Schönbrunn to 6 Jan. Hours, what to try, how to get there by flight or train, where to stay.",
    published: "2026-11-20",
    readMinutes: 4,
    tags: ["Christmas markets", "Vienna", "Winter", "City break"],
    photo: "viennaChristkindlmarkt",
  },
  {
    slug: "prague-christmas-markets-2026",
    title: "Prague Christmas markets 2026: dates, what to eat and how to get there",
    description:
      "Prague's big Christmas markets run 28 Nov 2026 to 6 Jan 2027. Dates, hours, what to eat and drink, how to get there from London, Paris and more, where to stay.",
    published: "2026-11-19",
    readMinutes: 5,
    tags: ["Christmas markets", "Prague", "Winter", "City break"],
    photo: "prague",
  },
  {
    slug: "strasbourg-christmas-market-2026",
    title: "Strasbourg Christmas market 2026: dates, how to get there and where to stay",
    description:
      "Strasbourg Christmas market: 27 Nov to 24 Dec 2026. Opening hours, how to get there by train from Paris or by flight, and where to stay, with live prices.",
    published: "2026-11-18",
    readMinutes: 4,
    tags: ["Christmas markets", "Strasbourg", "Winter", "City break"],
    photo: "strasbourg",
  },
  {
    slug: "cheap-weekend-trips-from-milan-winter",
    title: "5 cheap weekend trips from Milan this winter",
    description:
      "Budapest, Kraków, Lisbon, Seville and Athens: five easy, cheap weekend breaks from Milan this winter, with live flight prices, what to do and how to keep the trip on budget.",
    published: "2026-11-18",
    readMinutes: 7,
    tags: ["Milan", "Weekend trips", "Winter", "Budget travel"],
    photo: "milan",
    highlights: [
      { title: "Budapest: thermal baths in the snow", anchor: "budapest", photo: "budapest" },
      { title: "Kraków: the budget champion", anchor: "krakow", photo: "krakow" },
      { title: "Lisbon: winter sunshine", anchor: "lisbon", photo: "lisbon" },
      { title: "Seville: orange trees in January", anchor: "seville", photo: "seville" },
      { title: "Athens: the Acropolis without crowds", anchor: "athens", photo: "athens" },
    ],
  },
];

export function findPost(slug: string): BlogPostMeta | null {
  return BLOG_POSTS.find((p) => p.slug === slug) ?? null;
}

/** "18 November 2026" */
export function postDate(date: string): string {
  const [y, m, d] = date.split("-").map(Number);
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d} ${months[m - 1]} ${y}`;
}
