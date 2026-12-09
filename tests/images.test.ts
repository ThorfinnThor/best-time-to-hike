import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { existsSync } from "node:fs";
import manifest from "../data-config/sources/destination-images.json";
import { normaliseLicence } from "../lib/media/licence";
import { imageFor, allImages } from "../lib/media/images";
import type { DestinationConfig } from "../lib/data/types";

const images = manifest.images as Array<{slug: string; file: string; sourceFile: string; author: string; licenceId: string; attribution: string}>;
const destinations = JSON.parse(readFileSync("data-config/sources/destinations.json", "utf8")) as DestinationConfig[];
const slugs = new Set(destinations.map((destination) => destination.slug));

test("a photo with an unresolved usage restriction is withheld from display and credits", () => {
  assert.equal(imageFor("supramonte"), null);
  assert.equal(allImages().some(image => image.slug === "supramonte"), false);
  assert.ok(imageFor("dachstein")?.licenceUrl?.includes("/3.0/de/"));
});

test("every published image carries a commercially usable licence", () => {
  const refused = images.filter((image) => normaliseLicence(image.licenceId) === null);
  assert.deepEqual(refused.map((image) => `${image.slug}:${image.licenceId}`), [],
    "the operator rule is open licence or commercially usable, nothing else");
});

test("attribution-requiring licences name their author", () => {
  const missing = images.filter((image) => {
    const licence = normaliseLicence(image.licenceId)!;
    return licence.requiresAttribution && !image.attribution.includes(image.author);
  });
  assert.deepEqual(missing.map((image) => image.slug), []);
});

test("no two destinations illustrate themselves with the same photograph", () => {
  const bySource = new Map<string, string[]>();
  for (const image of images) bySource.set(image.sourceFile, [...(bySource.get(image.sourceFile) ?? []), image.slug]);
  const shared = [...bySource.entries()].filter(([, users]) => users.length > 1);
  assert.deepEqual(shared.map(([file, users]) => `${users.join("+")} share ${file}`), []);
});

test("a manifest entry names a real destination and a file that exists", () => {
  for (const image of images) {
    assert.ok(slugs.has(image.slug), `${image.slug} is in the image manifest but not in the catalogue`);
    assert.ok(image.file.startsWith("/images/destinations/"), `${image.slug} has an unexpected image path`);
    assert.ok(existsSync(`public${image.file}`), `${image.slug} references a file that is not committed: ${image.file}`);
  }
});

test("a destination without an acceptable photograph is simply absent", () => {
  // The placeholder is a first-class outcome. What must never happen is an
  // entry pointing at a photograph of somewhere else, so absence is correct.
  assert.ok(images.length <= destinations.length);
});

test("every usable photograph has a small card copy, and cards never load the 2400px source", async () => {
  const { statSync } = await import("node:fs");
  const { cardFileFor, smallCardFileFor } = await import("../lib/media/images");
  for (const image of allImages()) {
    const card = `public${cardFileFor(image.file)}`;
    assert.ok(existsSync(card), `${card} missing: run pnpm data:card-images`);
    // A card is drawn at most about 480px wide; 300 KiB leaves room for busy photographs.
    assert.ok(statSync(card).size < 300 * 1024, `${card} is ${Math.round(statSync(card).size / 1024)} KiB`);
    const small = `public${smallCardFileFor(image.file)}`;
    assert.ok(existsSync(small), `${small} missing: run pnpm data:card-images`);
    assert.ok(statSync(small).size < statSync(card).size, `${small} should be lighter than the 960px copy`);
  }
  const component = readFileSync("components/media/DestinationImage.tsx", "utf8");
  assert.match(component, /size === "hero" \? image\.file : cardFileFor\(image\.file\)/);
  const heroes = readFileSync("components/hiking/Pages.tsx", "utf8").match(/<DestinationImage[^>]*size="hero"/g) ?? [];
  assert.equal(heroes.length, 1, "only the destination hero loads the full source");
  const blog = readFileSync("components/blog/BlogPages.tsx", "utf8");
  assert.match(blog, /<Image src=\{cardFileFor\(image\.file\)\} alt="" fill/,
    "blog archive cards should load the small copy");
  assert.match(blog, /<Image src=\{image\.file\} alt=\{translation\.heroAlt\}/,
    "article heroes must retain the full-resolution original");
});
