"use client";

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LocationSelector } from './LocationSelector';

interface SmartSearchBarProps {
  initialQuery?: string;
  className?: string;
}

export function SmartSearchBar({ initialQuery = '', className }: SmartSearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      const params = new URLSearchParams(searchParams.toString());
      params.set('q', query.trim());
      router.push(`/search?${params.toString()}`);
    } else {
      const params = new URLSearchParams(searchParams.toString());
      params.delete('q');
      router.push(`/search?${params.toString()}`);
    }
  };

  return (
    <form 
      onSubmit={handleSearch}
      className={cn(
        "w-full max-w-3xl glass rounded-full p-2 flex items-center gap-2 shadow-2xl shadow-primary/20",
        className
      )}
    >
      <div className="flex-1 flex items-center pl-4">
        <Search className="h-5 w-5 text-muted-foreground" />
        <input 
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Try 'MRI near me under ₹3000' or 'Best diagnostic center'..."
          className="w-full bg-transparent border-none outline-none focus:ring-0 text-foreground placeholder:text-muted-foreground px-4 h-12"
        />
      </div>
      <div className="hidden md:flex items-center border-l border-border pl-2">
        <LocationSelector />
      </div>
      <Button type="submit" size="lg" className="rounded-full px-8 text-black bg-accent hover:bg-accent/90 shadow-[0_0_15px_rgba(251,191,36,0.3)]">
        Search
      </Button>
    </form>
  );
}
