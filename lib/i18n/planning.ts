import type { Locale } from "@/lib/data/types";

export const climateAreaNotes: Partial<Record<string, Record<Locale, string>>> = {
  annapurna: {
    de: "Die Klimadaten stammen aus dem südlichen Trekkinggebiet. In der Mitte des Massivs zeigt das Modell dauerhaft Gletschereis.",
    en: "The climate data cover the southern trekking area. The model shows permanent glacier ice in the middle of the massif.",
  },
  "everest-region": {
    de: "Die Klimadaten stammen aus dem tiefer gelegenen Khumbu-Tal entlang der Trekkingroute. Das Modell zeigt in der Mitte des Massivs dauerhaft Gletschereis.",
    en: "The climate data cover the lower Khumbu trekking corridor. The model shows permanent glacier ice in the middle of the massif.",
  },
  grindelwald: {
    de: "Wir nutzen ein Gebiet westlich von Grindelwald. In der ursprünglich betrachteten Fläche deuteten einige Werte auf Gletschereis hin.",
    en: "We use an area west of Grindelwald. Some values from the original area indicated glacier ice.",
  },
  zermatt: {
    de: "Wir nutzen ein Wandergebiet westlich von Zermatt. Für das zuerst betrachtete Gebiet im Osten zeigt das Modell dauerhaft Gletschereis.",
    en: "We use a hiking area west of Zermatt. The model shows permanent glacier ice in the original area to the east.",
  },
  "torres-del-paine": {
    de: "Die Klimadaten stammen aus dem östlichen Wandergebiet. Das Modell zeigt für das zuerst betrachtete Gebiet im Westen ein dauerhaftes Eisfeld.",
    en: "The climate data cover the eastern hiking area. The model shows a permanent ice field in the original area to the west.",
  },
  denali: {
    de: "Die Klimadaten stammen aus einem Gebiet am Savage River. Das zuerst betrachtete Gebiet am Denali zeigt ganzjährig Schnee.",
    en: "The climate data cover an area by the Savage River. The original area near Denali shows snow throughout the year.",
  },
};

export const planningCopy = {
  en: {
    eyebrow: "Plan with real conditions", glance: "Your month at a glance", season: "Compare the hiking year", tableHint: "Swipe sideways to compare all conditions →",
    best: "Start with these months", bestNote: "The existing model's best months. Compare the conditions below before choosing a route.",
    temperature: "Hiking-hour temperature", range: "Usual temperature range", rain: "Wet days per month", snow: "Days with modelled snow", heat: "Days reaching", daylight: "Daylight",
    mean: "Average during sampled hiking hours", percentile: "Middle 80% of sampled hiking-hour temperatures, not daily lows and highs.",
    wetNote: "Approximate historical frequency, not a forecast or a promise for your trip.", days: "days", precipitation: "Total precipitation", perMonth: "per month", percentDays: "of days",
    snowNote: "The figures count days with snow on the ground in the selected area. Check your trail for lingering snow even when the figure is 0%.",
    heatNote: "At least one sampled hiking hour reaches this temperature; it need not stay this hot all day.",
    daylightNote: "Average daylight length, not sunshine hours or a recommended hike duration.",
    scope: "What these numbers describe", scopeText: "The figures show typical weather for a small area at the elevation below. Higher trails, sheltered valleys and exposed ridges can have different conditions.",
    elevation: "Elevation used for climate data", coordinates: "Coordinates of the area", period: "Data period", wind: "Check the local mountain forecast for wind and gusts on exposed trails.",
    definitions: "How to read these figures", wetDefinition: "A wet day has at least", wetEnd: "mm of total precipitation (including snow water equivalent). It may rain for only part of the day.",
    snowDefinition: "A snow day meets either model threshold:", snowCover: "snow cover", snowDepth: "snow depth", or: "or",
    window: "Temperature sampling window (local time, limited to daylight):", month: "Month", recommendation: "Season guide", bestBadge: "Best month", available: "View month", unavailable: "No recommendation",
    tableNote: "Historical climate conditions, not a forecast. Months without a recommendation are not linked to a hiking recommendation page.",
    next: "Turn the climate into a trip", nextText: "Choose a specific route and check its distance, ascent, difficulty, current access and forecast. These are not supplied by the climate model.",
    routes: "Official hiking information", example: "Local route information; not a complete guide to every route in the destination.",
  },
  de: {
    eyebrow: "Mit konkreten Bedingungen planen", glance: "Dein Monat auf einen Blick", season: "Das Wanderjahr vergleichen", tableHint: "Seitlich wischen, um alle Bedingungen zu vergleichen →",
    best: "Mit diesen Monaten beginnen", bestNote: "Die besten Monate des bestehenden Modells. Vergleiche die Bedingungen unten, bevor du eine Route wählst.",
    temperature: "Temperatur zur Wanderzeit", range: "Üblicher Temperaturbereich", rain: "Nasse Tage pro Monat", snow: "Tage mit modelliertem Schnee", heat: "Tage mit mindestens", daylight: "Tageslicht",
    mean: "Durchschnitt der erfassten Wanderstunden", percentile: "Mittlere 80% der erfassten Temperaturen zur Wanderzeit, keine täglichen Tiefst- und Höchstwerte.",
    wetNote: "Ungefähre historische Häufigkeit, keine Vorhersage oder Zusage für deine Reise.", days: "Tage", precipitation: "Gesamtniederschlag", perMonth: "pro Monat", percentDays: "der Tage",
    snowNote: "Gezählt werden Tage mit Schnee am Boden im untersuchten Gebiet. Prüfe auch bei 0 % die Schneelage auf deinem Weg.",
    heatNote: "Mindestens eine erfasste Wanderstunde erreicht diese Temperatur, nicht unbedingt der ganze Tag.",
    daylightNote: "Mittlere Tageslichtdauer, keine Sonnenstunden oder empfohlene Wanderdauer.",
    scope: "Wofür diese Zahlen stehen", scopeText: "Die Zahlen zeigen, welches Wetter in einem kleinen Gebiet auf der unten angegebenen Höhe typisch ist. In Tälern, auf höheren Wegen und auf Graten kann es anders sein.",
    elevation: "Höhe der Klimadaten", coordinates: "Koordinaten des Gebiets", period: "Zeitraum", wind: "Wind und Böen auf ausgesetzten Wegen findest du in der lokalen Bergwettervorhersage.",
    definitions: "So liest du die Werte", wetDefinition: "Ein nasser Tag hat mindestens", wetEnd: "mm Gesamtniederschlag (einschließlich Schneewasseräquivalent). Es muss nicht den ganzen Tag regnen.",
    snowDefinition: "Ein Schneetag erfüllt mindestens eine Modellschwelle:", snowCover: "Schneebedeckung", snowDepth: "Schneehöhe", or: "oder",
    window: "Erfasste Wanderstunden (Ortszeit, auf Tageslicht begrenzt):", month: "Monat", recommendation: "Saisonorientierung", bestBadge: "Bester Monat", available: "Monat ansehen", unavailable: "Keine Empfehlung",
    tableNote: "Historische Klimabedingungen, keine Vorhersage. Monate ohne Empfehlung verlinken nicht auf eine Wanderempfehlung.",
    next: "Vom Klima zur konkreten Tour", nextText: "Wähle eine Route und prüfe Strecke, Aufstieg, Schwierigkeit, aktuellen Zugang und Wettervorhersage. Das Klimamodell liefert diese Angaben nicht.",
    routes: "Offizielle Wanderinformationen", example: "Lokale Routeninformationen, kein vollständiger Führer für alle Routen des Ziels.",
  },
} as const;
