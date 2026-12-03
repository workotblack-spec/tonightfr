/** Verified addresses already used by event import; unknown venues get no guessed map position. */
export type VenueLocation = { address: string; lat: number; lng: number };

const KNOWN: Record<string, VenueLocation> = {
  "fri-son": { address: "Route de la Fonderie 13, 1700 Fribourg", lat: 46.8023, lng: 7.1467 },
  "le nouveau monde": { address: "Esplanade de l'Ancienne-Gare 3, 1700 Fribourg", lat: 46.8011, lng: 7.1503 },
  "belluard bollwerk": { address: "Derrière-les-Remparts 1a, 1700 Fribourg", lat: 46.8048, lng: 7.153 },
  "les docks": { address: "Avenue de Sévelin 34, 1004 Lausanne", lat: 46.5189, lng: 6.6225 },
  "mad club": { address: "Rue de Genève 23, 1003 Lausanne", lat: 46.5197, lng: 6.6322 },
  "d! club": { address: "Place Centrale 3, 1003 Lausanne", lat: 46.521, lng: 6.6336 },
  "la romandie": { address: "Place de l'Europe 1A, 1003 Lausanne", lat: 46.518, lng: 6.6298 },
  "great escape": { address: "Rue Madeleine 18, 1003 Lausanne", lat: 46.5217, lng: 6.6336 },
  globull: { address: "Rue de l'Etang 21, 1630 Bulle", lat: 46.6182, lng: 7.0572 },
  ebullition: { address: "Rue de Vevey 5, 1630 Bulle", lat: 46.6189, lng: 7.0567 },
  "crapule club": { address: "Grand-Places 14, 1700 Fribourg", lat: 46.8022, lng: 7.1534 },
  "le melocoton": { address: "Grand-Rue 30, 1630 Bulle", lat: 46.619, lng: 7.0579 },
  co2: { address: "Rue de Vevey 21, 1630 Bulle", lat: 46.6173, lng: 7.0581 },
};

const ALIASES: Record<string, string> = { frison: "fri-son", "nouveau monde": "le nouveau monde", mad: "mad club", "d club": "d! club", romandie: "la romandie", "globull club": "globull", crapule: "crapule club", melocoton: "le melocoton", "melocoton club": "le melocoton" };

export function normalizeVenueName(name: string) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/\s+/g, " ");
}

export function findVenueLocation(name: string): VenueLocation | null {
  const key = normalizeVenueName(name);
  return KNOWN[ALIASES[key] ?? key] ?? null;
}
