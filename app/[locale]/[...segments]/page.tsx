import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import weights from "@/data-config/scoring/weights.json";
import { allImages, imageFor } from "@/lib/media/images";
import { licenceUrl, sourceLicenceUrl } from "@/lib/media/licence";
import { Finder } from "@/components/finder/Finder";
import { HomePage } from "@/components/home/HomePage";
import { ComparisonPage, DestinationPage, MethodNote, MonthPage, RankingPage } from "@/components/hiking/Pages";
import { BlogIndex, BlogPostPage } from "@/components/blog/BlogPages";
import { LongformArticle } from "@/components/seo/LongformArticle";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { GlobePage } from "@/components/globe/GlobePage";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { getAllDestinations, getComparison, getComparisonIndex, getDestination, getRanking, getSearchIndex } from "@/lib/data/load";
import { getBlogPost } from "@/lib/blog/content";
import { locales, monthName, themes } from "@/lib/i18n/config";
import { t, taxonomyLabel } from "@/lib/i18n/dict";
import { altLanguages } from "@/lib/i18n/links";
import { absoluteUrl, SITE } from "@/lib/site";
import { pathFor, resolvePageId, type PageId } from "@/lib/i18n/resolve";
import { pageSeo } from "@/lib/seo/page-seo";
import { blogCollectionLd, blogPostingLd, breadcrumbLd, DATASET_LICENCE_URL, datasetLd, destinationFaqLd, destinationPageLd, organisationLd, rankingLd, webSiteLd } from "@/lib/seo/jsonld";
import { areaById } from "@/lib/seo/areas";
import operator from "@/config/operator.json";
import { blockingComponents } from "@/lib/scoring/recommendations";
import { AreaRankingPage } from "@/components/hiking/AreaRankingPage";
import { RankingMonthSelectionPage } from "@/components/hiking/RankingMonths";
import { JsonLd } from "@/components/seo/JsonLd";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ComparisonTool } from "@/components/compare/ComparisonTool";
import { routeCatalog } from "@/lib/seo/route-catalog";
import type { ComponentScores, Locale, PublicDestination, Ranking } from "@/lib/data/types";
import { AffiliateDestinationModules } from "@/components/affiliate/AffiliateDestinationModules";
import { DestinationFaq } from "@/components/seo/DestinationFaq";
import { countryName, destinationName } from "@/lib/i18n/names";

type Params = Promise<{locale:string;segments?:string[]}>;
export const dynamicParams = false;
export const dynamic = "force-static";
export function generateStaticParams(){return routeCatalog().filter((route)=>route.segments.length>0);}


export async function generateMetadata({params}:{params:Params}):Promise<Metadata> {
  const {locale:raw,segments=[]}=await params;
  if(!locales.includes(raw as Locale)) return {};
  const locale=raw as Locale;
  const page=resolvePageId(locale,segments);
  if(!page) return {};
  const seo = pageSeo(page, locale);
  const canonical = absoluteUrl(pathFor(page, locale));
  const blogPost = page.kind === "blogPost" ? getBlogPost(page.slug) : null;
  const heroImage = blogPost?.heroImageSlug ? imageFor(blogPost.heroImageSlug) : null;
  const socialImage = heroImage ? {
    url: absoluteUrl(heroImage.file),
    ...(heroImage.width ? {width: heroImage.width} : {}),
    ...(heroImage.height ? {height: heroImage.height} : {}),
    alt: blogPost?.translations[locale].heroAlt ?? seo.title,
  } : page.kind === "globe"
    // The globe is the page most likely to be shared, so it gets its own picture.
    ? {url: absoluteUrl(`/images/social/hiking-globe-${locale}.jpeg`), width: 1200, height: 630, alt: seo.title}
    : {url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: seo.title};
  return {
    title: seo.title,
    description: seo.description,
    alternates: altLanguages((target)=>pathFor(page,target), locale),
    // Crawlable either way; only pages that answer a question with substance
    // enter the index. See lib/seo/page-seo.ts for why.
    robots: {
      index: seo.index,
      follow: true,
      googleBot: {index: seo.index, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1},
    },
    openGraph: {
      type: page.kind === "destination" || page.kind === "destinationMonth" || page.kind === "blogPost" ? "article" : "website",
      siteName: SITE.name,
      locale: locale === "de" ? "de_DE" : "en_GB",
      title: seo.title,
      description: seo.description,
      url: canonical,
      images: [socialImage],
    },
    twitter: {card: "summary_large_image", title: seo.title, description: seo.description,
      images: [{url: socialImage.url, alt: socialImage.alt}]},
  };
}

