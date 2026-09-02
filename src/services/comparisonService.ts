import { Hospital, HealthcareService } from "@/types";
import { MOCK_HOSPITALS, MOCK_SERVICES } from "./mockData";
import { calculateDistance } from "./locationService";

export interface ComparisonScores {
  priceScore: number;
  ratingScore: number;
  distanceScore: number;
  availabilityScore: number;
  overallScore: number;
}

export interface HospitalComparisonData {
  hospital: Hospital;
  service?: HealthcareService;
  distance: number;
  scores: ComparisonScores;
}

export interface RecommendationBadges {
  bestOverall?: string;
  bestPrice?: string;
  highestRated?: string;
  nearest?: string;
  fastestAvailability?: string;
}

export interface ComparisonResult {
  hospitalsData: HospitalComparisonData[];
  recommendations: RecommendationBadges;
  selectedServiceName: string | null;
  savings: {
    highestPrice: number;
    lowestPrice: number;
    averagePrice: number;
    potentialSavings: number;
    recommendedProviderPrice: number;
    savingsVsAverage: number;
  } | null;
}

/** Normalise a value to 0–100. inverse=true means lower value → higher score. */
function normalizeValue(
  value: number,
  min: number,
  max: number,
  inverse = false
): number {
  if (min === max) return 100; // All equal → everyone gets top score
  let normalized = ((value - min) / (max - min)) * 100;
  if (inverse) normalized = 100 - normalized;
  return Math.round(Math.min(100, Math.max(0, normalized)));
}

/**
 * Find the best-matching service for a hospital given a service query string.
 * Priority: exact name match > partial match, tiebreaker = lowest price.
 */
function findBestService(
  hospitalId: string,
  serviceQuery: string
): HealthcareService | undefined {
  const sq = serviceQuery.toLowerCase();
  const candidates = MOCK_SERVICES.filter(
    (s) =>
      s.hospitalId === hospitalId &&
      (s.name.toLowerCase().includes(sq) || s.category.toLowerCase().includes(sq))
  );
  if (candidates.length === 0) return undefined;

  // Prefer exact name match
  const exact = candidates.find((s) => s.name.toLowerCase() === sq);
  if (exact) return exact;

  // Among partial matches → lowest price
  return candidates.reduce((best, curr) => (curr.price < best.price ? curr : best));
}

