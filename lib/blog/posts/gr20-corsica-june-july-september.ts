import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-12";
const sources = ["public/data/hiking/destinations/fr/corsica-gr20.json", "data-config/blog/batch-16-evidence.json"];

export const gr20CorsicaJuneJulySeptember: BlogPost = {
  slug: "gr20-corsica-june-july-september",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "corsica-gr20",
  evidence: [
    evidence("corsica-months", "June, July and September temperatures, precipitation, heat-day shares and daylight at the published representative cell.", sources, checkedAt),
    evidence("corsica-calendar", "The May–June–September shortlist, annual precipitation minima and the limits of all-month model eligibility.", sources, checkedAt),
    evidence("corsica-definitions", "Daytime temperature sampling, full-day precipitation and snow thresholds, and the 28 °C hiking-window hot-day definition.", ["data-config/methodology/climate-aggregation-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "GR20 hiking in Corsica: June, July or September?",
      description: "Choose a GR20 hiking month using our 1991–2025 Corsica data: compare June's longer days, July's lower rainfall and September's cooler temperatures.",
      heroAlt: "Rocky mountains beside the GR20 near Monte Cinto, looking towards the Corsican coast",
      category: "planning",
      readingMinutes: 7,
      blocks: [
        { type: "paragraph", text: "For a first climate shortlist for the GR20, June and September deserve attention before you automatically choose the driest month. In our Corsica record, July has the fewest wet days and the smallest precipitation total, but also more heat than either of those alternatives. June offers the longest daylight budget; September is cooler and shorter. The site's three best-listed months are May, June and September. That is a comparison at one selected model cell at 1,225.6 metres, not a calendar confirming that every GR20 stage is suitable. The useful question is which compromise matches your plans, followed by whether the actual route and refuges support those dates." },
        { type: "heading", level: 2, text: "Three months, three different reasons to choose them" },
        { type: "timeline", caption: "The starting point for choosing a GR20 travel month", points: [
          { label: "June", value: "19.9 °C · 15.2 h daylight", detail: "Longer days and a smaller heat-day share than July." },
          { label: "July", value: "22.9 °C · 38.2 mm", detail: "The annual precipitation minimum, with more frequent heat." },
          { label: "September", value: "18.0 °C · 12.5 h daylight", detail: "Cooler daytime conditions, with more precipitation and less daylight." },
        ], evidenceKey: "corsica-months" },
        { type: "paragraph", text: "These are averages over 1991–2025, rather than a forecast for the dates you book. Temperature refers to samples between local 08:00 and 18:00 that fall within daylight. The 19.9 °C June figure therefore describes the walking part of the day more closely than a whole-day mean, but it does not describe nights in a tent or refuge. The precipitation figures use complete local days. Keeping those windows distinct matters: the table cannot tell you whether the rain usually falls while you are on a particular stage, or whether moving your departure time would avoid it." },
        { type: "comparisonTable", caption: "The same Corsica model cell, compared across three months", columns: ["Month", "Hiking-hour mean", "Wet days", "Precipitation", "Hot days"], rows: [
          { label: "June", values: ["19.9 °C", "32.10%", "62.6 mm", "4.29%"] },
          { label: "July", values: ["22.9 °C", "28.20%", "38.2 mm", "16.22%"] },
          { label: "September", values: ["18.0 °C", "38.38%", "73.9 mm", "0.48%"] },
        ], evidenceKey: "corsica-months" },
        { type: "heading", level: 2, text: "June versus July: how much dryness are you gaining?" },
        { type: "paragraph", text: "Moving from June to July reduces the wet-day share by 3.90 percentage points and the monthly precipitation total by 24.4 millimetres. Those improvements are real in the published record. They come with a 3.0 °C warmer hiking-hour mean, however, and a hot-day share rising from 4.29 to 16.22 percent. A hot day here means at least one sampled hiking-window temperature reaches 28 °C. It does not mean that the whole day stays above that threshold, and it is not a measure of heat illness or how hot a sunlit rock feels. Someone who dislikes hot climbs may reasonably prefer June despite its higher precipitation figures." },
        { type: "metricCallout", label: "July daytime temperature distribution", value: "17.8–27.5 °C", detail: "The 10th-to-90th percentile range of hiking-hour samples. Some samples lie beyond it; it is neither a maximum temperature nor a forecast interval.", evidenceKey: "corsica-definitions" },
        { type: "paragraph", text: "The upper percentile being below 28 °C does not contradict the hot-day percentage. A percentile summarises individual hourly samples; a hot day needs only one qualifying sample. These are different denominators. June's corresponding daytime range is 14.5–25.4 °C. Looking at the distribution alongside the average makes the midsummer change easier to understand without treating 22.9 °C as an all-day promise. August does not remove that trade-off: its mean is 22.8 °C and its hot-day share reaches 17.14 percent, slightly higher than July's, while precipitation rises to 43.5 millimetres." },
        { type: "heading", level: 2, text: "September gives up daylight to recover cooler walking hours" },
        { type: "paragraph", text: "September's 18.0 °C hiking-hour mean and 12.8–22.8 °C percentile range suit a different preference. The hot-day share is just 0.48 percent at this cell. Against June, the cost is 2.7 fewer hours of astronomical daylight, a larger wet-day frequency and 11.3 millimetres more monthly precipitation. Against July, September is 4.9 °C cooler but has 2.4 fewer daylight hours. That shorter budget deserves attention when considering stage length, breaks and your own pace. Daylight is not guaranteed sunshine or a calculation of usable walking time: cloud, terrain shade and the route itself are outside this metric." },
        { type: "pullQuote", text: "July wins the precipitation comparison. June and September answer different questions about heat and daylight." },
        { type: "heading", level: 2, text: "Why the May recommendation does not settle a full GR20 itinerary" },
        { type: "paragraph", text: "May averages 15.3 °C during hiking hours, with 14.6 hours of daylight, and enters the site's shortlist. Its modelled snow-day share is only 0.18 percent. Yet neither that small number nor June's published zero establishes that higher passes are clear. A snow day is triggered at the sampled cell by at least ten percent snow cover or two centimetres of physical snow depth during the local day. The model cannot resolve individual gullies or the entire trail. All twelve months pass this cell's recommendation gate, including January with 31.80 percent modelled snow days. That alone shows why passing a broad climate screen must not be presented as year-round suitability for the complete mountain route." },
        { type: "monthStrip", caption: "A preference-based shortlist to investigate further", months: [
          { month: 6, label: "June: prioritise daylight", note: "Check actual snow conditions on your intended stages.", href: links.destinationMonth("en", "corsica-gr20", 6) },
          { month: 7, label: "July: prioritise lower precipitation", note: "Compare the higher daytime heat signal.", href: links.destinationMonth("en", "corsica-gr20", 7) },
          { month: 9, label: "September: prioritise cooler days", note: "Reassess stage timing against shorter daylight.", href: links.destinationMonth("en", "corsica-gr20", 9) },
        ], evidenceKey: "corsica-calendar" },
        { type: "paragraph", text: "Use the month comparison to narrow dates, then turn to the official Corsican park information for refuge arrangements and current route advice. Our figures do not measure drinking-water availability, thunderstorm timing, exposed-trail wind, booking availability or walking difficulty. In particular, a low monthly precipitation total cannot establish that water is available along a chosen itinerary. Check those practical questions directly instead of letting one favourable climate number answer them by implication. If your dates are fixed, the same comparison still helps identify what to investigate before committing to a particular set of stages." },
        { type: "caveat", text: "This project-defined 35-year average uses the selected ERA5-Land cell at 42.200001, 9.1, with model elevation 1,225.6 m. The wider dataset remains provisional. Wet days have at least 1 mm of total precipitation, including liquid and frozen water; they are not counts of rainy hiking hours. Grid wind is excluded from scoring and cannot describe ridges or gusts. The regional photograph is not evidence of snow conditions on your travel dates." },
        { type: "destinationLinks", heading: "Explore the Corsica record", links: [
          { label: "GR20 climate through the year", href: links.destination("en", "corsica-gr20"), detail: "See the complete monthly record and sampled elevation." },
          { label: "June on Corsica", href: links.destinationMonth("en", "corsica-gr20", 6), detail: "Inspect the longer-day option in detail." },
          { label: "September on Corsica", href: links.destinationMonth("en", "corsica-gr20", 9), detail: "Inspect the cooler-day option." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Compare destinations using the conditions you prefer." },
          { label: "Methodology", href: links.methodology("en"), detail: "Read how temperatures, wet days and snow days are calculated." },
        ] },
        { type: "destinationLinks", heading: "Official planning information", links: [
          { label: "Corsican park: GR20", href: "https://www.pnr.corsica/fr/randonnees-decouverte/gr-20-fra-li-monti", detail: "Check the park's route information and practical guidance." },
          { label: "Official refuge reservations", href: "https://pnr-resa.corsica/index.php?lang=fr", detail: "Confirm arrangements for the actual season and dates you plan." },
        ] },
      ],
    },
    de: {
      title: "GR20 auf Korsika: Juni, Juli oder September?",
      description: "Wann den GR20 wandern? Unsere Korsika-Daten 1991–2025 vergleichen Junis lange Tage, Julis geringeren Niederschlag und die kühleren Septemberwerte.",
      heroAlt: "Felsige Berge am GR20 nahe Monte Cinto mit Blick in Richtung der korsischen Küste",
      category: "planning",
      readingMinutes: 7,
      blocks: [
        { type: "paragraph", text: "Für eine erste Klimaauswahl zum GR20 verdienen Juni und September Aufmerksamkeit, bevor Sie automatisch den trockensten Monat wählen. In unserem Korsika-Datensatz besitzt Juli die wenigsten nassen Tage und die kleinste Niederschlagssumme, bringt aber mehr Hitze als diese beiden Alternativen mit. Juni bietet das längste Tageslichtfenster; September ist kühler und kürzer. Die drei bestgelisteten Monate der Website sind Mai, Juni und September. Verglichen wird allerdings eine einzelne Modellzelle auf 1.225,6 Metern. Das ist kein Kalender, der passende Verhältnisse auf jeder GR20-Etappe bestätigt. Entscheidend ist zuerst, welcher Kompromiss zu Ihren Wünschen passt, und danach, ob Route und Hütten die geplanten Termine tatsächlich erlauben." },
        { type: "heading", level: 2, text: "Drei Monate mit unterschiedlichen Stärken" },
        { type: "timeline", caption: "Der Ausgangspunkt für die Wahl eines GR20-Reisemonats", points: [
          { label: "Juni", value: "19,9 °C · 15,2 h Tageslicht", detail: "Längere Tage und seltener Hitze als im Juli." },
          { label: "Juli", value: "22,9 °C · 38,2 mm", detail: "Das jährliche Niederschlagsminimum, verbunden mit häufigerer Hitze." },
          { label: "September", value: "18,0 °C · 12,5 h Tageslicht", detail: "Kühlere Tageswerte, mehr Niederschlag und weniger Tageslicht." },
        ], evidenceKey: "corsica-months" },
        { type: "paragraph", text: "Diese Werte sind Mittel über 1991 bis 2025 und keine Vorhersage für gebuchte Reisetage. Die Temperatur berücksichtigt Proben zwischen lokal 08 und 18 Uhr, soweit diese Stunden ins Tageslicht fallen. Junis 19,9 °C beschreiben damit den Wanderteil des Tages eher als ein ganztägiger Mittelwert. Nächte im Zelt oder in einer Hütte werden dadurch aber nicht beschrieben. Für Niederschlag zählen vollständige lokale Tage. Diese Zeitfenster auseinanderzuhalten ist wichtig: Die Tabelle verrät weder, ob der Niederschlag während einer bestimmten Etappe fällt, noch ob Sie ihn durch einen anderen Aufbruchzeitpunkt vermeiden könnten." },
        { type: "comparisonTable", caption: "Dieselbe korsische Modellzelle im Vergleich dreier Monate", columns: ["Monat", "Mittel im Wanderfenster", "Nasse Tage", "Niederschlag", "Heiße Tage"], rows: [
          { label: "Juni", values: ["19,9 °C", "32,10%", "62,6 mm", "4,29%"] },
          { label: "Juli", values: ["22,9 °C", "28,20%", "38,2 mm", "16,22%"] },
          { label: "September", values: ["18,0 °C", "38,38%", "73,9 mm", "0,48%"] },
        ], evidenceKey: "corsica-months" },
        { type: "heading", level: 2, text: "Juni gegen Juli: Wie viel Trockenheit gewinnen Sie?" },
        { type: "paragraph", text: "Vom Juni zum Juli sinkt der Anteil nasser Tage um 3,90 Prozentpunkte und die monatliche Niederschlagssumme um 24,4 Millimeter. Diese Verbesserungen stehen tatsächlich im veröffentlichten Datensatz. Gleichzeitig steigt das Mittel im Wanderfenster aber um 3,0 °C, der Anteil heißer Tage wächst von 4,29 auf 16,22 Prozent. Als heiß gilt hier ein Tag, sobald mindestens eine erfasste Temperatur im Wanderfenster 28 °C erreicht. Der gesamte Tag muss dafür nicht über dieser Schwelle liegen. Gemessen werden weder Hitzebeschwerden noch die Temperatur sonnenbeschienener Felsen. Wer heiße Aufstiege vermeiden möchte, kann deshalb trotz höherer Niederschlagswerte nachvollziehbar den Juni bevorzugen." },
        { type: "metricCallout", label: "Temperaturverteilung der Juli-Tagesproben", value: "17,8–27,5 °C", detail: "Spanne zwischen dem 10. und 90. Perzentil der Proben im Wanderfenster. Einzelne Proben liegen außerhalb; die Spanne ist weder Höchsttemperatur noch Vorhersageintervall.", evidenceKey: "corsica-definitions" },
        { type: "paragraph", text: "Dass das obere Perzentil unter 28 °C liegt, widerspricht dem Anteil heißer Tage nicht. Ein Perzentil fasst einzelne Stundenproben zusammen; für einen heißen Tag genügt eine einzige passende Probe. Die Bezugsgrößen sind verschieden. Junis entsprechende Temperaturspanne liegt bei 14,5 bis 25,4 °C. Zusammen mit dem Mittelwert macht die Verteilung den Hochsommerwechsel verständlicher, ohne 22,9 °C als ganztägiges Versprechen auszugeben. August beseitigt diesen Kompromiss ebenfalls nicht: Sein Mittel beträgt 22,8 °C, der Anteil heißer Tage erreicht mit 17,14 Prozent sogar etwas mehr als im Juli, während die Niederschlagssumme auf 43,5 Millimeter steigt." },
        { type: "heading", level: 2, text: "September tauscht Tageslicht gegen kühlere Wanderstunden" },
        { type: "paragraph", text: "Septembers Mittel von 18,0 °C im Wanderfenster und seine Perzentilspanne von 12,8 bis 22,8 °C bedienen eine andere Vorliebe. Heiße Tage machen an dieser Zelle nur 0,48 Prozent aus. Gegenüber Juni stehen dem aber 2,7 Stunden weniger astronomisches Tageslicht, eine höhere Häufigkeit nasser Tage und 11,3 Millimeter mehr monatlicher Niederschlag gegenüber. Verglichen mit Juli ist September 4,9 °C kühler, besitzt jedoch 2,4 Stunden weniger Tageslicht. Dieses kleinere Zeitbudget verdient bei Etappenlänge, Pausen und eigenem Tempo Aufmerksamkeit. Tageslicht ist weder garantierter Sonnenschein noch eine Berechnung nutzbarer Wanderzeit: Wolken, Geländeschatten und die konkrete Route erfasst die Kennzahl nicht." },
        { type: "pullQuote", text: "Juli gewinnt den Niederschlagsvergleich. Juni und September beantworten andere Fragen zu Hitze und Tageslänge." },
        { type: "heading", level: 2, text: "Warum die Mai-Empfehlung keine vollständige GR20-Planung ersetzt" },
        { type: "paragraph", text: "Mai erreicht im Wanderfenster durchschnittlich 15,3 °C und bietet 14,6 Stunden Tageslicht. Damit gelangt er in die engere Auswahl der Website. Sein modellierter Schneetageanteil beträgt lediglich 0,18 Prozent. Doch weder dieser kleine Wert noch Junis veröffentlichte Null belegen freie höhere Übergänge. An der erfassten Zelle zählt ein Schneetag, sobald im lokalen Tag mindestens zehn Prozent Schneebedeckung oder zwei Zentimeter physische Schneehöhe auftreten. Einzelne Rinnen oder den gesamten Weg kann das Modell nicht auflösen. Alle zwölf Monate bestehen an dieser Zelle das Empfehlungskriterium, darunter Januar mit 31,80 Prozent modellierten Schneetagen. Gerade das zeigt, warum ein bestandenes allgemeines Klimakriterium nicht als ganzjährige Eignung der vollständigen Bergroute dargestellt werden darf." },
        { type: "monthStrip", caption: "Eine Auswahl nach Vorlieben für die weitere Planung", months: [
          { month: 6, label: "Juni: Tageslicht priorisieren", note: "Die tatsächliche Schneelage auf Ihren Etappen prüfen.", href: links.destinationMonth("de", "corsica-gr20", 6) },
          { month: 7, label: "Juli: weniger Niederschlag priorisieren", note: "Das stärkere Hitzesignal am Tag berücksichtigen.", href: links.destinationMonth("de", "corsica-gr20", 7) },
          { month: 9, label: "September: kühlere Tage priorisieren", note: "Etappenzeiten gegen die kürzere Tagesdauer abgleichen.", href: links.destinationMonth("de", "corsica-gr20", 9) },
        ], evidenceKey: "corsica-calendar" },
        { type: "paragraph", text: "Grenzen Sie mit dem Monatsvergleich zunächst Termine ein. Prüfen Sie anschließend bei der offiziellen korsischen Parkverwaltung Hüttenregelungen und aktuelle Hinweise zur Route. Unsere Zahlen messen weder Trinkwasserverfügbarkeit noch Gewitterzeitpunkte, Wind auf ausgesetzten Wegen, freie Übernachtungsplätze oder Gehschwierigkeiten. Insbesondere belegt eine kleine monatliche Niederschlagssumme keine verfügbaren Wasserstellen entlang einer geplanten Strecke. Klären Sie diese praktischen Fragen direkt, statt sie aus einer günstigen Klimazahl abzuleiten. Bei festen Urlaubsterminen hilft derselbe Vergleich immer noch: Er zeigt, welche Punkte Sie vor der verbindlichen Auswahl Ihrer Etappen genauer untersuchen sollten." },
        { type: "caveat", text: "Dieses projektspezifische 35-Jahres-Mittel verwendet die ausgewählte ERA5-Land-Zelle bei 42.200001, 9.1 auf 1.225,6 m Modellhöhe. Der übergeordnete Datensatz bleibt vorläufig. Nasse Tage besitzen mindestens 1 mm Gesamtniederschlag einschließlich flüssigen und gefrorenen Wassers; gemeint sind keine regnerischen Wanderstunden. Gitterwind ist aus der Bewertung ausgeschlossen und beschreibt weder Grate noch Böen. Das regionale Foto belegt keine Schneeverhältnisse an Ihren Reisetagen." },
        { type: "destinationLinks", heading: "Den Korsika-Datensatz erkunden", links: [
          { label: "GR20-Klima im Jahresverlauf", href: links.destination("de", "corsica-gr20"), detail: "Alle Monatswerte und die erfasste Höhenlage ansehen." },
          { label: "Korsika im Juni", href: links.destinationMonth("de", "corsica-gr20", 6), detail: "Die Variante mit längerem Tageslicht genauer prüfen." },
          { label: "Korsika im September", href: links.destinationMonth("de", "corsica-gr20", 9), detail: "Die kühlere Variante genauer prüfen." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Weitere Ziele nach Ihren bevorzugten Bedingungen vergleichen." },
          { label: "Methodik", href: links.methodology("de"), detail: "Die Berechnung von Temperatur, nassen Tagen und Schneetagen nachlesen." },
        ] },
        { type: "destinationLinks", heading: "Offizielle Informationen zur Planung", links: [
          { label: "Korsischer Naturpark: GR20", href: "https://www.pnr.corsica/fr/randonnees-decouverte/gr-20-fra-li-monti", detail: "Routeninformationen und praktische Hinweise des Parks prüfen." },
          { label: "Offizielle Hüttenreservierung", href: "https://pnr-resa.corsica/index.php?lang=fr", detail: "Regelungen für die tatsächliche Saison und Ihre Reisetermine bestätigen." },
        ] },
      ],
    },
  },
};
