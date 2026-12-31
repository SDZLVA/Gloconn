import { PHOTOS, Photo } from "@/components/blog/Photo";
import { HanoiTetLunarNewYear2027 } from "@/components/blog/posts/HanoiTetLunarNewYear2027";
import { AthensChristmasNewYear2026 } from "@/components/blog/posts/AthensChristmasNewYear2026";
import { RioReveillonCopacabana2027 } from "@/components/blog/posts/RioReveillonCopacabana2027";
import { HarbinIceSnowWorld2027 } from "@/components/blog/posts/HarbinIceSnowWorld2027";
import { OsakaWinterLights2026 } from "@/components/blog/posts/OsakaWinterLights2026";
import { ReykjavikNewYear2026 } from "@/components/blog/posts/ReykjavikNewYear2026";
import { LisbonChristmasNewYear2026 } from "@/components/blog/posts/LisbonChristmasNewYear2026";
import { KrakowChristmasMarket2026 } from "@/components/blog/posts/KrakowChristmasMarket2026";
import { HurghadaRedSeaWinterSun2026 } from "@/components/blog/posts/HurghadaRedSeaWinterSun2026";
import { MaldivesWinterSun2026 } from "@/components/blog/posts/MaldivesWinterSun2026";
import { StockholmNobelChristmasLucia2026 } from "@/components/blog/posts/StockholmNobelChristmasLucia2026";
import { NewYorkRockefellerTree2026 } from "@/components/blog/posts/NewYorkRockefellerTree2026";
import { RovaniemiSantaClausVillage2026 } from "@/components/blog/posts/RovaniemiSantaClausVillage2026";
import { DubaiShoppingFestival2026 } from "@/components/blog/posts/DubaiShoppingFestival2026";
import { EdinburghChristmasHogmanay2026 } from "@/components/blog/posts/EdinburghChristmasHogmanay2026";
import { TromsoPolarNight2026 } from "@/components/blog/posts/TromsoPolarNight2026";
import { BudapestChristmasMarkets2026 } from "@/components/blog/posts/BudapestChristmasMarkets2026";
import { TenerifeWinterSun2026 } from "@/components/blog/posts/TenerifeWinterSun2026";
import { DolomitesSkiSeason2026 } from "@/components/blog/posts/DolomitesSkiSeason2026";
import { AmsterdamLightFestival2026 } from "@/components/blog/posts/AmsterdamLightFestival2026";
import { BrusselsWinterWonders2026 } from "@/components/blog/posts/BrusselsWinterWonders2026";
import { NurembergChristkindlesmarkt2026 } from "@/components/blog/posts/NurembergChristkindlesmarkt2026";
import { MarrakechAgadirWinterSun2026 } from "@/components/blog/posts/MarrakechAgadirWinterSun2026";
import { MadeiraNewYearsEve2026 } from "@/components/blog/posts/MadeiraNewYearsEve2026";
import { QuebecCityGermanChristmasMarket2026 } from "@/components/blog/posts/QuebecCityGermanChristmasMarket2026";
import { JamaicaWinterSun2026 } from "@/components/blog/posts/JamaicaWinterSun2026";
import { CapeTownSummer2026 } from "@/components/blog/posts/CapeTownSummer2026";
import { JapanWinterLights2026 } from "@/components/blog/posts/JapanWinterLights2026";
import { TomorrowlandThailand2026 } from "@/components/blog/posts/TomorrowlandThailand2026";
import { CheapWeekendTripsFromMilanWinter } from "@/components/blog/posts/CheapWeekendTripsFromMilanWinter";
import { PragueChristmasMarkets2026 } from "@/components/blog/posts/PragueChristmasMarkets2026";
import { ViennaChristmasMarkets2026 } from "@/components/blog/posts/ViennaChristmasMarkets2026";
import { StrasbourgChristmasMarket2026 } from "@/components/blog/posts/StrasbourgChristmasMarket2026";
import { TallinnChristmasMarket2026 } from "@/components/blog/posts/TallinnChristmasMarket2026";

/** Milestone 63 — post slug → its body and header photo. Add new posts here and in lib/blog/posts.ts. */
export const POSTS: Record<
  string,
  { Body: (props: { today: string }) => React.ReactNode; Hero?: (props: { priority?: boolean; credit?: boolean }) => React.ReactNode }
