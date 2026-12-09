import Link from "next/link";
import type { Comparison, ComponentScores, Locale, PublicDestination, Ranking } from "@/lib/data/types";
import { monthName, monthNameShort, themeKeys, themes } from "@/lib/i18n/config";
import { cellLabel, degreesC, metreRange, metres } from "@/lib/format";
import { t, taxonomyLabel } from "@/lib/i18n/dict";
import { destinationPath, links, rankingPath } from "@/lib/i18n/links";
import { areasFor, areasOpenIn, type Area } from "@/lib/seo/areas";
import { ExploreLinks } from "./ExploreLinks";
import { googleEarthUrl } from "@/lib/hiking/earth";
import { countryName, destinationName } from "@/lib/i18n/names";
import { blogPostsLinkingTo } from "@/lib/blog/content";
import { getDestination, getRanking } from "@/lib/data/load";
import { COMPONENT_KEYS, CRITICAL_COMPONENT_FLOOR, CRITICAL_COMPONENT_KEYS, type ComponentKey } from "@/lib/scoring/recommendations";
import { DestinationPlanning, MonthPlanning } from "./DestinationPlanning";
import { DestinationImage } from "@/components/media/DestinationImage";
import { RankingExplorer } from "./RankingMonths";
import { monthSummary } from "@/lib/hiking/month-summary";
import { AffiliateDestinationModules } from "@/components/affiliate/AffiliateDestinationModules";
import { routeAboveModel } from "@/lib/hiking/route-above-model";


function RecommendationReviewNotice({locale, destination}:{locale:Locale; destination:PublicDestination}) {
  const copy = t(locale).notices;
  if (!destination.recommendationHoldReason) return null;
  const cell = destination.representativeCell;
  return <aside className="method-note recommendation-review" role="status"><span>⚠</span><div><strong>{copy.holdTitle}</strong><p>{copy.holdBody}</p><p>{copy.selectedCell(cellLabel(cell.lat, cell.lon), metres(cell.modelElevationM, locale))}</p></div></aside>;
}

/** A route walked clearly above the selected cell; says so without touching the score. */
function RouteAboveModelNotice({locale, destination}:{locale:Locale; destination:PublicDestination}) {
  const entry = routeAboveModel(destination.id);
  if (!entry) return null;
  const copy = t(locale).notices;
  const heights = entry.routePoints.map((point)=>point.elevationM);
  return <aside className="method-note recommendation-review route-above-model" role="note"><span>⚠</span><div><strong>{copy.routeAboveModelTitle}</strong><p>{copy.routeAboveModelBody(entry.route, metres(entry.routeElevationM, locale), metres(destination.representativeCell.modelElevationM, locale))}</p><p>{copy.routeAboveModelRange(metreRange(Math.min(...heights), Math.max(...heights), locale))}</p></div></aside>;
}

/** Which critical components closed a month, for the summary on the detail page. */
function failing(components: ComponentScores): ComponentKey[] {
  return CRITICAL_COMPONENT_KEYS.filter((key) => components[key] <= CRITICAL_COMPONENT_FLOOR);
}

