import { searchHealthcare } from "@/services/searchService";
import { parseSearchQuery } from "@/lib/searchParser";
import { SearchClient } from "./SearchClient";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined };
}) {
  const q = typeof searchParams.q === 'string' ? searchParams.q : '';
  const sort = typeof searchParams.sort === 'string' ? searchParams.sort : undefined;
  const location = typeof searchParams.location === 'string' ? searchParams.location : undefined;
  
  // Handle additional simple URL params to supplement natural language
  const parsed = parseSearchQuery(q);
  if (location) parsed.location = location;
  
  if (typeof searchParams.maxPrice === 'string') {
    parsed.maxPrice = parseInt(searchParams.maxPrice, 10);
  }
  if (typeof searchParams.rating === 'string') {
    parsed.minRating = parseFloat(searchParams.rating);
  }

  const results = await searchHealthcare(parsed, { sort });

  return <SearchClient initialQuery={q} parsedQuery={parsed} initialResults={results} />;
}