function InformationPage({locale,pageKey}:{locale:Locale;pageKey:"methodology"|"about"|"privacy"|"imprint"|"credits"}) {
  const copy = t(locale);
  const data = copy.info[pageKey];
  // Widen away from the `as const` literal tuple: mapping over a union of
  // differently shaped readonly tuples is not callable in TypeScript.
  const paragraphs: readonly string[] = data.paragraphs;
  // Only the legal pages carry sections; the rest are a lead and nothing else.
  const sections: ReadonlyArray<{heading: string; paragraphs: readonly string[]}> =
    "sections" in data ? data.sections : [];
  const componentLabels = copy.components;
  return <>
    {pageKey === "methodology" ? <JsonLd data={datasetLd(locale)}/> : null}
    <section className="page-intro prose-intro"><span className="eyebrow">{copy.brand}</span><h1>{data.title}</h1>{paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}</section>
    {sections.length ? <section className="content-section legal-body">
      {sections.map((section)=><section key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs.map((paragraph)=><p key={paragraph}>
          {/* An address is one paragraph with real line breaks in it. */}
          {paragraph.split("\n").map((line, index, lines)=><span key={line}>{line}{index < lines.length - 1 ? <br/> : null}</span>)}
        </p>)}
      </section>)}
    </section> : null}
    {pageKey==="imprint" ? (() => {
      // Rendered from config/operator.json rather than written into the copy,
      // so the address, the email and the VAT status have one source and the
      // release validator can refuse a production build that leaves them open.
      const c = copy.imprintContact;
      return <section className="content-section legal-body"><section>
        <h2>{c.heading}</h2>
        <p>{c.email}: {operator.contactEmail ?? c.emailPending}</p>
        <p>{c.phone}</p>
        <p>{c.vat}: {operator.vatStatus === "kleinunternehmer" ? c.vatKleinunternehmer
          : operator.vatStatus === "vat-id" && operator.vatId ? c.vatId(operator.vatId)
          : c.vatPending}</p>
      </section></section>;
    })() : null}
    {pageKey==="methodology" ? <section className="content-section legal-body data-licence"><section>
      <h2>{copy.dataLicence.heading}</h2>
      <p>{copy.dataLicence.body}</p>
      <p>{copy.dataLicence.scope}</p>
      <p><a href={DATASET_LICENCE_URL} rel="license noopener noreferrer" target="_blank">{copy.dataLicence.link}</a></p>
    </section></section> : null}
    {pageKey==="methodology" && (() => {
      const withheld = getAllDestinations().filter((destination) => !destination.recommendationEligible);
      return <section className="content-section withheld-list">
        <div className="section-heading"><div>
          <span className="eyebrow">{copy.withheld.eyebrow}</span>
          <h2>{copy.withheld.heading(withheld.length)}</h2>
          <p>{copy.withheld.intro}</p>
        </div></div>
        <ul>{withheld.map((destination) => <li key={destination.slug}>
          <Link href={pathFor({kind: "destination", slug: destination.slug}, locale)}>{destinationName(destination, locale)}</Link>
          <span>{countryName(destination, locale)}</span>
          <span>{withheldReason(destination, copy)}</span>
        </li>)}</ul>
      </section>;
    })()}
    {pageKey==="credits" && <section className="credit-list">
      <p className="credit-count">{allImages().length}</p>
      <ul>{allImages().map((image)=><li key={image.slug}>
        <strong>{image.slug.replaceAll("-"," ")}</strong>
        <a href={image.sourceUrl} rel="noopener noreferrer" target="_blank">{image.sourceFile}</a>
        <span>{image.attribution}{" · "}<a href={(image.licenceUrl ? sourceLicenceUrl(image.licenceId, image.licenceUrl) : licenceUrl(image.licenceId)) ?? image.sourceUrl} rel="noopener noreferrer" target="_blank">{image.licenceName}</a></span>
      </li>)}</ul>
    </section>}
    {pageKey==="methodology" && <section className="weight-diagram">{(Object.entries(weights.overall) as Array<[keyof ComponentScores,number]>).map(([key,weight])=><div key={key}><span>{componentLabels[key]}</span><strong>{Math.round(weight*100)}%</strong></div>)}</section>}
    <MethodNote locale={locale}/>
  </>;
}