export function DestinationPage({destination,locale}:{destination:PublicDestination;locale:Locale}) {
  const copy = t(locale); const c = copy.destination;
  const held = destination.recommendationHoldReason === "persistent-snow";
  const unavailable = !destination.recommendationEligible;
  const hasEligibleMonth = destination.months.some((month)=>month.recommendationEligible);
  const cell = destination.representativeCell;
  const closed = destination.months.filter((month)=>!month.recommendationEligible);
  return <>
    
    <section className="destination-hero"><DestinationImage slug={destination.slug} name={destinationName(destination, locale)} className="destination-hero-photo" size="hero" priority/><span className="destination-hero-scrim" aria-hidden="true"/><div className="eyebrow">{countryName(destination, locale)} · {taxonomyLabel(locale, "regions", destination.region)}</div><div className="destination-title"><div><h1>{held ? c.titleHeld(destinationName(destination, locale)) : unavailable ? c.titleUnavailable(destinationName(destination, locale)) : c.title(destinationName(destination, locale))} </h1><p>{c.cellScope(metres(cell.modelElevationM, locale))}</p><a className="button" href={googleEarthUrl(destination)} target="_blank" rel="noopener noreferrer" title={c.explore3dHint}>{c.explore3d}{"\u00a0"}<span aria-hidden="true">↗</span></a></div></div><div className="topo-lines" aria-hidden="true"/></section>
    <RecommendationReviewNotice locale={locale} destination={destination}/>
    <RouteAboveModelNotice locale={locale} destination={destination}/>
    <DestinationPlanning destination={destination} locale={locale}/>
    {unavailable && !hasEligibleMonth && !held ? <aside className="method-note recommendation-review" role="status"><span>⚠</span><div><strong>{copy.notices.noEligibleMonthTitle}</strong><p>{copy.notices.noEligibleMonthBody}</p></div></aside> : null}
    <section className="content-section split"><div><span className="eyebrow">{unavailable ? c.provenanceEyebrow : c.elevation}</span><h2>{unavailable ? c.selectedCellHeading : c.referencePointHeading}</h2><p>{held ? c.heldBody : unavailable ? c.unavailableBody : c.scopeBody}</p><p>{cellLabel(cell.lat, cell.lon)} · {metres(cell.modelElevationM, locale)}</p></div><div className="elevation-list">{destination.elevationBands.map((band)=><div key={band.id}><span>{band.id.replaceAll("-"," ")}</span><strong>{metreRange(band.minM, band.maxM, locale)}</strong><small>{Math.round(band.weight*100)}% {copy.common.weight}</small></div>)}</div></section>
    {closed.length ? <section className="content-section closed-months"><div className="section-heading"><div><span className="eyebrow">{c.closedEyebrow}</span><h2>{c.closedHeading(closed.length)}</h2><p>{c.closedIntro}</p></div></div>
      <ul>{closed.map((month)=><li key={month.month}>
        <strong>{monthName(month.month,locale)}</strong>
        <span>{month.metrics ? degreesC(month.metrics.temperatureHikingMeanC, locale) : "—"}</span>
        <span>{month.metrics ? `${Math.round(month.metrics.wetDayProbability*100)}% ${copy.common.wetDays}` : "—"}</span>
        <span>{month.components ? c.closedReason(failing(month.components).map((key)=>copy.components[key]).join(", ")) : c.closedReasonUnknown}</span>
      </li>)}</ul>
    </section> : null}
    <section className="content-section"><div className="section-heading"><div><span className="eyebrow">{c.alternatives}</span><h2>{c.keepExploring}</h2></div></div><div className="card-grid">{destination.alternatives.map((slug)=>{const item=getDestination(slug)!;return <Link className="destination-card" href={destinationPath(locale,slug)} key={slug}><span>{item.countryCode}</span><h3>{destinationName(item, locale)}</h3><p>{item.bestMonths.map((month)=>monthName(month,locale)).join(" · ")}</p><strong>{c.exploreDestination}</strong></Link>})}</div></section>
    <ExploreLinks eyebrow={copy.explore.eyebrow} heading={copy.explore.destinationHeading(destinationName(destination, locale))} groups={[
      {title: copy.explore.areasGroup, links: areasFor(destination).map((area)=>({href: links.areaRanking(locale, area.id), label: areaLabel(area, locale)}))},
      // bestMonths is empty for a withheld destination, so it links to no ranking it is absent from.
      {title: copy.explore.monthsGroup, links: destination.bestMonths.map((month)=>({href: rankingPath(locale, month), label: monthName(month, locale)}))},
      {title: copy.explore.guidesGroup, links: blogPostsLinkingTo(links.destination(locale, destination.slug), locale).map((post)=>({href: links.blogPost(locale, post.slug), label: post.translations[locale].title}))},
    ]}/>
    <MethodNote locale={locale}/>
  </>;
}

/**
 * The components dragging a month's score down without withholding it.
 *
 * Recomputed here from the published components rather than exported as a list:
 * the caveat says a component is below the floor, this says which, and both
 * read the same threshold.
 */
function belowFloor(components: ComponentScores): ComponentKey[] {
  return COMPONENT_KEYS.filter((key) => !CRITICAL_COMPONENT_KEYS.includes(key) && components[key] <= CRITICAL_COMPONENT_FLOOR);
}

