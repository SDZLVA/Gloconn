import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { mapNuiteeFlights } from "@/features/nuiteeFlights/map";

const seg = (direction: string, from: string, to: string, dep: string, arr: string, mins: number, code: string, no: string) => ({
  direction, originCode: from, destinationCode: to, departureTime: dep, arrivalTime: arr,
  duration: { minutes: mins }, flight: { marketingNumber: no }, carrier: { marketingCode: code, marketingName: "Condor" }, stopCount: 0,
});
const search = { origin: "JFK", destination: "CDG", departureDate: "2027-03-15", returnDate: null, adults: 2, children: 0, infants: 0, currency: "USD" };

describe("mapNuiteeFlights", () => {
  it("maps a journey, picks the cheapest offer and splits the group price", () => {
    const raw = { data: [{ journeys: [{
      journeyKey: "k1",
      offers: [
        { offerId: "A", pricing: { display: { total: 900, currency: "USD" } }, baggage: { hasCheckedBag: true }, terms: { refundable: false } },
        { offerId: "B", pricing: { display: { total: 800, currency: "USD" } }, baggage: { hasCheckedBag: false, hasCarryOnBag: true } },
      ],
      segments: [seg("OUTBOUND", "JFK", "FRA", "2027-03-15T16:10:00", "2027-03-16T05:00:00", 440, "DE", "2017"), seg("OUTBOUND", "FRA", "CDG", "2027-03-16T07:00:00", "2027-03-16T08:20:00", 80, "DE", "100")],
    }] }] };
    const [f] = mapNuiteeFlights(raw, search);
    assert.equal(f.price, 400);
    assert.equal(f.stops, 1);
    assert.equal(f.departureTime, "2027-03-15 16:10");
    assert.equal(f.airlineCode, "DE");
    assert.equal(f.checkedBags, 0);
    assert.equal(f.durationMinutes, 440 + 120 + 80);
    assert.equal(f.source, "nuitee");
  });
  it("skips round trips without a return and empty answers", () => {
    const one = { data: [{ journeys: [{ offers: [{ offerId: "A", pricing: { display: { total: 10, currency: "USD" } } }], segments: [seg("OUTBOUND", "JFK", "CDG", "2027-03-15T10:00:00", "2027-03-15T20:00:00", 420, "AF", "7")] }] }] };
    assert.equal(mapNuiteeFlights(one, { ...search, returnDate: "2027-03-22" }).length, 0);
    assert.equal(mapNuiteeFlights({ data: [{ journeys: [] }] }, search).length, 0);
    assert.equal(mapNuiteeFlights(null, search).length, 0);
  });
});

describe("nuitee exact link", () => {
  it("builds a Google Flights link for the exact flight", () => {
    const raw = { data: [{ journeys: [{ journeyKey: "k", offers: [{ offerId: "A", pricing: { display: { total: 50, currency: "EUR" } } }],
      segments: [seg("OUTBOUND", "MXP", "CDG", "2027-02-10T11:40:00", "2027-02-10T13:15:00", 95, "U2", "3807")] }] }] };
    const [f] = mapNuiteeFlights(raw, { ...search, origin: "MXP", destination: "CDG", departureDate: "2027-02-10", adults: 1, currency: "EUR" });
    assert.equal(f.sourceExact, true);
    assert.match(f.sourceUrl ?? "", /^https:\/\/www\.google\.com\/travel\/flights\?/);
  });
});