export function getComparisonData(
  rawHospitalIds: string[],
  serviceQuery?: string,
  userLocation?: { lat: number; lng: number }
): ComparisonResult {
  // ── Validate & deduplicate IDs ─────────────────────────────────────────────
  const seen = new Set<string>();
  const uniqueIds: string[] = [];
  for (const id of rawHospitalIds) {
    const trimmed = id.trim();
    if (!trimmed || seen.has(trimmed)) continue;
    seen.add(trimmed);
    uniqueIds.push(trimmed);
  }

  // Cap at 4
  const cappedIds = uniqueIds.slice(0, 4);

  // Filter to only IDs that exist in MOCK_HOSPITALS
  const validHospitals = MOCK_HOSPITALS.filter((h) =>
    cappedIds.includes(h.id)
  );

  // Preserve original order from URL
  const selectedHospitals = cappedIds
    .map((id) => validHospitals.find((h) => h.id === id))
    .filter(Boolean) as Hospital[];

  if (selectedHospitals.length < 2) {
    return {
      hospitalsData: [],
      recommendations: {},
      selectedServiceName: null,
      savings: null,
    };
  }

  // ── Default location: Mumbai if nothing provided ────────────────────────────
  const location = userLocation ?? { lat: 19.076, lng: 72.8777 };

  // ── Collect raw data ────────────────────────────────────────────────────────
  const rawData = selectedHospitals.map((hospital) => {
    let service: HealthcareService | undefined;

    if (serviceQuery) {
      service = findBestService(hospital.id, serviceQuery);
    }

    // If no service found (hospital doesn't offer the searched service), still
    // include the hospital but with service = undefined (shown as N/A)
    const distance = calculateDistance(
      location.lat,
      location.lng,
      hospital.coordinates.lat,
      hospital.coordinates.lng
    );

    return { hospital, service, distance };
  });

  // ── Determine the displayed service name ────────────────────────────────────
  // Use the serviceQuery display name; fall back to the first matched service name
  let selectedServiceName: string | null = null;
  if (serviceQuery) {
    selectedServiceName = serviceQuery;
    // Override with the actual canonical name from data if available
    const firstWithService = rawData.find((d) => d.service);
    if (firstWithService?.service) {
      selectedServiceName = firstWithService.service.name;
    }
  }

  // ── Min/Max for normalisation ───────────────────────────────────────────────
  const prices = rawData.map((d) => d.service?.price ?? 0);
  const ratings = rawData.map((d) => d.hospital.rating);
  const distances = rawData.map((d) => d.distance);
  const waitTimes = rawData.map((d) => d.service?.estimatedWaitTime ?? 999);

  // For price/wait: only consider providers that have a service
  const validPrices = prices.filter((p) => p > 0);
  const validWaits = rawData
    .filter((d) => d.service)
    .map((d) => d.service!.estimatedWaitTime);

  const minPrice = validPrices.length > 0 ? Math.min(...validPrices) : 0;
  const maxPrice = validPrices.length > 0 ? Math.max(...validPrices) : 0;
  const minRating = Math.min(...ratings);
  const maxRating = Math.max(...ratings);
  const minDistance = Math.min(...distances);
  const maxDistance = Math.max(...distances);
  const minWait = validWaits.length > 0 ? Math.min(...validWaits) : 0;
  const maxWait = validWaits.length > 0 ? Math.max(...validWaits) : 999;

  // ── Score each hospital ─────────────────────────────────────────────────────
  const hospitalsData: HospitalComparisonData[] = rawData.map((data) => {
    // Price: lower = better (inverse). If no service → 0 score
    const priceScore =
      data.service && minPrice !== maxPrice
        ? normalizeValue(data.service.price, minPrice, maxPrice, true)
        : data.service
        ? 100 // Only one provider has service → they get top price score
        : 0;

    // Rating: 0–5 mapped to 0–100 (absolute scale — fair across all comparisons)
    const ratingScore = Math.round((data.hospital.rating / 5) * 100);

    // Distance: closer = better (inverse)
    const distanceScore = normalizeValue(
      data.distance,
      minDistance,
      maxDistance,
      true
    );

    // Availability / wait time: lower wait = better (inverse)
    const availabilityScore =
      data.service && minWait !== maxWait
        ? normalizeValue(data.service.estimatedWaitTime, minWait, maxWait, true)
        : data.service
        ? 100 // Only provider with service → top availability score
        : 0;

    const overallScore = Math.round(
      priceScore * 0.35 +
        ratingScore * 0.25 +
        distanceScore * 0.2 +
        availabilityScore * 0.2
    );

    return {
      ...data,
      scores: {
        priceScore,
        ratingScore,
        distanceScore,
        availabilityScore,
        overallScore,
      },
    };
  });

  // ── Recommendation Badges ───────────────────────────────────────────────────
  const recommendations: RecommendationBadges = {};

  if (hospitalsData.length > 0) {
    // Best Overall
    const bestOverall = [...hospitalsData].sort(
      (a, b) => b.scores.overallScore - a.scores.overallScore
    )[0];
    recommendations.bestOverall = bestOverall.hospital.id;

    // Best Price — only among those with a service
    const withService = hospitalsData.filter((d) => d.service);
    if (withService.length > 0) {
      const cheapest = [...withService].sort(
        (a, b) => (a.service!.price) - (b.service!.price)
      )[0];
      recommendations.bestPrice = cheapest.hospital.id;

      // Fastest
      const fastest = [...withService].sort(
        (a, b) =>
          (a.service!.estimatedWaitTime) - (b.service!.estimatedWaitTime)
      )[0];
      recommendations.fastestAvailability = fastest.hospital.id;
    }

    // Highest Rated
    const topRated = [...hospitalsData].sort(
      (a, b) => b.hospital.rating - a.hospital.rating
    )[0];
    recommendations.highestRated = topRated.hospital.id;

    // Nearest
    const nearest = [...hospitalsData].sort((a, b) => a.distance - b.distance)[0];
    recommendations.nearest = nearest.hospital.id;
  }

  // ── Savings (same-service only) ─────────────────────────────────────────────
  let savings: ComparisonResult["savings"] = null;
  if (validPrices.length >= 2) {
    const avgPrice = Math.round(
      validPrices.reduce((a, b) => a + b, 0) / validPrices.length
    );
    const lowestPrice = Math.min(...validPrices);
    const highestPrice = Math.max(...validPrices);

    // Best-value provider (lowest price among those with service)
    const recommendedProviderPrice = lowestPrice;
    const savingsVsAverage = Math.max(0, avgPrice - recommendedProviderPrice);

    savings = {
      highestPrice,
      lowestPrice,
      averagePrice: avgPrice,
      potentialSavings: highestPrice - lowestPrice,
      recommendedProviderPrice,
      savingsVsAverage,
    };
  }

  return { hospitalsData, recommendations, selectedServiceName, savings };
}
