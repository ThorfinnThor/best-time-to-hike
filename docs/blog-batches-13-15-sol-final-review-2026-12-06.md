# Six-article final scientific and editorial review

Date: 2026-12-06

Reviewer: Codex scientific and editorial review (Sol step).

Decision: all six articles approved for publication in English and German, subject to the existing release checks and CI. Publication date: 2026-12-06. This document supersedes the pending-review statuses in the three historical draft handoffs.

## Scope and evidence

The review checks article claims against the actual public destination records and the project's aggregation and recommendation rules. Evidence manifests are `data-config/blog/batch-13-evidence.json`, `batch-14-evidence.json` and `batch-15-evidence.json`. The dataset is `era5-land-representative-point-1991-2025-v1`, algorithm 1.3.0. All compared months have 35 contributing years and complete inputs. The later two manifests also retain SHA-256 checksums of the referenced destination JSON.

The review is an article-level consistency and interpretation check. It is not independent validation of ERA5-Land or approval of the remaining production gates for the provisional destination catalogue. The expert weights, climate thresholds, representative cells and destination index allowlist are not changed.

The checkout was updated from `8a89449` to current main, `baab0d9`, before release preparation. The two upstream commits change globe sharing and ranking navigation, without changing article evidence or images.

## Article findings

| Article | Findings and interpretation | Substantive words EN / DE |
| --- | --- | --- |
| Cinque Terre vs Amalfi Coast | May/October means, frequencies and totals match the records. Amalfi's monthly precipitation difference is 71.9 mm. Cinque Terre's September combines fewer wet days with a higher total than May. The summer heat definition uses the sampled hiking window. All-month eligibility does not become a summer safety claim. The German title now explicitly names the hiking-time question: “Cinque Terre oder Amalfiküste: beste Wanderzeit”. | 827 / 804 |
| Autumn hiking in Germany | The four September–October transitions correctly distinguish rain frequency from amount. Harz has a lower October total with more wet days. Every selected point loses 1.8–1.9 hours of daylight and becomes colder. November eligibility, snow signals and daytime percentiles do not imply ice probabilities or open routes. | 798 / 775 |
| Gerês vs Serra da Estrela | June/September temperature, rain and daylight comparisons match the source. Gerês has slightly fewer September wet days but 24.6 mm more precipitation. The higher Estrela cell's stronger summer heat signal is explained as a comparison of different locations, not an isolated altitude effect. Gerês's October has the largest monthly total. | 909 / 899 |
| Picos de Europa | July–September are the best-listed months despite each exceeding 50% wet days. February has the lowest annual wet-day frequency but is ineligible; May has the largest frequency and November the largest total. Sampled summer snow frequencies are not route-level snow guarantees. | 902 / 865 |
| Costa Rica: Arenal vs Chirripó | Both best-month lists are January–March. Arenal's February-to-March rainfall reduction is accompanied by a stronger heat signal; Chirripó's rainfall minimum remains February. April's unchanged Chirripó temperature mean does not conceal its higher rain measures. The 8.9 °C March contrast describes two cells, not two summit forecasts. | 951 / 912 |
| High Tatras in October | October has the lowest wet-day frequency, while December has the smallest precipitation total and is ineligible. September-to-October cooling, 1.8 hours less daylight and the rise from 0.57% to 20.37% snow days reproduce the record. The Low Tatras comparison retains its lower model elevation. Climate eligibility is explicitly separate from access rules and current route conditions. | 981 / 934 |

Word counts exclude destination-link blocks. Both languages remain between 700 and 1200 substantive words. All six ordered block signatures are distinct from each other and the existing archive; their questions and evidence selections also differ in substance. Titles and descriptions stay within the site's metadata limits. Contextual links lead to relevant destination/month pages, methodology and Finder.

## Scientific definitions checked

