import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import sharp from "sharp";
import { BLOG_POSTS, blogPostMayBeIndexed, blogPostsForLocale, blockSignature } from "../lib/blog/content";
import type { BlogBlock } from "../lib/blog/content";
import { aggregateDailyClimate, type HourlyClimateObservation } from "../lib/hiking/climate";
import { imageFor, cardFileFor } from "../lib/media/images";
import { links } from "../lib/i18n/links";
import { pageSeo } from "../lib/seo/page-seo";
import sitemap from "../app/sitemap";

type JsonRecord = Record<string, any>;
const read = (path: string): JsonRecord => JSON.parse(fs.readFileSync(path, "utf8"));
const manifest = read("data-config/blog/batch-13-evidence.json");
const slugs = manifest.articles.map((article: JsonRecord) => article.slug) as string[];
const posts = BLOG_POSTS.filter((post) => slugs.includes(post.slug));

function substantiveText(block: BlogBlock): string {
  switch (block.type) {
    case "paragraph": case "heading": case "caveat": case "pullQuote": return block.text;
    case "metricCallout": return [block.label, block.value, block.detail].join(" ");
    case "comparisonTable": return [block.caption, ...block.columns, ...block.rows.flatMap((row) => [row.label, ...row.values])].join(" ");
    case "timeline": return [block.caption, ...block.points.flatMap((point) => [point.label, point.value, point.detail ?? ""])].join(" ");
    case "monthStrip": return [block.caption, ...block.months.flatMap((month) => [month.label, month.note])].join(" ");
    case "destinationLinks": return "";
  }
}

test("batch thirteen evidence reproduces complete 1991–2025 public records and definitions", () => {
  assert.equal(manifest.datasetVersion, "era5-land-representative-point-1991-2025-v1");
  assert.equal(manifest.algorithmVersion, "1.3.0");
  const config = read("data-config/methodology/climate-aggregation-v1.json");
  for (const [key, expected] of Object.entries(manifest.metricDefinitions)) {
    const actual = key === "hikingWindowLocal"
      ? { start: config[key].start, end: config[key].end, limitToDaylight: config[key].limitToDaylight }
      : config[key];
    assert.deepEqual(actual, expected, `${key}: metric definition drifted`);
  }
  for (const article of manifest.articles) {
    const calendars: number[][] = [];
    for (const [slug, cell] of Object.entries(article.representativeCells)) {
      const source = article.sources.find((path: string) => path.endsWith(`/${slug}.json`));
      assert.ok(source);
      const d = read(source);
      assert.equal(d.algorithmVersion, manifest.algorithmVersion);
      assert.equal(d.historicalPeriod.startYear, 1991);
      assert.equal(d.historicalPeriod.endYear, 2025);
      assert.ok(d.months.every((m: JsonRecord) => m.metrics.sampleYearCount === 35 && m.metrics.dataCompleteness === 1));
      assert.deepEqual(d.representativeCell, cell);
      assert.deepEqual(d.bestMonths, article.claims.bestMonths[slug]);
      const eligible = d.months.filter((m: JsonRecord) => m.recommendationEligible).map((m: JsonRecord) => m.month);
      assert.deepEqual(eligible, article.claims.eligibleMonths[slug]);
      calendars.push(eligible);
      const minimumWet = Math.min(...d.months.map((m: JsonRecord) => m.metrics.wetDayProbability));
      assert.deepEqual(article.claims.annualWetDayMinima[slug], {
        months: d.months.filter((m: JsonRecord) => m.metrics.wetDayProbability === minimumWet).map((m: JsonRecord) => m.month),
        wetDayProbability: minimumWet,
      });
      for (const [number, expected] of Object.entries(article.claims.selectedMonths[slug])) {
        const m = d.months.find((value: JsonRecord) => value.month === Number(number));
        const v = m.metrics;
        assert.deepEqual({
          eligible: m.recommendationEligible, score: m.overallScore,
          meanTemperatureC: v.temperatureHikingMeanC,
          temperatureP10C: v.temperatureHikingP10C, temperatureP90C: v.temperatureHikingP90C,
          wetDayProbability: v.wetDayProbability, precipitationMonthlyMeanMm: v.precipitationMonthlyMeanMm,
          snowDayProbability: v.snowDayProbability, hotDayProbability: v.hotDayProbability,
          daylightHours: v.daylightHoursMean,
        }, expected, `${slug}/${number}: evidence drifted`);
      }
    }
    assert.deepEqual(article.claims.commonEligibleMonths, calendars[0].filter((month) => calendars.every((calendar) => calendar.includes(month))));
  }
});