function FinderPage({locale}:{locale:Locale}) {
  const copy = t(locale).finder;
  return <><section className="page-intro tool-intro"><span className="eyebrow">{copy.pageEyebrow}</span><h1>{copy.pageHeading}</h1><p>{copy.pageSub}</p></section><div className="finder-page"><Finder destinations={getSearchIndex()} locale={locale}/></div><MethodNote locale={locale}/></>;
}

/**
 * Breadcrumbs and the top of the list as an ItemList, for a month ranking. The
 * list names the year-round destination pages, which are the indexable ones.
 */
function rankingStructuredData(locale:Locale, page:PageId, name:string, ranking:Ranking, parent:PageId = {kind:"rankingIndex"}, parentName: string = t(locale).ranking.heading) {
  const trail=[{name: t(locale).brand, path: pathFor({kind:"home"}, locale)}, {name: parentName, path: pathFor(parent, locale)}, {name, path: pathFor(page, locale)}];
  return <><JsonLd data={breadcrumbLd(trail)}/><JsonLd data={rankingLd(name, ranking.entries.slice(0, 20).map((entry) => ({name: destinationName(entry, locale), path: pathFor({kind:"destination", slug: entry.slug}, locale)})))}/><Breadcrumbs trail={trail} locale={locale}/></>;
}

