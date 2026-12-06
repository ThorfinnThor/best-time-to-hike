# Blog batch 15: Costa Rica and October in the High Tatras

Historical handoff. Superseded by [the final review of 2026-12-06](blog-batches-13-15-sol-final-review-2026-12-06.md).

Date: 2026-12-02

Status: two additional bilingual drafts integrated and verified locally. Sol scientific/editorial review and publication remain pending. The four existing drafts in batches 13 and 14 are preserved; six articles are now awaiting final review. No article is relabelled as published in this step.

## The two articles

1. `costa-rica-hiking-arenal-chirripo`: “Hiking in Costa Rica: Arenal or Chirripó?” / “Wandern in Costa Rica: Arenal oder Chirripó?”
   - Starts from a shared January–March best-month list but explains why the two destinations need different expectations. March improves Arenal's rainfall measures while increasing its daytime heat signal; February has the lowest rainfall frequency and total at Chirripó. April changes rain at Chirripó despite an unchanged temperature mean. A summer comparison avoids turning July's relative improvement into a dry-season claim.
   - 951 substantive words in English, 910 in German, excluding related links.
2. `high-tatras-hiking-october-snow-daylight`: “High Tatras hiking in October: rain, snow and daylight” / “Hohe Tatra im Oktober: Regen, Schnee und Tageslicht”.
   - A focused October decision, not a generic country ranking. October has the lowest annual wet-day frequency at the selected point, but is colder and shorter than September, with a much stronger snow signal. It distinguishes minimum frequency from minimum precipitation total, and climate eligibility from route access. A closing Low Tatras comparison retains the different model elevations.
   - 961 substantive words in English, 918 in German, excluding related links.

Titles and descriptions clearly identify the place and question. Both ordered block structures differ from each other and all existing articles, including the pending batches. The Costa Rica article uses a two-cell March timeline followed by a six-row seasonal comparison; the Tatra article opens with the September–October trade-off before examining each planning constraint.

## Evidence

`data-config/blog/batch-15-evidence.json` snapshots all twelve months at Arenal, Chirripó, High Tatras and Low Tatras. It includes the source JSON SHA-256 checksums, representative cells, best-month and eligibility calendars, rainfall minima/maxima, daylight ranges and every monthly metric used. Dataset: `era5-land-representative-point-1991-2025-v1`, algorithm 1.3.0. All four sources have 35 contributing years and full completeness.

Particular claims to revisit in the Sol review:

- Arenal February–March: wet days decrease by 10.65 percentage points, mean monthly precipitation by 22.1 mm, but hot days rise from 7.29% to 31.80%.
- Chirripó's February is the annual minimum in both rainfall measures. April retains March's 16.5 °C mean while wet days rise from 43.69% to 64.38% and the total from 58.0 to 111.6 mm.
- The March hiking-hour means differ by 8.9 °C at cells with model elevations 532.9 m and 2708.3 m. This is not an isolated altitude-effect experiment or a summit forecast.
- High Tatras October: 38.71% wet days, 6.0 °C mean, −0.3 to 12.4 °C daytime P10–P90, 20.37% snow days and 10.8 h daylight. September has 45.81% wet days, 10.5 °C, 0.57% snow days and 12.6 h daylight.
- October has the minimum wet-day share but December has the minimum precipitation total. December is ineligible. October is eligible at this cell but outside the July–September best-month list.
- Low Tatras October is a different, lower cell: 1066.3 m, 7.5 °C, 38.43% wet days and 10.97% snow days. This is not a guarantee about routes across the region.

The definitions match existing aggregation rules: temperatures and hot-day maxima use sampled daylight-limited local 08:00–18:00 hours; hot days reach 28 °C. Wet days use complete local days with at least 1 mm precipitation. Snow days reach 10% snow cover or 0.02 m physical depth in any full-day sample. Daylight is astronomical duration. Grid wind remains excluded from the score and cannot support ridge or gust claims. Neither article infers opening dates, ice probability, future weather or safe trail conditions from the monthly data. The wider catalogue remains provisional; this step does not approve any outstanding catalogue gates.

## Images

The existing sources were fetched again at their original resolution, visually inspected, and resized without enlargement. Source/author/licence and resize notices are recorded in the shared manifest and evidence. Both 960-pixel card derivatives were regenerated; shared filenames are unchanged.

- Arenal: `Volcán Arenal - Costa Rica - panoramio.jpg`, diego_cue, CC BY-SA 3.0. Original 4272 × 1788; final 2400 × 1004, 303492 bytes; card 35406 bytes. The panorama depicts the volcano and green countryside. Its original aspect ratio is retained.
- High Tatras: `Chata pod Rysmi 001.JPG`, Milan Bališin, CC BY-SA 4.0. Original 4608 × 3456; final 2400 × 1800, 628778 bytes; card 88824 bytes. The photo depicts the hut, snow on the ground and rocky slopes. Its source gives 29 November 2014; it is explicitly an illustration, not evidence of October weather or current hut access. The alt text describes the visible hut and slopes without inventing peaks.

## Completed checks

- Four new evidence/editorial/image tests pass. Full suite: 318/318 pass, none skipped.
- Typecheck and production static build pass; 2673 German static pages localized.
- Image QA: no hard findings, 124 existing catalogue filename advisories.
- Deployment budget: 12688 / 20000 files. Whitespace diff check passes.
- All four localized exports have `noindex, follow`, correct production canonicals, reciprocal English/German alternates and internal links resolving to exported pages.
- Archive and sitemap exclude all new drafts. There remain 30 approved articles and 398 sitemap URLs.
- Browser QA covers English desktop at 1280 px, German mobile versions at 390 px, and the English Tatra page at 768 px. Both 2400-pixel heroes load; no page-wide horizontal overflow; mobile tables scroll inside their own containers. The temporary viewport and preview tab/server are cleaned up afterward.

## Next step: Sol final review and publication

Review both languages, the complete evidence manifest and image attribution. Batches 13 and 14 remain pending too; preserve their work and make publication status explicit for each article. Set publication dates only when reviewed, and include only approved localized pages in the archive and sitemap.

The checkout remains based on `8a89449`. Remote main was checked at `baab0d9fc85c22065cf23ecf6416e1bc3b9737c9`, two commits ahead. The upstream comparison affects globe sharing, ranking navigation, translations, CSS and related tests; it changes no blog, image or climate-data files. Update from main before releasing through the existing PR, required CI and automatic Cloudflare process, then verify actual production pages, newest-first order and sitemap inclusion.

No approval signature, commit, push or deployment is performed in this draft step. The pre-existing untracked `.pnpm-store/` is untouched.
