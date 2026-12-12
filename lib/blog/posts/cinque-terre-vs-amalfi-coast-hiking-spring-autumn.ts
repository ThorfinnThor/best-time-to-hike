import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-06";
const sources = [
  "public/data/hiking/destinations/it/cinque-terre.json",
  "public/data/hiking/destinations/it/amalfi-coast.json",
  "data-config/blog/batch-13-evidence.json",
];

export const cinqueTerreVsAmalfiCoastHikingSpringAutumn: BlogPost = {
  slug: "cinque-terre-vs-amalfi-coast-hiking-spring-autumn",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "amalfi-coast",
  evidence: [
    evidence("italian-coasts-months", "April–October temperature, precipitation, daylight and eligibility in the two public coastal records.", sources, checkedAt),
    evidence("italian-coasts-rain", "May/October precipitation totals and May/September contrasts between wet-day frequency and monthly accumulation.", sources, checkedAt),
    evidence("italian-coasts-heat", "July and August daytime temperature distributions and hiking-window hot-day probabilities, without treating passing months as heat-free.", sources, checkedAt),
    evidence("italian-coasts-definitions", "Daytime sampling, full-day wet-day and hiking-window hot-day definitions and the selected-cell recommendation rules.", ["data-config/methodology/climate-aggregation-v1.json", "data-config/methodology/recommendation-eligibility-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "Cinque Terre vs Amalfi Coast: spring or autumn hiking?",
      description: "Compare Cinque Terre and the Amalfi Coast using our 1991–2025 hiking data: May, summer heat and the rainfall trade-offs in September and October.",
      heroAlt: "A section of the Sentiero degli Dei walking path above the sea on the Amalfi Coast",
      category: "planning",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "May is the clearest shared starting point for a hiking trip to Cinque Terre or the Amalfi Coast in our public climate records. Both selected areas average between 17 and 19 °C during the sampled hiking hours, with very small hot-day signals. The choice becomes less straightforward in autumn. October on the Amalfi Coast is almost as warm as May, but its mean monthly precipitation is roughly twice as high. Cinque Terre has the same spring-to-autumn increase in rainfall without retaining quite as much warmth. September offers a different exchange again. These are useful distinctions when choosing a month before booking, rather than treating the entire Italian coast as one shoulder-season destination. The comparison uses the site's own 1991–2025 ERA5-Land averages and keeps rainfall frequency, total rainfall and heat as separate planning questions." },
        { type: "heading", level: 2, text: "May and October can feel similar on paper until you read the rain" },
        { type: "comparisonTable", caption: "Similar temperatures do not imply similar rainfall", columns: ["Selected area and month", "Hiking-hour mean", "Wet days", "Monthly precipitation", "Daylight"], rows: [
          { label: "Cinque Terre · May", values: ["17.3 °C", "41.66%", "101.1 mm", "14.8 h"] },
          { label: "Cinque Terre · October", values: ["16.0 °C", "45.35%", "202.7 mm", "11.0 h"] },
          { label: "Amalfi Coast · May", values: ["18.3 °C", "27.93%", "68.1 mm", "14.5 h"] },
          { label: "Amalfi Coast · October", values: ["18.5 °C", "36.13%", "140.0 mm", "11.1 h"] },
        ], evidenceKey: "italian-coasts-rain" },
        { type: "paragraph", text: "At Amalfi's representative point, October's 18.5 °C is close to May's 18.3 °C. However, the monthly precipitation total rises from 68.1 to 140.0 millimetres, and the wet-day frequency from 27.93 to 36.13 percent. Cinque Terre shifts from 17.3 to 16.0 °C while precipitation rises from 101.1 to 202.7 millimetres. Those totals do not tell us the intensity of an individual storm or identify the wet dates of a future holiday. A wet day means at least one millimetre of total precipitation during the full local day; it need not rain during the walk itself. The practical implication is that an October plan needs a different rainfall contingency from a May plan, even where the mean walking-hour temperature looks familiar." },
        { type: "pullQuote", text: "October can resemble May in temperature while offering a very different rainfall record." },
        { type: "heading", level: 2, text: "Choose September for warmth, rather than assuming autumn is drier" },
        { type: "monthStrip", caption: "The month changes the reason to choose each coast", months: [
          { month: 4, label: "April", note: "Amalfi averages 14.3 °C; Cinque Terre 13.3 °C. Both remain cooler than their May records.", href: links.destinationMonth("en", "amalfi-coast", 4) },
          { month: 5, label: "May", note: "A shared best-month selection, with less rain in the Amalfi sample.", href: links.destinationMonth("en", "cinque-terre", 5) },
          { month: 9, label: "September", note: "20.1 °C at Cinque Terre and 22.1 °C at Amalfi, with different frequency/total rainfall trade-offs.", href: links.destinationMonth("en", "amalfi-coast", 9) },
        ], evidenceKey: "italian-coasts-months" },
        { type: "metricCallout", label: "Amalfi in October versus May", value: "+71.9 mm", detail: "The difference between the two published monthly precipitation averages, 140.0 and 68.1 mm. It does not predict an extra 71.9 mm during a particular trip.", evidenceKey: "italian-coasts-rain" },
        { type: "paragraph", text: "Cinque Terre's September record illustrates why the two rainfall measures should stay separate. Wet days become less frequent than in May, falling from 41.66 to 36.48 percent, but monthly precipitation increases from 101.1 to 128.1 millimetres. That combination cannot be reduced to a simple promise of a drier holiday. At Amalfi, September has both more wet days and a higher precipitation total than May: 31.33 percent and 103.2 millimetres. In exchange, both coasts are warmer. September also has 12.5 hours of mean astronomical daylight in both areas, compared with 14.8 hours at Cinque Terre and 14.5 at Amalfi in May. Daylight describes the astronomical day, not sunshine or the number of hours a route can safely occupy." },
        { type: "heading", level: 2, text: "The driest summer month is not the model's strongest hiking month" },
        { type: "timeline", caption: "Summer brings less rain alongside a stronger heat signal", points: [
          { label: "Cinque Terre · July", value: "22.49% wet days", detail: "24.0 °C mean hiking-hour temperature and 17.05% hot days." },
          { label: "Amalfi Coast · July", value: "10.78% wet days", detail: "25.3 °C mean hiking-hour temperature and 22.76% hot days." },
          { label: "Amalfi Coast · August", value: "31.52% hot days", detail: "The sampled temperature distribution runs from 22.5 to 28.8 °C between the 10th and 90th percentiles." },
        ], evidenceKey: "italian-coasts-heat" },
        { type: "paragraph", text: "A hot day here means that at least one sampled temperature reaches 28 °C within the daylight-limited 08:00–18:00 local hiking window. It is not the probability of exceeding that threshold during every hour of your hike. Both destinations pass the project's critical climate limits in all twelve months, including summer; a preference for spring does not turn into a blanket summer prohibition. Their best-month lists nevertheless differ: May, June and September at Cinque Terre; April, May and June at Amalfi. The representative elevations used in the climate model are 272.8 and 246.3 metres, respectively. They describe specific model surfaces, not each village, shaded path or exposed stairway. Start with May if you want the shared mild-weather shortlist, inspect September for warmer air, and treat October's higher precipitation as part of the decision. Then check the route's actual elevation, access and current forecast." },
        { type: "caveat", text: "These are project-defined 35-year historical averages, not forecasts or a standard 30-year climate normal. Temperatures sample 08:00–18:00 local time, limited to daylight; percentiles are sampled hourly temperatures, not nightly minima or daily maxima. One ERA5-Land area cannot establish trail dryness, closure status, shade or local storm effects. Area-wide wind is excluded from the score and does not resolve exposed paths or gusts." },
        { type: "destinationLinks", heading: "Inspect the months before choosing a coast", links: [
          { label: "Cinque Terre", href: links.destination("en", "cinque-terre"), detail: "Read the complete northern-coast calendar and elevation used in the climate model." },
          { label: "Amalfi Coast", href: links.destination("en", "amalfi-coast"), detail: "Compare spring warmth, summer heat and autumn rainfall." },
          { label: "Cinque Terre in October", href: links.destinationMonth("en", "cinque-terre", 10), detail: "Inspect the wetter autumn record behind the comparison." },
          { label: "Methodology", href: links.methodology("en"), detail: "Check how wet days, hot days and sampled temperatures are defined." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Compare the same month and preferences with other destinations." },
        ] },
      ],
    },
    de: {
      title: "Cinque Terre oder Amalfiküste: beste Wanderzeit",
      description: "Cinque Terre und Amalfiküste zum Wandern vergleichen: Unsere Daten von 1991–2025 zeigen Maiwärme, Sommerhitze und die Regenunterschiede im Herbst.",
      heroAlt: "Ein Abschnitt des Wanderwegs Sentiero degli Dei über dem Meer an der Amalfiküste",
      category: "planning",
      readingMinutes: 8,
      blocks: [
        { type: "paragraph", text: "Mai ist in unseren öffentlichen Klimadaten der klarste gemeinsame Ausgangspunkt für eine Wanderreise in die Cinque Terre oder an die Amalfiküste. Beide ausgewählten Flächen erreichen während der erfassten Wanderstunden zwischen 17 und 19 °C im Mittel und besitzen nur sehr kleine Hitzetagesignale. Im Herbst wird die Entscheidung weniger eindeutig. Oktober ist an der Amalfiküste fast so warm wie Mai, seine mittlere Niederschlagssumme aber ungefähr doppelt so hoch. Die Cinque Terre zeigen denselben Anstieg vom Frühling zum Herbst, ohne ganz so viel Wärme zu behalten. September bietet wiederum eine andere Abwägung. Diese Unterschiede helfen bei der Monatswahl vor einer Buchung, statt die gesamte italienische Küste als einheitliches Nebensaisonziel zu behandeln. Der Vergleich nutzt ausschließlich unsere ERA5-Land-Mittelwerte von 1991 bis 2025 und betrachtet Regenhäufigkeit, Regenmenge und Hitze als getrennte Planungsfragen." },
        { type: "heading", level: 2, text: "Mai und Oktober ähneln sich nur bis zum Blick auf den Regen" },
        { type: "comparisonTable", caption: "Ähnliche Temperaturen bedeuten keinen ähnlichen Niederschlag", columns: ["Ausgewählte Fläche und Monat", "Mittel im Wanderfenster", "Nasse Tage", "Monatsniederschlag", "Tageslicht"], rows: [
          { label: "Cinque Terre · Mai", values: ["17,3 °C", "41,66%", "101,1 mm", "14,8 h"] },
          { label: "Cinque Terre · Oktober", values: ["16,0 °C", "45,35%", "202,7 mm", "11,0 h"] },
          { label: "Amalfiküste · Mai", values: ["18,3 °C", "27,93%", "68,1 mm", "14,5 h"] },
          { label: "Amalfiküste · Oktober", values: ["18,5 °C", "36,13%", "140,0 mm", "11,1 h"] },
        ], evidenceKey: "italian-coasts-rain" },
        { type: "paragraph", text: "Am repräsentativen Amalfi-Punkt liegen die 18,5 °C im Oktober nahe an den 18,3 °C im Mai. Die Niederschlagssumme steigt jedoch von 68,1 auf 140,0 Millimeter und die Häufigkeit nasser Tage von 27,93 auf 36,13 Prozent. In den Cinque Terre sinkt die Temperatur von 17,3 auf 16,0 °C, während der Niederschlag von 101,1 auf 202,7 Millimeter steigt. Die Summen bestimmen weder die Stärke eines einzelnen Unwetters noch die nassen Daten eines künftigen Urlaubs. Ein nasser Tag bedeutet mindestens einen Millimeter Gesamtniederschlag während des vollständigen lokalen Tages. Es muss deshalb nicht während der Wanderung regnen. Für die Planung folgt daraus ein anderer Umgang mit möglichem Regen im Oktober als im Mai, selbst wenn das Temperaturmittel vertraut aussieht. Die ähnliche Temperatur ist eine nützliche Information, aber noch kein vollständiger Vergleich der beiden Reisemonate." },
        { type: "pullQuote", text: "Oktober kann dem Mai bei der Temperatur ähneln und beim Niederschlag trotzdem eine andere Reiseplanung verlangen." },
        { type: "heading", level: 2, text: "September wegen der Wärme wählen, statt einen trockeneren Herbst vorauszusetzen" },
        { type: "monthStrip", caption: "Mit dem Monat verändert sich der Grund für die Küstenwahl", months: [
          { month: 4, label: "April", note: "Amalfi erreicht 14,3 °C, die Cinque Terre 13,3 °C. Beide bleiben kühler als im Mai.", href: links.destinationMonth("de", "amalfi-coast", 4) },
          { month: 5, label: "Mai", note: "Ein gemeinsam ausgewählter bester Monat, mit weniger Niederschlag in der Fläche bei Amalfi.", href: links.destinationMonth("de", "cinque-terre", 5) },
          { month: 9, label: "September", note: "20,1 °C in den Cinque Terre und 22,1 °C an der Amalfiküste, bei unterschiedlichen Regenhäufigkeiten und Mengen.", href: links.destinationMonth("de", "amalfi-coast", 9) },
        ], evidenceKey: "italian-coasts-months" },
        { type: "metricCallout", label: "Amalfi: Oktober gegenüber Mai", value: "+71,9 mm", detail: "Die Differenz der veröffentlichten mittleren Monatssummen von 140,0 und 68,1 mm. Daraus folgen keine zusätzlichen 71,9 mm während einer bestimmten Reise.", evidenceKey: "italian-coasts-rain" },
        { type: "paragraph", text: "Der Septemberdatensatz der Cinque Terre erklärt, warum beide Regenmaße getrennt bleiben sollten. Nasse Tage werden gegenüber Mai seltener und sinken von 41,66 auf 36,48 Prozent. Gleichzeitig steigt die Niederschlagssumme von 101,1 auf 128,1 Millimeter. Diese Kombination lässt sich nicht auf das Versprechen eines trockeneren Urlaubs reduzieren. An der Amalfiküste besitzt September sowohl mehr nasse Tage als auch eine höhere Niederschlagssumme als Mai: 31,33 Prozent und 103,2 Millimeter. Dafür sind beide Küsten wärmer. September hat in beiden Flächen außerdem 12,5 Stunden mittleres astronomisches Tageslicht, gegenüber 14,8 Stunden in den Cinque Terre und 14,5 an der Amalfiküste im Mai. Tageslicht beschreibt den astronomischen Tag, keine Sonnenscheindauer oder sicher nutzbare Routenzeit." },
        { type: "heading", level: 2, text: "Der trockenste Sommermonat ist nicht der stärkste Wandermonat im Modell" },
        { type: "timeline", caption: "Weniger Sommerregen trifft auf ein stärkeres Hitzesignal", points: [
          { label: "Cinque Terre · Juli", value: "22,49% nasse Tage", detail: "24,0 °C mittlere Temperatur im Wanderfenster und 17,05% heiße Tage." },
          { label: "Amalfiküste · Juli", value: "10,78% nasse Tage", detail: "25,3 °C mittlere Temperatur im Wanderfenster und 22,76% heiße Tage." },
          { label: "Amalfiküste · August", value: "31,52% heiße Tage", detail: "Die erfasste Temperaturverteilung reicht zwischen dem 10. und 90. Perzentil von 22,5 bis 28,8 °C." },
        ], evidenceKey: "italian-coasts-heat" },
        { type: "paragraph", text: "Ein heißer Tag bedeutet hier, dass mindestens eine erfasste Temperatur im auf Tageslicht begrenzten Wanderfenster von 08:00–18:00 Uhr Ortszeit 28 °C erreicht. Gemeint ist nicht die Wahrscheinlichkeit, diesen Wert während jeder Wanderstunde zu überschreiten. Beide Ziele passieren die kritischen Klimagrenzen des Projekts in allen zwölf Monaten, auch im Sommer. Eine Vorliebe für den Frühling wird deshalb zu keinem pauschalen Sommerverbot. Die Listen bester Monate unterscheiden sich trotzdem: Mai, Juni und September in den Cinque Terre, April, Mai und Juni an der Amalfiküste. Die repräsentativen Höhen im Klimamodell betragen 272,8 beziehungsweise 246,3 Meter. Sie beschreiben konkrete Modelloberflächen und nicht jedes Dorf, jeden schattigen Weg oder exponierten Treppenanstieg. Mai bietet die gemeinsame milde Vorauswahl, September wärmere Luft und Oktober deutlich höhere Niederschlagssummen. Danach die tatsächliche Routenhöhe, den Zugang und die aktuelle Vorhersage prüfen." },
        { type: "caveat", text: "Dies sind projektspezifische historische Mittel über 35 Jahre, keine Vorhersagen oder standardmäßige 30-jährige Klimanormalperiode. Die Temperaturauswertung nutzt 08:00–18:00 Uhr Ortszeit, begrenzt auf Tageslicht. Perzentile bezeichnen erfasste Stundentemperaturen statt nächtlicher Tiefstwerte oder Tagesmaxima. Eine Fläche im Klimamodell ERA5-Land bestätigt weder trockene Wege noch Öffnungen, Schatten oder lokale Unwetterfolgen. Großräumiger Wind aus dem Klimamodell bleibt aus der Bewertung ausgeschlossen und löst exponierte Wege oder Böen nicht auf." },
        { type: "destinationLinks", heading: "Vor der Küstenwahl die Monate prüfen", links: [
          { label: "Cinque Terre", href: links.destination("de", "cinque-terre"), detail: "Den vollständigen Kalender und die Höhe im Klimamodell der nördlichen Küste lesen." },
          { label: "Amalfiküste", href: links.destination("de", "amalfi-coast"), detail: "Frühlingswärme, Sommerhitze und Herbstregen vergleichen." },
          { label: "Cinque Terre im Oktober", href: links.destinationMonth("de", "cinque-terre", 10), detail: "Den nasseren Herbstmonat hinter dem Vergleich ansehen." },
          { label: "Methodik", href: links.methodology("de"), detail: "Definitionen nasser Tage, heißer Tage und erfasster Temperaturen prüfen." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Denselben Wunschmonat mit anderen Zielen vergleichen." },
        ] },
      ],
    },
  },
};
