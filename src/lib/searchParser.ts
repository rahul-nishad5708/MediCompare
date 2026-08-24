export interface ParsedQuery {
  rawQuery: string;
  service?: string;
  location?: string;
  maxPrice?: number;
  minRating?: number;
}

export function parseSearchQuery(query: string): ParsedQuery {
  const result: ParsedQuery = { rawQuery: query };
  if (!query) return result;

  const lowerQuery = query.toLowerCase();

  // Extract max price (e.g. "under 3000", "below 3000")
  const priceMatch = lowerQuery.match(/(?:under|below|max|less than)\s*(?:₹|rs\.?|inr)?\s*(\d+)/);
  if (priceMatch && priceMatch[1]) {
    result.maxPrice = parseInt(priceMatch[1], 10);
  }

  // Extract rating (e.g. "4 star", "rating 4", "above 4")
  const ratingMatch = lowerQuery.match(/(?:above|rating|min(?:imum)?)\s*(\d(?:\.\d)?)\s*(?:star)?|(\d(?:\.\d)?)\s*\+?\s*stars?/);
  if (ratingMatch) {
    result.minRating = parseFloat(ratingMatch[1] || ratingMatch[2]);
  }

  // Extract location (e.g. "in Mumbai", "near me", "near Andheri")
  const nearMeMatch = lowerQuery.match(/near me/);
  if (nearMeMatch) {
    result.location = "near me";
  } else {
    const locationMatch = lowerQuery.match(/(?:in|near|at)\s+([a-z]+)/i);
    if (locationMatch && locationMatch[1]) {
      // Avoid matching price words
      if (!["under", "below", "max"].includes(locationMatch[1])) {
        result.location = locationMatch[1];
      }
    }
  }

  // Extract service - simple dictionary approach for MVP
  const services = ["mri", "blood test", "x-ray", "xray", "ct scan", "consultation", "pathology", "imaging"];
  for (const service of services) {
    if (lowerQuery.includes(service)) {
      result.service = service;
      break;
    }
  }

  // If no specific service is found, use the first word if it doesn't match other tokens
  if (!result.service) {
    const words = lowerQuery.split(/\s+/);
    if (words.length > 0 && !["near", "in", "under", "below"].includes(words[0])) {
        // Just leave it undefined if we can't be sure, we'll fuzzy match in the service.
    }
  }

  return result;
}
