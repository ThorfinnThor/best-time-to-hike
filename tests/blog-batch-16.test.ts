import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { BLOG_POSTS, blogPostsForLocale, blockSignature } from "../lib/blog/content";
import { imageFor, cardFileFor, smallCardFileFor } from "../lib/media/images";
import { pageSeo } from "../lib/seo/page-seo";
import sitemap from "../app/sitemap";

type RecordJson = Record<string, any>;
const read = (path: string): RecordJson => JSON.parse(fs.readFileSync(path, "utf8"));
const manifest = read("data-config/blog/batch-16-evidence.json");
const posts = manifest.articles.map((a: RecordJson) => BLOG_POSTS.find((p) => p.slug === a.slug)!);
const dataset = (slug: string) => {
  const source = manifest.articles.flatMap((a: RecordJson) => a.sources as string[]).find((p: string) => p.endsWith(`/${slug}.json`))!;
  return read(source);
};
const month = (slug: string, m: number) => dataset(slug).months.find((row: RecordJson) => row.month === m);

test("batch sixteen retains the complete public climate records and the configured metric definitions", () => {
  const aggregation = read("data-config/methodology/climate-aggregation-v1.json");
  assert.equal(manifest.datasetVersion, "era5-land-representative-point-1991-2025-v1");
  for (const [key, expected] of Object.entries(manifest.metricDefinitions)) {
    assert.deepEqual(key === "hikingWindowLocal"
      ? {start: aggregation[key].start, end: aggregation[key].end, limitToDaylight: aggregation[key].limitToDaylight}
      : aggregation[key], expected);
  }
  for (const article of manifest.articles) for (const source of article.sources) {
    const bytes = fs.readFileSync(source), d = JSON.parse(bytes.toString()) as RecordJson;
    assert.equal(createHash("sha256").update(bytes).digest("hex"), article.sourceChecksums[source]);
    assert.deepEqual([d.historicalPeriod.startYear, d.historicalPeriod.endYear], [1991, 2025]);
    assert.equal(d.algorithmVersion, manifest.algorithmVersion);
    assert.deepEqual(d.representativeCell, article.representativeCells[d.slug]);
    assert.deepEqual(d.bestMonths, article.claims.bestMonths[d.slug]);
    assert.deepEqual(d.months.filter((m: RecordJson) => m.recommendationEligible).map((m: RecordJson) => m.month), article.claims.eligibleMonths[d.slug]);
    assert.equal(d.months.length, 12);
    for (const m of d.months) {
      const v = m.metrics;
      assert.equal(v.sampleYearCount, 35); assert.equal(v.dataCompleteness, 1);
      assert.deepEqual(article.claims.selectedMonths[d.slug][m.month], {
        eligible: m.recommendationEligible, score: m.overallScore,
        meanTemperatureC: v.temperatureHikingMeanC, temperatureP10C: v.temperatureHikingP10C,
        temperatureP90C: v.temperatureHikingP90C, wetDayProbability: v.wetDayProbability,
        precipitationMonthlyMeanMm: v.precipitationMonthlyMeanMm,
        snowDayProbability: v.snowDayProbability, hotDayProbability: v.hotDayProbability,
        daylightHours: v.daylightHoursMean,
      }, `${d.slug}/${m.month}: article evidence drifted`);
    }
    for (const [key, field] of [["annualWetDayMinima", "wetDayProbability"], ["annualPrecipitationMinima", "precipitationMonthlyMeanMm"]]) {
      const minimum = Math.min(...d.months.map((m: RecordJson) => m.metrics[field]));
      assert.deepEqual(article.claims[key][d.slug], {months: d.months.filter((m: RecordJson) => m.metrics[field] === minimum).map((m: RecordJson) => m.month), [field]: minimum});
    }
  }
});

test("the GR20 article preserves the heat–precipitation trade-off without claiming a route opening calendar", () => {
  const d = dataset("corsica-gr20"), june = month("corsica-gr20", 6).metrics, july = month("corsica-gr20", 7).metrics, september = month("corsica-gr20", 9).metrics;
  assert.deepEqual(d.bestMonths, [5, 6, 9]);
  assert.ok(d.months.every((m: RecordJson) => m.recommendationEligible));
  assert.equal(month("corsica-gr20", 1).metrics.snowDayProbability, 0.318);
  assert.equal(((june.wetDayProbability - july.wetDayProbability) * 100).toFixed(2), "3.90");
  assert.equal((june.precipitationMonthlyMeanMm - july.precipitationMonthlyMeanMm).toFixed(1), "24.4");
  assert.equal((july.temperatureHikingMeanC - june.temperatureHikingMeanC).toFixed(1), "3.0");
  assert.equal((june.daylightHoursMean - september.daylightHoursMean).toFixed(1), "2.7");
  assert.equal((july.temperatureHikingMeanC - september.temperatureHikingMeanC).toFixed(1), "4.9");
  assert.ok(july.temperatureHikingP90C < 28 && july.hotDayProbability > 0);
  for (const locale of ["en", "de"] as const) {
    const n = (v: number, digits = 1) => v.toFixed(digits).replace(".", locale === "de" ? "," : ".");
    const blocks = posts[0].translations[locale].blocks;
    const table = blocks.find((b: RecordJson) => b.type === "comparisonTable");
    [june, july, september].forEach((m, i) => assert.deepEqual(table.rows[i].values, [
      `${n(m.temperatureHikingMeanC)} °C`, `${n(m.wetDayProbability * 100, 2)}%`, `${n(m.precipitationMonthlyMeanMm)} mm`, `${n(m.hotDayProbability * 100, 2)}%`,
    ]));
    assert.equal(blocks.find((b: RecordJson) => b.type === "metricCallout").value, `${n(july.temperatureHikingP10C)}–${n(july.temperatureHikingP90C)} °C`);
    const prose = JSON.stringify(blocks);
    assert.match(prose, locale === "en" ? /not.*calendar/i : /Prüfen Sie dann die Wegbedingungen und ob die Hütten/);
    assert.match(prose, locale === "en" ? /drinking-water availability/ : /Trinkwasserverfügbarkeit/);
  }
});

