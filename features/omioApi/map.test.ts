import { test } from "node:test";
import assert from "node:assert/strict";
import { mapOmioSearch, mergeOmioMode, pickOmioPlace } from "@/features/omioApi/map";

const PLACES = [
  { id: 379727, name: "Paris", type: "location", city: "Paris", country_code: "FR", searchable: true },
  { id: 320757, name: "Paris Gare du Nord", type: "station", city: "Paris", country_code: "FR", searchable: true },
  { id: 111, name: "Paris", type: "location", city: "Paris", country_code: "US", searchable: true },
];

test("pickOmioPlace takes the city in the right country", () => {
  assert.equal(pickOmioPlace(PLACES, "Paris", "FR"), 379727);
  assert.equal(pickOmioPlace(PLACES, "Paris", "US"), 111);
  assert.equal(pickOmioPlace([], "Paris", "FR"), null);
  assert.equal(pickOmioPlace("nope", "Paris", "FR"), null);
});

const journey = (key: string, mode: string, price: number, minutes: number, extra: object = {}) => ({
  key,
  mode,
  departure: { name: "A" },
  arrival: { name: "B" },
  departure_time: "2027-01-10T10:30:00.000+01:00",
  arrival_time: "2027-01-10T18:45:00.000+01:00",
  duration_minutes: minutes,
  stops: 0,
  price,
  status: "available",
  company: { name: "FlixBus", logo: "https://x/y.png" },
  ...extra,
});

test("mapOmioSearch keeps up to eight cheapest rows per mode and skips unusable rows", () => {
  const out = mapOmioSearch(
    {
      currency: "EUR",
      modes: { bus: { results: 205, cheapest_price: 22.23 }, train: { results: 1600, cheapest_price: 54.98 }, flight: { results: 0, cheapest_price: null } },
      outbound: [
        journey("b1", "bus", 30, 500),
        journey("b2", "bus", 22.23, 495),
        journey("b3", "bus", 25, 480),
        journey("b4", "bus", 26, 470),
        journey("t1", "train", 54.98, 180),
        journey("x", "bus", 0, 100),
        journey("sold", "bus", 10, 100, { status: "soldout" }),
        { nonsense: true },
      ],
    },
    "EUR",
  );
  assert.ok(out);
  assert.deepEqual(out.modes.map((m) => m.mode), ["train", "bus"]);
  assert.equal(out.modes.find((m) => m.mode === "bus")?.cheapest, 22.23);
  assert.equal(out.journeys.filter((j) => j.mode === "bus").length, 4);
  assert.equal(out.journeys[0]?.price, 22.23);
  assert.ok(!out.journeys.some((j) => j.price <= 10));
});

test("mapOmioSearch is null for junk or empty answers", () => {
  assert.equal(mapOmioSearch(null, "EUR"), null);
  assert.equal(mapOmioSearch({ outbound: [] }, "EUR"), null);
  assert.equal(mapOmioSearch({ error: "x" }, "EUR"), null);
});

test("mergeOmioMode adds the missing mode's rows without duplicates, cheapest first", () => {
  const base = mapOmioSearch({ currency: "EUR", modes: { bus: { results: 1, cheapest_price: 20 }, flight: { results: 1, cheapest_price: 67 } }, outbound: [journey("b1", "bus", 20, 500)] }, "EUR");
  const extra = mapOmioSearch({ currency: "EUR", outbound: [journey("f1", "flight", 67, 70), journey("b1", "bus", 20, 500)] }, "EUR");
  assert.ok(base && extra);
  const merged = mergeOmioMode(base, extra);
  assert.deepEqual(merged.journeys.map((j) => j.id), ["b1", "f1"]);
});