function renderPage(locale:Locale,page:PageId):React.ReactNode {
  switch (page.kind) {
    case "home": return <><JsonLd data={webSiteLd(locale)}/><JsonLd data={organisationLd()}/><HomePage locale={locale}/></>;
    case "finder": return <FinderPage locale={locale}/>;
    case "globe": return <GlobePage locale={locale}/>;
    case "rankingIndex": return <RankingMonthSelectionPage locale={locale}/>;
    case "themeIndex": return <RankingMonthSelectionPage locale={locale} theme={page.theme}/>;
    case "destination": { const destination=getDestination(page.slug); if(!destination) notFound();
      const seo=pageSeo(page, locale);
      const trail=[{name: t(locale).brand, path: pathFor({kind:"home"}, locale)},
                   // The continent crumb leads to its area page where one exists; the finder is the fallback.
                   {name: taxonomyLabel(locale, "continents", destination.continent), path: areaById(destination.continent) ? pathFor({kind:"areaRanking", area: destination.continent}, locale) : pathFor({kind:"finder"}, locale)},
                   {name: destinationName(destination, locale), path: pathFor(page, locale)}];
      return <>
      <JsonLd data={breadcrumbLd(trail)}/>
      <Breadcrumbs trail={trail} locale={locale}/>
      <JsonLd data={destinationFaqLd(destination, locale)}/>
      <JsonLd data={destinationPageLd(destination, locale, seo.title, seo.description)}/>
      <DestinationPage destination={destination} locale={locale}/>
      <LongformArticle destination={destination} locale={locale}/>
      <DestinationFaq destination={destination} locale={locale}/>
      {destination.recommendationEligible ? <AffiliateDestinationModules destinationId={destination.id} destinationName={destination.name} locale={locale}/> : null}
    </>; }
    case "destinationMonth": { const destination=getDestination(page.slug); if(!destination) notFound(); return <MonthPage destination={destination} month={page.month} locale={locale}/>; }
    case "ranking": return <>{rankingStructuredData(locale, page, t(locale).ranking.headingIn(monthName(page.month, locale)), getRanking(page.month))}<RankingPage ranking={getRanking(page.month)} locale={locale}/></>;
    case "areaRanking": { const area=areaById(page.area); if(!area) notFound();
      const label=taxonomyLabel(locale, area.kind === "continent" ? "continents" : "regions", area.id);
      const trail=[{name: t(locale).brand, path: pathFor({kind:"home"}, locale)}, {name: label, path: pathFor(page, locale)}];
      return <><JsonLd data={breadcrumbLd(trail)}/><JsonLd data={rankingLd(label, area.destinations.slice(0, 20).map((destination) => ({name: destinationName(destination, locale), path: pathFor({kind:"destination", slug: destination.slug}, locale)})))}/>
        <Breadcrumbs trail={trail} locale={locale}/><AreaRankingPage area={area} locale={locale}/><MethodNote locale={locale}/></>; }
    case "themeRanking": { const copy=t(locale); const title=copy.ranking.themeTitle(copy.ranking.themes[page.theme], monthName(page.month,locale)); return <>{rankingStructuredData(locale, page, title, getRanking(page.month,themes[page.theme]), {kind:"themeIndex", theme: page.theme}, copy.ranking.themes[page.theme])}<RankingPage ranking={getRanking(page.month,themes[page.theme])} locale={locale} title={title}/></>; }
    case "blogIndex": {
      const trail=[{name: t(locale).brand, path: pathFor({kind:"home"}, locale)}, {name: t(locale).blog.indexLabel, path: pathFor(page, locale)}];
      return <><JsonLd data={breadcrumbLd(trail)}/><JsonLd data={blogCollectionLd(locale)}/><Breadcrumbs trail={trail} locale={locale}/><BlogIndex locale={locale}/></>;
    }
    case "blogPost": {
      const post=getBlogPost(page.slug); if(!post) notFound();
      const translation=post.translations[locale];
      const trail=[{name: t(locale).brand, path: pathFor({kind:"home"}, locale)}, {name: t(locale).blog.indexLabel, path: pathFor({kind:"blogIndex"}, locale)}, {name: translation.title, path: pathFor(page, locale)}];
      return <><JsonLd data={breadcrumbLd(trail)}/><JsonLd data={blogPostingLd(post, locale)}/><Breadcrumbs trail={trail} locale={locale}/><BlogPostPage slug={page.slug} locale={locale}/></>;
    }
    case "compare": { if(!getComparisonIndex().some((item)=>item.slug===page.slug)) notFound(); return <ComparisonPage comparison={getComparison(page.slug)} locale={locale}/>; }
    case "compareTool": { const copy=t(locale); return <><section className="page-intro tool-intro"><span className="eyebrow">{copy.comparison.eyebrow}</span><h1>{copy.compareToolHeading}</h1><p>{copy.compare.toolIntro}</p></section><div className="finder-page"><ComparisonTool destinations={getSearchIndex()} locale={locale}/></div><MethodNote locale={locale}/></>; }
    case "info": return <InformationPage locale={locale} pageKey={page.key}/>;
  }
}

/**
 * Why this destination carries no recommendation, in the reader's terms.
 *
 * "No month clears every critical component" is true of every entry in the
 * list, so it explains nothing. Where one component fails in all twelve months
 * we name it, because that is the fact a reader needs in order to judge whether
 * the withholding is conservative or correct.
 */
function withheldReason(destination: PublicDestination, copy: ReturnType<typeof t>): string {
  if (destination.recommendationHoldReason === "persistent-snow") return copy.withheld.reasonSnow;
  const blocking = blockingComponents(destination.months);
  if (!blocking.length) return copy.withheld.reasonNoMonth;
  return copy.withheld.reasonComponent(blocking.map((key) => copy.components[key]).join(", "));
}

export default async function LocalizedPage({params}:{params:Params}) {
  const {locale:raw,segments=[]}=await params;
  if(!locales.includes(raw as Locale)) notFound();
  const locale=raw as Locale;
  const page=resolvePageId(locale,segments);
  if(!page) notFound();
  return <><SiteHeader locale={locale} page={page}/><main id="main">{renderPage(locale,page)}</main><SiteFooter locale={locale}/><CookieConsent locale={locale}/></>;
}
