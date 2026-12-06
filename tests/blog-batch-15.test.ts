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
const manifest = read("data-config/blog/batch-15-evidence.json");
const slugs = manifest.articles.map((a: JsonRecord) => a.slug) as string[];
const posts = BLOG_POSTS.filter((p) => slugs.includes(p.slug));

function substantiveText(block: BlogBlock): string {
  switch (block.type) {
    case "paragraph": case "heading": case "caveat": case "pullQuote": return block.text;
    case "metricCallout": return [block.label, block.value, block.detail].join(" ");
    case "comparisonTable": return [block.caption, ...block.columns, ...block.rows.flatMap((r) => [r.label, ...r.values])].join(" ");
    case "timeline": return [block.caption, ...block.points.flatMap((p) => [p.label, p.value, p.detail ?? ""])].join(" ");
    case "monthStrip": return [block.caption, ...block.months.flatMap((m) => [m.label, m.note])].join(" ");
    case "destinationLinks": return "";
  }
}

test("batch fifteen claims retain the complete 1991–2025 public records and configured definitions", () => {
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
      const bytes = fs.readFileSync(source), d = JSON.parse(bytes.toString()) as JsonRecord;
      assert.equal(createHash("sha256").update(bytes).digest("hex"), article.sourceChecksums[source]);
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
        ["annualPrecipitationMinima", "precipitationMonthlyMeanMm", false],
        ["annualWetDayMaxima", "wetDayProbability", true],
        ["annualPrecipitationMaxima", "precipitationMonthlyMeanMm", true],
      ] as const) {
        const values = d.months.map((m: JsonRecord) => m.metrics[field]);
        const value = max ? Math.max(...values) : Math.min(...values);
        assert.deepEqual(article.claims[key][d.slug], {
          months: d.months.filter((m: JsonRecord) => m.metrics[field] === value).map((m: JsonRecord) => m.month), [field]: value,
        });
      }
      const daylight = d.months.map((m: JsonRecord) => m.metrics.daylightHoursMean);
      assert.deepEqual(article.claims.daylightRanges[d.slug], {minimumHours: Math.min(...daylight), maximumHours: Math.max(...daylight)});
    }
    assert.deepEqual(article.claims.commonEligibleMonths, calendars[0].filter((m) => calendars.every((c) => c.includes(m))));
  }
});

test("batch fifteen tables, callouts and seasonal trade-offs agree with the source metrics", () => {
  const costa = manifest.articles[0], tatras = manifest.articles[1];
  const metric = (a: JsonRecord, slug: string, month: number) => a.claims.selectedMonths[slug][month];
  const a = (m: number) => metric(costa, "arenal", m), c = (m: number) => metric(costa, "chirripo", m);
  const h = (m: number) => metric(tatras, "high-tatras", m), l = (m: number) => metric(tatras, "low-tatras", m);
  for (const locale of ["en", "de"] as const) {
    const n = (v: number, digits = 1) => v.toFixed(digits).replace(".", locale === "de" ? "," : ".");
    const costaBlocks = posts.find((p) => p.slug === costa.slug)!.translations[locale].blocks;
    const costaTable = costaBlocks.find((b) => b.type === "comparisonTable")!;
    [a(1), a(2), a(3), c(1), c(2), c(3)].forEach((m, i) => assert.deepEqual(costaTable.rows[i].values, [
      `${n(m.meanTemperatureC)} °C`, `${n(m.wetDayProbability * 100, 2)}%`, `${n(m.precipitationMonthlyMeanMm)} mm`, `${n(m.hotDayProbability * 100, 2)}%`,
    ]));
    assert.equal(costaBlocks.find((b) => b.type === "metricCallout")!.value, `${n(a(4).hotDayProbability * 100, 2)}%`);
    const tatrasBlocks = posts.find((p) => p.slug === tatras.slug)!.translations[locale].blocks;
    const tatrasTable = tatrasBlocks.find((b) => b.type === "comparisonTable")!;
    [h(9), h(10)].forEach((m, i) => assert.deepEqual(tatrasTable.rows[i].values, [
      `${n(m.meanTemperatureC)} °C`, `${n(m.wetDayProbability * 100, 2)}%`, `${n(m.snowDayProbability * 100, 2)}%`, `${n(m.daylightHours)} h`,
    ]));
    assert.equal(tatrasBlocks.find((b) => b.type === "metricCallout")!.value, `−${n(Math.abs(h(10).temperatureP10C))}–${n(h(10).temperatureP90C)} °C`);
  }
  assert.deepEqual(costa.claims.bestMonths.arenal, [1, 2, 3]);
  assert.deepEqual(costa.claims.bestMonths.chirripo, [1, 2, 3]);
  assert.equal(costa.claims.commonEligibleMonths.length, 12);
  assert.deepEqual(costa.claims.annualWetDayMinima.arenal.months, [3]);
  assert.deepEqual(costa.claims.annualPrecipitationMinima.arenal.months, [3]);
  assert.deepEqual(costa.claims.annualWetDayMinima.chirripo.months, [2]);
  assert.deepEqual(costa.claims.annualPrecipitationMinima.chirripo.months, [2]);
  assert.equal(((a(2).wetDayProbability - a(3).wetDayProbability) * 100).toFixed(2), "10.65");
  assert.equal((a(2).precipitationMonthlyMeanMm - a(3).precipitationMonthlyMeanMm).toFixed(1), "22.1");
  assert.equal((a(3).meanTemperatureC - c(3).meanTemperatureC).toFixed(1), "8.9");
  assert.ok(a(3).hotDayProbability > a(2).hotDayProbability && c(3).wetDayProbability > c(2).wetDayProbability);
  assert.equal(c(4).meanTemperatureC, c(3).meanTemperatureC);
  assert.ok(c(4).wetDayProbability > c(3).wetDayProbability && c(4).precipitationMonthlyMeanMm > c(3).precipitationMonthlyMeanMm);
  assert.ok(c(10).wetDayProbability < c(9).wetDayProbability && c(10).precipitationMonthlyMeanMm > c(9).precipitationMonthlyMeanMm);
  assert.deepEqual(tatras.claims.annualWetDayMinima["high-tatras"].months, [10]);
  assert.deepEqual(tatras.claims.annualPrecipitationMinima["high-tatras"].months, [12]);
  assert.deepEqual(tatras.claims.bestMonths["high-tatras"], [7, 8, 9]);
  assert.equal((h(9).daylightHours - h(10).daylightHours).toFixed(1), "1.8");
  assert.equal((h(7).daylightHours - h(10).daylightHours).toFixed(1), "5.0");
  assert.ok(h(10).wetDayProbability < h(9).wetDayProbability && h(10).snowDayProbability > h(9).snowDayProbability);
  assert.ok(h(10).eligible && !h(11).eligible && !h(12).eligible);
  assert.ok(l(10).meanTemperatureC > h(10).meanTemperatureC && l(10).snowDayProbability < h(10).snowDayProbability);
});

