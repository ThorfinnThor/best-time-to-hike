import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { BLOG_POSTS, blogPostMayBeIndexed, blogPostsForLocale, blockSignature } from "../lib/blog/content";
import type { BlogBlock } from "../lib/blog/content";
import { imageFor, cardFileFor } from "../lib/media/images";
import { links } from "../lib/i18n/links";
import { pageSeo } from "../lib/seo/page-seo";
import sitemap from "../app/sitemap";

type JsonRecord = Record<string, any>;
const read = (path: string): JsonRecord => JSON.parse(fs.readFileSync(path, "utf8"));
const manifest = read("data-config/blog/batch-14-evidence.json");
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

test("batch fourteen evidence matches all twelve months, cells, period and metric definitions", () => {
  assert.equal(manifest.datasetVersion, "era5-land-representative-point-1991-2025-v1");
  assert.equal(manifest.checkedAt, "2026-12-06");
  const config = read("data-config/methodology/climate-aggregation-v1.json");
  for (const [key, expected] of Object.entries(manifest.metricDefinitions)) {
    assert.deepEqual(key === "hikingWindowLocal"
      ? {start: config[key].start, end: config[key].end, limitToDaylight: config[key].limitToDaylight}
      : config[key], expected);
  }
  for (const article of manifest.articles) {
    const calendars: number[][] = [];
    for (const source of article.sources) {
      const bytes = fs.readFileSync(source);
      assert.equal(createHash("sha256").update(bytes).digest("hex"), article.sourceChecksums[source]);
      const d = JSON.parse(bytes.toString()) as JsonRecord;
      assert.equal(d.algorithmVersion, manifest.algorithmVersion);
      assert.equal(d.historicalPeriod.startYear, 1991);
      assert.equal(d.historicalPeriod.endYear, 2025);
      assert.deepEqual(d.representativeCell, article.representativeCells[d.slug]);
      assert.deepEqual(d.bestMonths, article.claims.bestMonths[d.slug]);
      const eligible = d.months.filter((m: JsonRecord) => m.recommendationEligible).map((m: JsonRecord) => m.month);
      calendars.push(eligible);
      assert.deepEqual(eligible, article.claims.eligibleMonths[d.slug]);
      assert.equal(Object.keys(article.claims.selectedMonths[d.slug]).length, 12);
      for (const m of d.months) {
        const v = m.metrics;
        assert.equal(v.sampleYearCount, 35);
        assert.equal(v.dataCompleteness, 1);
        assert.deepEqual(article.claims.selectedMonths[d.slug][m.month], {
          eligible: m.recommendationEligible, score: m.overallScore,
          meanTemperatureC: v.temperatureHikingMeanC, temperatureP10C: v.temperatureHikingP10C,
          temperatureP90C: v.temperatureHikingP90C, wetDayProbability: v.wetDayProbability,
          precipitationMonthlyMeanMm: v.precipitationMonthlyMeanMm,
          snowDayProbability: v.snowDayProbability, hotDayProbability: v.hotDayProbability,
          daylightHours: v.daylightHoursMean,
        }, `${d.slug}/${m.month}: evidence drifted`);
      }
      for (const [key, field, max] of [
        ["annualWetDayMinima", "wetDayProbability", false],
        ["annualWetDayMaxima", "wetDayProbability", true],
        ["annualPrecipitationMaxima", "precipitationMonthlyMeanMm", true],
      ] as const) {
        const values = d.months.map((m: JsonRecord) => m.metrics[field]);
        const value = max ? Math.max(...values) : Math.min(...values);
        assert.deepEqual(article.claims[key][d.slug], {
          months: d.months.filter((m: JsonRecord) => m.metrics[field] === value).map((m: JsonRecord) => m.month),
          [field]: value,
        });
      }
    }
    assert.deepEqual(article.claims.commonEligibleMonths, calendars[0].filter((m) => calendars.every((c) => c.includes(m))));
  }
});

