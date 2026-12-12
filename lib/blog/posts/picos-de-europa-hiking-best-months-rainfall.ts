import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-06";
const sources = [
  "public/data/hiking/destinations/es/picos-de-europa.json",
  "data-config/blog/batch-14-evidence.json",
];

export const picosDeEuropaHikingBestMonthsRainfall: BlogPost = {
  slug: "picos-de-europa-hiking-best-months-rainfall",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "picos-de-europa",
  evidence: [
    evidence("picos-rain-season", "All twelve monthly wet-day shares and precipitation totals, with July–September temperature and daylight comparisons.", sources, checkedAt),
    evidence("picos-snow-calendar", "Published eligibility, snow-day frequencies and the selected 1,421.5-metre model cell; winter is not a low-rain recommendation.", sources, checkedAt),
    evidence("picos-definitions", "Full-local-day precipitation and snow definitions, daytime temperature sampling and astronomical daylight.", ["data-config/methodology/climate-aggregation-v1.json", "data-config/methodology/recommendation-eligibility-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "Picos de Europa hiking: best months and rainfall",
      description: "July, August or September in the Picos de Europa? Our 1991–2025 data compare frequent rain, daytime temperatures, snow and shorter autumn days.",
      heroAlt: "Limestone cliffs and green slopes at Fuente Dé in the Picos de Europa",
      category: "seasonal",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "The Picos de Europa do not offer a low-rain summer in our selected mountain record. July is the summer month with the fewest wet days, yet 52.63 percent of complete local days reach at least one millimetre of precipitation. August and September remain above half. That is the useful starting point for planning: July to September are the site's three best months for this area, but the recommendation combines several climate measures rather than promising dry walking. The distinction is especially important if you are comparing northern Spain with a dry-summer destination elsewhere. Our 1991–2025 data support a choice between warmer long days and a cooler September, while retaining rain as a consideration throughout. They do not predict the weather of your particular week." },
        { type: "metricCallout", label: "Lowest summer wet-day frequency", value: "52.63%", detail: "July at the selected 1,421.5-metre area. A wet day is a complete local day with at least 1 mm of precipitation; it need not mean rain throughout the walking day.", evidenceKey: "picos-rain-season" },
        { type: "heading", level: 2, text: "July, August and September answer different planning priorities" },
        { type: "paragraph", text: "July has a 15.8 °C hiking-hour mean and 15.0 hours of astronomical daylight. August is only slightly warmer at 16.1 °C, with 13.9 hours of daylight; September falls to 13.6 °C and 12.5 hours. Such small differences between July and August should not be treated as proof that one specific holiday week will be warmer. The more useful contrast is the colder and shorter September day. The temperature figures sample local 08:00–18:00 hours that fall within daylight, rather than averaging the night into the result. July's 10th-to-90th percentile temperature range is 10.7–20.9 °C; September's is 8.5–19.0 °C. Those are distributions of sampled daytime temperatures, not overnight lows, daily maxima or a forecast interval for your visit. They make the limits of a single mild monthly mean easier to understand." },
        { type: "comparisonTable", caption: "The three best-listed months at the same representative point", columns: ["Month", "Hiking-hour mean", "Wet days", "Monthly precipitation", "Daylight"], rows: [
          { label: "July", values: ["15.8 °C", "52.63%", "101.1 mm", "15.0 h"] },
          { label: "August", values: ["16.1 °C", "54.56%", "108.4 mm", "13.9 h"] },
          { label: "September", values: ["13.6 °C", "53.24%", "114.0 mm", "12.5 h"] },
        ], evidenceKey: "picos-rain-season" },
        { type: "heading", level: 2, text: "What a fifty-percent wet-day share can and cannot tell you" },
        { type: "paragraph", text: "These percentages count days, not rainy hours. They cannot tell you whether precipitation fell before departure, in a brief afternoon shower or over a prolonged period. Nor does a day below the one-millimetre threshold guarantee dry surfaces or exclude a light shower. July's lower monthly total, 101.1 millimetres against September's 114.0, provides another useful comparison, but still does not reveal the sequence of wet days. Multiplying the percentage by the length of a trip would not produce a reliable itinerary forecast: the historical day frequency does not describe the dependence between consecutive days. For a fixed travel date, the practical value is setting expectations and comparing destinations, followed by a current local mountain forecast. Rain contributes to our comfort score but does not independently veto a month; a best-month label can therefore coexist with frequent modelled precipitation." },
        { type: "pullQuote", text: "The summer shortlist is a compromise between climate measures. It is not a dry-weather promise." },
        { type: "heading", level: 2, text: "Spring and October change more than the rain total" },
        { type: "monthStrip", caption: "Read the transitions around the summer shortlist", months: [
          { month: 5, label: "May", note: "10.1 °C, 61.75% wet days and a 9.31% modelled snow-day share.", href: links.destinationMonth("en", "picos-de-europa", 5) },
          { month: 6, label: "June", note: "13.8 °C and 15.3 hours of daylight, with 57.24% wet days.", href: links.destinationMonth("en", "picos-de-europa", 6) },
          { month: 10, label: "October", note: "10.8 °C and 11.0 hours of daylight, with 53.36% wet days and 4.70% snow days.", href: links.destinationMonth("en", "picos-de-europa", 10) },
        ], evidenceKey: "picos-snow-calendar" },
        { type: "paragraph", text: "May has the highest wet-day frequency of the twelve monthly records, while November has the highest precipitation total at 150.9 millimetres. Those are different definitions of wettest. October has fewer wet days than June and almost the same precipitation total, 132.3 versus 132.5 millimetres, but a lower hiking-hour mean and 4.3 fewer daylight hours. Its return of a modelled snow signal also deserves attention. The published climate gate allows April through November at this point, a wider window than the three best-listed months. That distinction leaves room for individual preferences without suggesting that a colder month is equivalent to summer. Neither the eligible calendar nor the shortlist establishes opening dates, snow-free paths or the suitability of a particular high route." },
        { type: "heading", level: 2, text: "Choosing the lowest annual precipitation frequency would point you the wrong way" },
        { type: "paragraph", text: "February has the lowest annual wet-day share, 49.29 percent, slightly below July's. December is also below half at 49.59 percent. Yet both months fail the project's recommendation gate. February's hiking-hour mean is 3.6 °C and its modelled snow-day frequency reaches 68.02 percent; December averages 4.1 °C with 63.69 percent snow days. A modelled snow day means that at least one sample in the complete local day reaches ten percent snow cover or two centimetres of physical snow depth. It does not measure the proportion of a route covered by snow. Conversely, the published July–September frequencies round to zero at this particular area, which cannot establish snow-free conditions on every higher route. Select a month using the combination of temperatures, precipitation, daylight and relevant snow information, then investigate the actual itinerary separately." },
        { type: "caveat", text: "Total precipitation includes rain and the water equivalent of snow. The record is a project-defined 35-year average for 1991–2025 for one small area in the ERA5-Land climate model: 43.200001, −4.899994, elevation used in the climate model 1,421.5 m. It does not average every valley and summit, and the wider dataset remains provisional. Daylight is astronomical duration, not sunshine or safe walking time. Area-wide wind is excluded from scoring and cannot characterise ridge gusts. The Fuente Dé photograph illustrates the region, not the sampled area or conditions in a named month." },
        { type: "destinationLinks", heading: "Check the months that fit your itinerary", links: [
          { label: "Picos de Europa", href: links.destination("en", "picos-de-europa"), detail: "Read the annual calendar, selected area and local information links." },
          { label: "Picos de Europa in July", href: links.destinationMonth("en", "picos-de-europa", 7), detail: "Compare the long-day summer record." },
          { label: "Picos de Europa in September", href: links.destinationMonth("en", "picos-de-europa", 9), detail: "Inspect the cooler and shorter September day." },
          { label: "Methodology", href: links.methodology("en"), detail: "Distinguish day frequencies, rainfall totals and temperature samples." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Compare this rainfall profile with other destinations in your travel month." },
        ] },
      ],
    },
    de: {
      title: "Picos de Europa: beste Wanderzeit und Regen im Vergleich",
      description: "Juli, August oder September in den Picos de Europa? Unsere Daten von 1991–2025 vergleichen häufigen Regen, Tagestemperaturen, Schnee und Tageslicht.",
      heroAlt: "Kalksteinwände und grüne Hänge bei Fuente Dé in den Picos de Europa",
      category: "seasonal",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Die Picos de Europa bieten in unserem ausgewählten Gebirgsdatensatz keinen regenarmen Sommer. Juli besitzt unter den Sommermonaten die wenigsten nassen Tage, trotzdem erreichen 52,63 Prozent der vollständigen lokalen Tage mindestens einen Millimeter Niederschlag. August und September liegen ebenfalls oberhalb der Hälfte. Für die Planung ist das ein wichtiger Ausgangspunkt: Juli bis September sind die drei stärksten Monate dieser Fläche auf unserer Website. Die Auswahl kombiniert aber mehrere Klimakennzahlen und verspricht keine trockenen Wanderungen. Das ist besonders relevant, wenn Nordspanien mit einem Ziel verglichen wird, dessen Sommer tatsächlich trocken ausfallen. Unsere Aufzeichnungen von 1991 bis 2025 helfen bei der Wahl zwischen wärmeren langen Tagen und einem kühleren September. Regen bleibt dabei ein Thema. Das Wetter Ihrer konkreten Urlaubswoche sagen die Daten nicht voraus." },
        { type: "metricCallout", label: "Niedrigste sommerliche Häufigkeit nasser Tage", value: "52,63%", detail: "Juli in der ausgewählten Fläche auf 1.421,5 Metern. Ein nasser Tag ist ein voller lokaler Tag ab 1 mm Niederschlag; durchgängiger Regen während der Wanderung folgt daraus nicht.", evidenceKey: "picos-rain-season" },
        { type: "heading", level: 2, text: "Juli, August und September passen zu unterschiedlichen Prioritäten" },
        { type: "paragraph", text: "Juli besitzt ein Mittel von 15,8 °C während der Wanderstunden und 15,0 Stunden astronomisches Tageslicht. August ist mit 16,1 °C nur geringfügig wärmer und bietet 13,9 Stunden Tageslicht; September fällt auf 13,6 °C und 12,5 Stunden. Kleine Unterschiede zwischen Juli und August beweisen nicht, dass eine bestimmte Urlaubswoche wärmer ausfällt. Aussagekräftiger für die Vorauswahl ist der kühlere und kürzere Septembertag. Die Temperaturen berücksichtigen lokale Stunden von 08 bis 18 Uhr, soweit sie ins Tageslicht fallen; die Nacht wird nicht in dieses Mittel eingerechnet. Zwischen dem 10. und 90. Temperaturperzentil reicht Juli von 10,7 bis 20,9 °C, September von 8,5 bis 19,0 °C. Diese Verteilungen beschreiben Tagesproben, keine nächtlichen Tiefstwerte, Tagesmaxima oder Vorhersageintervalle für Ihre Reise. Sie verdeutlichen, warum ein einzelner milder Monatsmittelwert nicht die ganze Planung tragen sollte." },
        { type: "comparisonTable", caption: "Die drei stärksten Monate am selben repräsentativen Punkt", columns: ["Monat", "Mittel im Wanderfenster", "Nasse Tage", "Monatsniederschlag", "Tageslicht"], rows: [
          { label: "Juli", values: ["15,8 °C", "52,63%", "101,1 mm", "15,0 h"] },
          { label: "August", values: ["16,1 °C", "54,56%", "108,4 mm", "13,9 h"] },
          { label: "September", values: ["13,6 °C", "53,24%", "114,0 mm", "12,5 h"] },
        ], evidenceKey: "picos-rain-season" },
        { type: "heading", level: 2, text: "Was ein Anteil von ungefähr fünfzig Prozent wirklich aussagt" },
        { type: "paragraph", text: "Gezählt werden Tage, keine Regenstunden. Die Prozente unterscheiden nicht zwischen Niederschlag vor dem Aufbruch, einem kurzen Nachmittagsschauer oder einer längeren Regenphase. Ein Tag unterhalb der Millimeterschwelle garantiert außerdem weder trockene Oberflächen noch das Ausbleiben leichter Schauer. Die geringere Julisumme von 101,1 Millimetern gegenüber 114,0 im September ergänzt den Vergleich, zeigt aber ebenfalls keine Abfolge nasser Tage. Die Häufigkeit mit der Reisedauer zu multiplizieren ergibt keine belastbare Vorhersage für den Reiseablauf: Der historische Tagesanteil beschreibt die Abhängigkeit aufeinanderfolgender Tage nicht. Bei einem festen Reisetermin liegt der Nutzen darin, Erwartungen einzuordnen und andere Ziele zu vergleichen. Danach folgt eine aktuelle örtliche Bergwettervorhersage. Regen beeinflusst unseren Komfortwert, schließt einen Monat für sich allein aber nicht aus. Deshalb kann ein Monat gleichzeitig zur besten Auswahl gehören und häufig modellierten Niederschlag besitzen." },
        { type: "pullQuote", text: "Die Sommerauswahl ist ein Kompromiss zwischen Klimakennzahlen. Sie ist kein Versprechen trockenen Wetters." },
        { type: "heading", level: 2, text: "Frühjahr und Oktober verändern mehr als nur die Regensumme" },
        { type: "monthStrip", caption: "Die Übergänge vor und nach der Sommerauswahl", months: [
          { month: 5, label: "Mai", note: "10,1 °C, 61,75% nasse Tage und ein modellierter Schneetageanteil von 9,31%.", href: links.destinationMonth("de", "picos-de-europa", 5) },
          { month: 6, label: "Juni", note: "13,8 °C und 15,3 Stunden Tageslicht bei 57,24% nassen Tagen.", href: links.destinationMonth("de", "picos-de-europa", 6) },
          { month: 10, label: "Oktober", note: "10,8 °C und 11,0 Stunden Tageslicht bei 53,36% nassen Tagen und 4,70% Schneetagen.", href: links.destinationMonth("de", "picos-de-europa", 10) },
        ], evidenceKey: "picos-snow-calendar" },
        { type: "paragraph", text: "Mai besitzt die höchste Häufigkeit nasser Tage unter den zwölf Monatswerten. Die höchste Niederschlagssumme liegt dagegen im November bei 150,9 Millimetern. Das sind unterschiedliche Bedeutungen von besonders nass. Oktober hat weniger nasse Tage als Juni und fast dieselbe Niederschlagssumme, 132,3 gegenüber 132,5 Millimetern. Gleichzeitig sinkt die mittlere Temperatur im Wanderfenster, und die Tagesdauer ist um 4,3 Stunden kürzer. Hinzu kommt ein wiederkehrendes modelliertes Schneesignal. Das veröffentlichte Klimakriterium lässt an diesem Punkt April bis November zu, also ein breiteres Fenster als die drei stärksten Monate. Dadurch können persönliche Vorlieben berücksichtigt werden, ohne einen kälteren Monat mit dem Sommer gleichzusetzen. Weder der zulässige Kalender noch die engere Auswahl belegen Öffnungstermine, schneefreie Wege oder passende Verhältnisse auf einer bestimmten Höhenroute." },
        { type: "heading", level: 2, text: "Die kleinste jährliche Niederschlagshäufigkeit führt zur falschen Monatswahl" },
        { type: "paragraph", text: "Februar besitzt mit 49,29 Prozent den niedrigsten jährlichen Anteil nasser Tage, knapp unter Juli. Dezember liegt mit 49,59 Prozent ebenfalls unter der Hälfte. Beide Monate scheitern jedoch am Empfehlungskriterium des Projekts. Im Februar beträgt die mittlere Temperatur während der Wanderstunden 3,6 °C, während die Schneetagehäufigkeit 68,02 Prozent erreicht. Dezember kommt auf 4,1 °C und 63,69 Prozent Schneetage. Ein modellierter Schneetag liegt vor, sobald mindestens eine Probe im vollständigen lokalen Tag zehn Prozent Schneebedeckung oder zwei Zentimeter physische Schneehöhe erreicht. Das beschreibt keinen verschneiten Routenanteil. Umgekehrt runden sich die veröffentlichten Schneehäufigkeiten von Juli bis September in dieser Fläche auf null. Daraus folgt keine Schneefreiheit auf sämtlichen höher gelegenen Wegen. Wählen Sie den Monat anhand des Zusammenspiels von Temperatur, Niederschlag, Tageslicht und relevanten Schneeinformationen. Die konkrete Tour muss anschließend gesondert geprüft werden." },
        { type: "caveat", text: "Der Gesamtniederschlag enthält Regen und das Wasseräquivalent von Schnee. Der Datensatz bildet unseren eigenen 35-Jahres-Mittelwert für 1991–2025 in einer ausgewählten Fläche im Klimamodell ERA5-Land ab: 43,200001 und −4,899994, Höhe im Klimamodell 1.421,5 Meter. Er mittelt nicht sämtliche Täler und Gipfel; der Gesamtdatensatz bleibt vorläufig. Tageslicht ist astronomische Tagesdauer, weder Sonnenschein noch sichere Gehzeit. Großräumiger Wind aus dem Klimamodell ist aus der Bewertung ausgeschlossen und kann keine Gratböen beschreiben. Das Foto von Fuente Dé illustriert die Region, nicht die Fläche im Klimamodell oder Verhältnisse eines genannten Monats." },
        { type: "destinationLinks", heading: "Die passenden Monate genauer prüfen", links: [
          { label: "Picos de Europa", href: links.destination("de", "picos-de-europa"), detail: "Jahreskalender, ausgewählte Fläche und örtliche Informationsquellen ansehen." },
          { label: "Picos de Europa im Juli", href: links.destinationMonth("de", "picos-de-europa", 7), detail: "Den Sommermonat mit langen Tagen genauer vergleichen." },
          { label: "Picos de Europa im September", href: links.destinationMonth("de", "picos-de-europa", 9), detail: "Den kühleren und kürzeren Septembertag einordnen." },
          { label: "Methodik", href: links.methodology("de"), detail: "Tageshäufigkeiten, Regensummen und Temperaturproben unterscheiden." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Das Regenprofil im Wunschmonat mit anderen Wanderzielen vergleichen." },
        ] },
      ],
    },
  },
};