- Temperatures and their percentiles sample the daylight-limited local 08:00–18:00 window. Percentiles are distributions of sampled daytime hours, not overnight lows, daily extremes or forecast intervals.
- Hot days reach at least 28 °C in one sampled hiking-window temperature. The existing regression verifies exclusion of midnight heat and inclusion of the exact 28 °C boundary.
- Wet days count complete local days with at least 1 mm total precipitation. The [official ERA5-Land time-series documentation](https://cds.climate.copernicus.eu/datasets/reanalysis-era5-land-timeseries?tab=overview) defines this as liquid and frozen precipitation. The colder-climate articles now explicitly mention the water equivalent of snow, so the measure cannot be mistaken for a rain-shower count alone.
- Snow days use the full-day 10% snow-cover or 0.02 m physical-depth threshold. They do not measure fresh snowfall, trail coverage or ice probability.
- Astronomical daylight is neither sunshine nor safe or usable walking time. Grid wind remains excluded from the score and cannot characterise exposed paths or gusts.
- The 1991–2025 values are the project's own 35-year historical average, not a forecast or a standard 30-year normal. No article establishes closures, opening dates, route safety or uniform conditions across a destination.

## Images and visible provenance

All six 2400-pixel hero assets were checked against their recorded original dimensions and the current Wikimedia author/licence metadata. They are resized without enlargement, with 960-pixel card derivatives. The Black Forest image now depicts Feldberg, replacing the former Luxembourg photograph. The High Tatras photograph depicts Chata pod Rysmi and is explicitly not evidence of October weather or current hut access.

Sources checked: [Mihael Grmek, Amalfi](https://commons.wikimedia.org/wiki/File:Sentiero_degli_Dei_01.jpg); [PantaRhei, Feldberg](https://commons.wikimedia.org/wiki/File:Feldberg_(Schwarzwald)_Blick_auf_den_Feldberg.jpg); [Sergei Gussev, Gerês](https://commons.wikimedia.org/wiki/File:Peneda-Ger%C3%AAs_(19991882085).jpg); [Carlos Delgado, Picos](https://commons.wikimedia.org/wiki/File:Picos_de_Europa_-_Fuente_D%C3%A9_-_01.jpg); [diego_cue, Arenal](https://commons.wikimedia.org/wiki/File:Volc%C3%A1n_Arenal_-_Costa_Rica_-_panoramio.jpg); [Milan Bališin, High Tatras](https://commons.wikimedia.org/wiki/File:Chata_pod_Rysmi_001.JPG).

Article photo captions now expose clickable source and licence links alongside the recorded author and resize notice. Article headers also show the real publication date, matching the archive and `BlogPosting` structured data.

## Publication scope

The archive increases from 30 to 36 approved bilingual articles, with all six new articles ahead of the older publications. Twelve localized article URLs increase the qualified sitemap from 398 to 410 URLs, including 74 blog URLs (36 articles in two languages plus two archive pages). The destination allowlist is unchanged. No unrelated template page is admitted to indexing.

The batch tests now verify approved status, publication date, archive presence, indexability and sitemap membership while retaining the numerical evidence and image checks. A rendered integration check covers all twelve new pages, their matching visible/structured dates, production canonicals, image source/licence links and newest-first archive order.

## Release validation

`pnpm verify` passes with 323 tests, 24 rendered-page checks, the production build, typecheck, deterministic data rebuild and architecture/CSS/cell/deployment-budget guards. The export contains 410 sitemap URLs and stays within the Pages budget at 12688 / 20000 files. Image QA has no hard findings and 124 catalogue filename advisories.

The audit reports 315 destinations, 3780 months and zero scientific errors, with the established claim restrictions. The one data-quality warning is the pre-existing Hunza October temperature jump. Five existing whole-catalogue approval items (geometry/elevation, licensing/attribution, legal/operator details, accessibility/performance and custom production domain) remain unapproved by this article review.

The final mobile inspection covered all six German article pages at 390 px, loaded 2400-pixel heroes, visible publication dates and working source/licence links. It found a cramped temperature callout: its label, value and explanation now stack at small widths with a consistent 20 px inset. Reinspection confirms no metric overflow or page-wide horizontal overflow. The desktop archive shows all six releases before the older articles. The Germany caveat was also narrowed from general “weather sampling” to temperature sampling, preserving full-day precipitation and snow definitions.

Required GitHub CI and the automatic production deployment follow the local release checks. Live delivery is checked after merge against the actual public pages, archive, image files and sitemap; it is not inferred solely from this document or a successful local build.
