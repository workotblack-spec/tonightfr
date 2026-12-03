import { describe, it, expect } from "vitest";
import { findVenueLocation } from "./venue-location";

describe("venue location", () => {
  it("places a known club at its real address, whatever the spelling", () => {
    expect(findVenueLocation("  FRI-SON ")).toEqual({ address: "Route de la Fonderie 13, 1700 Fribourg", lat: 46.8023, lng: 7.1467 });
    expect(findVenueLocation("Globull Club")?.address).toContain("Bulle");
    expect(findVenueLocation("Crapule")?.address).toBe("Grand-Places 14, 1700 Fribourg");
    expect(findVenueLocation("Mélocoton Club")?.address).toBe("Grand-Rue 30, 1630 Bulle");
  });
  it("never guesses a position for an unknown venue", () => {
    expect(findVenueLocation("Bar Inconnu")).toBeNull();
  });
});