export function MonthPage({destination,month,locale}:{destination:PublicDestination;month:number;locale:Locale}) {
  const copy = t(locale); const c = copy.destination; const m = copy.month;
  const data = destination.months[month-1];
  // Adjacent months that the gate withholds no longer have a route, so the nav
  // steps to the nearest one that does.
  const open = destination.months.filter((item)=>item.recommendationEligible).map((item)=>item.month);
  const step = (from: number, direction: 1 | -1) => {
    for (let offset=1; offset<=12; offset+=1) {
      const candidate = ((from - 1 + direction * offset + 12 * 12) % 12) + 1;
      if (open.includes(candidate)) return candidate;
    }
    return null;
  };
  const previous = step(month, -1); const next = step(month, 1);
  if (destination.recommendationHoldReason === "persistent-snow") return <><section className="page-intro prose-intro"><span className="eyebrow">{destinationName(destination, locale)} · {monthName(month,locale)}</span><h1>{m.reviewTitle(destinationName(destination, locale))}</h1><p>{m.reviewBody}</p></section><RecommendationReviewNotice locale={locale} destination={destination}/><MethodNote locale={locale}/></>;
  if (!data || data.overallScore === null || data.components === null || data.scoreLevel === null) return <><section className="page-intro prose-intro"><span className="eyebrow">{destinationName(destination, locale)} · {monthName(month,locale)}</span><h1>{m.noDataTitle}</h1><p>{m.noDataBody}</p></section><MethodNote locale={locale}/></>;
  return <>
    
    {!data.recommendationEligible ? <aside className="method-note recommendation-review" role="status"><span>⚠</span><div><strong>{copy.notices.ineligibleMonthTitle}</strong><p>{copy.notices.ineligibleMonthBody}</p></div></aside> : null}
    <RouteAboveModelNotice locale={locale} destination={destination}/>
    {data.recommendationEligible && data.caveats.includes("non-critical-component-floor")
      ? <aside className="method-note below-floor" role="status"><span>ⓘ</span><div><strong>{copy.notices.belowFloorTitle}</strong><p>{copy.notices.belowFloorBody(belowFloor(data.components).map((key)=>copy.components[key]).join(", "))}</p></div></aside>
      : null}
    <section className="month-hero"><div><span className="eyebrow">{destinationName(destination, locale)} · {monthName(month,locale)}</span><h1>{m.heading(destinationName(destination, locale), monthName(month,locale))}</h1><p>{c.method}</p></div></section>
    <MonthPlanning destination={destination} data={data} locale={locale}/>
    {data.recommendationEligible ? <AffiliateDestinationModules destinationId={destination.id} destinationName={destination.name} locale={locale} compact/> : null}
    <nav className="month-nav" aria-label={m.adjacentAria}>{previous && previous!==month ? <Link href={destinationPath(locale,destination.slug,previous)}>← {monthName(previous,locale)}</Link> : <span/>}<Link href={destinationPath(locale,destination.slug)}>{destinationName(destination, locale)}</Link>{next && next!==month ? <Link href={destinationPath(locale,destination.slug,next)}>{monthName(next,locale)} →</Link> : <span/>}</nav>
    <MethodNote locale={locale}/>
  </>;
}

/** Ranking themes travel as data ids; readers should never see one. */
function rankingThemeLabel(theme: string, locale: Locale): string {
  const themes = t(locale).ranking.themes;
  if (theme === "warm") return themes.warm;
  if (theme === "snow-free" || theme === "snowFree") return themes.snowFree;
  if (theme === "low-rain" || theme === "lowRain") return themes.lowRain;
  return t(locale).ranking.themeAll;
}

export const areaLabel = (area: Area, locale: Locale) => taxonomyLabel(locale, area.kind === "continent" ? "continents" : "regions", area.id);

