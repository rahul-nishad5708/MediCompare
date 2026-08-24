"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function SearchSort() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get('sort') || 'best-match';

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', value);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-muted-foreground whitespace-nowrap">Sort by:</span>
      <select 
        value={currentSort} 
        onChange={handleSortChange}
        className="w-[180px] h-10 px-3 py-2 bg-background/50 border border-border/50 rounded-md backdrop-blur-sm text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
      >
        <option value="best-match">Best Match</option>
        <option value="lowest-price">Lowest Price</option>
        <option value="highest-rated">Highest Rated</option>
        <option value="nearest">Nearest</option>
        <option value="earliest-available">Earliest Available</option>
      </select>
    </div>
  );
}
