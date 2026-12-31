/**
 * Milestone 63c/64 — blog photos (Unsplash, free under the Unsplash License)
 * and their CDN URLs. Shared by the blog and the home page "Travel ideas".
 */

export type BlogPhoto = {
  /** "photo-1610016302534-6f67f1c968d8" */
  id: string;
  alt: string;
  by: string;
  /** The photo's Unsplash (or Wikimedia Commons) page, for the credit link. */
  page: string;
  /** Only for Wikimedia Commons photos (id starts with "wm:"): the licence that must be shown next to the photo. */
  license?: { name: string; url: string };
};

/** Unsplash CDN link, cropped to w × h (the CDN resizes on the fly). */
export function photoUrl(id: string, w: number, h: number = Math.round((w * 9) / 16)): string {
  // Wikimedia Commons photo: "wm:File name.jpg". Commons resizes by width only (CSS object-cover does the crop).
  if (id.startsWith("wm:")) {
    return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(id.slice(3))}?width=${w}`;
  }
  return `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format&q=75`;
}

const U = "https://unsplash.com/photos/";

/** Photos used on the blog (all checked: "Free to use under the Unsplash License", 2026-11-18). */
export const PHOTOS = {
  // Blog post hanoi-tet-lunar-new-year-2027 (checked 2026-12-31: Free to use under the Unsplash License; pages say Hanoi, Vietnam).
  hanoiTurtleTower: { id: "photo-1616486410185-81af2d32a2af", alt: "Turtle Tower on Hoan Kiem Lake in Hanoi", by: "Eden Constantino", page: `${U}S11RcknCoH0` },
  hanoiRedPagoda: { id: "photo-1553851919-596510268b99", alt: "A red brick pagoda in Hanoi", by: "David Emrich", page: `${U}g2ejBYKMWxM` },
  hanoiGoldenHour: { id: "photo-1509030450996-dd1a26dda07a", alt: "Hanoi skyline under clouds at golden hour", by: "Minh Luu", page: `${U}XZHK8gR1xh4` },
  // Blog post athens-christmas-new-year-2026 (checked 2026-12-28: Free to use under the Unsplash License; pages say Athens, Greece).
  athensAcropolisGolden: { id: "photo-1603565816030-6b389eeb23cb", alt: "The Parthenon and the Acropolis ruins seen from Filopappou hill in Athens", by: "Constantinos Kollias", page: `${U}yqBvJJ8jGBQ` },
  athensSyntagmaParliament: { id: "photo-1747560249491-25708b62b71a", alt: "The Greek Parliament building above Syntagma Square in Athens", by: "Adrien Olichon", page: `${U}Pz4GKAw23p8` },
  athensParthenonHill: { id: "photo-1681507933900-d8eaf9bb29e6", alt: "The Parthenon on the Acropolis hill in Athens", by: "Z Guan", page: `${U}QUA9ETkq0kA` },
  // Blog post rio-reveillon-copacabana-2027 (checked 2026-12-28: Free to use under the Unsplash License; pages say Rio de Janeiro, Brazil).
  rioCopacabanaSkyline: { id: "photo-1785772634807-ab48aa0ae728", alt: "Copacabana beach, ocean waves and the city skyline in Rio de Janeiro", by: "Ben Tripp", page: `${U}LphLcWRvXTU` },
  rioSugarloafCableCar: { id: "photo-1627218562244-f7e84f214fab", alt: "A cable car on Sugarloaf Mountain above Rio de Janeiro", by: "FUJIDUDEZ", page: `${U}MsT4tHdi0MM` },
  rioChristSunset: { id: "photo-1775958489123-2101d2be03d4", alt: "Christ the Redeemer statue overlooking Rio de Janeiro at sunset", by: "Alan Aprilio", page: `${U}zUJFq4YOYIQ` },
  // Blog post harbin-ice-snow-world-2027 (checked 2026-12-28: Free to use under the Unsplash License; Harbin, China).
  harbinIceFerrisWheel: { id: "photo-1716308352490-271359910f14", alt: "Ice sculptures and a Ferris wheel at Harbin Ice and Snow World", by: "lin zhaohai", page: `${U}HjnrjKUUhlY` },
  harbinSaintSophia: { id: "photo-1644471397613-934d7cecc88b", alt: "Saint Sophia Cathedral in Harbin at night", by: "Max Zhang", page: `${U}6xu5uCezzm0` },
  harbinIceCastle: { id: "photo-1552418033-d68b553926d2", alt: "A white ice castle at Harbin Ice World", by: "Erica Li", page: `${U}HsqB3X2tiOA` },
  // Blog post osaka-winter-lights-2026 (checked 2026-12-21: Free to use under the Unsplash License; pages say Osaka, Japan).
  osakaTreesLights: { id: "photo-1681913784306-680ad6c9269d", alt: "Trees wrapped in lights at night in Osaka, Japan", by: "Daniel Newman", page: `${U}5YqNUXmWCiM` },
  osakaDotonboriLanterns: { id: "photo-1786384454651-0ccd12287f5c", alt: "Paper lanterns along a bridge railing near Dotonbori in Osaka at night", by: "Stefan Szankowski", page: `${U}_SmxJvIdtz0` },
  osakaTsutenkaku: { id: "photo-1778758149416-349404077728", alt: "Tsutenkaku Tower lit up at night in Osaka", by: "Ricky T", page: `${U}ZIrRunyFGSg` },
  // Blog post reykjavik-new-year-2026 (checked 2026-12-21: Free to use under the Unsplash License; pages say Reykjavík, Iceland).
  reykjavikSkyline: { id: "photo-1786484808199-02350d700fde", alt: "Reykjavik skyline with Hallgrímskirkja church at sunset", by: "Oskar Kadaksoo", page: `${U}ycZfsztO1Ww` },
  reykjavikColourful: { id: "photo-1762339863587-ec68da099cd8", alt: "Street with colourful buildings in Reykjavik with the city skyline behind", by: "Vivek", page: `${U}OuNvIgTFoWo` },
  reykjavikSunset: { id: "photo-1769566338145-ff7cef4520bf", alt: "Buildings in Reykjavik under a sunset sky", by: "Kevin Zhou", page: `${U}4MzGWRj3dwk` },
  // Blog post lisbon-christmas-new-year-2026 (checked 2026-12-19: Free to use under the Unsplash License; pages say Lisbon / Lisboa, Portugal).
  lisbonWonderland: { id: "photo-1639143099806-c478c2a2864c", alt: "Ferris wheel and Christmas lights in Lisbon", by: "Letícia Fracalossi", page: `${U}OPfXoPU9gTE` },
  lisbonRossioMarket: { id: "photo-1701008535147-f4b1e41cc836", alt: "The Christmas market on Rossio Square in Lisbon", by: "Ivan Rohovchenko", page: `${U}XweSRIKndVc` },
  lisbonXmasTree: { id: "photo-1766516450999-0d4c020a6339", alt: "A lit Christmas tree at night in Lisbon", by: "Aleksandr Zaitsev", page: `${U}jpproOQXi2c` },
  // Blog post krakow-christmas-market-2026 (checked 2026-12-16: Free to use under the Unsplash License; pages say Kraków, Poland).
  krakowMainSquareNight: { id: "photo-1734954912065-bbdc1b40d3c2", alt: "Kraków Main Square at night with the lit St. Mary's Basilica and the Cloth Hall", by: "Jacob Fryer", page: `${U}5uln1WnDd4g` },
  krakowChristmasTree: { id: "photo-1770672194153-d78059790d11", alt: "Historic square in Kraków with an illuminated church and a Christmas tree at night", by: "Ahmed Almakhzanji", page: `${U}JFtPglB5Qrc` },
  krakowTownHall: { id: "photo-1716112198411-202804df578c", alt: "Kraków Main Square with the Cloth Hall and the Town Hall Tower", by: "Aga Silva", page: `${U}47EBQPf4ZE8` },
  // Blog post hurghada-red-sea-winter-sun-2026 (checked 2026-12-15: Free to use under the Unsplash License; pages say Hurghada, Egypt).
  hurghadaAerial: { id: "photo-1722264219947-725d4e20ef23", alt: "Aerial drone view over Hurghada on the Red Sea coast, Egypt", by: "Bahaa Mourad", page: `${U}JQJ2MTtL_TU` },
  hurghadaReef: { id: "photo-1777715821806-0af9fbd5f3e6", alt: "A school of small orange fish swimming near coral in the Red Sea at Hurghada", by: "OLIVER SCHWANEBERG", page: `${U}wJ-MkrNj2NI` },
  hurghadaResort: { id: "photo-1722264222007-3e4f1808db3e", alt: "Aerial view of a resort by the water in Hurghada, Egypt", by: "Bahaa Mourad", page: `${U}4wB6TZFvMHQ` },
  // Blog post stockholm-nobel-week-christmas-lucia-2026 (checked 2026-12-10: Free to use under the Unsplash License; Stockholm / Gamla stan).
  stockholmNight: { id: "photo-1630772006786-ea65e7c97a1f", alt: "Stockholm waterfront and city buildings at night", by: "Oscar Nord", page: `${U}VgU7z7SQhIs` },
  stockholmOldTown: { id: "photo-1775503297743-79cbf6aca396", alt: "Colorful buildings along the waterfront in Stockholm's Old Town (Gamla stan)", by: "Mai Sakura", page: `${U}ovCfRHRg2IQ` },
  stockholmWaterfront: { id: "photo-1630772063386-f363836989cc", alt: "Stockholm buildings beside the water in daytime", by: "Oscar Nord", page: `${U}7WlEdxOy-QA` },
  milan: { id: "photo-1610016302534-6f67f1c968d8", alt: "Milan Cathedral (Duomo di Milano) at sunset", by: "Ouael Ben Salah", page: `${U}0xe2FGo7Vc0` },
  budapest: { id: "photo-1698657792682-48f73d9d0b8c", alt: "The Hungarian Parliament in Budapest lit up at night on the Danube", by: "Leonhard Niederwimmer", page: `${U}KiUE0O5pVeI` },
  krakow: { id: "photo-1697821830112-665545013660", alt: "Kraków Main Market Square with the Cloth Hall", by: "Tomasz Anusiewicz", page: `${U}tT_lGiR7udY` },
  lisbon: { id: "photo-1590941761838-60179f0ed248", alt: "A yellow tram 28 in Lisbon", by: "Paulo Evangelista", page: `${U}2N0PVuB0byQ` },
  seville: { id: "photo-1605086944102-56c678d51c9a", alt: "Seville Cathedral and the Giralda tower at night", by: "Tom Podmore", page: `${U}2cEdlKdGEq4` },
  athens: { id: "photo-1603565816030-6b389eeb23cb", alt: "The Acropolis of Athens at golden hour", by: "Constantinos Kollias", page: `${U}yqBvJJ8jGBQ` },
  strasbourg: { id: "photo-1580112613591-a4be59e156a5", alt: "The lit-up Christkindelsmärik sign over the Christmas market in Strasbourg at night", by: "Alexis Brandner", page: `${U}OHMRoA40xAI` },
  strasbourgCathedral: { id: "photo-1601743859611-b8adb4d31cbe", alt: "Strasbourg Cathedral rising above the old-town streets", by: "Clément PIERSON", page: `${U}kPFM7vU3YA0` },
  edinburghNight: { id: "photo-1546617605-31567bc8c7d3", alt: "Edinburgh Castle and the city lit up at night,", by: "Roan Lavery", page: `${U}U4fAZiF_S2A` },
  edinburghBalmoral: { id: "photo-1506377585622-bedcbb027afc", alt: "The Balmoral Hotel clock tower and the Scott Monument in Edinburgh at golden hour", by: "Adam Wilson", page: `${U}ktDODr-3tvY` },
  prague: { id: "photo-1766470656764-08092ac99094", alt: "The lit Christmas tree and the Old Town Hall clock tower over the Christmas market stalls in Prague at night", by: "Carnet de Voyage d'Alex", page: `${U}1H7d0m1v5lA` },
  pragueRoofs: { id: "photo-1766471674279-af0cd91b264a", alt: "Snow-covered red rooftops of Prague seen from above", by: "Carnet de Voyage d'Alex", page: `${U}mgEtt0EW2aM` },
  viennaChristkindlmarkt: { id: "photo-1761273075373-283827884bb5", alt: "The lit-up Wiener Christkindlmarkt arch in front of Vienna City Hall at night", by: "Jeffrey Zhang", page: `${U}ZocPJYse3tI` },
  viennaRathaus: { id: "photo-1761273075344-bd6150f90f7b", alt: "Vienna City Hall (Rathaus) lit up at night above the Christmas market", by: "Jeffrey Zhang", page: `${U}uz57Ep3Fbsg` },
  // Milestone 75 — home "Hot destinations" and /destinations pages (checked 2026-11-20).
  dubai: { id: "photo-1512453979798-5ea266f8880c", alt: "The Burj Khalifa and skyscrapers above a highway interchange in Dubai", by: "David Rodrigo", page: `${U}Fr6zexbmjmc` },
  bangkok: { id: "photo-1563492065599-3520f775eeed", alt: "Orange-roofed temples in Bangkok", by: "Alejandro Cartagena", page: `${U}B64B6-kAWlw` },
  maldives: { id: "photo-1573843981267-be1999ff37cd", alt: "Aerial view of a resort island and water villas in the Maldives", by: "Rayyu Maldives", page: `${U}xPsFXsbXJRg` },
  tokyo: { id: "photo-1513407030348-c983a97b98d8", alt: "Tokyo Tower lit up at dusk above the city skyline", by: "Louie Martinez", page: `${U}IocJwyqRv3M` },
  lisbonTram: { id: "photo-1585208798174-6cedd86e019a", alt: "A yellow tram on a street lined with historic buildings in Lisbon", by: "Aayush Gupta", page: `${U}ljhCEaHYWJ8` },
  newYork: { id: "photo-1496588152823-86ff7695e68f", alt: "Panoramic view of the Brooklyn Bridge in New York", by: "Luca Bravo", page: `${U}_QdFx92MO2U` },
  istanbul: { id: "photo-1527838832700-5059252407fa", alt: "Domes and minarets of Istanbul", by: "Fatih Yürür", page: `${U}kNSREmtaGOE` },
  // Blog buffer post tromso-polar-night-northern-lights-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  tromsoAurora: { id: "photo-1443926818681-717d074a57af", alt: "Green northern lights over the night sky near Tromsø, Norway", by: "Marcelo Quinan", page: `${U}R3pUGn5YiTg` },
  tromsoCity: { id: "photo-1677033730887-4c53a95c3dd9", alt: "Aerial view of Tromsø lit up at night under snow", by: "Tianxiang Ji", page: `${U}JdyG_JWu8S8` },
  // Blog buffer post budapest-christmas-markets-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  budapestBasilica: { id: "photo-1512116701772-032c2c803cf4", alt: "St. Stephen's Basilica in Budapest framed by an arch, with Christmas market huts in front", by: "Liam McKay", page: `${U}szFEMeoKp-g` },
  // Blog buffer post tenerife-winter-sun-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  tenerifeCoast: { id: "photo-1691397553539-c7c573138747", alt: "Green mountains meeting the blue Atlantic on the coast of Tenerife", by: "Hendrik Cornelissen", page: `${U}kWwtIQi6JgA` },
  tenerifeGigantes: { id: "photo-1768857081884-2a68e19a336c", alt: "Aerial view of the marina at Los Gigantes cliffs, Tenerife", by: "Kamil Molendys", page: `${U}AmLI0ZOH7I0` },
  // Blog buffer post dolomites-ski-season-2026-world-cup (checked 2026-11-21: Free to use under the Unsplash License).
  dolomitesRoccaPietore: { id: "photo-1683962935404-4f7e420a677b", alt: "Snow-covered peaks of the Dolomites near Rocca Pietore, Italy", by: "NIR HIMI", page: `${U}Z_xaMPfCGpE` },
  dolomitesVillnoess: { id: "photo-1604598879256-c5d52ab56b8e", alt: "Winter sunrise over a forest and the Zanser Alm in Villnöss, South Tyrol", by: "Daniel Seßler", page: `${U}QdIJeoMCPwI` },
  // Third photo for each buffer post, so no post repeats a photo (checked 2026-11-21: Free to use under the Unsplash License).
  tromsoTown: { id: "photo-1639471196942-4f209e0d5f5e", alt: "Tromsø at night with snow-covered mountains behind the town", by: "Dana Andreea Gheorghe", page: `${U}wGSW5Rw_aWY` },
  budapestBastion: { id: "photo-1636636608747-d1eb57d0ba3d", alt: "Fisherman's Bastion and the church in Budapest lit up at night", by: "Michelangelo Azzariti", page: `${U}Lhc5iNjW6uM` },
  tenerifeBenijo: { id: "photo-1579090814807-60808035e1cb", alt: "A coastal road above Benijo beach on Tenerife", by: "Maria Lupan", page: `${U}OkuM6V9m9l0` },
  dolomitesSanMartino: { id: "photo-1614093643263-7ebf3d099724", alt: "Snow-covered pine trees and mountains near San Martino di Castrozza in the Dolomites", by: "Cristina Gottardi", page: `${U}Tr55sj841Fg` },
  // Blog post dubai-shopping-festival-2026-27 (checked 2026-11-24: Free to use under the Unsplash License).
  dubaiCreek: { id: "photo-1785671366882-5bfc92da8b13", alt: "A traditional wooden boat crossing Dubai Creek, black and white, with the old waterfront behind", by: "Michael Shtern", page: `${U}lVXtqTEg28M` },
  dubaiFireworks: { id: "photo-1736108911766-579091058cf5", alt: "New Year fireworks bursting around the Burj Khalifa at night in Downtown Dubai", by: "Nejc Soklič", page: `${U}JxjMFyzaiZM` },
  dubaiLights: { id: "photo-1688892403567-79e6cd43d8cd", alt: "A giant dragon made of fairy lights between light-wrapped palm trees in Downtown Dubai at night", by: "Sven", page: `${U}0t4khaDMGzU` },
  // Blog buffer post nuremberg-christkindlesmarkt-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  nurembergNight: { id: "photo-1716202382114-3c52c916afdb", alt: "Crowd walking through Nuremberg's old town at night during the Christmas market season", by: "Winston Tjia", page: `${U}7kdO2mjKtCM` },
  nurembergTower: { id: "photo-1716202382033-fedea38507ed", alt: "Gothic church tower with a clock in Nuremberg's old town", by: "Winston Tjia", page: `${U}n19K6TvUi4I` },
  nurembergStreet: { id: "photo-1705684863546-4caf75c675cc", alt: "Cobblestone street lined with half-timbered houses and Christmas decorations in Nuremberg", by: "Alexandra", page: `${U}uXTKV398FX0` },
  // Blog post tallinn-christmas-market-2026 (checked 2026-11-30: Free to use under the Unsplash License; all three pages tagged Tallinn, Estonia).
  tallinnAerialNight: { id: "photo-1702200267724-4b804c72b5de", alt: "Tallinn, Estonia at night in winter with Christmas market lights", by: "Janek Valdsalu", page: `${U}MiWHeT7_-Ak` },
  tallinnFestiveLights: { id: "photo-1769968296390-b9e7e0595b7b", alt: "Historic buildings lit with festive lights at night in Tallinn, Estonia", by: "Maksim Shutov", page: `${U}CRCbgR2NIgM` },
  tallinnMarketChurch: { id: "photo-1742744485983-8c9383f95e81", alt: "Christmas market in Tallinn, Estonia with a church in the background", by: "Roy Tsong", page: `${U}OHvoOjFCRw8` },
  // Blog post brussels-winter-wonders-2026 (checked 2026-11-26: Free to use under the Unsplash License).
  brusselsMontDesArts: { id: "photo-1575845664732-ee40fdc525a3", alt: "Sunset over the Mont des Arts gardens in Brussels at Christmas time", by: "François Genon", page: `${U}TUthZjfR3Ps` },
  brusselsGrandPlace: { id: "photo-1582124534218-f7bf8b908f2d", alt: "The ornate guild house facades of the Grand-Place in Brussels", by: "Jonathan Ricci", page: `${U}vs-tu3Pw6Go` },
  brusselsTownHall: { id: "photo-1568471060904-3f623b573607", alt: "The Hôtel de Ville (town hall) on the Grand-Place in Brussels", by: "Gabriel Rambaud", page: `${U}33-rO8DLung` },
  // Blog post amsterdam-light-festival-2026 (checked 2026-11-28: Free to use under the Unsplash License).
  amsterdamZuiderkerk: { id: "photo-1636847784498-e245767076b0", alt: "The Zuiderkerk tower lit up at night above a canal in Amsterdam", by: "Mert Ceyhan", page: `${U}CLWmwUPScXM` },
  amsterdamBridgeTree: { id: "photo-1672826708086-b81f36475519", alt: "A lit-up bridge and tree over a canal in Amsterdam at night", by: "Artem Shuba", page: `${U}I6I_cbOn_rc` },
  amsterdamCanalDusk: { id: "photo-1512470876302-972faa2aa9a4", alt: "A canal lined with historic buildings in Amsterdam at dusk", by: "Azhar J", page: `${U}t2hgHV1R7_g` },
  // Blog post rovaniemi-santa-claus-village-2026 (checked 2026-11-30: Free to use under the Unsplash License; both pages tagged Rovaniemi, Finland).
  rovaniemiCabinLights: { id: "photo-1645020456013-c4e693da0bbf", alt: "Snow-covered log cabins lit with Christmas lights in the forest in Rovaniemi, Finland", by: "Roman Protsyshyn", page: `${U}sONokkSBDZA` },
  rovaniemiSnowCabins: { id: "photo-1586125916870-958d645d407e", alt: "Aerial view of cabins among snow-covered trees near Rovaniemi, Finland", by: "Mark Blackwell", page: `${U}p_Bhl4Xf1uk` },
  // Blog buffer post marrakech-agadir-winter-sun-december-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  marrakechMarket: { id: "photo-1772580310425-63f2290c2ba7", alt: "Busy market with shoppers and goods on display in a Moroccan city", by: "Youssef Taghlaoui", page: `${U}SHUNl49hr9I` },
  marrakechCarving: { id: "photo-1763998861274-50ad8e2a182c", alt: "Ornate carved architectural detail in Moroccan style", by: "Nimisha Mekala", page: `${U}8P_HuM59vG8` },
  marrakechBuilding: { id: "photo-1548018560-4cb48a8837c1", alt: "Old stone building in Marrakech in the daytime", by: "Don Fontijn", page: `${U}BeMc6A68Mpg` },
  // Blog post new-york-rockefeller-tree-2026 (checked 2026-12-01: Free to use under the Unsplash License; both pages tagged New York).
  newYorkTreeNight: { id: "photo-1733436146750-9469f6f416d8", alt: "A brightly lit Christmas tree at night in New York", by: "Benjamin Ashton", page: `${U}xlmgWRmL05g` },
  newYorkRockefellerSkating: { id: "photo-1705775387642-40a679112a53", alt: "Ice skating and a large Christmas tree at Rockefeller Center in New York", by: "Sadie Coulter", page: `${U}rnI6488pEDg` },
  // Blog buffer post madeira-new-years-eve-fireworks-funchal-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  madeiraCity: { id: "photo-1672446063068-680ca91d7082", alt: "View of Funchal and its hillside buildings from the sea", by: "Rumman Amin", page: `${U}tcJQgv4h-00` },
  madeiraBay: { id: "photo-1674333362725-84e9996aa6fb", alt: "Scenic view of a city and a bay in Madeira", by: "Sofia Vila Flor", page: `${U}I3GXE-zNcBA` },
  madeiraPalms: { id: "photo-1709878483656-2258406ba9ae", alt: "City view with palm trees in the foreground in Madeira", by: "darolti dan", page: `${U}T1oXmdfWsPc` },
  // Blog buffer post quebec-city-german-christmas-market-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  quebecCastle: { id: "photo-1576771304215-6d4d30f7bb63", alt: "Large castle-style hotel and old buildings in Old Quebec in winter", by: "Timothée Geenens", page: `${U}p5XgTYTFEaU` },
  quebecSnowStreet: { id: "photo-1764911866779-eb31067c0e5f", alt: "People walking along a snowy street in a historic town centre", by: "Deep Doshi", page: `${U}PXAIdRZ4MWY` },
  quebecCobbles: { id: "photo-1695592616856-86cdc32e12d1", alt: "Cobblestone street lined with old stone buildings in Old Quebec", by: "Nicholas Laurenzio", page: `${U}ayT22Q870aw` },
  // Blog buffer post jamaica-winter-sun-december-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  jamaicaAerial: { id: "photo-1612292063926-891ab31ebc85", alt: "Aerial view of a sandy beach and turquoise sea in Jamaica", by: "Hazal Ozturk", page: `${U}6hv7747uiro` },
  jamaicaBeach: { id: "photo-1530225029356-e301a685e6b1", alt: "Beach with palm trees and warm sea in the daytime", by: "Lakeisha Bennett", page: `${U}WAP2_qkTe18` },
  jamaicaBoat: { id: "photo-1634439695738-2e711fcbb011", alt: "Small boat floating on a blue Caribbean sea", by: "Intyaud Banton", page: `${U}Z1YbmTWkcYY` },
  // Blog buffer post cape-town-summer-december-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  capeTownMountain: { id: "photo-1626894169601-482d26b23f35", alt: "Buildings at the foot of a brown mountain beside the sea near Cape Town", by: "Peter Burdon", page: `${U}F1po0flco3k` },
  capeTownCoast: { id: "photo-1588455471455-4b28e9ab3cd5", alt: "Brown mountain rising beside a body of water in the daytime", by: "Jaman Asad", page: `${U}FQ03xcur9As` },
  capeTownPeak: { id: "photo-1591296795955-92a580509b82", alt: "Green and brown mountain under a blue sky", by: "Thomas Bennie", page: `${U}35ogzBzpVBc` },
  // Blog buffer post japan-winter-lights-tokyo-sapporo-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  japanLights: { id: "photo-1626846136629-aa437fcb29a8", alt: "City at night with many bright lights", by: "Junhyeong Song", page: `${U}ICHnvQou3-k` },
  japanStreet: { id: "photo-1592117468978-de809808caa6", alt: "Cars on a road next to high-rise buildings at night", by: "note thanun", page: `${U}dOFpWEml0nw` },
  japanTree: { id: "photo-1544957016-d723a9a210f4", alt: "Tree decorated with blue string lights seen from below", by: "Nagatoshi Shimamura", page: `${U}eOrvuRICrPQ` },
  // Blog buffer post tomorrowland-thailand-pattaya-december-2026 (checked 2026-11-21: Free to use under the Unsplash License).
  tmlSanctuary: { id: "photo-1586432994534-2bbb0bb559c3", alt: "The Sanctuary of Truth temple in Pattaya under a blue sky", by: "Udayaditya Barua", page: `${U}lx4m-069aQ4` },
  tmlBay: { id: "photo-1686498866025-ee2cb44eb53d", alt: "Boats on the water in the Pattaya city view", by: "phatthanan tuppocha", page: `${U}QwrVLl4b8EI` },
  tmlSkyline: { id: "photo-1644902617098-45abe72a7445", alt: "A tall building in Pattaya against the sky", by: "Norbert Braun", page: `${U}1SbXBEpGRpU` },
  // Blog post maldives-winter-sun-2026 (checked 2026-12-14: Free to use under the Unsplash License; pages say Maldives).
  maldivesLagoon: { id: "photo-1609601540898-52ca92508901", alt: "A wooden boardwalk connecting overwater bungalows above a turquoise lagoon in the Maldives", by: "Shai Pal", page: `${U}2z41T7DXDkU` },
  maldivesWHotel: { id: "photo-1601999705946-fbf42c3c6c66", alt: "An overwater villa at a luxury resort in the Maldives", by: "Upgraded Points", page: `${U}AjBzl6gdCL0` },
  maldivesVillas: { id: "photo-1758717152007-6a2eb7299409", alt: "Overwater villas over clear turquoise water on an island in the Maldives", by: "Haris khan", page: `${U}foa0rYFpw9k` },
} satisfies Record<string, BlogPhoto>;

export type PhotoKey = keyof typeof PHOTOS;
