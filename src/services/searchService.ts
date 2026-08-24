import { Hospital, HealthcareService } from "@/types";
import { MOCK_HOSPITALS, MOCK_SERVICES } from "./mockData";
import { ParsedQuery } from "@/lib/searchParser";

export interface SearchResult {
  hospital: Hospital;
  service?: HealthcareService;
  distance: number; // in km
  nearbyAveragePrice?: number;
  priceDifference?: number; // negative means cheaper
}

// Mock user location (Mumbai) for distance calculation
const USER_LOCATION = { lat: 19.0760, lng: 72.8777 };

// Simple Haversine distance calculation
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Radius of the earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) * 
    Math.sin(dLon / 2) * Math.sin(dLon / 2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)); 
  return R * c; // Distance in km
}

export async function searchHealthcare(parsedQuery: ParsedQuery, filters: { sort?: string } = {}): Promise<SearchResult[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  let results: SearchResult[] = [];

  // 1. Filter Hospitals and Services
  const { service: serviceQuery, location, maxPrice, minRating, rawQuery } = parsedQuery;

  // We look for services matching the query
  let matchedServices = MOCK_SERVICES;
  if (serviceQuery) {
    matchedServices = MOCK_SERVICES.filter(s => 
      s.name.toLowerCase().includes(serviceQuery) || 
      s.category.toLowerCase().includes(serviceQuery)
    );
  } else if (rawQuery) {
      // Basic fallback: check if raw query matches service name loosely
      const lowerRaw = rawQuery.toLowerCase();
      const rawMatches = MOCK_SERVICES.filter(s => 
        lowerRaw.includes(s.name.toLowerCase()) || 
        lowerRaw.includes(s.category.toLowerCase())
      );
      if (rawMatches.length > 0) matchedServices = rawMatches;
  }

  // Calculate nearby average price for the matched services
  const avgPriceByService: Record<string, number> = {};
  matchedServices.forEach(s => {
    if (!avgPriceByService[s.name]) {
      const sameTypeServices = MOCK_SERVICES.filter(other => other.name === s.name);
      const avg = sameTypeServices.reduce((sum, curr) => sum + curr.price, 0) / sameTypeServices.length;
      avgPriceByService[s.name] = avg;
    }
  });

  // Construct results
  if (matchedServices.length > 0 && (serviceQuery || rawQuery)) {
    matchedServices.forEach(s => {
      const hospital = MOCK_HOSPITALS.find(h => h.id === s.hospitalId);
      if (hospital) {
        const distance = calculateDistance(
          USER_LOCATION.lat, USER_LOCATION.lng, 
          hospital.coordinates.lat, hospital.coordinates.lng
        );
        
        results.push({
          hospital,
          service: s,
          distance: Math.round(distance * 10) / 10,
          nearbyAveragePrice: Math.round(avgPriceByService[s.name]),
          priceDifference: s.price - avgPriceByService[s.name]
        });
      }
    });
  } else {
    // If no specific service, just return hospitals
    MOCK_HOSPITALS.forEach(hospital => {
      const distance = calculateDistance(
        USER_LOCATION.lat, USER_LOCATION.lng, 
        hospital.coordinates.lat, hospital.coordinates.lng
      );
      results.push({
        hospital,
        distance: Math.round(distance * 10) / 10,
      });
    });
  }

  // 2. Apply Filters
  if (location && location !== "near me") {
    results = results.filter(r => r.hospital.city.toLowerCase() === location.toLowerCase());
  }

  if (maxPrice !== undefined) {
    results = results.filter(r => r.service && r.service.price <= maxPrice);
  }

  if (minRating !== undefined) {
    results = results.filter(r => r.hospital.rating >= minRating);
  }

  // 3. Apply Sorting
  if (filters.sort) {
    switch (filters.sort) {
      case 'lowest-price':
        results.sort((a, b) => (a.service?.price || 0) - (b.service?.price || 0));
        break;
      case 'highest-rated':
        results.sort((a, b) => b.hospital.rating - a.hospital.rating);
        break;
      case 'nearest':
        results.sort((a, b) => a.distance - b.distance);
        break;
      case 'earliest-available':
        results.sort((a, b) => {
          const aTime = a.service?.estimatedWaitTime || 999;
          const bTime = b.service?.estimatedWaitTime || 999;
          return aTime - bTime;
        });
        break;
      case 'best-match':
      default:
        // Already naturally sorted or we can combine scores
        results.sort((a, b) => {
          const scoreA = (a.hospital.rating * 2) - a.distance;
          const scoreB = (b.hospital.rating * 2) - b.distance;
          return scoreB - scoreA;
        });
        break;
    }
  } else {
      // Default: best match
      results.sort((a, b) => {
        const scoreA = (a.hospital.rating * 2) - a.distance;
        const scoreB = (b.hospital.rating * 2) - b.distance;
        return scoreB - scoreA;
      });
  }

  return results;
}
