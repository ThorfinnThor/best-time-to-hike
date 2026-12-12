# GR20 and Washington mountain hiking: publication review

Date: 2026-12-12. Reviewer: Codex scientific and editorial review (Sol step).

Decision: approve two original articles in English and German after checking their claims against the actual public data, their interpretation, photographs and publication metadata. Publication date: 2026-12-12. This is an article-level review, not independent validation or whole-catalogue scientific approval.

## Evidence and editorial decisions

The source is `era5-land-representative-point-1991-2025-v1`, algorithm 1.3.0. All three source destination files matched the corresponding live `besttimetohike.com/data/hiking/destinations/` files byte for byte. All 36 source months have 35 contributing years and complete inputs. `data-config/blog/batch-16-evidence.json` records SHA-256 checksums, model cells, all monthly figures, best-month lists, eligibility, precipitation minima, definitions and image provenance.

| Article | Useful question and checked interpretation | Words EN / DE, excluding link blocks |
| --- | --- | --- |
| GR20 hiking in Corsica: June, July or September? | Preference-led month selection. July has both annual precipitation minima, but June and September reduce the heat signal. June–July differences are 3.90 percentage points in wet days, 24.4 mm in precipitation and 3.0 °C in hiking-hour mean. September gives up 2.7 hours of daylight against June. The different denominators of hourly percentiles and hot-day shares are explained. All-month eligibility at the 1,225.6 m cell explicitly does not confirm suitability of the complete GR20. No claims about water availability, refuge opening dates or clear high passes are inferred. | 977 / 912 |
| Best time to hike Mount Rainier and Olympic | Starts with the June snow mismatch, then follows the seasonal transition. Snow-day shares are 70.76% and 12.95%, a 57.81 percentage-point gap; June eligibility differs despite near-equal wet-day frequency. Rainier's July-to-August precipitation minimum changes with the measure; Olympic's minima are both July. September remains best-listed but loses 2.9–3.0 daylight hours against July. Different cells and elevations are retained, and Olympic's mountain cell is explicitly separated from the coast/rainforest. | 959 / 913 |

Both articles have clear destination-led search titles and different arguments and block sequences. Neither substitutes place names into an earlier article. English and German titles/descriptions clear the existing metadata limits. Contextual links connect relevant destination/month pages, Finder and methodology; separate official-reference cards let readers check routes and refuge arrangements.

## Method and reference check

Temperatures and percentiles sample daylight-limited local 08:00–18:00 hours. A hot day needs one such sample at or above 28 °C. These are neither overnight minima nor heat-health probabilities. Wet days use complete local days with at least 1 mm total precipitation, including liquid and frozen water. A snow day indicates snow present at the cell (10% cover or 0.02 m physical depth), not a fresh snowfall event or trail coverage. Daylight is astronomical rather than sunshine or safe walking time. Wind remains excluded from the score. Zeros at published precision do not establish snow-free routes.

The 1991–2025 period is the project's 35-year historical average, not a standard 30-year normal or forecast. No weights, scientific thresholds, source climate files, production approvals or destination allowlists were changed.

Primary references checked on the review date:

- [Copernicus ERA5-Land time-series documentation](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land-timeseries?tab=overview).
- [Corsican regional park: GR20](https://www.pnr.corsica/fr/randonnees-decouverte/gr-20-fra-li-monti) and [official refuge reservation service](https://pnr-resa.corsica/index.php?lang=fr).
- [Mount Rainier dated trail reports](https://www.nps.gov/mora/planyourvisit/trails-and-backcountry-camp-conditions.htm) and [Olympic trail conditions](https://www.nps.gov/olym/planyourvisit/wilderness-trail-conditions.htm).

All four route/refuge links returned HTTP 200. No current opening or closure claim is frozen into the article: readers are directed to the live official reports and their dates.

## Photographs

Both existing 1200 px derivatives were replaced from their verified licensed originals without enlargement. The full original aspect ratio is retained, with 960 px and 640 px card copies. Captions expose author, licence, source and resize notice.

- Corsica: Chabe01, [GR20 near Monte Cinto](https://commons.wikimedia.org/wiki/File:Paysage_Sentier_GR20_vers_Monte_Cinto_-_Asco_(FR2B)_-_2021-09-09_-_13.jpg), CC BY-SA 4.0, original 4032 × 3024, published 2400 × 1800.
- Mount Rainier: w_lemay, [view from Sourdough Ridge Trail](https://commons.wikimedia.org/wiki/File:Mount_Rainier_from_Sourdough_Ridge_Trail,_Mount_Rainier_National_Park,_Ashford,_WA_-_53798610231.jpg), CC BY-SA 2.0, original 3955 × 2966, published 2400 × 1800.

Original subjects and sharpness were visually inspected. Photos illustrate their regions, not current conditions or the sampled model cells. Image QA: zero hard findings, 124 pre-existing catalogue filename advisories.

## Release checks and publication scope

`pnpm verify` passed: deterministic data rebuild, architecture/CSS/cell guards, unit/editorial checks, Next production build, 24 rendered-page checks, deployment budget, typecheck and reports. The initial test phase ran 304 tests successfully and skipped 26 checks that require an export; the post-build rendered suite passed all 24 of its checks. The output uses 13009 / 20000 Pages files (65%). The scientific consistency report has 315 destinations, 3780 months and zero errors, with its existing claim restrictions. The existing Hunza warning and five broader production-approval items remain separate from this article publication.

The visual review covered both languages at 390 × 844: all four heroes loaded at 2400 px, no page-wide horizontal overflow, no metric-callout overflow, and the intended official links are present. The desktop archive puts both releases first. Wide tables scroll inside their own container on small screens.

The archive increases from 36 to 38 bilingual articles. Four new localized article URLs take the quality-gated sitemap from 410 to 414 URLs, including 78 blog URLs. Publication dates, visible dates and BlogPosting metadata agree. Existing rendered checks now cover all eight December articles and their archive order, indexability, canonical URLs, source/licence links and sitemap inclusion.

Publication uses a feature branch, required GitHub CI, a pull request merge and the automatic production deployment. Live delivery must be checked after deployment rather than inferred from these local results.