test("the two approved batch fifteen articles satisfy bilingual editorial and publication requirements", () => {
  assert.equal(posts.length, 2);
  assert.equal(manifest.status, "approved");
  assert.deepEqual(manifest.scienceReview, {status: "approved", reviewedAt: "2026-12-06", reviewer: "Codex scientific and editorial review (Sol step)", publicationHold: null});
  for (const locale of ["en", "de"] as const) {
    const signatures = new Set(BLOG_POSTS.filter((p) => !slugs.includes(p.slug)).map((p) => blockSignature(p, locale)));
    for (const post of posts) {
      assert.equal(post.status, "approved"); assert.equal(post.publishedAt, "2026-12-06");
      assert.equal(blogPostMayBeIndexed(post), true);
      assert.equal(pageSeo({kind: "blogPost", slug: post.slug}, locale).index, true);
      assert.equal(blogPostsForLocale(locale).some((p) => p.slug === post.slug), true);
      assert.equal(sitemap().some((p) => p.url.endsWith(`/${locale}/blog/${post.slug}/`)), true);
      const t = post.translations[locale], words = t.blocks.map(substantiveText).join(" ").trim().split(/\s+/u).length;
      assert.ok(words >= 700 && words <= 1200, `${post.slug}/${locale}: ${words} words`);
      assert.ok(t.title.length >= 20 && t.title.length <= 60);
      assert.ok(t.description.length >= 80 && t.description.length <= 155);
      assert.equal(signatures.has(blockSignature(post, locale)), false, `${post.slug}: repeated structure`);
      signatures.add(blockSignature(post, locale));
      if (locale === "de") assert.equal(JSON.stringify(t.blocks).includes("—"), false);
      for (const b of t.blocks) if ("evidenceKey" in b) assert.ok(post.evidence.some((e) => e.key === b.evidenceKey));
      for (const e of post.evidence) for (const path of e.sourcePaths) assert.ok(fs.existsSync(path));
      const related = t.blocks.find((b) => b.type === "destinationLinks")!;
      assert.ok(related.links.filter((link) => link.href.startsWith(links.destination(locale, ""))).length >= 3);
      assert.ok(related.links.some((link) => link.href === links.methodology(locale)));
      assert.ok(related.links.some((link) => link.href === links.finder(locale)));
      assert.ok(related.links.every((link) => link.href.startsWith(`/${locale}/`)));
    }
  }
});

test("batch fifteen heroes are licensed originals resized without enlargement, with compact card derivatives", async () => {
  for (const article of manifest.articles) {
    const expected = article.image, image = imageFor(expected.slug);
    assert.ok(image);
    assert.equal(expected.status, "approved");
    for (const key of ["sourceUrl", "sourceFile", "author", "licenceId", "licenceUrl", "attribution"] as const) assert.equal(image[key], expected[key]);
    assert.match(image.attribution, /resized/);
    const metadata = await sharp(expected.file).metadata();
    assert.equal(metadata.width, 2400); assert.equal(metadata.width, image.width);
    assert.equal(metadata.height, image.height); assert.equal(metadata.height, expected.height);
    assert.ok(expected.originalWidth >= metadata.width!);
    assert.ok(Math.abs(metadata.height! - metadata.width! * expected.originalHeight / expected.originalWidth) <= 1);
    const cardPath = `public${cardFileFor(image.file)}`;
    assert.equal((await sharp(cardPath).metadata()).width, 960);
    assert.ok(fs.statSync(cardPath).size < 300 * 1024);
  }
});
