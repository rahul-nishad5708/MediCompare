// All 10 supported cities — used to recognise location tokens in natural language queries
const KNOWN_CITIES = [
  "Mumbai", "Delhi", "Bangalore", "Hyderabad", "Pune",
  "Surat", "Ahmedabad", "Jaipur", "Chennai", "Kolkata"
];

// Canonical service catalogue — ordered longest-match first so "MRI Brain" beats "MRI"
const SERVICE_CATALOGUE: string[] = [
  // MRI variants
  "MRI Brain",
  "MRI Spine",
  "MRI Knee",
  "MRI Whole Body",
  "MRI Abdomen",
  // CT Scan variants
  "CT Scan Head",
  "CT Scan Abdomen",
  "CT Scan Chest",
  // X-Ray variants
  "Chest X-Ray",
  "X-Ray",
  "X Ray",
  // PET Scan
  "PET Scan Whole Body",
  "PET Scan",
  // Ultrasound
  "Ultrasound Pelvis",
  "Ultrasound Abdomen",
  "Ultrasound",
  // Blood / Pathology
  "Complete Blood Count",
  "Blood Test",
  "CBC",
  "Lipid Profile",
  "Vitamin B12 Test",
  "Diabetes Screening",
  "Kidney Function Test",
  "KFT",
  "Routine Urine Test",
  "Thyroid Profile",
  // Imaging / other
  "Mammography",
  "ECG",
  "Echocardiography",
  "DEXA Scan",
  // Consultation
  "Cardiology Consultation",
  "Dermatology Consultation",
  "Orthopedic Consultation",
  "Gynecology Consultation",
  "Oncology Consultation",
  "Neurology Consultation",
  "ENT Consultation",
  "Dental Consultation",
  "General Physician Consultation",
  "Ophthalmology Consultation",
  "Urology Consultation",
  "Nephrology Consultation",
  "Pulmonology Consultation",
  // Packages
  "Basic Health Checkup",
  "Comprehensive Health Checkup",
  // General fallbacks (keep last — shortest)
  "MRI",
  "CT Scan",
  "Consultation",
  "Imaging",
  "Pathology",
];

export interface ParsedQuery {
  rawQuery: string;
  service?: string;       // Canonical display name e.g. "MRI Brain"
  location?: string;      // "near me" or city name from NL query
  city?: string;          // Explicit city from URL param or NL
  lat?: number;
  lng?: number;
  distance?: number;
  availableToday?: boolean;
  maxPrice?: number;
  minRating?: number;
}

export function parseSearchQuery(query: string): ParsedQuery {
  const result: ParsedQuery = { rawQuery: query };
  if (!query || !query.trim()) return result;

  const lowerQuery = query.toLowerCase().trim();

  // ── 1. Detect pure-numeric query (e.g. "3000") → treat as price hint only ──
  if (/^\d+$/.test(lowerQuery)) {
    result.maxPrice = parseInt(lowerQuery, 10);
    return result;
  }

  // ── 2. Extract max price: "under 3000", "below 3000", "less than 3000", "max 3000" ──
  const priceMatch = lowerQuery.match(/(?:under|below|max|less than)\s*(?:₹|rs\.?|inr)?\s*(\d[\d,]*)/);
  if (priceMatch && priceMatch[1]) {
    result.maxPrice = parseInt(priceMatch[1].replace(/,/g, ""), 10);
  }

  // ── 3. Extract rating: "rating 4", "above 4 star", "4+ stars", "min 3" ──
  const ratingMatch = lowerQuery.match(
    /(?:above|rating|min(?:imum)?)\s*(\d(?:\.\d)?)\s*(?:star)?|(\d(?:\.\d)?)\s*\+?\s*stars?/
  );
  if (ratingMatch) {
    result.minRating = parseFloat(ratingMatch[1] || ratingMatch[2]);
  }

  // ── 4. Detect "near me" ──
  if (/near\s+me/.test(lowerQuery)) {
    result.location = "near me";
  }

  // ── 5. Detect known city names in the query (e.g. "Blood Test near Pune") ──
  for (const city of KNOWN_CITIES) {
    // Match city word preceded by optional preposition (in/near/at) or standalone
    const cityPattern = new RegExp(
      `(?:(?:in|near|at)\\s+)?\\b${city.toLowerCase()}\\b`,
      "i"
    );
    if (cityPattern.test(lowerQuery)) {
      result.city = city;
      break;
    }
  }

  // ── 6. Match service name (longest-match first) ──
  // Strip location/price/rating tokens before matching service to avoid false positives
  let cleanedQuery = lowerQuery;

  // Remove price clause
  cleanedQuery = cleanedQuery.replace(
    /(?:under|below|max|less than)\s*(?:₹|rs\.?|inr)?\s*\d[\d,]*/g,
    ""
  );
  // Remove rating clause
  cleanedQuery = cleanedQuery.replace(
    /(?:above|rating|min(?:imum)?)\s*\d(?:\.\d)?\s*(?:stars?)?|\d(?:\.\d)?\s*\+?\s*stars?/g,
    ""
  );
  // Remove "near me" and city names with prepositions
  cleanedQuery = cleanedQuery.replace(/near\s+me/g, "");
  if (result.city) {
    cleanedQuery = cleanedQuery.replace(
      new RegExp(`(?:in|near|at)?\\s*\\b${result.city}\\b`, "gi"),
      ""
    );
  }
  cleanedQuery = cleanedQuery.replace(/\s+/g, " ").trim();

  for (const svc of SERVICE_CATALOGUE) {
    if (cleanedQuery.includes(svc.toLowerCase())) {
      result.service = svc; // Keep canonical casing
      break;
    }
  }

  // ── 7. If no catalogue match but there's meaningful text left, use cleaned query as service hint ──
  // (allows freeform terms like "physiotherapy" to still filter)
  if (!result.service && cleanedQuery.length > 0) {
    // Exclude pure stopwords / price-like fragments
    const stopWords = ["near", "in", "at", "the", "a", "an", "for", "and"];
    const words = cleanedQuery.split(/\s+/).filter(
      (w) => !stopWords.includes(w) && !/^\d+$/.test(w)
    );
    if (words.length > 0) {
      result.service = words.join(" ");
    }
  }

  return result;
}
