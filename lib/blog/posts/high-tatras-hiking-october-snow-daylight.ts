import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-06";
const sources = [
  "public/data/hiking/destinations/sk/high-tatras.json",
  "public/data/hiking/destinations/sk/low-tatras.json",
  "data-config/blog/batch-15-evidence.json",
];

export const highTatrasHikingOctoberSnowDaylight: BlogPost = {
  slug: "high-tatras-hiking-october-snow-daylight",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "high-tatras",
  evidence: [
    evidence("tatras-october", "The High Tatras October wet-day minimum and the simultaneous changes in daytime temperature, snow and daylight from September.", sources, checkedAt),
    evidence("tatras-comparison", "July–October comparisons, the lower Low Tatras model cell, all-month extrema and differing November eligibility.", sources, checkedAt),
    evidence("tatras-definitions", "Full-day precipitation and snow thresholds, daytime temperature sampling, representative-cell scope and eligibility rules.", ["data-config/methodology/climate-aggregation-v1.json", "data-config/methodology/recommendation-eligibility-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "High Tatras hiking in October: rain, snow and daylight",
      description: "October has the fewest wet days in our High Tatras record. Compare that benefit with colder daytime temperatures, more modelled snow and shorter days.",
      heroAlt: "Chata pod Rysmi hut with snow-covered ground and rocky slopes in the High Tatras",
      category: "seasonal",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "October is the month with the fewest wet days in our High Tatras record, but it is not one of the site's three best hiking months. That apparent mismatch is the central planning question. At the selected 1,441.4-metre area, the wet-day share falls from September's 45.81 to 38.71 percent. At the same time, the hiking-hour mean drops from 10.5 to 6.0 °C, daylight shrinks by 1.8 hours and the modelled snow-day frequency rises from 0.57 to 20.37 percent. October can therefore appeal for one climate measure while becoming less comfortable on several others. Our 1991–2025 data help explain that trade-off; they cannot establish whether your intended mountain path is open or in suitable condition." },
        { type: "comparisonTable", caption: "The move from September to October at the same High Tatras area", columns: ["Month", "Hiking-hour mean", "Wet days", "Modelled snow days", "Daylight"], rows: [
          { label: "September", values: ["10.5 °C", "45.81%", "0.57%", "12.6 h"] },
          { label: "October", values: ["6.0 °C", "38.71%", "20.37%", "10.8 h"] },
        ], evidenceKey: "tatras-october" },
        { type: "heading", level: 2, text: "First decide what the lower wet-day share is worth to you" },
        { type: "paragraph", text: "October improves both published precipitation measures against September: the monthly total falls from 88.9 to 68.9 millimetres as the wet-day share declines. It is still not the month with the smallest total. December's 53.6 millimetres is lower, but that month fails the model recommendation gate and has a 95.85 percent snow-day frequency. Counting wet days and accumulating precipitation answer different questions; neither alone selects a hiking season. Wet days cover complete local days with at least one millimetre of precipitation. They do not measure rainy walking hours, demonstrate dry ground below that threshold or identify the timing of a shower. October's historical advantage is consequently useful for comparing expectations, rather than predicting how many dry days a future holiday will contain. Even a lower average frequency leaves a substantial wet-weather signal." },
        { type: "heading", level: 2, text: "Then look below the six-degree average" },
        { type: "metricCallout", label: "October daytime temperature distribution", value: "−0.3–12.4 °C", detail: "The 10th-to-90th percentile range of sampled hiking-hour temperatures at the High Tatras area. These are daytime samples, not overnight lows or a forecast range for a trip.", evidenceKey: "tatras-october" },
        { type: "paragraph", text: "The near-freezing lower percentile matters because the 6.0 °C mean can make the month sound uniformly cool rather than variable. September's corresponding range is 4.8–16.0 °C, while August's is 9.8–20.0 °C. A monthly mean does not tell you how many particular dates will reach a temperature threshold, and the percentile range is not a probability of ice on a trail. Temperatures are sampled in the daylight-limited local 08:00–18:00 window, so they also say nothing about the night's minimum. Interpret the colder daytime distribution together with the route's actual elevation and a current mountain forecast. Do not turn the area's temperature into a claim about a summit, a hut or a path higher up the mountain." },
        { type: "pullQuote", text: "October's lower precipitation frequency buys neither September's warmth nor its longer days." },
        { type: "heading", level: 2, text: "A snow-day percentage is not a map of the route" },
        { type: "paragraph", text: "A modelled snow day is counted when any sample during a complete local day reaches ten percent snow cover or two centimetres of physical snow depth. October's 20.37 percent does not mean that one fifth of every route is snow-covered, nor that your trip has that exact chance of a snow-related problem. The record describes one area. It cannot resolve which slope, pass or section of your itinerary holds snow, and it does not measure trail ice. The site's climate screen allows October at this point, whereas November is withheld as the snow-day share rises to 57.33 percent and the daytime mean falls to 1.0 °C. That boundary is a project rule for recommendations, not an official opening calendar. Current access rules, local trail reports and weather need a separate check in either month." },
        { type: "timeline", caption: "The changing daylight budget from summer into autumn", points: [
          { label: "July", value: "15.8 hours", detail: "14.9 °C hiking-hour mean; one of the three best-listed months." },
          { label: "September", value: "12.6 hours", detail: "10.5 °C mean; still in the best-month shortlist." },
          { label: "October", value: "10.8 hours", detail: "6.0 °C mean; eligible in this area, but outside that shortlist." },
        ], evidenceKey: "tatras-comparison" },
        { type: "paragraph", text: "The five-hour daylight reduction between July and October is substantial, but astronomical daylight is not a supply of five interchangeable walking hours. It does not account for terrain shade, cloud, the time needed to reach a trail or how quickly a particular person moves. Its value here is showing why the autumn plan should be assessed on its own rather than copied from a summer itinerary. July, August and September are the High Tatras area's best-listed months. All three are warmer than October, though July has a much larger wet-day frequency of 60.74 percent. A traveller choosing between summer and autumn is therefore balancing several climate preferences, not finding a single month that improves every measure." },
        { type: "heading", level: 2, text: "The Low Tatras comparison needs its own elevation context" },
        { type: "paragraph", text: "Our Low Tatras area sits lower, at 1,066.3 metres. October there averages 7.5 °C during hiking hours, with 38.43 percent wet days and a 10.97 percent modelled snow-day share. Its daytime percentile range is 1.8–13.5 °C. The precipitation frequency is close to the High Tatras point, while the temperature and snow figures differ. These remain different locations, not a way to calculate a guaranteed altitude correction for an individual route. Nor does switching regions remove the need to check high paths and current access conditions. Use each destination's month page to identify the trade-off at the actual sampled point, then compare that point with the elevations and terrain of the walk you intend to undertake." },
        { type: "caveat", text: "Total precipitation includes rain and the water equivalent of snow; wet days are not a count of rain showers alone. The project-defined historical average covers 1991–2025; the wider dataset remains provisional. The selected High Tatras area is at 49.200001, 20.1, and the Low Tatras area at 48.900002, 19.6. Neither is a mountain-range average. Area-wide wind is excluded from scoring and cannot describe exposed ridges or gusts. The snowy Chata pod Rysmi photograph illustrates the region and is not evidence of October conditions, the area's elevation or current hut access." },
        { type: "destinationLinks", heading: "Check the autumn record alongside the summer alternatives", links: [
          { label: "High Tatras in October", href: links.destinationMonth("en", "high-tatras", 10), detail: "Inspect the colder daytime range and rising snow signal." },
          { label: "High Tatras in September", href: links.destinationMonth("en", "high-tatras", 9), detail: "Compare the final month in the best-month shortlist." },
          { label: "Low Tatras", href: links.destination("en", "low-tatras"), detail: "Read the lower area's annual record without treating it as a route guarantee." },
          { label: "Methodology", href: links.methodology("en"), detail: "Understand snow days, local-day precipitation and recommendation eligibility." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Compare October with other destinations using your preferred conditions." },
        ] },
      ],
    },
    de: {
      title: "Hohe Tatra im Oktober: Regen, Schnee und Tageslicht",
      description: "Oktober hat in unserem Datensatz der Hohen Tatra die wenigsten nassen Tage. Was kältere Tageswerte, mehr modellierter Schnee und kürzere Tage bedeuten.",
      heroAlt: "Die Berghütte Chata pod Rysmi mit Schnee am Boden und felsigen Hängen in der Hohen Tatra",
      category: "seasonal",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Oktober ist in unserem Datensatz der Hohen Tatra der Monat mit den wenigsten nassen Tagen. Trotzdem gehört er nicht zu den drei stärksten Wandermonaten auf unserer Website. Genau dieser scheinbare Widerspruch ist für die Planung interessant. An der ausgewählten Fläche im Klimamodell auf 1.441,4 Metern sinkt der Anteil nasser Tage von 45,81 Prozent im September auf 38,71 Prozent. Gleichzeitig fällt das Mittel im Wanderfenster von 10,5 auf 6,0 °C, die Tagesdauer schrumpft um 1,8 Stunden und die modellierte Schneetagehäufigkeit steigt von 0,57 auf 20,37 Prozent. Oktober kann bei einer Klimakennzahl also attraktiver werden, während mehrere andere ungünstiger ausfallen. Unsere Daten von 1991 bis 2025 erklären diesen Kompromiss. Ob ein bestimmter Bergweg offen ist und passende Verhältnisse besitzt, lässt sich daraus nicht ableiten." },
        { type: "comparisonTable", caption: "Von September zu Oktober an derselben Fläche der Hohen Tatra", columns: ["Monat", "Mittel im Wanderfenster", "Nasse Tage", "Modellierte Schneetage", "Tageslicht"], rows: [
          { label: "September", values: ["10,5 °C", "45,81%", "0,57%", "12,6 h"] },
          { label: "Oktober", values: ["6,0 °C", "38,71%", "20,37%", "10,8 h"] },
        ], evidenceKey: "tatras-october" },
        { type: "heading", level: 2, text: "Zuerst klären, wie wichtig der geringere Anteil nasser Tage ist" },
        { type: "paragraph", text: "Oktober verbessert gegenüber September beide veröffentlichten Niederschlagskennzahlen: Mit der Häufigkeit nasser Tage sinkt die Monatssumme von 88,9 auf 68,9 Millimeter. Das ist trotzdem nicht die kleinste jährliche Summe. Dezember liegt mit 53,6 Millimetern darunter, scheitert aber am Empfehlungskriterium und besitzt einen Schneetageanteil von 95,85 Prozent. Nasse Tage zu zählen und Niederschlag aufzusummieren beantwortet unterschiedliche Fragen. Keine der Kennzahlen legt allein eine Wandersaison fest. Als nass zählen vollständige lokale Tage mit mindestens einem Millimeter Niederschlag. Das misst keine regnerischen Wanderstunden, belegt unterhalb der Schwelle keinen trockenen Boden und verrät keine Schauerzeitpunkte. Der historische Oktobervorteil hilft deshalb beim Vergleich von Erwartungen. Wie viele trockene Tage ein künftiger Urlaub besitzt, sagt er nicht voraus. Auch eine geringere durchschnittliche Häufigkeit bleibt ein deutliches Niederschlagssignal." },
        { type: "heading", level: 2, text: "Danach hinter den Durchschnitt von sechs Grad schauen" },
        { type: "metricCallout", label: "Temperaturverteilung der Oktober-Tagesproben", value: "−0,3–12,4 °C", detail: "Spanne zwischen dem 10. und 90. Perzentil der erfassten Temperaturen im Wanderfenster. Gemeint sind Tagesproben, keine nächtlichen Tiefstwerte oder Vorhersagegrenzen für eine Reise.", evidenceKey: "tatras-october" },
        { type: "paragraph", text: "Das untere Perzentil nahe dem Gefrierpunkt ist relevant, weil das Mittel von 6,0 °C den Monat gleichmäßig kühl erscheinen lassen kann. Die entsprechende Spanne liegt im September bei 4,8 bis 16,0 °C und im August bei 9,8 bis 20,0 °C. Ein Monatsmittel verrät nicht, an welchen Reisetagen eine bestimmte Temperaturschwelle erreicht wird. Ebenso ist die Perzentilspanne keine Wahrscheinlichkeit für Eis auf einem Weg. Berücksichtigt werden lokale Stunden von 08 bis 18 Uhr, soweit sie ins Tageslicht fallen; die nächtliche Tiefsttemperatur wird damit ebenfalls nicht beschrieben. Ordnen Sie die kältere Tagesverteilung zusammen mit der tatsächlichen Routenhöhe und einer aktuellen Bergwettervorhersage ein. Aus der Temperatur dieser Fläche im Klimamodell folgt keine Aussage über einen Gipfel, eine Berghütte oder einen höher gelegenen Wegabschnitt." },
        { type: "pullQuote", text: "Oktobers geringere Niederschlagshäufigkeit bringt weder die Septemberwärme noch dessen längere Tage mit." },
        { type: "heading", level: 2, text: "Ein Schneetageanteil ist keine Karte der Wanderroute" },
        { type: "paragraph", text: "Ein modellierter Schneetag wird gezählt, sobald irgendeine Probe im vollständigen lokalen Tag zehn Prozent Schneebedeckung oder zwei Zentimeter physische Schneehöhe erreicht. Oktobers 20,37 Prozent bedeuten weder, dass ein Fünftel jeder Route verschneit ist, noch eine genau entsprechende Wahrscheinlichkeit für ein Schneeproblem während Ihrer Reise. Beschrieben wird eine einzelne Fläche im Klimamodell. Sie kann nicht auflösen, an welchem Hang, Pass oder Tourenabschnitt Schnee liegt, und misst auch kein Wegeis. Das Klimakriterium der Website lässt Oktober an diesem Punkt zu. November wird dagegen zurückgehalten, wenn der Schneetageanteil auf 57,33 Prozent steigt und das Tagesmittel auf 1,0 °C fällt. Diese Grenze ist eine Projekteinstellung für Empfehlungen und kein offizieller Öffnungskalender. Aktuelle Zugangsregeln, örtliche Wegemeldungen und Wetter müssen in beiden Monaten gesondert geprüft werden." },
        { type: "timeline", caption: "Die Veränderung der Tagesdauer vom Sommer zum Herbst", points: [
          { label: "Juli", value: "15,8 Stunden", detail: "14,9 °C im Wanderfenster; einer der drei stärksten Monate." },
          { label: "September", value: "12,6 Stunden", detail: "10,5 °C Mittel; weiterhin in der Auswahl der stärksten Monate." },
          { label: "Oktober", value: "10,8 Stunden", detail: "6,0 °C Mittel; in dieser Fläche zulässig, aber außerhalb jener Auswahl." },
        ], evidenceKey: "tatras-comparison" },
        { type: "paragraph", text: "Die Tagesdauer verkürzt sich zwischen Juli und Oktober um fünf Stunden. Astronomisches Tageslicht ist jedoch kein Vorrat beliebig austauschbarer Wanderstunden. Geländeabschattung, Wolken, die Anfahrt zum Weg und das individuelle Gehtempo sind darin nicht berücksichtigt. Die Kennzahl zeigt hier, weshalb ein Herbstplan eigenständig geprüft werden sollte, statt eine Sommertour unverändert zu übernehmen. Juli, August und September stehen für die Fläche bei der Hohen Tatra in der Liste der stärksten Monate. Alle drei sind wärmer als Oktober, obwohl Juli mit 60,74 Prozent wesentlich häufiger nasse Tage besitzt. Wer zwischen Sommer und Herbst entscheidet, wägt also mehrere Klimavorlieben gegeneinander ab. Es gibt in diesem Vergleich keinen einzelnen Monat, der automatisch bei jeder Kennzahl besser abschneidet." },
        { type: "heading", level: 2, text: "Die Niedere Tatra benötigt einen eigenen Höhenbezug" },
        { type: "paragraph", text: "Unsere Fläche der Niederen Tatra liegt mit 1.066,3 Metern niedriger. Oktober erreicht dort im Wanderfenster 7,5 °C, bei 38,43 Prozent nassen Tagen und 10,97 Prozent modellierten Schneetagen. Die Temperaturspanne der Tagesproben reicht zwischen dem 10. und 90. Perzentil von 1,8 bis 13,5 °C. Die Niederschlagshäufigkeit ähnelt damit der Fläche der Hohen Tatra, Temperatur und Schnee unterscheiden sich dagegen. Es bleiben verschiedene Orte und keine Grundlage für eine garantierte Höhenkorrektur einer einzelnen Route. Auch der Regionswechsel ersetzt keine Prüfung höherer Wege und aktueller Zugangsbedingungen. Nutzen Sie die Monatsseiten, um den Klimakompromiss am tatsächlich ausgewählten Punkt zu erkennen. Vergleichen Sie diesen anschließend mit Höhenlage und Gelände der beabsichtigten Wanderung, bevor Sie aus einer regionalen Zahl eine konkrete Tourenentscheidung machen." },
        { type: "caveat", text: "Der Gesamtniederschlag enthält Regen und das Wasseräquivalent von Schnee; nasse Tage zählen deshalb nicht nur Regenschauer. Unser eigener historischer Mittelwert umfasst 1991–2025; der Gesamtdatensatz bleibt vorläufig. Die ausgewählte Fläche bei der Hohen Tatra liegt bei 49,200001 und 20,1, die Fläche bei der Niederen Tatra bei 48,900002 und 19,6. Keine davon ist ein Gebirgsmittel. Großräumiger Wind aus dem Klimamodell ist aus der Bewertung ausgeschlossen und beschreibt weder ausgesetzte Grate noch Böen. Das verschneite Foto der Chata pod Rysmi illustriert die Region. Es belegt keine Oktoberverhältnisse, keine Höhe der Fläche im Klimamodell und keinen aktuellen Hüttenzugang." },
        { type: "destinationLinks", heading: "Den Herbst zusammen mit den Sommeralternativen prüfen", links: [
          { label: "Hohe Tatra im Oktober", href: links.destinationMonth("de", "high-tatras", 10), detail: "Die kältere Tagesverteilung und das zunehmende Schneesignal ansehen." },
          { label: "Hohe Tatra im September", href: links.destinationMonth("de", "high-tatras", 9), detail: "Den letzten Monat der engeren Auswahl vergleichen." },
          { label: "Niedere Tatra", href: links.destination("de", "low-tatras"), detail: "Den Jahresverlauf der tieferen Fläche ohne Routengarantie nachlesen." },
          { label: "Methodik", href: links.methodology("de"), detail: "Schneetage, lokale Niederschlagstage und Empfehlungskriterien verstehen." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Oktober anhand bevorzugter Verhältnisse mit anderen Zielen vergleichen." },
        ] },
      ],
    },
  },
};