test("batch fourteen visible tables and decision-making contrasts reproduce the public data", () => {
  const portugal = manifest.articles[0], picos = manifest.articles[1];
  const metric = (article: JsonRecord, slug: string, month: number) => article.claims.selectedMonths[slug][month];
  for (const locale of ["en", "de"] as const) {
    const decimal = (value: number, digits: number) => value.toFixed(digits).replace(".", locale === "de" ? "," : ".");
    const row = (v: JsonRecord) => [`${decimal(v.meanTemperatureC, 1)} °C`, `${decimal(v.wetDayProbability * 100, 2)}%`, `${decimal(v.precipitationMonthlyMeanMm, 1)} mm`, `${decimal(v.daylightHours, 1)} h`];
    const portugalBlocks = posts.find((p) => p.slug === portugal.slug)!.translations[locale].blocks;
    const portugalTable = portugalBlocks.find((b) => b.type === "comparisonTable")!;
    [["peneda-geres", 6], ["peneda-geres", 9], ["serra-da-estrela", 6], ["serra-da-estrela", 9]].forEach(([slug, month], i) => {
      assert.deepEqual(portugalTable.rows[i].values, row(metric(portugal, String(slug), Number(month))));
    });
    const heat = portugalBlocks.find((b) => b.type === "metricCallout")!;
    assert.equal(heat.value, `${decimal(metric(portugal, "serra-da-estrela", 8).hotDayProbability * 100, 2)}%`);
    const picosBlocks = posts.find((p) => p.slug === picos.slug)!.translations[locale].blocks;
    const picosTable = picosBlocks.find((b) => b.type === "comparisonTable")!;
    [7, 8, 9].forEach((month, i) => assert.deepEqual(picosTable.rows[i].values, row(metric(picos, "picos-de-europa", month))));
    assert.equal(picosBlocks.find((b) => b.type === "metricCallout")!.value, `${decimal(metric(picos, "picos-de-europa", 7).wetDayProbability * 100, 2)}%`);
  }
  const geres = (month: number) => metric(portugal, "peneda-geres", month);
  const estrela = (month: number) => metric(portugal, "serra-da-estrela", month);
  assert.ok(geres(9).wetDayProbability < geres(6).wetDayProbability);
  assert.equal((geres(9).precipitationMonthlyMeanMm - geres(6).precipitationMonthlyMeanMm).toFixed(1), "24.6");
  assert.ok(portugal.representativeCells["serra-da-estrela"].modelElevationM > portugal.representativeCells["peneda-geres"].modelElevationM);
  for (const month of [7, 8]) {
    assert.ok(estrela(month).hotDayProbability > geres(month).hotDayProbability);
    assert.ok(estrela(month).meanTemperatureC > geres(month).meanTemperatureC);
  }
  assert.deepEqual(portugal.claims.annualWetDayMinima["peneda-geres"].months, [8]);
  assert.deepEqual(portugal.claims.annualPrecipitationMaxima["peneda-geres"].months, [10]);
  assert.equal(portugal.claims.commonEligibleMonths.length, 12);
  const p = (month: number) => metric(picos, "picos-de-europa", month);
  assert.deepEqual(picos.claims.bestMonths["picos-de-europa"], [7, 8, 9]);
  assert.deepEqual(picos.claims.commonEligibleMonths, [4, 5, 6, 7, 8, 9, 10, 11]);
  assert.deepEqual(picos.claims.annualWetDayMinima["picos-de-europa"].months, [2]);
  assert.deepEqual(picos.claims.annualWetDayMaxima["picos-de-europa"].months, [5]);
  assert.deepEqual(picos.claims.annualPrecipitationMaxima["picos-de-europa"].months, [11]);
  assert.ok([7, 8, 9].every((m) => p(m).wetDayProbability > 0.5 && p(m).eligible));
  assert.ok(p(2).wetDayProbability < p(7).wetDayProbability && !p(2).eligible && !p(12).eligible);
  assert.equal((p(6).daylightHours - p(10).daylightHours).toFixed(1), "4.3");
});

