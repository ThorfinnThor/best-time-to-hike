import type { Locale, PublicDestination } from "@/lib/data/types";
import { monthName, monthSpan, seasonRange } from "@/lib/i18n/config";
import { getComparison, getDestination, getManifest, getRanking } from "@/lib/data/load";
import { profileFor } from "@/lib/seo/profile";
import { areaById, areaProfile } from "@/lib/seo/areas";
import { t, taxonomyLabel, withArticle } from "@/lib/i18n/dict";
import { evaluateIndexability } from "@/lib/seo/indexability";
import { longformSections } from "@/lib/seo/longform";
import type { PageId } from "@/lib/i18n/resolve";
import { siteMayBeIndexed } from "@/lib/seo/crawl-policy";
import { editorialDestinationApproved } from "@/lib/seo/editorial-index";
import { blogIndexMayBeIndexed, blogPostMayBeIndexed, getBlogPost } from "@/lib/blog/content";
import { countryName, destinationName } from "@/lib/i18n/names";

/**
 * Title, description and index decision per page.
 *
 * The index decision matters more than the markup. This catalogue can render
 * destination-month pages that differ only in their numbers, and publishing
 * them is a doorway pattern regardless of how good the structured data is. So
 * the rule is: index the pages that answer a question with substance, and let
 * the rest stay crawlable but out of the index. The target is a few hundred
 * strong pages, not a few thousand thin ones.
 *
 *   destination, recommendable   index      unique long-form article
 *   destination, withheld        noindex    provenance page, no recommendation
 *   month, any                   noindex    linked and crawlable, never an entry
 *                                           point; the destination page makes
 *                                           the same claim with more around it
 *   ranking, comparison          index      genuinely different lists
 *   theme and area rankings      noindex    filtered slices and template summaries
 *   finder, legal pages          noindex    tool and boilerplate
 */
export interface PageSeo { title: string; description: string; index: boolean; reasons: string[] }

/** Social card metadata, shared by OpenGraph and Twitter. */
export interface PageSocial { title: string; description: string; url: string; image: string }

const clamp = (text: string, max = 155) => text.length <= max ? text : `${text.slice(0, max - 1).replace(/[\s,;.]+\S*$/, "")}…`;
const publicDatasetStatus = () => siteMayBeIndexed(getManifest().datasetStatus) ? "production" as const : getManifest().datasetStatus;
const publicIndexingEnabled = () => siteMayBeIndexed(getManifest().datasetStatus);

function destinationSeo(destination: PublicDestination, locale: Locale): PageSeo {
  const de = locale === "de";
  const p = profileFor(destination);
  const sections = longformSections(destination, locale);
  const words = sections.reduce((sum, section) => sum + section.paragraphs.join(" ").split(/\s+/).length, 0);

  const season = seasonRange(p.eligibleMonths, locale);
  const name = destinationName(destination, locale);
  const title = p.seasonShape === "withheld"
    ? (de ? `${name}: warum wir keine Wanderzeit empfehlen` : `${name}: why we recommend no hiking season`)
    : p.seasonShape === "year-round"
      // Searchers ask for "the best time" to hike a place, so every recommendable
      // destination leads with that phrase, year-round ones included.
      ? (p.peakMonth
          ? (de ? `Beste Wanderzeit für ${name}: ganzjährig, am besten ${monthName(p.peakMonth, locale)}` : `Best time to hike ${name}: year-round, best in ${monthName(p.peakMonth, locale)}`)
          : (de ? `Beste Wanderzeit für ${name}: ganzjährig` : `Best time to hike ${name}: year-round`))
      // "Best time to hike X" asks for a season, so name the recommendable span
      // when it is one consecutive run; otherwise fall back to the peak month.
      : season
        ? (de ? `Beste Wanderzeit für ${name}: ${season}` : `Best time to hike ${name}: ${season}`)
        : p.peakMonth
          ? (de ? `Beste Wanderzeit für ${name}: ${monthName(p.peakMonth, locale)}` : `Best time to hike ${name}: ${monthName(p.peakMonth, locale)}`)
          : (de ? `Beste Wanderzeit für ${name}` : `Best time to hike ${name}`);

  const description = clamp(p.seasonShape === "withheld"
    ? (de ? `Kein Monat in ${name} erfüllt unsere Klimakriterien. Was die ERA5-Land-Daten von 1991 bis 2025 zeigen und warum wir die Empfehlung zurückhalten.`
          : `No month at ${name} clears our climate criteria. What the 1991-2025 ERA5-Land record shows, and why we withhold the recommendation.`)
    : (de ? `${p.eligibleMonths.length} von zwölf Monaten ${p.eligibleMonths.length === 1 ? "ist" : "sind"} empfehlenswert${p.peakMonth ? `, am besten ${monthName(p.peakMonth, locale)}` : ""}. Temperatur, Regen, Schnee und Tageslicht aus dem historischen Zeitraum 1991 bis 2025.`
          : `${p.eligibleMonths.length} of twelve months ${p.eligibleMonths.length === 1 ? "is" : "are"} recommendable${p.peakMonth ? `, ${monthName(p.peakMonth, locale)} most of all`: ""}. Temperature, rain, snow and daylight from the 1991-2025 historical period.`));

  const decision = evaluateIndexability({
    resultCount: p.eligibleMonths.length,
    dataCompleteness: Math.min(...destination.months.map((month) => month.metrics.dataCompleteness)),
    uniqueInsightCount: sections.length,
    hasUniqueTitle: true, hasUniqueH1: true, hasCanonical: true,
    internalLinkCount: destination.alternatives.length + 2,
    createsCannibalization: false,
    containsUnsupportedClaims: false,
    // Editorial indexing approval removes only the release-status reason. The
    // completeness, uniqueness and safety gates below still apply.
    datasetStatus: publicDatasetStatus(),
  });
  const editoriallyApproved = publicIndexingEnabled() && editorialDestinationApproved(destination.slug);
  const reasons = decision.reasons.filter((reason) => !(editoriallyApproved && reason === "low-confidence"));
  if (!editoriallyApproved) reasons.push("destination-not-in-editorial-index-set");
  if (p.seasonShape === "withheld") reasons.push("withheld-destination-makes-no-recommendation");
  if (words < 120) reasons.push("thin-article");
  return {title, description, index: reasons.length === 0, reasons};
}

