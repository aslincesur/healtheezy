import { getJourneyPlaces, type OperationType } from "@/lib/journey-places";
import {
  leisurePlaces,
  operationSafetyNotes,
  type LeisurePlace,
  type OperationFit,
} from "@/lib/leisure-places";

export type LeisureTheme = "history" | "food" | "both" | "relaxation";
export type RouteDuration = "short" | "half" | "full";
export type RoutePace = "relaxed" | "moderate" | "active";
export type WalkingPref = "low" | "normal" | "high";
export type BudgetPref = "budget" | "mid" | "premium";

export type RoutePreferences = {
  theme: LeisureTheme;
  duration: RouteDuration;
  pace: RoutePace;
  hasCompanion: boolean;
  walking: WalkingPref;
  budget: BudgetPref;
};

export type PlannedStop = {
  order: number;
  place: LeisurePlace;
  safetyLevel: OperationFit;
  estimatedMinutes: number;
};

export type PlannedRoute = {
  stops: PlannedStop[];
  totalMinutes: number;
  summary: string;
  warnings: string[];
  startPoint: { name: string; lat: number; lng: number };
};

const durationLimits: Record<RouteDuration, { maxStops: number; maxMinutes: number }> = {
  short: { maxStops: 3, maxMinutes: 180 },
  half: { maxStops: 4, maxMinutes: 300 },
  full: { maxStops: 5, maxMinutes: 480 },
};

const budgetMap: Record<BudgetPref, number[]> = {
  budget: [1],
  mid: [1, 2],
  premium: [1, 2, 3],
};

const walkingRank = { low: 0, medium: 1, high: 2 };
const walkingPrefMax: Record<WalkingPref, number> = {
  low: 0,
  normal: 1,
  high: 2,
};

function themeMatches(place: LeisurePlace, theme: LeisureTheme): boolean {
  if (theme === "both") {
    return (
      place.categories.includes("history") ||
      place.categories.includes("culture") ||
      place.categories.includes("food")
    );
  }
  if (theme === "history") {
    return (
      place.categories.includes("history") || place.categories.includes("culture")
    );
  }
  if (theme === "food") return place.categories.includes("food");
  return (
    place.categories.includes("relaxation") || place.categories.includes("nature")
  );
}

function scorePlace(
  place: LeisurePlace,
  prefs: RoutePreferences,
  operation: OperationType,
): number {
  if (place.operationFit[operation] === "avoid") return -Infinity;

  let score = 0;

  if (themeMatches(place, prefs.theme)) score += 35;
  else if (prefs.theme === "both" && place.categories.includes("food")) score += 15;

  if (place.operationFit[operation] === "safe") score += 25;
  if (place.operationFit[operation] === "caution") score -= 8;

  if (walkingRank[place.walkingLevel] <= walkingPrefMax[prefs.walking]) score += 15;
  else score -= 20;

  if (budgetMap[prefs.budget].includes(place.budgetLevel)) score += 10;

  if (prefs.hasCompanion && place.companionFriendly) score += 8;

  if (prefs.pace === "relaxed") {
    if (place.crowdLevel === "low") score += 12;
    if (place.walkingLevel === "low") score += 10;
    if (place.crowdLevel === "high") score -= 15;
  }

  if (prefs.pace === "active" && place.walkingLevel === "high") score += 10;

  if (operation === "dental" && place.softFood) score += 20;
  if (operation === "dental" && place.categories.includes("food") && !place.softFood)
    score -= 10;

  if (operation === "eye" && place.indoor) score += 15;
  if (operation === "eye" && !place.indoor) score -= 10;

  if (operation === "ortho" && place.walkingLevel === "low") score += 15;
  if (operation === "aesthetic" && place.crowdLevel === "low") score += 12;

  if (operation === "hair" && place.indoor) score += 8;
  if (operation === "hair" && place.categories.includes("nature")) score -= 5;

  return score;
}

function distance(a: { lat: number; lng: number }, b: { lat: number; lng: number }) {
  const dLat = a.lat - b.lat;
  const dLng = a.lng - b.lng;
  return Math.sqrt(dLat * dLat + dLng * dLng);
}

function orderByProximity(
  candidates: LeisurePlace[],
  start: { lat: number; lng: number },
  maxStops: number,
  maxMinutes: number,
): LeisurePlace[] {
  const ordered: LeisurePlace[] = [];
  const remaining = [...candidates];
  let current = start;
  let totalMinutes = 0;

  while (ordered.length < maxStops && remaining.length > 0) {
    remaining.sort(
      (a, b) => distance(current, a) - distance(current, b),
    );
    const next = remaining.shift();
    if (!next) break;

    if (totalMinutes + next.durationMinutes > maxMinutes && ordered.length >= 2) break;

    ordered.push(next);
    totalMinutes += next.durationMinutes + 20;
    current = next;
  }

  return ordered;
}

function buildSummary(prefs: RoutePreferences, stopCount: number): string {
  const themeLabels: Record<LeisureTheme, string> = {
    history: "tarih ve kültür",
    food: "lezzet",
    both: "tarih + lezzet",
    relaxation: "dinlenme",
  };
  const durationLabels: Record<RouteDuration, string> = {
    short: "2–3 saatlik",
    half: "yarım günlük",
    full: "tam günlük",
  };
  return `${durationLabels[prefs.duration]} ${themeLabels[prefs.theme]} rotası · ${stopCount} durak`;
}

function buildWarnings(
  operation: OperationType,
  stops: PlannedStop[],
): string[] {
  const warnings = [operationSafetyNotes[operation]];
  const hasCaution = stops.some((s) => s.safetyLevel === "caution");

  if (hasCaution) {
    warnings.push(
      "Rotada dikkat gerektiren duraklar var; koordinatörünüzle teyit etmenizi öneririz.",
    );
  }

  return warnings;
}

export function planExplorationRoute(
  preferences: RoutePreferences,
  operation: OperationType,
): PlannedRoute {
  const limits = durationLimits[preferences.duration];
  const journey = getJourneyPlaces(operation);
  const hotel = journey.find((p) => p.category === "hotel") ?? journey[1];
  const startPoint = {
    name: hotel?.name ?? "Konaklama",
    lat: hotel?.lat ?? 41.037,
    lng: hotel?.lng ?? 28.985,
  };

  const scored = leisurePlaces
    .map((place) => ({
      place,
      score: scorePlace(place, preferences, operation),
    }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score);

  const topCandidates = scored.slice(0, 12).map((item) => item.place);
  const ordered = orderByProximity(
    topCandidates,
    startPoint,
    limits.maxStops,
    limits.maxMinutes,
  );

  const stops: PlannedStop[] = ordered.map((place, index) => ({
    order: index + 1,
    place,
    safetyLevel: place.operationFit[operation],
    estimatedMinutes: place.durationMinutes,
  }));

  const totalMinutes =
    stops.reduce((sum, stop) => sum + stop.estimatedMinutes, 0) +
    Math.max(0, stops.length - 1) * 20;

  return {
    stops,
    totalMinutes,
    summary: buildSummary(preferences, stops.length),
    warnings: buildWarnings(operation, stops),
    startPoint,
  };
}

export function formatDuration(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins} dk`;
  if (mins === 0) return `${hours} sa`;
  return `${hours} sa ${mins} dk`;
}

export const defaultPreferences: RoutePreferences = {
  theme: "both",
  duration: "half",
  pace: "relaxed",
  hasCompanion: false,
  walking: "normal",
  budget: "mid",
};
