import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-06";
const sources = [
  "public/data/hiking/destinations/cr/arenal.json",
  "public/data/hiking/destinations/cr/chirripo.json",
  "data-config/blog/batch-15-evidence.json",
];

export const costaRicaHikingArenalChirripo: BlogPost = {
  slug: "costa-rica-hiking-arenal-chirripo",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "arenal",
  evidence: [
    evidence("costa-rica-dry-months", "January–April daytime temperatures, wet-day frequencies, precipitation totals and hot days at the two public Costa Rica cells.", sources, checkedAt),
    evidence("costa-rica-wet-season", "All-month rainfall extrema, June–July comparisons, daylight range and published best-month/eligibility calendars.", sources, checkedAt),
    evidence("costa-rica-sampling", "Representative elevations, the 1991–2025 project average and the local daytime heat and full-day wet-day definitions.", ["data-config/methodology/climate-aggregation-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "Hiking in Costa Rica: Arenal or Chirripó?",
      description: "Our 1991–2025 data compare Arenal and Chirripó: January–March rain, contrasting daytime temperatures and why April changes the hiking decision.",
      heroAlt: "Arenal volcano rising above green countryside in Costa Rica",
      category: "planning",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Arenal and Chirripó share the same three best-listed months on our site: January, February and March. That is a useful starting window for a trip combining the two, but it hides very different daytime conditions. At the selected Arenal point, March is less frequently wet than January and February, while hotter daytime samples become more common. At Chirripó, February has the lowest wet-day share and precipitation total of the year, and the January-to-March temperature change is much smaller. Rather than treating Costa Rica's drier months as one interchangeable season, compare what improves at each stop and what you give up. Our public 1991–2025 records show that the month with the least rain in one area need not be the best fit for a traveller visiting both." },
        { type: "heading", level: 2, text: "The same month can mean two different daytime climates" },
        { type: "timeline", caption: "March at two selected points, not two summit forecasts", points: [
          { label: "Arenal · 532.9 m elevation used in the climate model", value: "25.4 °C hiking-hour mean", detail: "The 10th-to-90th percentile daytime range is 22.3–28.1 °C; 31.80% of days reach the project's heat threshold during sampled hiking hours." },
          { label: "Chirripó · 2,708.3 m elevation used in the climate model", value: "16.5 °C hiking-hour mean", detail: "The corresponding daytime range is 13.9–18.9 °C, with no hot days in the rounded public metric." },
        ], evidenceKey: "costa-rica-dry-months" },
        { type: "paragraph", text: "The March mean differs by 8.9 degrees. These are different model locations with different elevations, rather than a controlled experiment isolating the effect of height. In particular, the Chirripó record does not describe the summit or the whole ascent, and the Arenal record does not establish access to a volcanic route. Temperatures sample the daylight portion of the local 08:00–18:00 window. Their percentiles describe the distribution of those sampled hours, not overnight lows or daily maximum temperatures. A mean in the mid-twenties at one stop and the mid-teens at the other therefore calls for separate expectations, even when both stops have the same preferred travel season. Do not copy one destination's temperature headline onto the other part of the itinerary." },
        { type: "comparisonTable", caption: "January–March: compare rain frequency with accumulated precipitation", columns: ["Area / month", "Hiking-hour mean", "Wet days", "Monthly precipitation", "Hot days"], rows: [
          { label: "Arenal · January", values: ["23.3 °C", "55.02%", "120.9 mm", "0.74%"] },
          { label: "Arenal · February", values: ["24.1 °C", "36.18%", "61.3 mm", "7.29%"] },
          { label: "Arenal · March", values: ["25.4 °C", "25.53%", "39.2 mm", "31.80%"] },
          { label: "Chirripó · January", values: ["15.3 °C", "42.12%", "58.2 mm", "0.00%"] },
          { label: "Chirripó · February", values: ["16.0 °C", "41.98%", "47.2 mm", "0.00%"] },
          { label: "Chirripó · March", values: ["16.5 °C", "43.69%", "58.0 mm", "0.00%"] },
        ], evidenceKey: "costa-rica-dry-months" },
        { type: "heading", level: 2, text: "February is worth comparing before choosing the driest Arenal month" },
        { type: "paragraph", text: "Arenal's move from February to March reduces the wet-day frequency by 10.65 percentage points and the monthly precipitation mean by 22.1 millimetres. At the same time, its hot-day frequency rises from 7.29 to 31.80 percent. Chirripó offers no matching rainfall improvement: March has slightly more wet days and a higher total than February. For an itinerary giving similar weight to both stops, February is consequently a useful compromise to inspect, rather than a universal best-month prescription. A wet day means at least one millimetre of precipitation over the complete local day, not rain throughout the walk. A hot day reaches at least 28 °C in one sampled hour within the daylight-limited hiking window. It counts days, not the percentage of walking hours above 28 °C. These different measures explain why reducing rain and reducing heat do not always point to the same month." },
        { type: "metricCallout", label: "Arenal in April", value: "58.10%", detail: "Days reaching 28 °C within the sampled hiking window. April's 26.4 °C mean and 37.62% wet-day frequency show that the March rainfall minimum does not simply extend into the next month.", evidenceKey: "costa-rica-dry-months" },
        { type: "paragraph", text: "April changes the Chirripó comparison too. Its hiking-hour mean remains 16.5 °C, as in March, but wet days rise from 43.69 to 64.38 percent and the precipitation total from 58.0 to 111.6 millimetres. Similar temperatures are therefore a poor reason to assume similar conditions. By May, wet-day shares reach 81.57 percent at Arenal and 91.24 percent at Chirripó. Both points remain inside the project's critical climate limits throughout the year. That does not make every month equally attractive: precipitation affects the comfort score but does not independently veto a month. The broad eligible calendar must not be read as a promise of open trails, manageable surfaces or suitable conditions for every kind of walk." },
        { type: "heading", level: 2, text: "For a summer trip, compare how wet rather than assuming dry" },
        { type: "paragraph", text: "July is less frequently wet than June at both points, but the figures remain 93.09 percent at Arenal and 95.76 percent at Chirripó. Their July precipitation means are still 277.1 and 320.6 millimetres. That relative improvement is not a switch to a dry month. The later records also show why frequency and total must stay separate: Chirripó's October has a slightly lower wet-day share than September, yet the total increases from 396.4 to 483.6 millimetres. These monthly summaries do not reveal shower timing, storm intensity or the order of wet days on a future trip. Daylight varies much less than rainfall through the year, from 11.5 to 12.7 hours at Arenal and 11.6 to 12.7 at Chirripó. Adding a few minutes of astronomical day length cannot substitute for checking the rainfall profile and current local conditions." },
        { type: "pullQuote", text: "For a combined trip, compare the cost of March's lower Arenal rainfall against its greater heat signal. Chirripó's rainfall minimum is in February." },
        { type: "caveat", text: "This comparison uses our project-defined 35-year average for 1991–2025 at Arenal's selected area, 10.5, −84.700012, and Chirripó's, 9.5, −83.5. The wider dataset remains provisional. Neither area averages an entire park or mountain route; the photo illustrates the Arenal region, not the sampled area or a named travel month. Daylight is astronomical duration, not sunshine or safe walking time. Area-wide wind is excluded from scoring and cannot describe exposed paths or gusts. Check official route access and current mountain weather separately before making a specific hiking plan." },
        { type: "destinationLinks", heading: "Build a month-by-month itinerary", links: [
          { label: "Arenal", href: links.destination("en", "arenal"), detail: "See the annual rainfall and heat trade-off at the selected point." },
          { label: "Cerro Chirripó", href: links.destination("en", "chirripo"), detail: "Read the cooler daytime record and its elevation used in the climate model." },
          { label: "Arenal in February", href: links.destinationMonth("en", "arenal", 2), detail: "Compare the compromise month before choosing March." },
          { label: "Methodology", href: links.methodology("en"), detail: "Check the wet-day threshold and daytime temperature sampling." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Test a month against your preferred temperature and rain profile." },
        ] },
      ],
    },
    de: {
      title: "Wandern in Costa Rica: Arenal oder Chirripó?",
      description: "Arenal und Chirripó im Vergleich unserer Daten von 1991–2025: Regen von Januar bis März, unterschiedliche Tagestemperaturen und der Wechsel im April.",
      heroAlt: "Der Vulkan Arenal erhebt sich über die grüne Landschaft Costa Ricas",
      category: "planning",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Arenal und Chirripó besitzen auf unserer Website dieselben drei stärksten Monate: Januar, Februar und März. Für eine Reise mit beiden Zielen ist das ein hilfreiches Ausgangsfenster, hinter dem jedoch sehr unterschiedliche Tagesbedingungen stehen. Am ausgewählten Arenal-Punkt fällt im März seltener Niederschlag als im Januar und Februar, zugleich werden heißere Tagesproben häufiger. Bei Chirripó besitzt Februar die niedrigste jährliche Häufigkeit nasser Tage und die kleinste Niederschlagssumme. Der Temperaturanstieg zwischen Januar und März fällt dort viel kleiner aus. Behandeln Sie die niederschlagsärmeren Monate Costa Ricas deshalb nicht als austauschbare Saison. Entscheidend ist, was sich an jedem Halt verbessert und welcher Nachteil damit verbunden ist. Unsere öffentlichen Aufzeichnungen von 1991 bis 2025 zeigen, weshalb der trockenste Monat einer Fläche nicht automatisch zur gesamten Rundreise passt." },
        { type: "heading", level: 2, text: "Derselbe Monat kann zwei unterschiedliche Tagesklimate bedeuten" },
        { type: "timeline", caption: "März an zwei ausgewählten Punkten, keine Gipfelvorhersagen", points: [
          { label: "Arenal · Höhe im Klimamodell 532,9 m", value: "25,4 °C im Wanderfenster", detail: "Die Temperaturspanne zwischen dem 10. und 90. Perzentil der Tagesproben beträgt 22,3 bis 28,1 °C; 31,80% der Tage erreichen die Hitzeschwelle während der erfassten Wanderstunden." },
          { label: "Chirripó · Höhe im Klimamodell 2.708,3 m", value: "16,5 °C im Wanderfenster", detail: "Die entsprechende Tagesspanne reicht von 13,9 bis 18,9 °C. Die gerundete öffentliche Kennzahl weist keine Hitzetage aus." },
        ], evidenceKey: "costa-rica-dry-months" },
        { type: "paragraph", text: "Die Märzmittel unterscheiden sich um 8,9 Grad. Verglichen werden verschiedene Modellorte auf verschiedenen Höhen, kein kontrollierter Versuch zum Einfluss der Höhenlage. Besonders wichtig: Chirripós Datensatz beschreibt weder den Gipfel noch den gesamten Aufstieg. Ebenso belegt die Fläche bei Arenal keinen Zugang zu einer Vulkanroute. Die Temperaturen berücksichtigen lokale Stunden zwischen 08 und 18 Uhr, soweit sie ins Tageslicht fallen. Ihre Perzentile beschreiben die Verteilung dieser Stundenproben, keine nächtlichen Tiefstwerte oder täglichen Temperaturmaxima. Mittlere Temperaturen um 25 Grad an einem Halt und um 16 Grad am anderen verlangen deshalb getrennte Erwartungen, auch wenn beide Orte dieselbe bevorzugte Reisesaison besitzen. Übertragen Sie die Temperaturüberschrift des einen Ziels nicht auf den anderen Teil der Reiseroute." },
        { type: "comparisonTable", caption: "Januar bis März: Niederschlagshäufigkeit und Gesamtmenge zusammen betrachten", columns: ["Fläche / Monat", "Mittel im Wanderfenster", "Nasse Tage", "Monatsniederschlag", "Hitzetage"], rows: [
          { label: "Arenal · Januar", values: ["23,3 °C", "55,02%", "120,9 mm", "0,74%"] },
          { label: "Arenal · Februar", values: ["24,1 °C", "36,18%", "61,3 mm", "7,29%"] },
          { label: "Arenal · März", values: ["25,4 °C", "25,53%", "39,2 mm", "31,80%"] },
          { label: "Chirripó · Januar", values: ["15,3 °C", "42,12%", "58,2 mm", "0,00%"] },
          { label: "Chirripó · Februar", values: ["16,0 °C", "41,98%", "47,2 mm", "0,00%"] },
          { label: "Chirripó · März", values: ["16,5 °C", "43,69%", "58,0 mm", "0,00%"] },
        ], evidenceKey: "costa-rica-dry-months" },
        { type: "heading", level: 2, text: "Vor der Wahl des trockensten Arenal-Monats lohnt der Blick auf Februar" },
        { type: "paragraph", text: "Von Februar zu März sinkt Arenals Häufigkeit nasser Tage um 10,65 Prozentpunkte, die mittlere Monatssumme um 22,1 Millimeter. Gleichzeitig steigt der Hitzetageanteil von 7,29 auf 31,80 Prozent. Chirripó bietet keine entsprechende Verbesserung beim Niederschlag: März besitzt etwas mehr nasse Tage und eine höhere Summe als Februar. Für eine Rundreise, die beide Stopps ähnlich gewichtet, ist Februar deshalb ein prüfenswerter Kompromiss und keine allgemeingültige Monatsvorschrift. Ein nasser Tag erreicht über den vollständigen lokalen Tag mindestens einen Millimeter Niederschlag; es regnet nicht zwangsläufig während der gesamten Wanderung. Ein Hitzetag erreicht in mindestens einer erfassten Stunde des durch Tageslicht begrenzten Wanderfensters wenigstens 28 °C. Gezählt werden Tage und nicht der Anteil der Wanderstunden oberhalb dieser Schwelle. Diese unterschiedlichen Kennzahlen erklären, warum weniger Regen und weniger Hitze nicht immer zur selben Monatswahl führen." },
        { type: "metricCallout", label: "Arenal im April", value: "58,10%", detail: "Tage mit mindestens 28 °C im erfassten Wanderfenster. Aprils Mittel von 26,4 °C und 37,62% nasse Tage zeigen, dass sich das Niederschlagsminimum vom März nicht einfach fortsetzt.", evidenceKey: "costa-rica-dry-months" },
        { type: "paragraph", text: "April verändert auch den Chirripó-Vergleich. Das Mittel im Wanderfenster bleibt wie im März bei 16,5 °C. Die nassen Tage steigen aber von 43,69 auf 64,38 Prozent, die Niederschlagssumme von 58,0 auf 111,6 Millimeter. Ähnliche Temperaturen sind deshalb ein schlechter Grund, ähnliche Verhältnisse anzunehmen. Im Mai erreichen die nassen Tage bereits 81,57 Prozent bei Arenal und 91,24 Prozent bei Chirripó. Beide Punkte bleiben das ganze Jahr innerhalb der kritischen Klimagrenzen des Projekts. Das macht nicht alle Monate gleich attraktiv: Niederschlag beeinflusst den Komfortwert, schließt einen Monat allein jedoch nicht aus. Der breite zulässige Kalender verspricht weder offene Wege noch gut begehbare Oberflächen oder geeignete Verhältnisse für jede Art von Wanderung." },
        { type: "heading", level: 2, text: "Bei einer Sommerreise geht es um das Ausmaß des Niederschlags" },
        { type: "paragraph", text: "Juli besitzt an beiden Punkten weniger nasse Tage als Juni. Trotzdem liegen die Anteile bei 93,09 Prozent für Arenal und 95,76 Prozent für Chirripó. Die Julisummen erreichen weiterhin 277,1 und 320,6 Millimeter. Eine relative Verbesserung ergibt hier keinen trockenen Monat. Auch die späteren Werte zeigen, weshalb Häufigkeit und Menge getrennt bleiben müssen: Chirripós Oktober hat etwas weniger nasse Tage als September, während die Summe von 396,4 auf 483,6 Millimeter steigt. Die Monatsübersichten verraten weder Schauerzeitpunkte noch Sturmintensitäten oder die Abfolge nasser Tage einer künftigen Reise. Die Tagesdauer verändert sich im Jahresverlauf wesentlich weniger als der Niederschlag: 11,5 bis 12,7 Stunden bei Arenal und 11,6 bis 12,7 bei Chirripó. Ein kleiner Gewinn an astronomischem Tageslicht ersetzt deshalb keinen Blick auf das Regenprofil und aktuelle örtliche Verhältnisse. Für die Kombination beider Ziele bleibt die getrennte Monatsprüfung sinnvoller als eine gemeinsame Wettererwartung für das ganze Land." },
        { type: "pullQuote", text: "Bei einer kombinierten Reise steht Arenals geringerer Märzregen einem stärkeren Hitzesignal gegenüber. Chirripós Niederschlagsminimum liegt im Februar." },
        { type: "caveat", text: "Grundlage ist unser eigener 35-Jahres-Mittelwert für 1991–2025 an Arenals ausgewählter Fläche bei 10,5 und −84,700012 sowie Chirripós Fläche bei 9,5 und −83,5. Der Gesamtdatensatz bleibt vorläufig. Keine Fläche mittelt einen vollständigen Park oder eine gesamte Bergroute. Das Foto illustriert die Arenal-Region, nicht den Modellpunkt oder einen Reisemonat. Tageslicht ist astronomische Tagesdauer, weder Sonnenschein noch sichere Gehzeit. Großräumiger Wind aus dem Klimamodell ist aus der Bewertung ausgeschlossen und beschreibt keine ausgesetzten Wege oder Böen. Prüfen Sie offiziellen Routenzugang und aktuelles Bergwetter gesondert, bevor Sie eine konkrete Wanderung planen." },
        { type: "destinationLinks", heading: "Eine Reiseroute nach Monaten zusammenstellen", links: [
          { label: "Arenal", href: links.destination("de", "arenal"), detail: "Den Jahresverlauf zwischen Niederschlag und Hitze am ausgewählten Punkt ansehen." },
          { label: "Cerro Chirripó", href: links.destination("de", "chirripo"), detail: "Die kühleren Tageswerte und die Höhe im Klimamodell nachlesen." },
          { label: "Arenal im Februar", href: links.destinationMonth("de", "arenal", 2), detail: "Den Kompromissmonat vor einer Entscheidung für März vergleichen." },
          { label: "Methodik", href: links.methodology("de"), detail: "Niederschlagsschwelle und Temperaturzeitfenster prüfen." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Den Wunschmonat mit bevorzugten Temperaturen und Regenhäufigkeiten abgleichen." },
        ] },
      ],
    },
  },
};
