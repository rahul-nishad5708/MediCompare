import { searchHealthcare } from "@/services/searchService";
import { parseSearchQuery } from "@/lib/searchParser";
import { SearchClient } from "./SearchClient";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const q = typeof params.q === 'string' ? params.q : '';
  const sort = typeof params.sort === 'string' ? params.sort : undefined;
  
  // Handle additional simple URL params to supplement natural language
  const parsed = parseSearchQuery(q);
  
  if (typeof params.city === 'string') parsed.city = params.city;
  if (typeof params.lat === 'string') parsed.lat = parseFloat(params.lat);
  if (typeof params.lng === 'string') parsed.lng = parseFloat(params.lng);
  
  if (typeof params.maxPrice === 'string') {
    parsed.maxPrice = parseInt(params.maxPrice, 10);
  }
  if (typeof params.rating === 'string') {
    parsed.minRating = parseFloat(params.rating);
  }
  if (typeof params.distance === 'string') {
    parsed.distance = parseFloat(params.distance);
  }
  if (params.availableToday === 'true') {
    parsed.availableToday = true;
  }

  const results = await searchHealthcare(parsed, { sort });

  return <SearchClient initialQuery={q} parsedQuery={parsed} initialResults={results} />;
}
