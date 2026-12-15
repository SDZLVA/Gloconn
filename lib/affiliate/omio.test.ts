import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { buildOmioResultsLink, buildOmioUrl, omioSlug, withOmioTracking } from "@/lib/affiliate/omio";

describe("omio links (milestone 53)", () => {
  it("makes city slugs like Omio's route pages", () => {
    assert.equal(omioSlug("Milan, Italy"), "milan");
    assert.equal(omioSlug("São Paulo, Brazil"), "sao-paulo");
    assert.equal(omioSlug("Frankfurt am Main"), "frankfurt-am-main");
    assert.equal(omioSlug(""), "");
  });

  it("builds the route page with both dates", () => {
    assert.equal(
      buildOmioUrl({ from: "Rome, Italy", to: "Florence, Italy", mode: "trains", departureDate: "2026-11-20", returnDate: "2026-11-23" }),
      "https://www.omio.com/trains/rome/florence?departure_date=20/11/2026&return_date=23/11/2026",
    );
    assert.equal(
      buildOmioUrl({ from: "Milan", to: "Paris", mode: "buses", departureDate: "2026-11-13" }),
      "https://www.omio.com/buses/milan/paris?departure_date=13/11/2026",
    );
    assert.equal(buildOmioUrl({ from: "Milan", to: "Milan", mode: "trains", departureDate: "2026-11-13" }), null);
    assert.equal(buildOmioUrl({ from: "Milan", to: "Paris", mode: "trains", departureDate: "" }), null);
  });

  it("adds Impact tracking only with a valid tracking link", () => {
    const url = "https://www.omio.com/trains/milan/paris?departure_date=13/11/2026";
    assert.equal(withOmioTracking(url, "https://omio.sjv.io/c/123/456/7385"), `https://omio.sjv.io/c/123/456/7385?u=${encodeURIComponent(url)}`);
    assert.equal(withOmioTracking(url, "javascript:alert(1)"), url);
    assert.equal(withOmioTracking(url, ""), url);
  });

  it("builds Omio's tracked results link (milestone 54)", () => {
    const link = buildOmioResultsLink({ from: "Rome, Italy", to: "Florence, Italy", departureDate: "2026-11-20", returnDate: "2026-11-23", travelMode: "TRAIN", currency: "EUR" });
    assert.ok(link?.startsWith("https://omio.sjv.io/c/8134530/4057579/7385?u="));
    const inner = new URL(decodeURIComponent(link!.split("?u=")[1]));
    assert.equal(inner.origin + inner.pathname, "https://www.omio.com/links/626fa8a9-f982-43d0-ace9-9a13f6b14612");
    assert.equal(inner.searchParams.get("departurePosTerm"), "Rome");
    assert.equal(inner.searchParams.get("arrivalPosTerm"), "Florence");
    assert.equal(inner.searchParams.get("returnDate"), "2026-11-23");
    assert.equal(inner.searchParams.get("travelMode"), "TRAIN");
    assert.equal(buildOmioResultsLink({ from: "Rome", to: "", departureDate: "2026-11-20" }), null);
  });
});


describe("omio exact stops", () => {
  it("opens results from exact stops when given", () => {
  const url = buildOmioResultsLink({
    from: "Milan, Italy",
    to: "Rome, Italy",
    departureDate: "2027-01-10",
    travelMode: "BUS",
    currency: "EUR",
    fromStop: "Milano, Autostazione Lampugnano",
    toStop: "Roma, Autostazione Tiburtina",
  });
  assert.ok(url);
  const inner = new URL(new URL(url).searchParams.get("u") ?? "");
  assert.equal(inner.searchParams.get("departurePosTerm"), "Milano, Autostazione Lampugnano");
  assert.equal(inner.searchParams.get("arrivalPosTerm"), "Roma, Autostazione Tiburtina");
  assert.equal(inner.searchParams.get("travelMode"), "BUS");
  const plain = buildOmioResultsLink({ from: "Milan, Italy", to: "Rome, Italy", departureDate: "2027-01-10", fromStop: "x" });
  const plainInner = new URL(new URL(plain ?? "").searchParams.get("u") ?? "");
  assert.equal(plainInner.searchParams.get("departurePosTerm"), "Milan");
});
});
