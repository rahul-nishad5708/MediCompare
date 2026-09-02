"use client";

import { useRouter, useSearchParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Trash2 } from 'lucide-react';

export function SearchFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const maxPrice = searchParams.get('maxPrice');
  const minRating = searchParams.get('rating');
  const availableToday = searchParams.get('availableToday') === 'true';
  const distance = searchParams.get('distance');

  const updateFilter = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null) {
      params.delete(key);
    } else {
      params.set(key, value);
    }
    router.push(`/search?${params.toString()}`);
  };

  const clearAll = () => {
    const params = new URLSearchParams();
    // preserve q, city, lat, lng
    if (searchParams.has('q')) params.set('q', searchParams.get('q')!);
    if (searchParams.has('city')) params.set('city', searchParams.get('city')!);
    if (searchParams.has('lat')) params.set('lat', searchParams.get('lat')!);
    if (searchParams.has('lng')) params.set('lng', searchParams.get('lng')!);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="glass p-6 rounded-3xl border border-border/50 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-lg">Filters</h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={clearAll}
          className="h-8 text-xs text-muted-foreground hover:text-red-400"
        >
          <Trash2 className="w-3 h-3 mr-1" /> Clear All
        </Button>
      </div>
      
      <div className="space-y-6">
        <div>
          <label className="mb-4 block text-sm font-medium text-muted-foreground">Price Range (₹)</label>
          <div className="px-2">
            <input 
              type="range" 
              className="w-full accent-primary" 
              min="0" 
              max="20000" 
              step="500"
              value={maxPrice || 20000} 
              onChange={(e) => updateFilter('maxPrice', e.target.value)}
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>₹0</span>
              <span>{maxPrice ? `₹${maxPrice}` : '₹20,000+'}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="mb-3 block text-sm font-medium text-muted-foreground">Minimum Rating</label>
          <div className="flex flex-col gap-2">
            {[4, 3, 2].map(rating => (
              <label key={rating} className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="rating" 
                  className="accent-primary"
                  checked={minRating === rating.toString()}
                  onChange={() => updateFilter('rating', rating.toString())}
                />
                <span className="text-sm">{rating} Stars & Up</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="mb-3 block text-sm font-medium text-muted-foreground">Distance</label>
          <div className="flex flex-col gap-2">
            {[1, 3, 5, 10, 25].map(dist => (
              <label key={dist} className="flex items-center gap-2 cursor-pointer">
                <input 
                  type="radio" 
                  name="distance" 
                  className="accent-primary"
                  checked={(distance || '25') === dist.toString()}
                  onChange={() => updateFilter('distance', dist.toString())}
                />
                <span className="text-sm">Within {dist} km</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="mb-3 block text-sm font-medium text-muted-foreground">Availability</label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input 
              type="checkbox" 
              className="accent-primary rounded" 
              checked={availableToday}
              onChange={(e) => updateFilter('availableToday', e.target.checked ? 'true' : null)}
            />
            <span className="text-sm">Available Today</span>
          </label>
        </div>
      </div>
    </div>
  );
}
