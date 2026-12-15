import assert from "node:assert/strict";
import { test } from "node:test";
import { brightdataCaps, brightdataConfigured, cacheKey, capFromEnv, datasetScrapeUrl, engineSwitchedOff, zoneRequestBody } from "@/features/brightdata/config";

test("engine is off without a key and when switched off", () => {
  assert.equal(brightdataConfigured({}), false);
  assert.equal(brightdataConfigured({ BRIGHTDATA_API_KEY: "  " }), false);
  assert.equal(brightdataConfigured({ BRIGHTDATA_API_KEY: "k" }), true);
  assert.equal(brightdataConfigured({ BRIGHTDATA_API_KEY: "k", BRIGHTDATA_ENGINE: "OFF" }), false);
  assert.equal(engineSwitchedOff({ BRIGHTDATA_ENGINE: " off " }), true);
});

test("caps fall back to safe defaults on bad values", () => {
  assert.equal(capFromEnv("15", 20), 15);
  for (const bad of [undefined, "", "abc", "-3", "0", "2.5", "999999"]) assert.equal(capFromEnv(bad, 20), 20);
  assert.deepEqual(brightdataCaps({}), { daily: 20, monthly: 300 });
  assert.deepEqual(brightdataCaps({ BRIGHTDATA_DAILY_CAP: "5", BRIGHTDATA_MONTHLY_CAP: "80" }), { daily: 5, monthly: 80 });
});

test("cache keys are stable and carry no secret", () => {
  const a = cacheKey("zone", { url: "https://x.test/a", zone: "z1" });
  const b = cacheKey("zone", { zone: "z1", url: "https://x.test/a" });
  assert.equal(a, b);
  assert.ok(a.startsWith("brightdata:v1:zone:"));
  assert.ok(a.length <= 400);
});

test("request shapes", () => {
  assert.deepEqual(zoneRequestBody("z", "https://x.test", "json"), { zone: "z", url: "https://x.test", format: "json" });
  assert.equal(datasetScrapeUrl("gd_abc 1"), "https://api.brightdata.com/datasets/v3/scrape?dataset_id=gd_abc%201&format=json");
});