test("the two approved bilingual articles clear the editorial floor and enter publication", () => {
  assert.equal(posts.length, 2);
  assert.equal(manifest.status, "approved");
  assert.equal(manifest.scienceReview.status, "approved");
  assert.equal(manifest.scienceReview.reviewedAt, "2026-12-06");
  assert.equal(manifest.scienceReview.reviewer, "Codex scientific and editorial review (Sol step)");
  assert.equal(manifest.scienceReview.publicationHold, null);
  for (const locale of ["en", "de"] as const) {
    const signatures = new Set(BLOG_POSTS.filter((post) => !slugs.includes(post.slug)).map((post) => blockSignature(post, locale)));
    for (const post of posts) {
      assert.equal(post.status, "approved");
      assert.equal(post.publishedAt, "2026-12-06");
      assert.equal(blogPostMayBeIndexed(post), true);
      assert.equal(pageSeo({kind: "blogPost", slug: post.slug}, locale).index, true);
      assert.equal(blogPostsForLocale(locale).some((item) => item.slug === post.slug), true);
      assert.equal(sitemap().some((item) => item.url.endsWith(`/${locale}/blog/${post.slug}/`)), true);
      const t = post.translations[locale];
      const words = t.blocks.map(substantiveText).join(" ").trim().split(/\s+/u).length;
      assert.ok(words >= 700 && words <= 1200, `${post.slug}/${locale}: ${words} substantive words`);
      assert.ok(t.title.length >= 20 && t.title.length <= 60);
      assert.ok(t.description.length >= 80 && t.description.length <= 155);
      assert.equal(signatures.has(blockSignature(post, locale)), false, `${post.slug}: repeated structure`);
      signatures.add(blockSignature(post, locale));
      if (locale === "de") assert.equal(JSON.stringify(t.blocks).includes("—"), false);
      const refs = t.blocks.flatMap((block) => "evidenceKey" in block ? [block.evidenceKey] : []);
      assert.ok(refs.length >= 3);
      for (const ref of refs) assert.ok(post.evidence.some((entry) => entry.key === ref));
      for (const entry of post.evidence) for (const path of entry.sourcePaths) assert.ok(fs.existsSync(path));
      const related = t.blocks.find((block) => block.type === "destinationLinks");
      assert.ok(related && related.links.length >= 5);
      assert.ok(related.links.filter((link) => link.href.startsWith(links.destination(locale, ""))).length >= 3);
      assert.ok(related.links.some((link) => link.href === links.methodology(locale)));
      assert.ok(related.links.some((link) => link.href === links.finder(locale)));
      assert.ok(related.links.every((link) => link.href.startsWith(`/${locale}/`)));
    }
  }
});