> = {
  "hanoi-tet-lunar-new-year-2027": {
    Body: HanoiTetLunarNewYear2027,
    Hero: (props) => <Photo photo={PHOTOS.hanoiTurtleTower} {...props} />,
  },
  "athens-christmas-new-year-2026": {
    Body: AthensChristmasNewYear2026,
    Hero: (props) => <Photo photo={PHOTOS.athensAcropolisGolden} {...props} />,
  },
  "rio-reveillon-copacabana-2027": {
    Body: RioReveillonCopacabana2027,
    Hero: (props) => <Photo photo={PHOTOS.rioCopacabanaSkyline} {...props} />,
  },
  "harbin-ice-snow-world-2027": {
    Body: HarbinIceSnowWorld2027,
    Hero: (props) => <Photo photo={PHOTOS.harbinIceFerrisWheel} {...props} />,
  },
  "osaka-winter-lights-2026": {
    Body: OsakaWinterLights2026,
    Hero: (props) => <Photo photo={PHOTOS.osakaTreesLights} {...props} />,
  },
  "reykjavik-new-year-2026": {
    Body: ReykjavikNewYear2026,
    Hero: (props) => <Photo photo={PHOTOS.reykjavikSkyline} {...props} />,
  },
  "lisbon-christmas-new-year-2026": {
    Body: LisbonChristmasNewYear2026,
    Hero: (props) => <Photo photo={PHOTOS.lisbonWonderland} {...props} />,
  },
  "krakow-christmas-market-2026": {
    Body: KrakowChristmasMarket2026,
    Hero: (props) => <Photo photo={PHOTOS.krakowMainSquareNight} {...props} />,
  },
  "hurghada-red-sea-winter-sun-2026": {
    Body: HurghadaRedSeaWinterSun2026,
    Hero: (props) => <Photo photo={PHOTOS.hurghadaAerial} {...props} />,
  },
  "maldives-winter-sun-2026": {
    Body: MaldivesWinterSun2026,
    Hero: (props) => <Photo photo={PHOTOS.maldivesLagoon} {...props} />,
  },
  "stockholm-nobel-week-christmas-lucia-2026": {
    Body: StockholmNobelChristmasLucia2026,
    Hero: (props) => <Photo photo={PHOTOS.stockholmNight} {...props} />,
  },
  "marrakech-agadir-winter-sun-december-2026": {
    Body: MarrakechAgadirWinterSun2026,
    Hero: (props) => <Photo photo={PHOTOS.marrakechMarket} {...props} />,
  },
  "new-york-rockefeller-tree-2026": {
    Body: NewYorkRockefellerTree2026,
    Hero: (props) => <Photo photo={PHOTOS.newYorkTreeNight} {...props} />,
  },
  "madeira-new-years-eve-fireworks-funchal-2026": {
    Body: MadeiraNewYearsEve2026,
    Hero: (props) => <Photo photo={PHOTOS.madeiraCity} {...props} />,
  },
  "quebec-city-german-christmas-market-2026": {
    Body: QuebecCityGermanChristmasMarket2026,
    Hero: (props) => <Photo photo={PHOTOS.quebecCastle} {...props} />,
  },
  "jamaica-winter-sun-december-2026": {
    Body: JamaicaWinterSun2026,
    Hero: (props) => <Photo photo={PHOTOS.jamaicaAerial} {...props} />,
  },
  "cape-town-summer-december-2026": {
    Body: CapeTownSummer2026,
    Hero: (props) => <Photo photo={PHOTOS.capeTownMountain} {...props} />,
  },
  "japan-winter-lights-tokyo-sapporo-2026": {
    Body: JapanWinterLights2026,
    Hero: (props) => <Photo photo={PHOTOS.japanLights} {...props} />,
  },
  "tomorrowland-thailand-pattaya-december-2026": {
    Body: TomorrowlandThailand2026,
    Hero: (props) => <Photo photo={PHOTOS.tmlSanctuary} {...props} />,
  },
  "rovaniemi-santa-claus-village-2026": {
    Body: RovaniemiSantaClausVillage2026,
    Hero: (props) => <Photo photo={PHOTOS.rovaniemiCabinLights} {...props} />,
  },
  "amsterdam-light-festival-2026": {
    Body: AmsterdamLightFestival2026,
    Hero: (props) => <Photo photo={PHOTOS.amsterdamZuiderkerk} {...props} />,
  },
  "tallinn-christmas-market-2026": {
    Body: TallinnChristmasMarket2026,
    Hero: (props) => <Photo photo={PHOTOS.tallinnAerialNight} {...props} />,
  },
  "brussels-winter-wonders-2026": {
    Body: BrusselsWinterWonders2026,
    Hero: (props) => <Photo photo={PHOTOS.brusselsMontDesArts} {...props} />,
  },
  "nuremberg-christkindlesmarkt-2026": {
    Body: NurembergChristkindlesmarkt2026,
    Hero: (props) => <Photo photo={PHOTOS.nurembergNight} {...props} />,
  },
  "dubai-shopping-festival-2026-27": {
    Body: DubaiShoppingFestival2026,
    Hero: (props) => <Photo photo={PHOTOS.dubaiFireworks} {...props} />,
  },
  "edinburgh-christmas-hogmanay-2026": {
    Body: EdinburghChristmasHogmanay2026,
    Hero: (props) => <Photo photo={PHOTOS.edinburghNight} {...props} />,
  },
  "dolomites-ski-season-2026-world-cup": {
    Body: DolomitesSkiSeason2026,
    Hero: (props) => <Photo photo={PHOTOS.dolomitesRoccaPietore} {...props} />,
  },
  "tenerife-winter-sun-2026": {
    Body: TenerifeWinterSun2026,
    Hero: (props) => <Photo photo={PHOTOS.tenerifeCoast} {...props} />,
  },
  "budapest-christmas-markets-2026": {
    Body: BudapestChristmasMarkets2026,
    Hero: (props) => <Photo photo={PHOTOS.budapestBasilica} {...props} />,
  },
  "tromso-polar-night-northern-lights-2026": {
    Body: TromsoPolarNight2026,
    Hero: (props) => <Photo photo={PHOTOS.tromsoAurora} {...props} />,
  },
  "vienna-christmas-markets-2026": {
    Body: ViennaChristmasMarkets2026,
    Hero: (props) => <Photo photo={PHOTOS.viennaChristkindlmarkt} {...props} />,
  },
  "prague-christmas-markets-2026": {
    Body: PragueChristmasMarkets2026,
    Hero: (props) => <Photo photo={PHOTOS.prague} {...props} />,
  },
  "strasbourg-christmas-market-2026": {
    Body: StrasbourgChristmasMarket2026,
    Hero: (props) => <Photo photo={PHOTOS.strasbourg} {...props} />,
  },
  "cheap-weekend-trips-from-milan-winter": {
    Body: CheapWeekendTripsFromMilanWinter,
    Hero: (props) => <Photo photo={PHOTOS.milan} {...props} />,
  },
};
