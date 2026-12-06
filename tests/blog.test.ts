import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { BLOG_POSTS, blogIndexMayBeIndexed, blogPostMayBeIndexed, blogPostsForLocale, blockSignature } from "../lib/blog/content";
import { locales } from "../lib/i18n/config";
import { links } from "../lib/i18n/links";
import { imageFor } from "../lib/media/images";
import { pathFor, resolvePageId } from "../lib/i18n/resolve";
import { pageSeo } from "../lib/seo/page-seo";
import sitemap from "../app/sitemap";

test("the approved bilingual blog entry route is indexable", () => {
  assert.equal(blogIndexMayBeIndexed(), true);
  for (const locale of locales) {
    const path = links.blogIndex(locale);
    const page = resolvePageId(locale, path.split("/").slice(2).filter(Boolean));
    assert.deepEqual(page, {kind: "blogIndex"});
    assert.equal(pageSeo(page!, locale).index, true);
  }
});

test("blog routes are locale-safe and never manufacture an unregistered article", () => {
  assert.equal(resolvePageId("en", ["blog", "not-a-real-post"]), null);
  assert.equal(resolvePageId("de", ["blog", "not-a-real-post"]), null);
  assert.equal(pathFor({kind: "blogIndex"}, "en"), "/en/blog");
});

test("the blog index puts the newest approved articles first", () => {
  for (const locale of locales) {
    const posts = blogPostsForLocale(locale);
    assert.deepEqual(
      posts.slice(0, 6).map((post) => post.publishedAt),
      Array(6).fill("2026-12-06"),
      `${locale} should lead with the latest publication batch`,
    );
    assert.ok(posts.slice(6, 8).every((post) => post.publishedAt === "2026-11-17"));
    assert.ok(posts.slice(8, 10).every((post) => post.publishedAt === "2026-11-01"));
    assert.ok(posts.slice(10, 12).every((post) => post.publishedAt === "2026-10-29"));
    assert.ok(posts.slice(12, 14).every((post) => post.publishedAt === "2026-10-27"));
    assert.ok(posts.slice(14, 16).every((post) => post.publishedAt === "2026-10-25"));
    assert.ok(posts.slice(16, 18).every((post) => post.publishedAt === "2026-10-21"));
    assert.ok(posts.slice(18, 20).every((post) => post.publishedAt === "2026-10-19"));
    assert.ok(posts.slice(20, 22).every((post) => post.publishedAt === "2026-10-17"));
    assert.ok(posts.slice(22, 24).every((post) => post.publishedAt === "2026-10-12"));
    assert.ok(posts.slice(24, 26).every((post) => post.publishedAt === "2026-10-08"));
    assert.ok(posts.slice(26, 30).every((post) => post.publishedAt === "2026-10-07"));
    assert.ok(posts.slice(30).every((post) => post.publishedAt === "2026-09-30"));
  }
});

test("approved articles cannot reuse an ordered block signature", () => {
  const signatures = new Set<string>();
  for (const post of BLOG_POSTS) {
    for (const locale of locales) {
      const signature = `${locale}:${blockSignature(post, locale)}`;
      assert.equal(signatures.has(signature), false, `duplicate block signature: ${signature}`);
      signatures.add(signature);
    }
  }
});

function wordCount(value: unknown): number {
  if (typeof value === "string") return value.trim().split(/\s+/u).filter(Boolean).length;
  if (Array.isArray(value)) return value.reduce((sum, item) => sum + wordCount(item), 0);
  if (value && typeof value === "object") return Object.values(value).reduce((sum, item) => sum + wordCount(item), 0);
  return 0;
}

