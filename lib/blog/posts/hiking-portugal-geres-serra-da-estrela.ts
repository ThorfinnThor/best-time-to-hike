import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-06";
const sources = [
  "public/data/hiking/destinations/pt/peneda-geres.json",
  "public/data/hiking/destinations/pt/serra-da-estrela.json",
  "data-config/blog/batch-14-evidence.json",
];

export const hikingPortugalGeresSerraDaEstrela: BlogPost = {
  slug: "hiking-portugal-geres-serra-da-estrela",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "peneda-geres",
  evidence: [
    evidence("portugal-month-choice", "Monthly temperature, precipitation, hot-day frequency, daylight and eligibility at two published Portuguese representative cells.", sources, checkedAt),
    evidence("portugal-scope", "Selected-cell elevations and the project-defined 1991–2025 averaging period; neither point represents every mountain route.", sources, checkedAt),
    evidence("portugal-definitions", "Full-local-day wet-day totals and daytime hiking-window heat sampling.", ["data-config/methodology/climate-aggregation-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "Hiking in Portugal: Gerês or Serra da Estrela?",
      description: "Compare Gerês and Serra da Estrela with our 1991–2025 data: June versus September, summer heat and the sharp return of autumn rain.",
      heroAlt: "Green mountain slopes and a valley in Peneda-Gerês, Portugal",
      category: "planning",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Choose the month before choosing between these two Portuguese mountain destinations. In our records, June and September offer a useful starting comparison: hiking-hour means sit near 18–19 °C at both selected points, with fewer wet days than in May. July and August reduce rain frequency further but bring a much larger heat signal, especially at the Serra da Estrela area. October reverses the summer drying, most sharply at Gerês. Those differences matter more than a blanket promise of pleasant Portuguese weather. This comparison uses the public Peneda-Gerês and Serra da Estrela records for 1991–2025. It helps distinguish a milder daytime preference from a preference for fewer wet days, without claiming that either sampled point describes every valley, high route or summit." },
        { type: "monthStrip", caption: "Three different reasons to choose a month", months: [
          { month: 5, label: "May", note: "Around 15 °C in both areas; accept more wet days in exchange for a smaller heat signal.", href: links.destinationMonth("en", "serra-da-estrela", 5) },
          { month: 6, label: "June", note: "Compare mild averages and long days before the stronger July–August heat signal.", href: links.destinationMonth("en", "peneda-geres", 6) },
          { month: 9, label: "September", note: "Similar warmth to June, with shorter days and higher monthly precipitation totals.", href: links.destinationMonth("en", "serra-da-estrela", 9) },
        ], evidenceKey: "portugal-month-choice" },
        { type: "heading", level: 2, text: "June and September look similar until you compare rain and daylight" },
        { type: "comparisonTable", caption: "Two useful planning months in the selected areas", columns: ["Destination / month", "Hiking-hour mean", "Wet days", "Monthly precipitation", "Daylight"], rows: [
          { label: "Gerês · June", values: ["18.8 °C", "32.38%", "72.9 mm", "15.2 h"] },
          { label: "Gerês · September", values: ["18.4 °C", "31.81%", "97.5 mm", "12.5 h"] },
          { label: "Serra da Estrela · June", values: ["19.4 °C", "23.52%", "43.5 mm", "15.0 h"] },
          { label: "Serra da Estrela · September", values: ["18.7 °C", "25.62%", "75.1 mm", "12.5 h"] },
        ], evidenceKey: "portugal-month-choice" },
        { type: "paragraph", text: "At Gerês, September has a slightly lower wet-day share than June, yet its mean monthly precipitation total is 24.6 millimetres higher. That is not a contradiction: one measure counts days reaching a threshold and the other measures accumulated precipitation. It does not tell us how long individual showers last. At Serra da Estrela, both rain measures rise between the two months. June also has about two and a half additional hours of daylight there, and 2.7 more at Gerês. Daylight means the astronomical duration of the day, not sunshine or usable time on a particular trail. If your plans benefit from longer days, June has a clear advantage in this specific comparison; September retains similar average warmth but cannot simply be described as the drier alternative." },
        { type: "heading", level: 2, text: "The higher sampled area is not automatically the cooler summer choice" },
        { type: "metricCallout", label: "Serra da Estrela in August", value: "39.45%", detail: "Historical days with at least one sampled hiking-window temperature reaching 28 °C. Gerês records 24.61%, despite its lower elevation used in the climate model.", evidenceKey: "portugal-month-choice" },
        { type: "paragraph", text: "The Serra da Estrela area sits at 1,008.7 metres, compared with 759.9 metres at Gerês. Nevertheless, its August hiking-hour mean is 22.8 °C rather than 21.7 °C, and its 10th-to-90th percentile daytime range is 15.3–29.7 °C rather than 15.0–28.3 °C. These are two different locations, so elevation alone cannot explain the contrast. Nor can their modest monthly means rule out hotter daytime samples. The heat-day statistic counts days when a sampled temperature reaches at least 28 °C inside the daylight-limited local 08:00–18:00 hiking window. It is neither the proportion of walking hours above that temperature nor an overnight measure. July shows the same direction of difference: 37.97 percent hot days at Serra da Estrela, against 22.76 percent at Gerês. If avoiding heat matters most, compare May, June and September before choosing midsummer solely for less rain." },
        { type: "paragraph", text: "Summer still offers a real rainfall trade-off. Serra da Estrela's July record has 11.15 percent wet days and 16.1 millimetres of precipitation, compared with 23.52 percent and 43.5 millimetres in June. At Gerês, July averages 19.45 percent wet days and 35.9 millimetres. August has the lowest annual wet-day share there, 18.71 percent, but a higher total of 44.7 millimetres. All twelve months pass the project's critical climate screen at both selected points. That broad eligibility is not the same as equal comfort: the site's best-month lists are June, July and September for Gerês, and May, June and September for Serra da Estrela. They are climate shortlists, not declarations that every route is suitable in those months." },
        { type: "heading", level: 2, text: "October is a different decision from May, even at similar temperatures" },
        { type: "timeline", caption: "Gerês: from late spring into the wetter autumn record", points: [
          { label: "May", value: "15.1 °C · 132.3 mm", detail: "44.98% wet days and 14.5 hours of daylight." },
          { label: "September", value: "18.4 °C · 97.5 mm", detail: "31.81% wet days and 12.5 hours of daylight." },
          { label: "October", value: "14.4 °C · 241.4 mm", detail: "45.90% wet days and 11.1 hours of daylight." },
        ], evidenceKey: "portugal-month-choice" },
        { type: "paragraph", text: "October's Gerês total is the largest of its twelve monthly means, despite November having a slightly higher wet-day frequency. At Serra da Estrela, May and October also have similar hiking-hour means, 14.9 and 14.3 °C, while precipitation rises from 95.7 to 160.2 millimetres. An autumn trip therefore needs a different rainfall and daylight expectation from a spring trip with a similar temperature headline. These statistics do not establish storm timing, trail surfaces or access. Use the month pages to choose the climate compromise you actually want, then check the specific route's elevation, current conditions and official local information before booking." },
        { type: "caveat", text: "This is our project-defined 35-year average for 1991–2025, based on one selected ERA5-Land area per destination; the broader dataset remains provisional. Gerês uses 41.700001, −8.100006, and Serra da Estrela 40.299999, −7.600006. Wet days count complete local days with at least 1 mm of precipitation, not rainy hiking hours. Temperature percentiles describe sampled daytime hours, not daily highs and lows. The photographs illustrate the region, not the area or a particular month. Area-wide wind is excluded from the score and cannot describe exposed ridges or gusts." },
        { type: "destinationLinks", heading: "Make the month comparison your own", links: [
          { label: "Peneda-Gerês", href: links.destination("en", "peneda-geres"), detail: "Compare the full annual record and selected-area provenance." },
          { label: "Serra da Estrela", href: links.destination("en", "serra-da-estrela"), detail: "Check the stronger summer heat signal at this particular point." },
          { label: "Gerês in October", href: links.destinationMonth("en", "peneda-geres", 10), detail: "Inspect the autumn return of precipitation alongside shorter days." },
          { label: "Methodology", href: links.methodology("en"), detail: "Read the sampling windows and day-frequency definitions." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Search your preferred month and temperature range." },
        ] },
      ],
    },
    de: {
      title: "Wandern in Portugal: Gerês oder Serra da Estrela?",
      description: "Gerês und Serra da Estrela im Datenvergleich von 1991–2025: Juni oder September, Sommerhitze und die deutliche Rückkehr des Herbstregens.",
      heroAlt: "Grüne Berghänge und ein Tal in Peneda-Gerês in Portugal",
      category: "planning",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Die Monatswahl hilft bei diesen beiden portugiesischen Wanderzielen oft mehr als die Entscheidung für eine Region. Juni und September sind in unseren Daten ein guter Ausgangspunkt: An beiden ausgewählten Punkten liegen die Mittel während der Wanderstunden bei ungefähr 18 bis 19 °C, mit weniger nassen Tagen als im Mai. Juli und August verringern die Regenhäufigkeit weiter, besitzen aber ein deutlich stärkeres Hitzesignal, besonders in der Fläche der Serra da Estrela. Oktober beendet die sommerliche Trockenheit, am deutlichsten bei Gerês. Diese Unterschiede sind für die Planung hilfreicher als ein allgemeines Versprechen angenehmen Portugalwetters. Der Vergleich nutzt unsere öffentlichen Aufzeichnungen von 1991 bis 2025 für Peneda-Gerês und Serra da Estrela. So lässt sich abwägen, ob mildere Temperaturen oder weniger nasse Tage wichtiger sind. Für die konkrete Tour lohnt sich anschließend ein Blick auf die Bedingungen im Tal, auf Höhenwegen oder am Gipfel." },
        { type: "monthStrip", caption: "Drei unterschiedliche Gründe für die Monatswahl", months: [
          { month: 5, label: "Mai", note: "Etwa 15 °C in beiden Flächen; mehr nasse Tage bei einem kleineren Hitzesignal einplanen.", href: links.destinationMonth("de", "serra-da-estrela", 5) },
          { month: 6, label: "Juni", note: "Milde Mittel und lange Tage vergleichen, bevor das Hitzesignal im Juli und August zunimmt.", href: links.destinationMonth("de", "peneda-geres", 6) },
          { month: 9, label: "September", note: "Ähnlich warm wie Juni, aber kürzere Tage und höhere monatliche Niederschlagssummen.", href: links.destinationMonth("de", "serra-da-estrela", 9) },
        ], evidenceKey: "portugal-month-choice" },
        { type: "heading", level: 2, text: "Juni und September ähneln sich nur auf den ersten Blick" },
        { type: "comparisonTable", caption: "Zwei Planungsmonate in den ausgewählten Flächen im Klimamodell", columns: ["Ziel / Monat", "Mittel im Wanderfenster", "Nasse Tage", "Monatsniederschlag", "Tageslicht"], rows: [
          { label: "Gerês · Juni", values: ["18,8 °C", "32,38%", "72,9 mm", "15,2 h"] },
          { label: "Gerês · September", values: ["18,4 °C", "31,81%", "97,5 mm", "12,5 h"] },
          { label: "Serra da Estrela · Juni", values: ["19,4 °C", "23,52%", "43,5 mm", "15,0 h"] },
          { label: "Serra da Estrela · September", values: ["18,7 °C", "25,62%", "75,1 mm", "12,5 h"] },
        ], evidenceKey: "portugal-month-choice" },
        { type: "paragraph", text: "Bei Gerês besitzt September einen geringfügig kleineren Anteil nasser Tage als Juni, die mittlere Monatssumme liegt aber um 24,6 Millimeter höher. Das widerspricht sich nicht: Eine Kennzahl zählt Tage ab einem Schwellenwert, die andere die angesammelte Niederschlagsmenge. Wie lange einzelne Schauer dauern, lässt sich daraus nicht ablesen. An der Serra da Estrela steigen im September beide Regenkennzahlen. Juni hat dort außerdem ungefähr zweieinhalb zusätzliche Stunden Tageslicht, bei Gerês sind es 2,7 Stunden. Tageslicht bezeichnet die astronomische Tagesdauer und weder Sonnenschein noch nutzbare Zeit auf einer konkreten Tour. Wer für seine Planung längere Tage bevorzugt, findet im Juni deshalb einen deutlichen Vorteil. September erhält eine ähnliche durchschnittliche Wärme, lässt sich aber nicht pauschal als trockenere Alternative bezeichnen." },
        { type: "heading", level: 2, text: "Die höher gelegene Fläche ist im Sommer nicht automatisch kühler" },
        { type: "metricCallout", label: "Serra da Estrela im August", value: "39,45%", detail: "Historische Tage mit mindestens einer modellierten Temperatur ab 28 °C im Wanderfenster. Gerês erreicht trotz niedrigerer Höhe im Klimamodell 24,61%.", evidenceKey: "portugal-month-choice" },
        { type: "paragraph", text: "Die Fläche der Serra da Estrela liegt auf 1.008,7 Metern, jene von Gerês auf 759,9 Metern. Trotzdem beträgt ihr Augustmittel im Wanderfenster 22,8 statt 21,7 °C. Auch die Temperaturspanne zwischen dem 10. und 90. Perzentil der Tagesproben liegt mit 15,3 bis 29,7 °C höher als die 15,0 bis 28,3 °C bei Gerês. Es sind unterschiedliche Orte; die Höhe allein erklärt den Vergleich deshalb nicht. Ebenso schließen moderate Monatsmittel heißere Tagesproben nicht aus. Die Hitzetage zählen Tage, an denen mindestens eine Modellprobe im durch Tageslicht begrenzten lokalen Wanderfenster von 08 bis 18 Uhr wenigstens 28 °C erreicht. Gemeint ist weder der Stundenanteil oberhalb dieser Temperatur noch eine nächtliche Messgröße. Juli zeigt dieselbe Richtung: 37,97 Prozent Hitzetage an der Serra da Estrela gegenüber 22,76 Prozent bei Gerês. Wenn die Vermeidung von Hitze Vorrang hat, lohnt zuerst der Vergleich von Mai, Juni und September." },
        { type: "paragraph", text: "Der Sommer bietet trotzdem einen echten Vorteil bei der Niederschlagshäufigkeit. Für Juli verzeichnet die Serra da Estrela 11,15 Prozent nasse Tage und 16,1 Millimeter, im Juni sind es 23,52 Prozent und 43,5 Millimeter. Bei Gerês erreicht Juli 19,45 Prozent nasse Tage und 35,9 Millimeter. August besitzt dort den niedrigsten jährlichen Anteil nasser Tage mit 18,71 Prozent, aber eine höhere Summe von 44,7 Millimetern. An beiden Punkten passieren sämtliche zwölf Monate die kritischen Klimagrenzen des Projekts. Diese breite Zulässigkeit bedeutet keine gleichbleibende Eignung: Die Liste der stärksten Monate nennt für Gerês Juni, Juli und September, für Serra da Estrela Mai, Juni und September. Sie dient der klimatischen Vorauswahl und bestätigt keine geeigneten Verhältnisse auf jeder Route." },
        { type: "heading", level: 2, text: "Oktober verlangt trotz ähnlicher Temperaturen eine andere Planung als Mai" },
        { type: "timeline", caption: "Gerês: vom späten Frühjahr zum niederschlagsreicheren Herbst", points: [
          { label: "Mai", value: "15,1 °C · 132,3 mm", detail: "44,98% nasse Tage und 14,5 Stunden Tageslicht." },
          { label: "September", value: "18,4 °C · 97,5 mm", detail: "31,81% nasse Tage und 12,5 Stunden Tageslicht." },
          { label: "Oktober", value: "14,4 °C · 241,4 mm", detail: "45,90% nasse Tage und 11,1 Stunden Tageslicht." },
        ], evidenceKey: "portugal-month-choice" },
        { type: "paragraph", text: "Die Oktobersumme bei Gerês ist der größte seiner zwölf Monatsmittel, obwohl November einen etwas höheren Anteil nasser Tage aufweist. Auch an der Serra da Estrela ähneln sich Mai und Oktober bei der Temperatur mit 14,9 und 14,3 °C. Gleichzeitig steigt die Niederschlagssumme von 95,7 auf 160,2 Millimeter. Eine Herbstreise verlangt deshalb andere Erwartungen an Regen und Tageslicht als eine Frühjahrsreise mit ähnlicher Temperaturüberschrift. Sturmzeitpunkte, Wegoberflächen oder Zugänglichkeit lassen sich aus diesen Angaben nicht bestimmen. Nutzen Sie die Monatsseiten für den gewünschten Klimakompromiss und prüfen Sie anschließend die tatsächliche Routenhöhe, aktuelle Verhältnisse und offizielle örtliche Informationen. So bleibt die Entscheidung zwischen beiden Regionen an Ihren Prioritäten orientiert, statt nur einer allgemeinen Bestenliste zu folgen." },
        { type: "caveat", text: "Grundlage ist unser eigener 35-Jahres-Mittelwert für 1991–2025 mit je einer ausgewählten Fläche im Klimamodell ERA5-Land; der Gesamtdatensatz bleibt vorläufig. Gerês nutzt 41,700001 und −8,100006, Serra da Estrela 40,299999 und −7,600006. Nasse Tage umfassen volle lokale Tage ab 1 mm Niederschlag und keine regnerischen Wanderstunden. Temperaturperzentile beschreiben Tagesproben, keine täglichen Höchst- oder Tiefstwerte. Das Foto illustriert die Region, nicht die Fläche im Klimamodell oder einen bestimmten Monat. Großräumiger Wind aus dem Klimamodell ist aus der Bewertung ausgeschlossen und beschreibt weder ausgesetzte Grate noch Böen." },
        { type: "destinationLinks", heading: "Den passenden Monat genauer vergleichen", links: [
          { label: "Peneda-Gerês", href: links.destination("de", "peneda-geres"), detail: "Jahresverlauf und Herkunft der ausgewählten Fläche ansehen." },
          { label: "Serra da Estrela", href: links.destination("de", "serra-da-estrela"), detail: "Das stärkere sommerliche Hitzesignal dieses Punktes prüfen." },
          { label: "Gerês im Oktober", href: links.destinationMonth("de", "peneda-geres", 10), detail: "Herbstliche Niederschlagszunahme und kürzere Tage zusammen betrachten." },
          { label: "Methodik", href: links.methodology("de"), detail: "Zeitfenster und Definitionen der Tageshäufigkeiten nachlesen." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Nach Wunschmonat und bevorzugten Temperaturen suchen." },
        ] },
      ],
    },
  },
};
