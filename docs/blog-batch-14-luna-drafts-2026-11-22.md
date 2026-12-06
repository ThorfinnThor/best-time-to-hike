# Blog batch 14: two additional bilingual drafts

Historical handoff. Superseded by [the final review of 2026-12-06](blog-batches-13-15-sol-final-review-2026-12-06.md).

Date: 2026-11-22

Status: written, integrated and checked locally. Final Sol scientific/editorial review and publication remain pending. The two uncommitted batch-13 drafts from 19 November are preserved and remain pending too; these are two additional articles, not replacements.

## Editorial decisions

- `hiking-portugal-geres-serra-da-estrela`: “Hiking in Portugal: Gerês or Serra da Estrela?” / “Wandern in Portugal: Gerês oder Serra da Estrela?” A month-first planning comparison. June and September have similar daytime means but different rain totals and daylight; the higher Estrela cell has more summer hot days than Gerês. May and October have similar means but different rainfall expectations. The article contains 909 substantive English words and 899 German words, excluding related links.
- `picos-de-europa-hiking-best-months-rainfall`: “Picos de Europa hiking: best months and rainfall” / “Picos de Europa: beste Wanderzeit und Regen im Vergleich”. A focused seasonal reading of one mountain record. July–September are best-listed but each has more than 50% wet days. The annual minimum in wet-day frequency occurs in February, which fails eligibility. The article distinguishes day frequency, total precipitation and route-specific snow information. It contains about 890 English and 855 German substantive words, excluding related links.

Both titles identify the location and actual question. The ordered content structures differ from each other and every existing article, including the unpublished batch 13. The Portugal article starts with a month selector; the Picos article builds its argument around a summer precipitation callout. Neither is a destination-name substitution of an existing regional article.

## Evidence and claim limits

`data-config/blog/batch-14-evidence.json` records all twelve monthly values at all three published cells, their best-month and eligibility calendars, annual precipitation extrema, selected-cell provenance and SHA-256 checksums of the source JSON. The dataset is `era5-land-representative-point-1991-2025-v1`, algorithm 1.3.0. All compared records have 35 contributing years and full completeness.

- Temperature means and percentiles use the daylight-limited local 08:00–18:00 window; percentiles are hourly daytime samples, not nights, daily extrema or future forecast bounds.
- Hot days reach 28 °C at least once within that sampled hiking window. The percentage is a day frequency, not a share of hours.
- Wet days count full local days reaching 1 mm of precipitation. Frequency does not reveal shower duration or the sequence of wet days during a future trip.
- Snow uses the full-day 10% cover / 0.02 m physical-depth definition. A zero rounded monthly share does not establish snow-free routes elsewhere in a destination.
- Daylight is astronomical duration, not sunshine or safe walking time. Coarse grid wind is excluded from scoring and cannot support ridge/gust claims.
- The public catalogue remains provisional. This draft step does not sign off its outstanding scientific or production approvals. Both articles distinguish climate eligibility from route access or safety.

## Photography

Both existing 1200-pixel assets were replaced with licensed originals and new 960-pixel card derivatives. No enlargement was used. The shared destination image filenames are retained, so the source/author/licence changes also remain consistent on destination pages when eventually deployed.

- Peneda-Gerês: Sergei Gussev, `Peneda-Gerês (19991882085).jpg`, Wikimedia Commons / Flickr, CC BY 2.0. Original 4000 × 3000; exported 2400 × 1800, 670858 bytes; card 81836 bytes. The source identifies Peneda-Gerês and the image visibly depicts its green valley and village setting.
- Picos de Europa: Carlos Delgado, `Picos de Europa - Fuente Dé - 01.jpg`, Wikimedia Commons, CC BY-SA 4.0. Original 4827 × 3207; exported 2400 × 1595, 698680 bytes; card 71314 bytes. The source identifies the mountains beyond the Fuente Dé cable car. The selected image is sharp, with natural cloud around limestone peaks; it is not the initially inspected photograph taken through dirty glass or the hazier distant panorama.

Sources, author names, licence links and the resize notice are included in the image manifest and evidence file. Photos illustrate regions, not model cells or the conditions of comparison months.

## Verification

- New evidence/editorial/image tests: 4/4 pass. Full suite: 314/314 pass, no skipped tests.
- Typecheck and production static build pass. The build emits 2671 German static pages.
- Image QA: zero hard findings, 124 catalogue filename advisories. Deployment-budget guard: 12680 / 20000 files.
- All four new localized exports have the expected production canonical, reciprocal language alternates and `noindex, follow`. Internal article links resolve to exported pages.
- There are still 30 approved posts and 398 sitemap URLs. None of the four new localized URLs appears in the sitemap or archive.
- Browser checks at desktop 1280 px, phone 390 px and tablet 768 px confirm loaded 2400-pixel heroes and no page-wide horizontal overflow. Mobile tables scroll inside their own containers.

## Next step: Sol

Review both languages against the all-month evidence before approving and setting publication dates. Pay particular attention to the higher Estrela cell's stronger heat signal, Gerês's September frequency/total reversal, and the Picos February-versus-summer distinction. Recheck image attribution and final article metadata. Batch 13 also remains pending; do not lose or relabel those existing changes.

Before any release, update this checkout from main. The local base remains `8a89449`; remote main was checked at `2eab9ae` (globe sharing, no blog or data changes). Then use the existing PR, required GitHub CI and automatic Cloudflare deployment process. Verify the actual live localized pages, newest-first archive order and sitemap inclusion after deployment. This draft step performs no commit, push, publication approval or deployment. The pre-existing untracked `.pnpm-store/` is untouched.