test("visible tables and the two seasonal conclusions agree with the source metrics", () => {
  const italy = manifest.articles[0];
  const germany = manifest.articles[1];
  const italianPost = posts.find((post) => post.slug === italy.slug)!;
  const germanPost = posts.find((post) => post.slug === germany.slug)!;
  const metric = (slug: string, month: number, article: JsonRecord) => article.claims.selectedMonths[slug][month];
  for (const locale of ["en", "de"] as const) {
    const decimal = (value: number, digits: number) => value.toFixed(digits).replace(".", locale === "de" ? "," : ".");
    const rowValues = (v: JsonRecord) => [
      `${decimal(v.meanTemperatureC, 1)} °C`, `${decimal(v.wetDayProbability * 100, 2)}%`,
      `${decimal(v.precipitationMonthlyMeanMm, 1)} mm`, `${decimal(v.daylightHours, 1)} h`,
    ];
    const italyTable = italianPost.translations[locale].blocks.find((block) => block.type === "comparisonTable")!;
    const rows = [["cinque-terre", 5], ["cinque-terre", 10], ["amalfi-coast", 5], ["amalfi-coast", 10]] as const;
    rows.forEach(([slug, month], i) => assert.deepEqual(italyTable.rows[i].values, rowValues(metric(slug, month, italy))));
    const difference = metric("amalfi-coast", 10, italy).precipitationMonthlyMeanMm - metric("amalfi-coast", 5, italy).precipitationMonthlyMeanMm;
    const callout = italianPost.translations[locale].blocks.find((block) => block.type === "metricCallout")!;
    assert.equal(callout.value, `+${decimal(difference, 1)} mm`);
    const germanTable = germanPost.translations[locale].blocks.find((block) => block.type === "comparisonTable")!;
    germany.sources.forEach((path: string, i: number) => {
      const d = read(path);
      germanTable.rows[i].values.forEach((value, j) => assert.equal(value, rowValues(metric(d.slug, 10, germany))[j]));
    });
  }
  for (const slug of ["cinque-terre", "amalfi-coast"]) {
    assert.equal(italy.claims.eligibleMonths[slug].length, 12);
    assert.deepEqual(italy.claims.annualWetDayMinima[slug].months, [7]);
  }
  assert.ok(metric("cinque-terre", 9, italy).wetDayProbability < metric("cinque-terre", 5, italy).wetDayProbability);
  assert.ok(metric("cinque-terre", 9, italy).precipitationMonthlyMeanMm > metric("cinque-terre", 5, italy).precipitationMonthlyMeanMm);
  for (const slug of Object.keys(germany.representativeCells)) {
    const july = metric(slug, 7, germany), september = metric(slug, 9, germany), october = metric(slug, 10, germany);
    assert.ok(october.wetDayProbability < july.wetDayProbability);
    assert.ok(october.precipitationMonthlyMeanMm < july.precipitationMonthlyMeanMm);
    assert.ok(october.meanTemperatureC < september.meanTemperatureC);
    assert.ok(["1.8", "1.9"].includes((september.daylightHours - october.daylightHours).toFixed(1)));
    assert.ok(germany.claims.bestMonths[slug].includes(9));
    assert.equal(metric(slug, 11, germany).eligible, true);
  }
  assert.ok(metric("harz", 10, germany).wetDayProbability > metric("harz", 9, germany).wetDayProbability);
  assert.ok(metric("harz", 10, germany).precipitationMonthlyMeanMm < metric("harz", 9, germany).precipitationMonthlyMeanMm);
});

test("the article's hot-day definition uses hiking hours and includes the exact 28-degree threshold", () => {
  const records: HourlyClimateObservation[] = Array.from({length: 24}, (_, hour) => ({
    utcInstant: `2020-06-01T${String(hour).padStart(2, "0")}:00:00.000Z`,
    temperatureK: hour === 0 ? 313.15 : 300.15,
    dewpointK: 283.15, windUMs: 0, windVMs: 0, precipitationM: 0, snowCover: 0, snowDepthM: 0,
  }));
  const options = {timezone: "UTC", lat: 0, lon: 0, era5LandGridElevationM: 0, targetElevationM: 0, precipitationSemantics: "INCREMENTAL_PER_TIMESTEP_M" as const};
  const [nightHeat] = aggregateDailyClimate(records, options);
  assert.equal(nightHeat.temperatureMaxHikingC, 27);
  assert.equal(nightHeat.hotDay, false, "a hot midnight sample cannot become hiking-window heat");
  const [thresholdHeat] = aggregateDailyClimate(records.map((record, hour) => hour === 12 ? {...record, temperatureK: 301.15} : record), options);
  assert.equal(thresholdHeat.temperatureMaxHikingC, manifest.metricDefinitions.hotThresholdC);
  assert.equal(thresholdHeat.hotDay, true);
});

test("the new heroes and their card copies have verified resolution and matching licensed provenance", async () => {
  const images = read("data-config/sources/destination-images.json");
  for (const article of manifest.articles) {
    const record = images.images.find((entry: JsonRecord) => entry.slug === article.image.slug);
    assert.ok(record && imageFor(record.slug));
    for (const key of ["sourceUrl", "sourceFile", "author", "licenceId", "licenceUrl", "attribution", "width", "height"]) assert.equal(record[key], article.image[key]);
    const original = await sharp(article.image.file).metadata();
    assert.ok(original.width! >= 2400 && original.height! >= 1200);
    assert.equal(original.width, article.image.width);
    assert.equal(original.height, article.image.height);
    assert.ok(original.width! <= article.image.originalWidth);
    const cardFile = `public${cardFileFor(record.file)}`;
    assert.equal((await sharp(cardFile).metadata()).width, 960);
    assert.ok(fs.statSync(cardFile).size < 300 * 1024);
  }
  const blackForest = imageFor("black-forest")!;
  assert.match(blackForest.sourceFile, /Feldberg.*Schwarzwald/);
  assert.doesNotMatch(blackForest.sourceUrl, /Waldbillig|Schiessent/i);
});