function monthSeo(destination: PublicDestination, monthNumber: number, locale: Locale): PageSeo {
  const de = locale === "de";
  const data = destination.months[monthNumber - 1];
  const label = monthName(monthNumber, locale);
  const isBest = destination.bestMonths.includes(monthNumber);
  const name = destinationName(destination, locale);
  const eligible = Boolean(data?.recommendationEligible);

  const title = eligible
    ? (de ? `${name} im ${label} erwandern` : `Hiking ${name} in ${label}`)
    : (de ? `${name} im ${label}: nicht empfohlen` : `${name} in ${label}: not recommended`);

  const description = clamp(eligible && data
    ? (de ? `Rund ${Math.round(data.metrics.temperatureHikingMeanC)} Grad, Regen an ${Math.round(data.metrics.wetDayProbability * 100)} Prozent der Tage und ${Math.round(data.metrics.daylightHoursMean)} Stunden Tageslicht im historischen Zeitraum 1991 bis 2025.`
          : `About ${Math.round(data.metrics.temperatureHikingMeanC)} degrees, rain on ${Math.round(data.metrics.wetDayProbability * 100)} percent of days and ${Math.round(data.metrics.daylightHoursMean)} hours of daylight in the 1991-2025 historical period.`)
    : (de ? `Für diesen Monat halten wir eine Wanderempfehlung zurück. Welche Klimakomponente die Schwelle unterschreitet und was die Daten stattdessen zeigen.`
          : `We withhold a hiking recommendation for this month. Which climate component falls below the threshold, and what the record shows instead.`));

  // No month page is indexed. Best months were the exception, and that was
  // still 1,810 pages across both locales, built from one template and
  // differing only in a month name and six numbers — which is the doorway
  // pattern whatever the structured data says.
  //
  // They are not junk: a reader who arrives at a destination and wants August
  // should have this page, and it is linked, crawlable and carries its own
  // canonical. It is a poor entry point rather than a poor page. The claim it
  // makes is already made, with more around it, on the destination page that
  // names its best months, and that page is the one competing for the query.
  const reasons: string[] = ["month-page-not-an-entry-point"];
  if (!eligible) reasons.push("month-withheld-by-recommendation-gate");
  else if (!isBest) reasons.push("not-a-best-month-structurally-repetitive");
  if (!publicIndexingEnabled()) reasons.push("public-indexing-not-approved");
  return {title, description, index: false, reasons};
}