test("the Washington article separates June snow, park scope and the two precipitation minima", () => {
  const r = (m: number) => month("mount-rainier", m), o = (m: number) => month("olympic", m);
  assert.equal(((r(6).metrics.snowDayProbability - o(6).metrics.snowDayProbability) * 100).toFixed(2), "57.81");
  assert.equal(r(6).recommendationEligible, false); assert.equal(o(6).recommendationEligible, true);
  assert.equal((r(7).metrics.temperatureHikingMeanC - r(6).metrics.temperatureHikingMeanC).toFixed(1), "6.0");
  assert.ok(r(7).metrics.snowDayProbability > 0.1 && o(7).metrics.snowDayProbability < 0.02);
  assert.deepEqual(manifest.articles[1].claims.annualWetDayMinima["mount-rainier"].months, [8]);
  assert.deepEqual(manifest.articles[1].claims.annualPrecipitationMinima["mount-rainier"].months, [7]);
  assert.deepEqual(manifest.articles[1].claims.annualWetDayMinima.olympic.months, [7]);
  assert.deepEqual(manifest.articles[1].claims.annualPrecipitationMinima.olympic.months, [7]);
  for (const slug of ["mount-rainier", "olympic"]) assert.deepEqual(dataset(slug).bestMonths, [7, 8, 9]);
  for (const locale of ["en", "de"] as const) {
    const n = (v: number, digits = 1) => v.toFixed(digits).replace(".", locale === "de" ? "," : ".");
    const blocks = posts[1].translations[locale].blocks;
    const table = blocks.find((b: RecordJson) => b.type === "comparisonTable");
    [r(6).metrics, o(6).metrics].forEach((m, i) => assert.deepEqual(table.rows[i].values, [
      `${n(m.temperatureHikingMeanC)} °C`, `${n(m.wetDayProbability * 100, 2)}%`, `${n(m.snowDayProbability * 100, 2)}%`, `${n(m.daylightHoursMean)} h`,
    ]));
    assert.equal(blocks.find((b: RecordJson) => b.type === "metricCallout").value, `${n(57.81, 2)} ${locale === "en" ? "percentage points" : "Prozentpunkte"}`);
    assert.match(JSON.stringify(blocks), locale === "en" ? /not.*Olympic's coast/ : /nicht Olympics Küste/);
  }
});

test("both reviewed articles are first in the archive, bilingual, distinct, indexable and linked to official reports", () => {
  assert.equal(posts.length, 2); assert.equal(manifest.status, "approved");
  assert.equal(manifest.scienceReview.publicationHold, null);
  for (const locale of ["en", "de"] as const) {
    assert.deepEqual(blogPostsForLocale(locale).slice(0, 2).map((p) => p.slug), posts.map((p: RecordJson) => p.slug));
    const signatures = new Set(BLOG_POSTS.filter((p) => !posts.includes(p)).map((p) => blockSignature(p, locale)));
    for (const [i, post] of posts.entries()) {
      assert.equal(post.status, "approved"); assert.equal(post.publishedAt, "2026-12-12");
      assert.equal(pageSeo({kind: "blogPost", slug: post.slug}, locale).index, true);
      assert.ok(sitemap().some((p) => p.url.endsWith(`/${locale}/blog/${post.slug}/`)));
      assert.equal(signatures.has(blockSignature(post, locale)), false); signatures.add(blockSignature(post, locale));
      const translation = post.translations[locale];
      const substantiveWords = translation.blocks.filter((b: RecordJson) => b.type !== "destinationLinks").map((b: RecordJson) => JSON.stringify(b)).join(" ").split(/\s+/u).length;
      assert.ok(substantiveWords >= 700 && substantiveWords <= 1200);
      const official = translation.blocks.filter((b: RecordJson) => b.type === "destinationLinks").at(-1);
      assert.deepEqual(official.links.map((link: RecordJson) => link.href), manifest.articles[i].officialReferences);
    }
  }
});

test("new article photos use licensed high-resolution originals and both responsive card sizes", async () => {
  for (const article of manifest.articles) {
    const expected = article.image, image = imageFor(expected.slug)!;
    assert.ok(image);
    for (const key of ["sourceUrl", "sourceFile", "author", "licenceId", "licenceUrl", "attribution"] as const) assert.equal(image[key], expected[key]);
    const metadata = await sharp(expected.file).metadata();
    assert.equal(metadata.width, 2400); assert.equal(metadata.width, image.width);
    assert.equal(metadata.height, image.height); assert.equal(metadata.height, expected.height);
    assert.ok(expected.originalWidth >= metadata.width!);
    assert.ok(Math.abs(metadata.height! - metadata.width! * expected.originalHeight / expected.originalWidth) <= 1);
    for (const [file, width] of [[cardFileFor(image.file), 960], [smallCardFileFor(image.file), 640]] as const) {
      assert.equal((await sharp(`public${file}`).metadata()).width, width);
      assert.ok(fs.statSync(`public${file}`).size < 300 * 1024);
    }
  }
});
