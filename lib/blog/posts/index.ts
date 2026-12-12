import type { BlogPost } from "@/lib/blog/content";
import { daylightAndHikingSeason } from "./daylight-and-hiking-season";
import { dryDoesNotMeanHikeable } from "./dry-does-not-mean-hikeable";
import { mildHikingAroundTheYear } from "./mild-hiking-around-the-year";
import { rainfallTotalVersusWetDays } from "./rainfall-total-versus-wet-days";
import { shoulderSeasonHikingWorldwide } from "./shoulder-season-hiking-worldwide";
import { wideAndNarrowHikingSeasons } from "./wide-and-narrow-hiking-seasons";
import { temperatureRangeHiddenInAverage } from "./temperature-range-hidden-in-average";
import { mildAirFrequentModelledSnowDays } from "./mild-air-frequent-modelled-snow-days";
import { warmestDriestOrStrongestMonth } from "./warmest-driest-or-strongest-month";
import { sameTemperatureDifferentAir } from "./same-temperature-different-air";
import { two90sTwoDifferentHikingWorlds } from "./two-90s-two-different-hiking-worlds";
import { cappadociaBetweenSnowAndHeat } from "./cappadocia-between-snow-and-heat";
import { madeiraVsTenerifeWinterHikingWeather } from "./madeira-vs-tenerife-winter-hiking-weather";
import { bestTimeToHikeJapanByRoute } from "./best-time-to-hike-japan-by-route";
import { bestTimeToHikeDolomitesByMonth } from "./best-time-to-hike-dolomites-by-month";
import { bestTimeToTrekNepalAnnapurnaVsEverest } from "./best-time-to-trek-nepal-annapurna-vs-everest";
import { bestTimeToHikeYosemiteZionGrandCanyon } from "./best-time-to-hike-yosemite-zion-grand-canyon";
import { bestTimeToHikeNewZealandRoutes } from "./best-time-to-hike-new-zealand-routes";
import { bestTimeToHikeIcelandByRegion } from "./best-time-to-hike-iceland-by-region";
import { bestTimeToHikeUkRegions } from "./best-time-to-hike-uk-regions";
import { bestTimeToHikeBanffJasperYohoKananaskis } from "./best-time-to-hike-banff-jasper-yoho-kananaskis";
import { bestTimeToHikeGreeceCreteOlympusPindus } from "./best-time-to-hike-greece-crete-olympus-pindus";
import { bestTimeToHikeSouthAfricaCapeDrakensberg } from "./best-time-to-hike-south-africa-cape-drakensberg";
import { bestTimeToHikeMoroccoAtlasRifAntiAtlas } from "./best-time-to-hike-morocco-atlas-rif-anti-atlas";
import { bestTimeToHikeAustraliaRegions } from "./best-time-to-hike-australia-regions";
import { bestTimeToHikeSoutheastAsiaMountains } from "./best-time-to-hike-southeast-asia-mountains";
import { winterHikingSpainIslandsMainland } from "./winter-hiking-spain-islands-mainland";
import { salkantayVsAusangateTrekkingMonthsPeru } from "./salkantay-vs-ausangate-trekking-months-peru";
import { norwayHikingJuneJulySeptember } from "./norway-hiking-june-july-september";
import { patagoniaHikingDecemberJanuaryMarch } from "./patagonia-hiking-december-january-march";
import { cinqueTerreVsAmalfiCoastHikingSpringAutumn } from "./cinque-terre-vs-amalfi-coast-hiking-spring-autumn";
import { autumnHikingGermanyRainTemperatureDaylight } from "./autumn-hiking-germany-rain-temperature-daylight";
import { hikingPortugalGeresSerraDaEstrela } from "./hiking-portugal-geres-serra-da-estrela";
import { picosDeEuropaHikingBestMonthsRainfall } from "./picos-de-europa-hiking-best-months-rainfall";
import { costaRicaHikingArenalChirripo } from "./costa-rica-hiking-arenal-chirripo";
import { highTatrasHikingOctoberSnowDaylight } from "./high-tatras-hiking-october-snow-daylight";
import { gr20CorsicaJuneJulySeptember } from "./gr20-corsica-june-july-september";
import { mountRainierOlympicHikingSeasonSnow } from "./mount-rainier-olympic-hiking-season-snow";

export const BLOG_POSTS: readonly BlogPost[] = [
  dryDoesNotMeanHikeable,
  wideAndNarrowHikingSeasons,
  shoulderSeasonHikingWorldwide,
  daylightAndHikingSeason,
  rainfallTotalVersusWetDays,
  mildHikingAroundTheYear,
  temperatureRangeHiddenInAverage,
  mildAirFrequentModelledSnowDays,
  warmestDriestOrStrongestMonth,
  sameTemperatureDifferentAir,
  two90sTwoDifferentHikingWorlds,
  cappadociaBetweenSnowAndHeat,
  madeiraVsTenerifeWinterHikingWeather,
  bestTimeToHikeJapanByRoute,
  bestTimeToHikeDolomitesByMonth,
  bestTimeToTrekNepalAnnapurnaVsEverest,
  bestTimeToHikeYosemiteZionGrandCanyon,
  bestTimeToHikeNewZealandRoutes,
  bestTimeToHikeIcelandByRegion,
  bestTimeToHikeUkRegions,
  bestTimeToHikeBanffJasperYohoKananaskis,
  bestTimeToHikeGreeceCreteOlympusPindus,
  bestTimeToHikeSouthAfricaCapeDrakensberg,
  bestTimeToHikeMoroccoAtlasRifAntiAtlas,
  bestTimeToHikeAustraliaRegions,
  bestTimeToHikeSoutheastAsiaMountains,
  winterHikingSpainIslandsMainland,
  salkantayVsAusangateTrekkingMonthsPeru,
  norwayHikingJuneJulySeptember,
  patagoniaHikingDecemberJanuaryMarch,
  cinqueTerreVsAmalfiCoastHikingSpringAutumn,
  autumnHikingGermanyRainTemperatureDaylight,
  hikingPortugalGeresSerraDaEstrela,
  picosDeEuropaHikingBestMonthsRainfall,
  costaRicaHikingArenalChirripo,
  highTatrasHikingOctoberSnowDaylight,
  gr20CorsicaJuneJulySeptember,
  mountRainierOlympicHikingSeasonSnow,
];
