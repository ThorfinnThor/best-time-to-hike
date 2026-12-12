import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-06";
const sources = [
  "public/data/hiking/destinations/de/black-forest.json",
  "public/data/hiking/destinations/de/harz.json",
  "public/data/hiking/destinations/de/eifel.json",
  "public/data/hiking/destinations/de/saxon-switzerland.json",
  "data-config/blog/batch-13-evidence.json",
];

export const autumnHikingGermanyRainTemperatureDaylight: BlogPost = {
  slug: "autumn-hiking-germany-rain-temperature-daylight",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "black-forest",
  evidence: [
    evidence("german-autumn-daylight", "The decline from 12.6 hours in September to 10.7–10.8 hours in October at all four published cells.", sources, checkedAt),
    evidence("german-autumn-rain", "September/October and July/October changes in wet-day frequencies and monthly precipitation totals.", sources, checkedAt),
    evidence("german-autumn-cold", "Representative elevations, autumn daytime means and percentiles, November snow signals and model eligibility.", sources, checkedAt),
    evidence("german-autumn-definitions", "Complete-local-day wet and snow metrics, daytime sampling, astronomical daylight and recommendation gates.", ["data-config/methodology/climate-aggregation-v1.json", "data-config/methodology/recommendation-eligibility-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "Autumn hiking in Germany: rain, cold and daylight",
      description: "Compare autumn hiking in the Black Forest, Harz, Eifel and Saxon Switzerland using 1991–2025 temperature, rain, snow and daylight records.",
      heroAlt: "Forested slopes and a view towards the Feldberg summit in the Black Forest",
      category: "seasonal",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Autumn hiking in Germany does not become uniformly wetter as the calendar moves from September to October. At the selected Black Forest and Saxon Switzerland areas, wet days become slightly less frequent; at Harz and Eifel they become more frequent. What falls everywhere in this comparison is temperature and daylight. That makes the month decision more specific than simply trying to avoid an autumn rain season. September offers a warmer, longer day, October a cooler and shorter one, with a rainfall change that depends on the region. Our own 1991–2025 ERA5-Land records show how those exchanges differ across four hiking destinations. They are climate averages at selected points, rather than a forecast, a foliage calendar or an assessment of any particular path." },
        { type: "metricCallout", label: "Daylight lost from September to October", value: "≈2 h", detail: "Mean astronomical daylight falls from 12.6 hours at all four areas to 10.7–10.8 hours. That is a loss of 1.8–1.9 hours, not a calculation of usable or safe walking time.", evidenceKey: "german-autumn-daylight" },
        { type: "heading", level: 2, text: "September gives four different starting points" },
        { type: "timeline", caption: "September at the published elevations used in the climate model", points: [
          { label: "Black Forest", value: "14.1 °C at 955.6 m", detail: "47.90% wet days and 109.7 mm mean monthly precipitation." },
          { label: "Harz", value: "13.9 °C at 603 m", detail: "40.38% wet days and 70.1 mm mean monthly precipitation." },
          { label: "Eifel", value: "14.7 °C at 485.2 m", detail: "39.24% wet days and 70.7 mm mean monthly precipitation." },
          { label: "Saxon Switzerland", value: "15.9 °C at 314.4 m", detail: "40.67% wet days and 71.7 mm mean monthly precipitation." },
        ], evidenceKey: "german-autumn-cold" },
        { type: "paragraph", text: "These elevations are model-surface heights and should be read alongside the temperature values. The Black Forest figure does not describe every lower valley or the Feldberg summit, and Harz's 603-metre area is not a summit weather station. Elevation provides context, but this comparison does not isolate its effect from geography and other climatic differences. At the published points, September's sampled hiking-hour temperatures span 8.4–20.4 °C between the 10th and 90th percentiles in the Black Forest, and 10.4–21.9 °C in Saxon Switzerland. Those distributions give more useful context than a single mild average, without predicting the temperatures on the dates of a future holiday. They also describe daytime samples, not overnight lows." },
        { type: "comparisonTable", caption: "October: cooler everywhere, without a shared rainfall direction", columns: ["Selected region", "Hiking-hour mean", "Wet days", "Monthly precipitation", "Daylight"], rows: [
          { label: "Black Forest", values: ["10.1 °C", "43.32%", "107.7 mm", "10.8 h"] },
          { label: "Harz", values: ["9.3 °C", "43.13%", "67.9 mm", "10.7 h"] },
          { label: "Eifel", values: ["10.4 °C", "42.95%", "71.6 mm", "10.7 h"] },
          { label: "Saxon Switzerland", values: ["10.6 °C", "39.82%", "59.4 mm", "10.7 h"] },
        ], evidenceKey: "german-autumn-rain" },
        { type: "heading", level: 2, text: "A lower rainfall total is not the same as fewer wet days" },
        { type: "paragraph", text: "Harz makes the distinction particularly clear. Between September and October, its mean monthly precipitation falls slightly from 70.1 to 67.9 millimetres, even as wet-day frequency rises from 40.38 to 43.13 percent. Neither metric on its own describes how rain might disrupt a walk. A wet day is a complete local day with at least one millimetre of total precipitation, not a day of continuous rain or necessarily a wet hike. Looking back to July gives another useful contrast: all four October records have lower wet-day frequencies and lower monthly precipitation totals than their July records. In Saxon Switzerland, for example, the total falls from 100.1 to 59.4 millimetres. The temperature mean also falls from 20.7 to 10.6 °C. A narrower focus on rain would miss that much colder walking window." },
        { type: "monthStrip", caption: "Choose the month for the compromise you can use", months: [
          { month: 9, label: "September", note: "Warmer means, 12.6 hours of daylight and a place in all four best-month lists.", href: links.destinationMonth("en", "harz", 9) },
          { month: 10, label: "October", note: "9.3–10.6 °C across the four means; check rainfall for the specific region.", href: links.destinationMonth("en", "saxon-switzerland", 10) },
          { month: 11, label: "November", note: "4.3–5.6 °C across the means, with much stronger modelled snow signals.", href: links.destinationMonth("en", "black-forest", 11) },
        ], evidenceKey: "german-autumn-cold" },
        { type: "paragraph", text: "November remains inside the model's critical recommendation limits at all four points, but passing the gate does not make it equivalent to September. Modelled snow days reach 36.00 percent in the Black Forest, 25.14 percent at Harz, 16.10 percent at Eifel and 24.48 percent in Saxon Switzerland. The Black Forest's lower daytime temperature percentile reaches −1.2 °C and Harz's reaches −0.8 °C. These are signs to inspect the colder part of the sampled temperature distribution, not probabilities of ice on a trail. A modelled snow day records at least ten percent area snow cover or two centimetres of physical snow depth at some time during the complete local day. It does not describe fresh snowfall or the fraction of a path under snow. Current conditions and the actual route elevation become essential to interpreting the late-autumn averages." },
        { type: "caveat", text: "Total precipitation includes rain and the water equivalent of snow. The comparison uses project-defined 35-year historical averages. Temperature sampling covers 08:00–18:00 local time, limited to daylight; astronomical daylight is not sunshine. Each destination has one representative ERA5-Land area. Rain affects the comfort score but does not independently veto a month. Area-wide wind is excluded from scoring and does not resolve gusts or exposed paths. Check the exact route, access and local forecast before travelling." },
        { type: "destinationLinks", heading: "Read the regional month records", links: [
          { label: "Black Forest", href: links.destination("en", "black-forest"), detail: "Inspect the high model point and November's stronger snow signal." },
          { label: "Harz", href: links.destination("en", "harz"), detail: "Compare wet-day frequency with the monthly precipitation total." },
          { label: "Eifel", href: links.destination("en", "eifel"), detail: "Check the September-to-October increase in both rain measures." },
          { label: "Saxon Switzerland", href: links.destination("en", "saxon-switzerland"), detail: "Compare relatively mild September with the cooler October record." },
          { label: "Methodology", href: links.methodology("en"), detail: "Read the full-day precipitation, snow and daytime temperature definitions." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Compare a preferred autumn month and temperature range." },
        ] },
      ],
    },
    de: {
      title: "Herbstwandern in Deutschland: Regen, Kälte, Tageslicht",
      description: "Schwarzwald, Harz, Eifel und Sächsische Schweiz im Herbst: Unsere Daten von 1991–2025 vergleichen Temperatur, Regen, Schnee und Tageslicht.",
      heroAlt: "Bewaldete Hänge und der Blick zum Feldberggipfel im Schwarzwald",
      category: "seasonal",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Herbstwandern in Deutschland wird beim Wechsel von September zu Oktober nicht überall regnerischer. An den ausgewählten Flächen für Schwarzwald und Sächsische Schweiz werden nasse Tage etwas seltener, im untersuchten Gebiet im Harz und in der Eifel häufiger. Überall in diesem Vergleich sinken dagegen Temperatur und Tageslicht. Die Monatswahl ist damit genauer als die pauschale Frage nach einer herbstlichen Regenzeit. September bietet einen wärmeren, längeren Tag, Oktober einen kühleren und kürzeren, mit einer regional unterschiedlichen Niederschlagsentwicklung. Unsere eigenen ERA5-Land-Daten von 1991 bis 2025 zeigen diese Abwägungen an vier Wanderzielen. Es sind Klimamittel ausgewählter Punkte und keine Vorhersage, kein Kalender für die Laubfärbung und keine Zustandsbewertung eines bestimmten Weges. Die Daten helfen bei der Vorauswahl eines Reisemonats, bevor die konkrete Tour und ihre aktuellen Bedingungen geprüft werden." },
        { type: "metricCallout", label: "Weniger Tageslicht von September zu Oktober", value: "≈2 h", detail: "Das mittlere astronomische Tageslicht sinkt in allen vier Gebieten von 12,6 auf 10,7–10,8 Stunden. Das sind 1,8–1,9 Stunden weniger und keine Berechnung nutzbarer oder sicherer Gehzeit.", evidenceKey: "german-autumn-daylight" },
        { type: "heading", level: 2, text: "September liefert vier unterschiedliche Ausgangspunkte" },
        { type: "timeline", caption: "September auf den veröffentlichten Höhen im Klimamodell", points: [
          { label: "Schwarzwald", value: "14,1 °C auf 955,6 m", detail: "47,90% nasse Tage und 109,7 mm mittlerer Monatsniederschlag." },
          { label: "Harz", value: "13,9 °C auf 603 m", detail: "40,38% nasse Tage und 70,1 mm mittlerer Monatsniederschlag." },
          { label: "Eifel", value: "14,7 °C auf 485,2 m", detail: "39,24% nasse Tage und 70,7 mm mittlerer Monatsniederschlag." },
          { label: "Sächsische Schweiz", value: "15,9 °C auf 314,4 m", detail: "40,67% nasse Tage und 71,7 mm mittlerer Monatsniederschlag." },
        ], evidenceKey: "german-autumn-cold" },
        { type: "paragraph", text: "Diese Höhen gehören zu den Modelloberflächen und sollten zusammen mit den Temperaturwerten gelesen werden. Die Schwarzwaldzahl beschreibt weder jedes tiefere Tal noch den Feldberggipfel. Die Fläche auf 603 Metern Höhe des Harzes ist ebenfalls keine Gipfelwetterstation. Höhe liefert Kontext, ihr Einfluss wird hier aber nicht von geografischen und anderen klimatischen Unterschieden isoliert. An den veröffentlichten Punkten reichen Septembers Temperaturen während der Wanderstunden zwischen dem 10. und 90. Perzentil im Schwarzwald von 8,4 bis 20,4 °C und in der Sächsischen Schweiz von 10,4 bis 21,9 °C. Diese Verteilungen geben mehr Orientierung als ein einzelnes mildes Mittel, ohne die Temperatur an künftigen Reisetagen vorherzusagen. Sie beschreiben außerdem erfasste Tagestemperaturen und keine nächtlichen Tiefstwerte. Für eine hoch gelegene Tour sollte deshalb nicht einfach der Mittelwert eines tieferen Unterkunftsortes oder einer anderen Fläche übernommen werden." },
        { type: "comparisonTable", caption: "Oktober: überall kühler, ohne gemeinsame Richtung beim Regen", columns: ["Ausgewählte Region", "Mittel im Wanderfenster", "Nasse Tage", "Monatsniederschlag", "Tageslicht"], rows: [
          { label: "Schwarzwald", values: ["10,1 °C", "43,32%", "107,7 mm", "10,8 h"] },
          { label: "Harz", values: ["9,3 °C", "43,13%", "67,9 mm", "10,7 h"] },
          { label: "Eifel", values: ["10,4 °C", "42,95%", "71,6 mm", "10,7 h"] },
          { label: "Sächsische Schweiz", values: ["10,6 °C", "39,82%", "59,4 mm", "10,7 h"] },
        ], evidenceKey: "german-autumn-rain" },
        { type: "heading", level: 2, text: "Eine kleinere Regenmenge bedeutet nicht automatisch weniger nasse Tage" },
        { type: "paragraph", text: "Der Harz macht den Unterschied besonders deutlich. Zwischen September und Oktober fällt der mittlere Monatsniederschlag leicht von 70,1 auf 67,9 Millimeter, obwohl die Häufigkeit nasser Tage von 40,38 auf 43,13 Prozent steigt. Keines der Maße beschreibt allein, wie Regen eine Wanderung beeinträchtigen könnte. Ein nasser Tag ist ein vollständiger lokaler Tag mit mindestens einem Millimeter Gesamtniederschlag, kein Tag mit durchgehendem Regen oder zwangsläufig nasser Wanderung. Der Rückblick auf Juli liefert einen weiteren Vergleich: Alle vier Oktoberdatensätze haben weniger nasse Tage und niedrigere Niederschlagssummen als ihre Julidatensätze. In der Sächsischen Schweiz sinkt die Summe beispielsweise von 100,1 auf 59,4 Millimeter. Das Temperaturmittel fällt zugleich von 20,7 auf 10,6 °C. Ein enger Blick nur auf den Regen würde dieses wesentlich kühlere Wanderfenster übersehen." },
        { type: "monthStrip", caption: "Den Monat nach der passenden Abwägung wählen", months: [
          { month: 9, label: "September", note: "Wärmere Mittel, 12,6 Stunden Tageslicht und ein Platz in allen vier Listen bester Monate.", href: links.destinationMonth("de", "harz", 9) },
          { month: 10, label: "Oktober", note: "9,3–10,6 °C zwischen den vier Mitteln; den Regen für die konkrete Region prüfen.", href: links.destinationMonth("de", "saxon-switzerland", 10) },
          { month: 11, label: "November", note: "4,3–5,6 °C zwischen den Mitteln, bei deutlich stärkeren modellierten Schneesignalen.", href: links.destinationMonth("de", "black-forest", 11) },
        ], evidenceKey: "german-autumn-cold" },
        { type: "paragraph", text: "November bleibt an allen vier Punkten innerhalb der kritischen Empfehlungsgrenzen des Modells. Die bestandene Grenze macht ihn aber nicht mit September vergleichbar. Modellierte Schneetage erreichen im Schwarzwald 36,00 Prozent, im Harz 25,14 Prozent, in der Eifel 16,10 Prozent und in der Sächsischen Schweiz 24,48 Prozent. Das untere Temperaturperzentil während der Tagesstunden liegt im Schwarzwald bei −1,2 °C und im Harz bei −0,8 °C. Diese Werte verlangen einen Blick auf den kälteren Teil der erfassten Temperaturverteilung und sind keine Wahrscheinlichkeiten für Eis auf einem Weg. Ein modellierter Schneetag erfasst mindestens zehn Prozent Schneebedeckung der Fläche oder zwei Zentimeter physische Schneehöhe irgendwann während des vollständigen lokalen Tages. Er beschreibt keinen frischen Schneefall und keinen verschneiten Weganteil. Aktuelle Bedingungen und die tatsächliche Routenhöhe sind für die Einordnung der Spätherbstmittel deshalb entscheidend." },
        { type: "caveat", text: "Der Gesamtniederschlag enthält Regen und das Wasseräquivalent von Schnee. Der Vergleich nutzt projektspezifische historische Mittel über 35 Jahre. Die Temperaturauswertung nutzt 08:00–18:00 Uhr Ortszeit, begrenzt auf Tageslicht. Astronomisches Tageslicht bedeutet keine Sonnenscheindauer. Jedes Ziel besitzt eine ausgewählte Fläche im Klimamodell ERA5-Land. Regen beeinflusst den Komfortwert, sperrt allein aber keinen Monat. Großräumiger Wind aus dem Klimamodell bleibt aus der Bewertung ausgeschlossen und löst weder Böen noch exponierte Wege auf. Vor der Reise konkrete Route, Zugang und lokale Wettervorhersage prüfen." },
        { type: "destinationLinks", heading: "Die regionalen Monatsdatensätze lesen", links: [
          { label: "Schwarzwald", href: links.destination("de", "black-forest"), detail: "Die hohe Fläche im Klimamodell und Novembers stärkeres Schneesignal prüfen." },
          { label: "Harz", href: links.destination("de", "harz"), detail: "Regenhäufigkeit und monatliche Niederschlagssumme gegenüberstellen." },
          { label: "Eifel", href: links.destination("de", "eifel"), detail: "Den Anstieg beider Regenmaße von September zu Oktober ansehen." },
          { label: "Sächsische Schweiz", href: links.destination("de", "saxon-switzerland"), detail: "Den relativ milden September mit dem kühleren Oktober vergleichen." },
          { label: "Methodik", href: links.methodology("de"), detail: "Definitionen von Tagesniederschlag, Schnee und erfassten Temperaturen lesen." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Wunschmonat und Temperaturspanne im Herbst vergleichen." },
        ] },
      ],
    },
  },
};