test("all published articles clear the bilingual quality floor", () => {
  const approvedPosts = BLOG_POSTS.filter((post) => post.status === "approved");
  assert.equal(approvedPosts.length, 36);
  assert.equal(approvedPosts.filter((post) => post.publishedAt === "2026-09-30").length, 6);
  const titles = new Set<string>();
  for (const post of approvedPosts) {
    assert.equal(post.status, "approved");
    assert.ok(post.publishedAt);
    assert.ok(post.heroImageSlug && imageFor(post.heroImageSlug), `${post.slug} needs a licensed hero image`);
    assert.ok(post.evidence.length >= 1, `${post.slug} needs an evidence manifest`);
    const evidenceKeys = new Set(post.evidence.map((item) => item.key));
    for (const item of post.evidence) {
      assert.equal(item.datasetVersion, "era5-land-representative-point-1991-2025-v1");
      assert.ok(["2026-09-30", "2026-10-07", "2026-10-08", "2026-10-11", "2026-10-17", "2026-10-19", "2026-10-21", "2026-10-25", "2026-10-27", "2026-10-29", "2026-11-01", "2026-11-17", "2026-12-06"].includes(item.checkedAt));
      assert.ok(item.sourcePaths.length > 0);
      for (const sourcePath of item.sourcePaths) assert.equal(fs.existsSync(sourcePath), true, `${post.slug}: missing ${sourcePath}`);
    }
    for (const locale of locales) {
      const translation = post.translations[locale];
      const count = wordCount(translation.blocks);
      assert.ok(count >= 700 && count <= 1200, `${post.slug}/${locale}: ${count} words`);
      assert.ok(translation.title.length >= 20);
      assert.ok(translation.title.length <= 60, `${post.slug}/${locale}: title is ${translation.title.length} characters`);
      assert.ok(translation.description.length >= 80);
      assert.ok(translation.description.length <= 155, `${post.slug}/${locale}: description is ${translation.description.length} characters`);
      assert.equal(titles.has(`${locale}:${translation.title}`), false, `duplicate title: ${locale}:${translation.title}`);
      titles.add(`${locale}:${translation.title}`);
      const evidenceRefs = translation.blocks.flatMap((block) => "evidenceKey" in block ? [block.evidenceKey] : []);
      assert.ok(evidenceRefs.length >= 3, `${post.slug}/${locale} needs at least three checked block references`);
      for (const key of evidenceRefs) assert.equal(evidenceKeys.has(key), true, `${post.slug}/${locale}: missing evidence ${key}`);
      const related = translation.blocks.find((block) => block.type === "destinationLinks");
      assert.ok(related && related.links.length >= 5, `${post.slug}/${locale} needs contextual links`);
      assert.ok(related?.links.some((link) => link.href === links.methodology(locale)));
      const navigationLinks = new Set([
        links.finder(locale),
        links.rankingIndex(locale),
        links.themeIndex(locale, "warm"),
        links.themeIndex(locale, "snowFree"),
        links.themeIndex(locale, "lowRain"),
      ]);
      assert.ok(related?.links.some((link) => navigationLinks.has(link.href)));
      const destinationPrefix = links.destination(locale, "").replace(/\/$/u, "");
      assert.ok((related?.links.filter((link) => link.href.startsWith(destinationPrefix)).length ?? 0) >= 3);
      for (const link of related?.links ?? []) assert.equal(link.href.startsWith(`/${locale}/`), true, `${post.slug}/${locale}: locale leak in ${link.href}`);
    }
  }
});

test("the approved bilingual articles enter the index and sitemap", () => {
  const blogUrls = sitemap().filter((entry) => entry.url.includes("/blog"));
  assert.equal(blogUrls.length, 74, "thirty-six articles plus two localized index pages should produce seventy-four blog URLs");
  for (const locale of locales) {
    const index = pageSeo({kind: "blogIndex"}, locale);
    assert.equal(index.index, true);
    assert.ok(blogUrls.some((entry) => entry.url.endsWith(`/${locale}/blog/`)));
    for (const post of BLOG_POSTS.filter((item) => item.status === "approved")) {
      const seo = pageSeo({kind: "blogPost", slug: post.slug}, locale);
      assert.equal(seo.index, true);
      assert.deepEqual(seo.reasons, []);
      assert.ok(blogUrls.some((entry) => entry.url.endsWith(`/${locale}/blog/${post.slug}/`)));
    }
  }
});

test("the publication registry keeps every released batch approved and indexable", () => {
  const drafts = BLOG_POSTS.filter((post) => post.status === "draft");
  assert.deepEqual(drafts, []);
  for (const slug of ["two-90s-two-different-hiking-worlds", "cappadocia-between-snow-and-heat"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-08");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["madeira-vs-tenerife-winter-hiking-weather", "best-time-to-hike-japan-by-route"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-12");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["best-time-to-hike-dolomites-by-month", "best-time-to-trek-nepal-annapurna-vs-everest"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-17");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["best-time-to-hike-yosemite-zion-grand-canyon", "best-time-to-hike-new-zealand-routes"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-19");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["best-time-to-hike-iceland-by-region", "best-time-to-hike-uk-regions"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-21");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["best-time-to-hike-banff-jasper-yoho-kananaskis", "best-time-to-hike-greece-crete-olympus-pindus"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-25");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["best-time-to-hike-south-africa-cape-drakensberg", "best-time-to-hike-morocco-atlas-rif-anti-atlas"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-27");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["best-time-to-hike-australia-regions", "best-time-to-hike-southeast-asia-mountains"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-10-29");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["winter-hiking-spain-islands-mainland", "salkantay-vs-ausangate-trekking-months-peru"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-11-01");
    assert.equal(blogPostMayBeIndexed(post), true);
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
  for (const slug of ["norway-hiking-june-july-september", "patagonia-hiking-december-january-march"]) {
    const post = BLOG_POSTS.find((item) => item.slug === slug);
    assert.ok(post);
    assert.equal(post.status, "approved");
    assert.equal(post.publishedAt, "2026-11-17");
    for (const locale of locales) {
      assert.equal(pageSeo({kind: "blogPost", slug}, locale).index, true);
      assert.equal(sitemap().some((entry) => entry.url.endsWith(`/${locale}/blog/${slug}/`)), true);
    }
  }
});
