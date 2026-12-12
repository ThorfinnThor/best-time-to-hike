import type { BlogPost } from "@/lib/blog/content";
import { links } from "@/lib/i18n/links";
import { evidence } from "./shared";

const checkedAt = "2026-12-12";
const sources = ["public/data/hiking/destinations/us/mount-rainier.json", "public/data/hiking/destinations/us/olympic.json", "data-config/blog/batch-16-evidence.json"];

export const mountRainierOlympicHikingSeasonSnow: BlogPost = {
  slug: "mount-rainier-olympic-hiking-season-snow",
  status: "approved",
  publishedAt: checkedAt,
  modifiedAt: checkedAt,
  heroImageSlug: "mount-rainier",
  evidence: [
    evidence("washington-june", "Similar June precipitation frequency but sharply different modelled snow-day shares at Mount Rainier and Olympic.", sources, checkedAt),
    evidence("washington-summer", "July–September temperature, snow, precipitation and daylight comparisons, with differing precipitation minima.", sources, checkedAt),
    evidence("washington-scope", "Model elevations, full-day snow thresholds, daytime temperature sampling and the limits of monthly recommendation eligibility.", ["data-config/methodology/climate-aggregation-v1.json", "data-config/methodology/recommendation-eligibility-v1.json", ...sources], checkedAt),
  ],
  translations: {
    en: {
      title: "Best time to hike Mount Rainier and Olympic",
      description: "Compare mountain hiking at Mount Rainier and Olympic using our 1991–2025 data: June snow, July–August precipitation and September's shorter days.",
      heroAlt: "Mount Rainier above clouds, with rocky slopes, forest and patches of snow in the foreground",
      category: "seasonal",
      readingMinutes: 7,
      blocks: [
        { type: "paragraph", text: "July to September form the strongest shared climate shortlist for mountain hiking at Mount Rainier and Olympic in our dataset. June needs a more careful comparison. The two selected areas have almost the same June wet-day frequency, yet the snow signal is very different: 70.76 percent of days at Mount Rainier and 12.95 percent at Olympic. A simple search for the start of Washington's summer hiking season can hide that distinction. This article compares the published 1991–2025 records to explain when the climate trade-offs change. It covers the selected mountain areas, not every trail in either national park and not Olympic's coast or low-elevation rainforest." },
        { type: "metricCallout", label: "June modelled snow-day difference", value: "57.81 percentage points", detail: "Mount Rainier 70.76%, Olympic 12.95%. These are local-day frequencies at different areas, not the percentage of each park covered by snow.", evidenceKey: "washington-june" },
        { type: "paragraph", text: "The Mount Rainier area sits at 1,601.5 metres; Olympic's is at 1,215.9 metres. Location and elevation both differ, so the gap cannot be converted into a general altitude rule. A modelled snow day is counted when any sample during a complete local day reaches ten percent snow cover or two centimetres of physical snow depth. That describes snow present, including retained snow, rather than a count of fresh snowfall events. It does not show which path has cleared. The large June contrast is still useful: it warns against applying one mountain destination's seasonal expectations to the other merely because their rainfall frequencies look similar." },
        { type: "heading", level: 2, text: "June has long days, but the mountain season is uneven" },
        { type: "comparisonTable", caption: "June at the two selected mountain areas", columns: ["Destination", "Hiking-hour mean", "Wet days", "Modelled snow days", "Daylight"], rows: [
          { label: "Mount Rainier", values: ["9.8 °C", "43.71%", "70.76%", "15.8 h"] },
          { label: "Olympic", values: ["12.9 °C", "44.00%", "12.95%", "15.9 h"] },
        ], evidenceKey: "washington-june" },
        { type: "paragraph", text: "Our climate data support a June recommendation for the selected area in Olympic. The Mount Rainier area has too much snow in June to qualify. This does not mean all Olympic mountain routes are open, or that no walking is possible anywhere at Mount Rainier. It means the climate screen treats the sampled points differently. Their June precipitation totals are 96.0 and 86.5 millimetres respectively, despite the near-identical wet-day frequency. Neither figure tells you how many wet hours will overlap your walks. If June is your only travel window, choose actual trails from current condition reports rather than treating the long daylight budget as proof that a summer mountain itinerary is ready." },
        { type: "heading", level: 2, text: "July changes the comparison substantially" },
        { type: "paragraph", text: "From June to July, Mount Rainier's hiking-hour mean rises by 6.0 °C to 15.8 °C. Its modelled snow-day share falls to 10.41 percent and wet days to 20.65 percent. Olympic reaches 17.2 °C, with 1.29 percent modelled snow days and 21.11 percent wet days. Both July points pass the climate gate and both months appear in their destination's best-month list. The persistent snow signal at Mount Rainier is a reason to check a chosen route, not a basis for calculating the chance that your particular hike will cross snow. Monthly averages also cannot identify the exact date of melt-out within July or how a high-snow winter changes it." },
        { type: "timeline", caption: "Mount Rainier's progression from early to late summer", points: [
          { label: "June", value: "70.76% modelled snow days", detail: "9.8 °C hiking-hour mean; outside the recommendation gate." },
          { label: "July", value: "10.41% modelled snow days", detail: "15.8 °C mean; lowest monthly precipitation total at 29.5 mm." },
          { label: "August", value: "0.00% published snow days", detail: "16.2 °C mean; lowest wet-day frequency at 19.91%." },
        ], evidenceKey: "washington-summer" },
        { type: "heading", level: 2, text: "July or August depends on which park and which measure" },
        { type: "paragraph", text: "At Mount Rainier, August has slightly fewer wet days than July, but more total precipitation: 36.4 versus 29.5 millimetres. The annual minimum therefore changes month depending on the measure. At Olympic, July wins both comparisons, with 21.11 percent wet days and 41.0 millimetres, against August's 23.78 percent and 58.9 millimetres. Both areas publish zero modelled snow-day frequency in August; that rounded area statistic is not a guarantee of snow-free trails or peaks. August is also only slightly warmer, by 0.4 °C at Mount Rainier and 0.3 °C at Olympic. You are not choosing between entirely different temperature seasons." },
        { type: "monthStrip", caption: "Late-summer daytime distributions, beyond the monthly mean", months: [
          { month: 8, label: "Mount Rainier in August", note: "9.0–23.2 °C: 10th-to-90th percentile of hiking-hour samples.", href: links.destinationMonth("en", "mount-rainier", 8) },
          { month: 8, label: "Olympic in August", note: "11.4–24.2 °C: the equivalent daytime percentile range.", href: links.destinationMonth("en", "olympic", 8) },
        ], evidenceKey: "washington-summer" },
        { type: "paragraph", text: "Those ranges describe sampled daytime temperatures, not overnight lows or forecast bounds. The sampling window is local 08:00–18:00, limited to daylight. Our precipitation measures count complete local days with at least one millimetre of total precipitation, including liquid and frozen water. They cannot establish thunderstorm timing, smoke exposure or visibility. Nor does a lower snow-day share validate a river crossing or confirm that a road is open. Keep the historical climate comparison for choosing a season, and use current park information for the practical decision about where to walk." },
        { type: "heading", level: 2, text: "September retains a climate case, with a smaller time budget" },
        { type: "paragraph", text: "September remains in both best-month lists. Mount Rainier averages 12.7 °C during hiking hours, with 29.81 percent wet days, 70.4 millimetres of precipitation and 2.95 percent modelled snow days. Olympic averages 14.4 °C, with 32.00 percent wet days, 89.7 millimetres and a published zero snow-day share. Both have 12.5 hours of daylight, which is 2.9 hours less than Mount Rainier's July value and 3.0 less than Olympic's. September therefore keeps a warmer-season climate case without keeping July's daylight. October changes more sharply: precipitation totals rise to 170.3 and 220.6 millimetres, while modelled snow days increase in both areas. A longer calendar season is not the same as an unchanged hiking plan." },
        { type: "caveat", text: "These project-defined historical averages use ERA5-Land areas at 46.799999, −121.699997 (Mount Rainier) and 47.799999, −123.600006 (Olympic). The wider dataset remains provisional. Astronomical daylight is not sunshine or safe walking time. Area-wide wind is excluded from scoring and does not resolve exposed-trail conditions. The photograph illustrates Mount Rainier and does not document the sampled area or current snow cover. Use the official trail reports below to check your itinerary close to departure." },
        { type: "destinationLinks", heading: "Compare the months that matter to your trip", links: [
          { label: "Mount Rainier in June", href: links.destinationMonth("en", "mount-rainier", 6), detail: "Inspect the early-summer snow signal before building an itinerary." },
          { label: "Mount Rainier in August", href: links.destinationMonth("en", "mount-rainier", 8), detail: "Compare the later-summer temperature and precipitation record." },
          { label: "Olympic through the year", href: links.destination("en", "olympic"), detail: "Read the mountain area's calendar, separate from the coast." },
          { label: "Hiking finder", href: links.finder("en"), detail: "Check other destinations for your available month." },
          { label: "Methodology", href: links.methodology("en"), detail: "Understand snow presence, wet days and the recommendation gate." },
        ] },
        { type: "destinationLinks", heading: "Check current conditions with the parks", links: [
          { label: "Mount Rainier trail conditions", href: "https://www.nps.gov/mora/planyourvisit/trails-and-backcountry-camp-conditions.htm", detail: "Read dated trail and backcountry reports before choosing a route." },
          { label: "Olympic trail conditions", href: "https://www.nps.gov/olym/planyourvisit/wilderness-trail-conditions.htm", detail: "Check the report for the specific trail, including its update date." },
        ] },
      ],
    },
    de: {
      title: "Mount Rainier und Olympic: beste Zeit zum Bergwandern",
      description: "Unsere Daten 1991–2025 vergleichen Mount Rainier und Olympic: Schnee im Juni, Niederschlag im Juli und August sowie kürzere Septembertage.",
      heroAlt: "Mount Rainier über Wolken mit felsigen Hängen, Wald und einzelnen Schneefeldern im Vordergrund",
      category: "seasonal",
      readingMinutes: 7,
      blocks: [
        { type: "paragraph", text: "Juli bis September bilden in unserem Datensatz die stärkste gemeinsame Klimaauswahl für Bergwanderungen am Mount Rainier und in Olympic. Juni verlangt einen genaueren Vergleich. Die beiden ausgewählten Flächen besitzen fast dieselbe Häufigkeit nasser Junitage, zeigen aber sehr unterschiedliche Schneesignale: 70,76 Prozent der Tage am Mount Rainier und 12,95 Prozent in Olympic. Eine einfache Suche nach dem Beginn der sommerlichen Wandersaison in Washington kann diesen Unterschied verdecken. Dieser Beitrag vergleicht die veröffentlichten Daten von 1991 bis 2025 und erklärt, wann sich die Kompromisse verändern. Beschrieben werden die ausgewählten Flächen im Gebirge, nicht sämtliche Wege beider Nationalparks und auch nicht Olympics Küste oder tiefer gelegener Regenwald." },
        { type: "metricCallout", label: "Unterschied der modellierten Schneetage im Juni", value: "57,81 Prozentpunkte", detail: "Mount Rainier 70,76%, Olympic 12,95%. Das sind Häufigkeiten lokaler Tage in verschiedenen Gebieten im Klimamodell, keine verschneiten Flächenanteile der Nationalparks.", evidenceKey: "washington-june" },
        { type: "paragraph", text: "Das Klimamodell verwendet für das Gebiet am Mount Rainier eine Höhe von 1.601,5 Metern und für das Gebiet im Olympic-Nationalpark 1.215,9 Meter. Sowohl Ort als auch Höhe unterscheiden sich. Der Abstand lässt sich deshalb nicht in eine allgemeine Höhenregel umrechnen. Ein modellierter Schneetag zählt, sobald irgendeine Probe im vollständigen lokalen Tag zehn Prozent Schneebedeckung oder zwei Zentimeter physische Schneehöhe erreicht. Beschrieben wird vorhandener Schnee einschließlich liegen gebliebenen Schnees, keine Anzahl frischer Schneefälle. Welcher Weg schon frei ist, lässt sich daraus nicht ablesen. Der große Juniunterschied bleibt trotzdem nützlich: Er warnt davor, Erwartungen an die Bergsaison eines Ziels wegen ähnlicher Niederschlagshäufigkeiten einfach auf das andere zu übertragen." },
        { type: "heading", level: 2, text: "Juni bietet lange Tage, aber keine einheitliche Bergsaison" },
        { type: "comparisonTable", caption: "Juni in zwei ausgewählten Gebieten im Gebirge", columns: ["Ziel", "Mittel im Wanderfenster", "Nasse Tage", "Modellierte Schneetage", "Tageslicht"], rows: [
          { label: "Mount Rainier", values: ["9,8 °C", "43,71%", "70,76%", "15,8 h"] },
          { label: "Olympic", values: ["12,9 °C", "44,00%", "12,95%", "15,9 h"] },
        ], evidenceKey: "washington-june" },
        { type: "paragraph", text: "Für das untersuchte Gebiet im Olympic-Nationalpark empfehlen unsere Klimadaten den Juni. Am Mount Rainier fällt der Juni wegen des häufigen Schnees aus der Empfehlung. Das bedeutet weder, dass alle Olympic-Bergwege offen sind, noch dass am Mount Rainier überhaupt keine Wanderung möglich wäre. Die Klimaauswahl behandelt lediglich die erfassten Punkte unterschiedlich. Die Juni-Niederschlagssummen betragen 96,0 beziehungsweise 86,5 Millimeter, obwohl die Häufigkeit nasser Tage fast gleich ist. Keine Zahl verrät, wie viele nasse Stunden Ihre Wanderungen betreffen. Falls nur Juni für die Reise infrage kommt, wählen Sie konkrete Wege anhand aktueller Zustandsberichte aus. Die lange Tagesdauer allein belegt nicht, dass eine sommerliche Bergroute bereits passende Verhältnisse besitzt." },
        { type: "heading", level: 2, text: "Juli verändert den Vergleich deutlich" },
        { type: "paragraph", text: "Vom Juni zum Juli steigt das Mittel im Wanderfenster am Mount Rainier um 6,0 °C auf 15,8 °C. Sein modellierter Schneetageanteil fällt auf 10,41 Prozent, nasse Tage sinken auf 20,65 Prozent. Olympic erreicht 17,2 °C mit 1,29 Prozent modellierten Schneetagen und 21,11 Prozent nassen Tagen. Beide Julipunkte bestehen das Klimakriterium und stehen in der jeweiligen Bestmonatsliste. Das verbleibende Schneesignal am Mount Rainier ist Anlass, eine bestimmte Route zu prüfen. Es erlaubt keine Berechnung der Wahrscheinlichkeit, auf genau Ihrer Wanderung Schnee zu queren. Monatsmittel verraten außerdem weder den genauen Ausaperungstermin innerhalb des Juli noch dessen Verschiebung nach einem besonders schneereichen Winter." },
        { type: "timeline", caption: "Mount Rainier vom frühen zum späten Sommer", points: [
          { label: "Juni", value: "70,76% modellierte Schneetage", detail: "9,8 °C im Wanderfenster; außerhalb des Empfehlungskriteriums." },
          { label: "Juli", value: "10,41% modellierte Schneetage", detail: "15,8 °C im Mittel; kleinste Niederschlagssumme mit 29,5 mm." },
          { label: "August", value: "0,00% veröffentlichte Schneetage", detail: "16,2 °C im Mittel; geringste Häufigkeit nasser Tage mit 19,91%." },
        ], evidenceKey: "washington-summer" },
        { type: "heading", level: 2, text: "Juli oder August hängt vom Park und von der Kennzahl ab" },
        { type: "paragraph", text: "Am Mount Rainier besitzt August etwas weniger nasse Tage als Juli, aber mehr Gesamtniederschlag: 36,4 statt 29,5 Millimeter. Das jährliche Minimum wechselt also je nach Kennzahl den Monat. In Olympic gewinnt Juli beide Vergleiche mit 21,11 Prozent nassen Tagen und 41,0 Millimetern gegenüber 23,78 Prozent und 58,9 Millimetern im August. Beide Flächen veröffentlichen für August einen Schneetageanteil von null. Diese gerundete Angabe für das untersuchte Gebiet garantiert keine schneefreien Wege oder Gipfel. August ist außerdem nur wenig wärmer: um 0,4 °C am Mount Rainier und 0,3 °C in Olympic. Sie entscheiden hier nicht zwischen völlig verschiedenen Temperatursaisons, sondern zwischen kleineren Unterschieden innerhalb des Sommers." },
        { type: "monthStrip", caption: "Spätsommerliche Tagesverteilungen hinter dem Monatsmittel", months: [
          { month: 8, label: "Mount Rainier im August", note: "9,0–23,2 °C: 10. bis 90. Perzentil der Proben im Wanderfenster.", href: links.destinationMonth("de", "mount-rainier", 8) },
          { month: 8, label: "Olympic im August", note: "11,4–24,2 °C: die entsprechende Perzentilspanne am Tag.", href: links.destinationMonth("de", "olympic", 8) },
        ], evidenceKey: "washington-summer" },
        { type: "paragraph", text: "Diese Spannen beschreiben erfasste Tagestemperaturen, keine nächtlichen Tiefstwerte oder Vorhersagegrenzen. Berücksichtigt werden lokale Stunden von 08 bis 18 Uhr, soweit sie ins Tageslicht fallen. Unsere Häufigkeit nasser Tage zählt vollständige lokale Tage mit mindestens einem Millimeter Gesamtniederschlag einschließlich flüssigen und gefrorenen Wassers. Daraus folgen keine Gewitterzeitpunkte, Rauchbelastungen oder Sichtweiten. Auch ein kleinerer Schneetageanteil bestätigt weder eine passierbare Flussquerung noch eine offene Zufahrtsstraße. Verwenden Sie den historischen Klimavergleich für die Saisonwahl und aktuelle Parkinformationen für die praktische Entscheidung, auf welchem Weg Sie tatsächlich wandern möchten." },
        { type: "heading", level: 2, text: "September behält Klimavorteile, aber ein kleineres Zeitbudget" },
        { type: "paragraph", text: "September bleibt in beiden Bestmonatslisten. Am Mount Rainier beträgt sein Mittel im Wanderfenster 12,7 °C, bei 29,81 Prozent nassen Tagen, 70,4 Millimetern Niederschlag und 2,95 Prozent modellierten Schneetagen. Olympic erreicht 14,4 °C mit 32,00 Prozent nassen Tagen, 89,7 Millimetern und einem veröffentlichten Schneetageanteil von null. Beide besitzen 12,5 Stunden Tageslicht: 2,9 Stunden weniger als der Juliwert am Mount Rainier und 3,0 weniger als in Olympic. September behält somit Argumente einer wärmeren Jahreszeit, ohne Julis Tageslänge mitzubringen. Oktober verändert den Vergleich stärker: Die Niederschlagssummen steigen auf 170,3 und 220,6 Millimeter, gleichzeitig nehmen in beiden Flächen die modellierten Schneetage zu. Eine längere kalendarische Saison ist deshalb kein unveränderter Wanderplan." },
        { type: "caveat", text: "Diese projektspezifischen historischen Mittel verwenden Flächen im Klimamodell ERA5-Land bei 46.799999, −121.699997 (Mount Rainier) und 47.799999, −123.600006 (Olympic). Der übergeordnete Datensatz bleibt vorläufig. Astronomisches Tageslicht ist weder Sonnenschein noch sichere Gehzeit. Großräumiger Wind aus dem Klimamodell ist aus der Bewertung ausgeschlossen und löst ausgesetzte Wegverhältnisse nicht auf. Das Foto zeigt Mount Rainier, dokumentiert aber weder die erfasste Fläche noch die aktuelle Schneelage. Prüfen Sie Ihre Route kurz vor der Abreise anhand der offiziellen Wegberichte unten." },
        { type: "destinationLinks", heading: "Die für Ihre Reise wichtigen Monate vergleichen", links: [
          { label: "Mount Rainier im Juni", href: links.destinationMonth("de", "mount-rainier", 6), detail: "Das frühsommerliche Schneesignal vor der Routenplanung prüfen." },
          { label: "Mount Rainier im August", href: links.destinationMonth("de", "mount-rainier", 8), detail: "Temperatur und Niederschlag des späteren Sommers vergleichen." },
          { label: "Olympic im Jahresverlauf", href: links.destination("de", "olympic"), detail: "Die Monatswerte für das untersuchte Gebiet im Gebirge ansehen." },
          { label: "Wanderfinder", href: links.finder("de"), detail: "Andere Ziele für Ihren möglichen Reisemonat prüfen." },
          { label: "Methodik", href: links.methodology("de"), detail: "Vorhandenen Schnee, nasse Tage und das Empfehlungskriterium verstehen." },
        ] },
        { type: "destinationLinks", heading: "Aktuelle Verhältnisse bei den Nationalparks prüfen", links: [
          { label: "Wegzustände am Mount Rainier", href: "https://www.nps.gov/mora/planyourvisit/trails-and-backcountry-camp-conditions.htm", detail: "Datierte Weg- und Wildnisberichte vor der Routenwahl lesen." },
          { label: "Wegzustände in Olympic", href: "https://www.nps.gov/olym/planyourvisit/wilderness-trail-conditions.htm", detail: "Den Bericht zum konkreten Weg einschließlich Aktualisierungsdatum prüfen." },
        ] },
      ],
    },
  },
};
