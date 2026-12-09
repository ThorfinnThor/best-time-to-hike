import test from "node:test";
import assert from "node:assert/strict";
import { getDestination, getRanking } from "../lib/data/load";
import { monthSummary, SUMMARY_TOP } from "../lib/hiking/month-summary";

const withContinent = (month: number) => getRanking(month).entries.map((entry) => ({...entry, continent: getDestination(entry.slug)?.continent ?? ""}));

test("the month summary only restates the published ranking", () => {
  for (let month = 1; month <= 12; month++) {
    const entries = withContinent(month);
    const summary = monthSummary(entries);
    assert.equal(summary.count, entries.length);
    const continents = new Set(entries.map((entry) => entry.continent).filter(Boolean));
    assert.equal(summary.leaders.length, continents.size, `month ${month}`);
    for (const {continent, entry} of summary.leaders) {
      // The leader is the first entry of its continent in the published order.
      assert.equal(entry.slug, entries.find((candidate) => candidate.continent === continent)!.slug, `month ${month} ${continent}`);
    }
    for (let index = 1; index < summary.leaders.length; index++) assert.ok(summary.leaders[index - 1].entry.score >= summary.leaders[index].entry.score);
    const top = entries.slice(0, SUMMARY_TOP);
    assert.equal(summary.top?.tempMinC, Math.min(...top.map((entry) => entry.tempC)));
    assert.equal(summary.top?.wetMaxPct, Math.round(Math.max(...top.map((entry) => entry.wet)) * 100));
  }
});

test("an empty ranking has no summary figures", () => {
  assert.deepEqual(monthSummary([]), {count: 0, leaders: [], top: null});
});