test("batch fourteen approved articles remain distinct and complete in publication and sitemap", () => {
  assert.equal(posts.length, 2);
  assert.equal(manifest.status, "approved");
  assert.equal(manifest.scienceReview.status, "approved");
  assert.equal(manifest.scienceReview.reviewer, "Codex scientific and editorial review (Sol step)");
  assert.equal(manifest.scienceReview.reviewedAt, "2026-12-06");
  assert.equal(manifest.scienceReview.publicationHold, null);
  for (const locale of ["en", "de"] as const) {
    const signatures = new Set(BLOG_POSTS.filter((post) => !slugs.includes(post.slug)).map((post) => blockSignature(post, locale)));
    for (const post of posts) {
      assert.equal(post.status, "approved");
      assert.equal(post.publishedAt, "2026-12-06");
      assert.equal(blogPostMayBeIndexed(post), true);
      assert.equal(pageSeo({kind: "blogPost", slug: post.slug}, locale).index, true);
      assert.equal(blogPostsForLocale(locale).some((p) => p.slug === post.slug), true);
      assert.equal(sitemap().some((p) => p.url.endsWith(`/${locale}/blog/${post.slug}/`)), true);
      const t = post.translations[locale];
      const words = t.blocks.map(substantiveText).join(" ").trim().split(/\s+/u).length;
      assert.ok(words >= 700 && words <= 1200, `${post.slug}/${locale}: ${words} substantive words`);
      assert.ok(t.title.length >= 20 && t.title.length <= 60);
      assert.ok(t.description.length >= 80 && t.description.length <= 155);
      assert.equal(signatures.has(blockSignature(post, locale)), false, `${post.slug}: repeated structure`);
      signatures.add(blockSignature(post, locale));
      if (locale === "de") assert.equal(JSON.stringify(t.blocks).includes("—"), false);
      for (const block of t.blocks) if ("evidenceKey" in block) assert.ok(post.evidence.some((e) => e.key === block.evidenceKey));
      for (const entry of post.evidence) for (const path of entry.sourcePaths) assert.ok(fs.existsSync(path));
      const related = t.blocks.find((b) => b.type === "destinationLinks")!;
      assert.ok(related.links.filter((link) => link.href.startsWith(links.destination(locale, ""))).length >= 3);
      assert.ok(related.links.some((link) => link.href === links.methodology(locale)));
      assert.ok(related.links.some((link) => link.href === links.finder(locale)));
      assert.ok(related.links.every((link) => link.href.startsWith(`/${locale}/`)));
    }
  }
});

test("batch fourteen photos retain original resolution and accurate source, licence and derivative metadata", async () => {
  for (const article of manifest.articles) {
    const expected = article.image;
    const image = imageFor(expected.slug);
    assert.ok(image);
    assert.equal(expected.status, "approved");
    for (const key of ["sourceUrl", "sourceFile", "author", "licenceId", "licenceUrl", "attribution"] as const) assert.equal(image[key], expected[key]);
    assert.match(image.attribution, /resized/);
    const metadata = await sharp(expected.file).metadata();
    assert.equal(metadata.width, 2400);
    assert.equal(metadata.width, image.width);
    assert.equal(metadata.height, image.height);
    assert.equal(metadata.height, expected.height);
    assert.ok(expected.originalWidth >= metadata.width!);
    assert.ok(Math.abs(metadata.height! - metadata.width! * expected.originalHeight / expected.originalWidth) <= 1);
    const cardPath = `public${cardFileFor(image.file)}`;
    assert.equal((await sharp(cardPath).metadata()).width, 960);
    assert.ok(fs.statSync(cardPath).size < 300 * 1024);
  }
  assert.match(imageFor("peneda-geres")!.sourceFile, /Peneda-Gerês/);
  assert.match(imageFor("picos-de-europa")!.sourceFile, /Picos de Europa - Fuente Dé/);
});