export function RankingPage({ranking,locale,title}:{ranking:Ranking;locale:Locale;title?:string}) {
  const copy = t(locale);
  const theme = themeKeys.find((key) => themes[key] === ranking.theme || key === ranking.theme);
  const month = monthName(ranking.month, locale);
  // The same month's other lists, so theme pages are reachable from the ranking people land on.
  const otherRankings = [
    ...(theme ? [{href: links.ranking(locale, ranking.month), label: copy.ranking.headingIn(month)}] : []),
    ...themeKeys.filter((key) => key !== theme && getRanking(ranking.month, themes[key]).entries.length > 0)
      .map((key) => ({href: links.themeRanking(locale, key, ranking.month), label: copy.ranking.themeTitle(copy.ranking.themes[key], month)})),
  ];
  const entries = ranking.entries.map((entry) => ({ ...entry, continent: getDestination(entry.slug)?.continent ?? "" }));
  return <><section className="page-intro"><span className="eyebrow">{monthName(ranking.month,locale)} · {rankingThemeLabel(ranking.theme, locale)}</span><h1>{title ?? copy.ranking.headingIn(monthName(ranking.month,locale))}</h1><p>{copy.ranking.intro}</p></section><MonthSummaryBlock locale={locale} month={ranking.month} entries={entries}/><section className="content-section"><RankingExplorer locale={locale} theme={theme} selectedMonth={ranking.month} entries={entries}/></section><ExploreLinks eyebrow={copy.explore.eyebrow} heading={copy.explore.rankingHeading(month)} groups={[{title: copy.explore.otherRankingsGroup, links: otherRankings}, {title: copy.explore.openAreasGroup, links: areasOpenIn(ranking.month).map(({area, count})=>({href: links.areaRanking(locale, area.id), label: copy.explore.areaCount(areaLabel(area, locale), count)}))}]}/><MethodNote locale={locale}/></>;
}

/** The direct answer above the cards: count, temperature and wet-day spread, and each continent's leader. */
function MonthSummaryBlock({locale, month, entries}:{locale:Locale; month:number; entries:Parameters<typeof monthSummary>[0]}) {
  const copy = t(locale).ranking;
  const summary = monthSummary(entries);
  if (!summary.count) return null;
  const name = monthName(month, locale);
  return <section className="content-section month-summary">
    <span className="eyebrow">{copy.summaryEyebrow}</span>
    <h2>{copy.summaryHeading(name)}</h2>
    <p>{copy.summaryCount(summary.count, name)}{summary.top ? ` ${copy.summarySpread(summary.top.size, degreesC(summary.top.tempMinC, locale), degreesC(summary.top.tempMaxC, locale), summary.top.wetMinPct, summary.top.wetMaxPct)}` : ""}</p>
    <h3>{copy.summaryLeaders}</h3>
    <ul>{summary.leaders.map(({continent, entry}) => <li key={continent}>
      <span>{taxonomyLabel(locale, "continents", continent)}</span>
      <a href={`${links.destination(locale, entry.slug)}/`}>{destinationName(entry, locale)}</a>
      <strong>{entry.score}</strong>
    </li>)}</ul>
    <p className="month-summary-note">{copy.summaryNote}</p>
  </section>;
}

export function ComparisonPage({comparison,locale}:{comparison:Comparison;locale:Locale}) {
  const copy = t(locale);
  const first=getDestination(comparison.destinations[0])!; const second=getDestination(comparison.destinations[1])!;
  return <><section className="page-intro"><span className="eyebrow">{copy.comparison.eyebrow}</span><h1>{destinationName(first, locale)} vs {destinationName(second, locale)}</h1><p>{copy.comparison.intro}</p></section><section className="comparison-grid"><div className="comparison-head"><strong>{first.name}</strong><span>{copy.common.month}</span><strong>{second.name}</strong></div>{comparison.months.map((item)=><div key={item.month}><span className={item.winner===first.slug?"winner":""}>{item.firstScore ?? "—"}</span><Link href={rankingPath(locale,item.month)}>{monthNameShort(item.month,locale)}</Link><span className={item.winner===second.slug?"winner":""}>{item.secondScore ?? "—"}</span></div>)}</section><div className="centered-links"><Link className="button secondary" href={destinationPath(locale,first.slug)}>{first.name}</Link><Link className="button secondary" href={destinationPath(locale,second.slug)}>{second.name}</Link></div><MethodNote locale={locale}/></>;
}

export function MethodNote({locale}:{locale:Locale}) {
  const copy = t(locale).notices;
  return <aside className="method-note"><span>ⓘ</span><div><strong>{copy.methodTitle}</strong><p>{copy.methodBody}</p></div></aside>;
}
