import { Hospital, HealthcareService } from "@/types";
import { MOCK_HOSPITALS, MOCK_SERVICES } from "./mockData";
import { ParsedQuery } from "@/lib/searchParser";
import { calculateDistance, DEMO_CITIES, LocationCoordinates } from "./locationService";

export interface SearchResult {
  hospital: Hospital;
  service?: HealthcareService;
  distance: number; // in km
  nearbyAveragePrice?: number;
  priceDifference?: number; // negative means cheaper
}

export async function searchHealthcare(
  parsedQuery: ParsedQuery,
  filters: { sort?: string } = {}
): Promise<SearchResult[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // ── 1. Determine User Location ──────────────────────────────────────────────
  let userLocation: LocationCoordinates = DEMO_CITIES["Mumbai"]; // Default
  if (parsedQuery.lat !== undefined && parsedQuery.lng !== undefined) {
    userLocation = { lat: parsedQuery.lat, lng: parsedQuery.lng };
  } else if (parsedQuery.city && DEMO_CITIES[parsedQuery.city]) {
    userLocation = DEMO_CITIES[parsedQuery.city];
  } else if (parsedQuery.location && parsedQuery.location !== "near me") {
    // Capitalise first letter to match DEMO_CITIES keys
    const capitalized =
      parsedQuery.location.charAt(0).toUpperCase() + parsedQuery.location.slice(1);
    if (DEMO_CITIES[capitalized]) {
      userLocation = DEMO_CITIES[capitalized];
    }
  }

  const {
    service: serviceQuery,
    maxPrice,
    minRating,
    rawQuery,
    availableToday,
    distance: maxDistanceParam,
  } = parsedQuery;

  const maxDistance = maxDistanceParam ?? 25; // Default 25km

  // ── 2. Find Matching Services ────────────────────────────────────────────────
  let matchedServices: HealthcareService[] = [];

  if (serviceQuery) {
    const sq = serviceQuery.toLowerCase();
    matchedServices = MOCK_SERVICES.filter(
      (s) =>
        s.name.toLowerCase().includes(sq) ||
        s.category.toLowerCase().includes(sq)
    );
  } else if (rawQuery) {
    const lowerRaw = rawQuery.toLowerCase().trim();
    // Only do fuzzy match if query is not purely numeric
    if (!/^\d+$/.test(lowerRaw)) {
      const rawMatches = MOCK_SERVICES.filter(
        (s) =>
          lowerRaw.includes(s.name.toLowerCase()) ||
          lowerRaw.includes(s.category.toLowerCase())
      );
      if (rawMatches.length > 0) matchedServices = rawMatches;
    }
  }

  // ── 3. Deduplicate: one result per hospital ──────────────────────────────────
  // For each hospital keep the single best-matching service:
  //   priority 1 → exact name match with serviceQuery
  //   priority 2 → partial match
  //   tiebreaker → lowest price
  let results: SearchResult[] = [];

  if (matchedServices.length > 0 && (serviceQuery || rawQuery)) {
    // Group services by hospitalId
    const byHospital = new Map<string, HealthcareService[]>();
    for (const svc of matchedServices) {
      if (!byHospital.has(svc.hospitalId)) byHospital.set(svc.hospitalId, []);
      byHospital.get(svc.hospitalId)!.push(svc);
    }

    // Calculate average price for the matched service name group
    const avgPriceByName: Record<string, number> = {};
    if (serviceQuery) {
      const sq = serviceQuery.toLowerCase();
      const sameNameServices = MOCK_SERVICES.filter(
        (s) => s.name.toLowerCase().includes(sq)
      );
      if (sameNameServices.length > 0) {
        const avg =
          sameNameServices.reduce((sum, s) => sum + s.price, 0) /
          sameNameServices.length;
        avgPriceByName[serviceQuery.toLowerCase()] = Math.round(avg);
      }
    }

    for (const [hospitalId, services] of byHospital.entries()) {
      const hospital = MOCK_HOSPITALS.find((h) => h.id === hospitalId);
      if (!hospital) continue;

      // Pick best service for this hospital
      let best = services[0];
      if (serviceQuery) {
        const sq = serviceQuery.toLowerCase();
        // Prefer exact name match first
        const exactMatch = services.find(
          (s) => s.name.toLowerCase() === sq
        );
        if (exactMatch) {
          best = exactMatch;
        } else {
          // Among partial matches, pick lowest price
          best = services.reduce((prev, curr) =>
            curr.price < prev.price ? curr : prev
          );
        }
      }

      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        hospital.coordinates.lat,
        hospital.coordinates.lng
      );

      const avgPrice =
        avgPriceByName[serviceQuery?.toLowerCase() ?? ""] || best.price;

      results.push({
        hospital,
        service: best,
        distance,
        nearbyAveragePrice: avgPrice,
        priceDifference: best.price - avgPrice,
      });
    }
  } else {
    // No specific service query — return one entry per hospital
    for (const hospital of MOCK_HOSPITALS) {
      const distance = calculateDistance(
        userLocation.lat,
        userLocation.lng,
        hospital.coordinates.lat,
        hospital.coordinates.lng
      );
      results.push({ hospital, distance });
    }
  }

  // ── 4. Apply Filters ─────────────────────────────────────────────────────────

  // Distance filter — only active when a location is explicitly set
  const hasLocationFilter =
    parsedQuery.lat !== undefined ||
    parsedQuery.city !== undefined ||
    (parsedQuery.location !== undefined && parsedQuery.location !== "");
  if (hasLocationFilter) {
    results = results.filter((r) => r.distance <= maxDistance);
  }

  // Price filter
  if (maxPrice !== undefined) {
    results = results.filter(
      (r) => r.service !== undefined && r.service.price <= maxPrice
    );
  }

  // Rating filter
  if (minRating !== undefined) {
    results = results.filter((r) => r.hospital.rating >= minRating);
  }

  // Available Today filter
  if (availableToday) {
    const todayStr = new Date().toDateString();
    results = results.filter((r) => {
      if (!r.service) return false;
      return r.service.availableSlots.some(
        (slot) => new Date(slot).toDateString() === todayStr
      );
    });
  }

  // ── 5. Sort ──────────────────────────────────────────────────────────────────
  const sortFn = filters.sort;
  if (sortFn) {
    switch (sortFn) {
      case "lowest-price":
        results.sort((a, b) => (a.service?.price || 0) - (b.service?.price || 0));
        break;
      case "highest-rated":
        results.sort((a, b) => b.hospital.rating - a.hospital.rating);
        break;
      case "nearest":
        results.sort((a, b) => a.distance - b.distance);
        break;
      case "earliest-available":
        results.sort((a, b) => {
          const aTime = a.service?.estimatedWaitTime || 999;
          const bTime = b.service?.estimatedWaitTime || 999;
          return aTime - bTime;
        });
        break;
      case "best-match":
      default:
        results.sort((a, b) => {
          const scoreA = a.hospital.rating * 2 - a.distance / 5;
          const scoreB = b.hospital.rating * 2 - b.distance / 5;
          return scoreB - scoreA;
        });
        break;
    }
  } else {
    // Default: best match
    results.sort((a, b) => {
      const scoreA = a.hospital.rating * 2 - a.distance / 5;
      const scoreB = b.hospital.rating * 2 - b.distance / 5;
      return scoreB - scoreA;
    });
  }

  return results;
}