export function pageSeo(page: PageId, locale: Locale): PageSeo {
  const de = locale === "de";
  switch (page.kind) {
    case "destination": {
      const destination = getDestination(page.slug);
      return destination ? destinationSeo(destination, locale)
        : {title: "BestTimeToHike", description: "", index: false, reasons: ["unknown-destination"]};
    }
    case "destinationMonth": {
      const destination = getDestination(page.slug);
      return destination ? monthSeo(destination, page.month, locale)
        : {title: "BestTimeToHike", description: "", index: false, reasons: ["unknown-destination"]};
    }
    case "rankingIndex":
    case "themeIndex": return {
      title: page.kind === "themeIndex" ? t(locale).ranking.themes[page.theme] : t(locale).ranking.heading,
      description: t(locale).ranking.chooseMonthIntro,
      index: false, reasons: ["month-selection-navigation"]};
    case "ranking": {
      // These pages already sit on page one for "where to hike in <month>"; a
      // snippet that names the count and the leaders is what earns the click.
      const entries = getRanking(page.month).entries;
      const leaders = entries.slice(0, 3).map((entry) => destinationName(entry, locale)).join(", ");
      return {
        // Worded after the searches that reach these pages ("where to hike in
        // March", "hiking in December", "best places to hike in April").
        title: de ? `Wandern im ${monthName(page.month, locale)}: die ${entries.length} besten Wanderziele` : `Where to hike in ${monthName(page.month, locale)}: the ${entries.length} best hiking destinations`,
        description: clamp(de
          ? `${entries.length} Ziele erfüllen im ${monthName(page.month, locale)} unsere Klimakriterien, sortiert nach Wanderwert.${leaders ? ` Vorne: ${leaders}.` : ""}`
          : `${entries.length} destinations clear our climate criteria in ${monthName(page.month, locale)}, ranked by hiking suitability.${leaders ? ` Leading: ${leaders}.` : ""}`),
        index: publicIndexingEnabled(),
        reasons: publicIndexingEnabled() ? [] : ["public-indexing-not-approved"]};
    }
    case "areaRanking": {
      const area = areaById(page.area);
      if (!area) return {title: "BestTimeToHike", description: "", index: false, reasons: ["unknown-area"]};
      const profile = areaProfile(area);
      const label = taxonomyLabel(locale, area.kind === "continent" ? "continents" : "regions", area.id);
      const peak = monthSpan(profile.peakMonths, locale);
      const leaders = area.destinations.slice(0, 3).map((destination) => destinationName(destination, locale)).join(", ");
      return {
        title: de ? `${label}: beste Wanderzeit und Ziele` : `Hiking ${withArticle(area.id, label)}: when to go and where`,
        description: clamp(de
          ? `Beste Zeit: ${peak}. ${area.destinations.length} Ziele von ${profile.elevationMinM} bis ${profile.elevationMaxM} Metern, vorne ${leaders}.`
          : `Best time: ${peak}. ${area.destinations.length} destinations from ${profile.elevationMinM} to ${profile.elevationMaxM} metres, led by ${leaders}.`),
        // Crawlable, not indexed. Every area page is the same template over a
        // different subset of destinations, with prose generated from the
        // figures. After the December 2026 visibility loss the operator chose
        // to keep such pages out of the index (scaled-content risk); they
        // ranked at positions 50-90 and drew no clicks.
        index: false,
        reasons: ["template-summary-of-destination-pages"]};
    }
    case "themeRanking": return {
      title: t(locale).ranking.themeTitle(t(locale).ranking.themes[page.theme], monthName(page.month, locale)),
      description: clamp(de
        ? `Eine gefilterte Auswahl für ${monthName(page.month, locale)} aus dem historischen Zeitraum 1991 bis 2025.`
        : `A filtered shortlist for ${monthName(page.month, locale)}, drawn from the 1991-2025 historical period.`),
      // Crawlable, not indexed: a filtered slice of the month ranking, so 72
      // near-duplicates of 24 pages that answer the same question.
      index: false,
      reasons: ["filtered-subset-of-month-ranking"]};
    case "blogIndex": {
      const indexable = publicIndexingEnabled() && blogIndexMayBeIndexed();
      return {
        title: de ? "Blog: Wanderentscheidungen mit Daten" : "Blog: hiking decisions explained with data",
        description: de
          ? "Eigenständige Beiträge zu Wanderzeiten, historischen Klimadaten und praktischer Reiseplanung."
          : "Original reads on hiking seasons, historical climate data and practical trip planning.",
        index: indexable,
        reasons: indexable ? [] : ["blog-not-yet-published"],
      };
    }
    case "blogPost": {
      const post = getBlogPost(page.slug);
      if (!post) return {title: "BestTimeToHike", description: "", index: false, reasons: ["unknown-blog-post"]};
      const translation = post.translations[locale];
      const indexable = publicIndexingEnabled() && blogPostMayBeIndexed(post);
      return {
        title: translation.title,
        description: translation.description,
        index: indexable,
        reasons: indexable ? [] : ["blog-post-not-approved"],
      };
    }
    case "compare": {
      const comparison = getComparison(page.slug);
      const first = getDestination(comparison.destinations[0]);
      const second = getDestination(comparison.destinations[1]);
      if (!first || !second) return {title: "BestTimeToHike", description: "", index: false, reasons: ["unknown-comparison-destination"]};
      const indexingApproved = publicIndexingEnabled();
      const reasons = [
        ...(!indexingApproved ? ["public-indexing-not-approved"] : []),
        ...(!comparison.indexable ? ["comparison-not-approved-for-indexing"] : []),
      ];
      return {
        title: de ? `${destinationName(first, locale)} vs. ${destinationName(second, locale)}: Wanderzeiten im Vergleich` : `${destinationName(first, locale)} vs ${destinationName(second, locale)}: hiking seasons compared`,
        description: clamp(de
          ? `${destinationName(first, locale)} und ${destinationName(second, locale)} Monat für Monat vergleichen: Temperatur, Regen, Schnee und Wandereignung aus dem historischen Zeitraum 1991 bis 2025.`
          : `Compare ${destinationName(first, locale)} and ${destinationName(second, locale)} month by month: temperature, rain, snow and hiking suitability from the 1991-2025 historical period.`),
        index: reasons.length === 0,
        reasons,
      };
    }
    case "home": return {
      title: de ? "Finde deine beste Wanderzeit" : "Find your best hiking season",
      description: clamp(de
        ? "Wanderziele nach Monat, Temperatur, Regen und Schnee vergleichen, auf Basis des historischen ERA5-Land-Zeitraums 1991 bis 2025."
        : "Compare hiking destinations by month, temperature, rain and snow, using the ERA5-Land 1991-2025 historical period."),
      index: publicIndexingEnabled(),
      reasons: publicIndexingEnabled() ? [] : ["public-indexing-not-approved"]};
    case "compareTool": return {
      title: de ? "Wanderziele vergleichen" : "Compare hiking destinations",
      description: clamp(de
        ? "Stelle Ziele nebeneinander und sieh Monat für Monat, wann sie empfehlenswert sind."
        : "Put destinations side by side and see month by month when each one is recommendable."),
      // A tool whose output depends on what the reader picks, like the finder.
      index: false, reasons: ["interactive-tool-not-a-document"]};
    case "globe": {
      // A shareable visual, and a document too: the page carries a written
      // month-by-month summary with the leading destinations, so it earns an
      // index slot where the finder (results only on the client) does not.
      const indexable = publicIndexingEnabled();
      return {
        title: de ? "Wander-Globus: wo gerade Wandersaison ist, Monat für Monat" : "Hiking globe: where the hiking season is, month by month",
        description: clamp(de
          ? "Ein 3D-Globus mit 315 Wanderzielen, eingefärbt nach dem historischen Klima jedes Monats. Drück auf Play und sieh, wie die Wandersaison um die Welt wandert."
          : "A 3D globe of 315 hiking destinations, coloured by each month's historical climate. Press play and watch the hiking season travel around the world."),
        index: indexable,
        reasons: indexable ? [] : ["public-indexing-not-approved"]};
    }
    case "finder": return {
      title: de ? "Wanderziel-Finder" : "Hiking destination finder",
      description: clamp(de ? "Filtere Wanderziele nach Monat, Region, Temperatur und Gelände." : "Filter hiking destinations by month, region, temperature and terrain."),
      index: false, reasons: ["interactive-tool-not-a-document"]};
    case "info": {
      const isEditorialPage = page.key === "methodology" || page.key === "about";
      if (!isEditorialPage) {
        // Legal and credits pages: the tab must say what the page is, so the
        // title and description come from the page's own heading and lead.
        const info = t(locale).info[page.key];
        return {title: info.title, description: clamp(info.paragraphs[0]), index: false, reasons: ["boilerplate-page"]};
      }
      const indexable = publicIndexingEnabled();
      return {
        title: de ? (page.key === "methodology" ? "So funktioniert der Wanderwert" : "Über BestTimeToHike")
                  : (page.key === "methodology" ? "How the hiking score works" : "About BestTimeToHike"),
        description: clamp(de ? "Methodik, Datenquellen und die Grenzen dieser Auswertung." : "Methodology, data sources and the limits of this analysis."),
        index: indexable,
        reasons: indexable ? [] : ["public-indexing-not-approved"]};
    }
  }
}
