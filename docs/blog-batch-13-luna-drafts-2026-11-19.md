# Blog batch 13: bilingual draft handoff

Historical handoff. Superseded by [the final review of 2026-12-06](blog-batches-13-15-sol-final-review-2026-12-06.md).

Date: 2026-11-19

Status: drafts prepared; scientific/editorial approval and publication remain pending for the Sol step.

## Articles

1. `cinque-terre-vs-amalfi-coast-hiking-spring-autumn`: a paired coastal planning decision. May and October can have similar temperatures while October has approximately twice the mean monthly precipitation. September's wet-day frequency and precipitation totals do not move together at Cinque Terre. July is the least-wet month in both records but does not lead either best-month list.
2. `autumn-hiking-germany-rain-temperature-daylight`: an autumn comparison driven by the consistent loss of warmth and daylight, alongside differing rainfall changes. Harz's September-to-October precipitation total falls while its wet-day frequency rises. All four November points remain model-eligible despite colder daytime percentiles and stronger snow signals.

The articles use different ordered block structures and answer distinct planning questions. Both English and German versions contain 700–1200 substantive words excluding related-link blocks. Titles identify the place and the timing question; no destination-name substitution template is used.

## Evidence

`data-config/blog/batch-13-evidence.json` records the public 1991–2025 data, algorithm 1.3.0, selected cells, eligibility calendars, best months and all compared monthly values. Each monthly record has 35 contributing years and full data completeness. The broader catalogue remains provisional; these drafts do not approve its outstanding production gates.

The heat-day explanation was checked against `aggregateDailyClimate`: the maximum sampled temperature within the daylight-limited 08:00–18:00 local window reaches at least 28 °C. It is a day frequency, not an hourly share. A regression case checks that midnight heat is excluded and exactly 28 °C during hiking hours is included. Rain and snow use the complete local day. Neither article infers trail access, storm intensity, ice probability or a future weather forecast from monthly averages.

## Image changes

- Amalfi Coast: replaced the previous 2048-pixel original with Mihael Grmek's `Sentiero degli Dei 01.jpg`, verified through Wikimedia Commons image information and visual inspection. The 3000 × 2000 original becomes 2400 × 1600 without enlargement, CC BY-SA 4.0. Its source page identifies the Path of Gods and includes Praiano context. The filename-only image QA retains an advisory because the file names the path rather than the region; it has no hard finding.
- Black Forest: the previous source was `Waldbillig (LU), Schiessentümpel -- 2015 -- 4508.jpg`, depicting Luxembourg. It is replaced with PantaRhei's licensed view towards Feldberg, `Feldberg (Schwarzwald) Blick auf den Feldberg.jpg`, 7952 × 5304 originally and 2400 × 1601 after proportional resizing. This fixes the destination image as well as providing the article hero.
- Both sources carry author, source page, licence and resize attribution. The two 960-pixel card derivatives are regenerated. The photos illustrate their regions and are not claimed to show the model cell or the article's comparison months.

## Verification and release state

- Typecheck, production build, all 310 tests and deployment-budget guard pass.
- Image QA: zero hard findings; 126 filename advisories across the catalogue.
- Browser inspection confirms full-resolution heroes, `noindex, follow`, and no page overflow at 1280/390-pixel viewport checks; wide tables scroll within their containers.
- There are still 30 approved articles and 398 sitemap URLs. Neither new draft is in the archive, destination backlink lists or sitemap.
- No commit, push, approval signature or deployment is performed in this draft step. The pre-existing untracked `.pnpm-store/` directory is untouched.

## Next step: Sol

Review both languages against the evidence manifest, including heat-day sampling and the two rain-frequency/total reversals. Recheck image attribution and the Black Forest correction. Before publishing, update from current main: GitHub was at `2eab9ae` (globe sharing only) while this checkout remained at `8a89449`; that upstream change touches no blog or climate-data files. Then approve the articles and manifest, set publication dates, add the four localized URLs to the sitemap, rerun release checks and use the existing PR/CI/Cloudflare deployment process. Verify the actual production URLs and newest-first archive order afterward.
