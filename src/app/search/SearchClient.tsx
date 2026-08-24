"use client";

import { useState, Suspense } from "react";
import { SearchResult } from "@/services/searchService";
import { ParsedQuery } from "@/lib/searchParser";
import { SmartSearchBar } from "@/components/shared/SmartSearchBar";
import { SearchInterpretation } from "@/components/shared/SearchInterpretation";
import { SearchFilters } from "@/components/shared/SearchFilters";
import { SearchSort } from "@/components/shared/SearchSort";
import { SearchResultCard } from "@/components/shared/SearchResultCard";
import { ComparisonBar } from "@/components/shared/ComparisonBar";
import { Activity, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";

export function SearchClient({ 
  initialQuery, 
  parsedQuery, 
  initialResults 
}: { 
  initialQuery: string, 
  parsedQuery: ParsedQuery, 
  initialResults: SearchResult[] 
}) {
  const [selectedHospitals, setSelectedHospitals] = useState<Set<string>>(new Set());
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleCompare = (hospitalId: string) => {
    const newSet = new Set(selectedHospitals);
    if (newSet.has(hospitalId)) {
      newSet.delete(hospitalId);
    } else {
      newSet.add(hospitalId);
    }
    setSelectedHospitals(newSet);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header / Search Area */}
      <div className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-border/50 pt-4 pb-4">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 mb-4">
            <Link href="/" className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity">
              <div className="h-8 w-8 rounded-xl bg-primary/20 flex items-center justify-center">
                <Activity className="h-5 w-5" />
              </div>
              <span className="font-bold text-xl hidden sm:inline-block">MediCompare</span>
            </Link>
            <div className="flex-1 max-w-4xl mx-auto">
              <SmartSearchBar initialQuery={initialQuery} className="shadow-none border border-border/50 bg-background/50" />
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <SearchInterpretation query={parsedQuery} />
            <div className="flex items-center justify-between gap-4 ml-auto">
              <Button 
                variant="outline" 
                className="md:hidden flex items-center gap-2"
                onClick={() => setIsFilterOpen(true)}
              >
                <Menu className="w-4 h-4" /> Filters
              </Button>
              <Suspense fallback={<div className="w-[180px] h-10 bg-muted animate-pulse rounded-md"></div>}>
                <SearchSort />
              </Suspense>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 flex-1 flex flex-col md:flex-row gap-8 relative">
        
        {/* Desktop Filters */}
        <div className="hidden md:block w-64 shrink-0">
          <SearchFilters />
        </div>

        {/* Mobile Filter Drawer */}
        <AnimatePresence>
          {isFilterOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/60 z-50 md:hidden backdrop-blur-sm"
                onClick={() => setIsFilterOpen(false)}
              />
              <motion.div 
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 w-[280px] bg-background border-r border-border z-50 p-4 md:hidden overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="font-bold text-xl">Filters</h2>
                  <Button variant="ghost" size="icon" onClick={() => setIsFilterOpen(false)}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <SearchFilters />
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Results Area */}
        <div className="flex-1">
          {initialResults.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center glass rounded-3xl border border-border/50">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                <Activity className="w-10 h-10 text-primary opacity-50" />
              </div>
              <h2 className="text-2xl font-bold mb-2">No results found</h2>
              <p className="text-muted-foreground max-w-md">
                We couldn't find any healthcare services matching your search criteria. Try adjusting your filters or search terms.
              </p>
              <Button 
                variant="outline" 
                className="mt-6 border-primary text-primary hover:bg-primary/10"
                onClick={() => window.location.href = '/search'}
              >
                Clear all filters
              </Button>
            </div>
          ) : (
            <div className="flex flex-col gap-6 pb-24">
              <p className="text-sm text-muted-foreground mb-2">
                Showing {initialResults.length} result{initialResults.length !== 1 ? 's' : ''}
              </p>
              {initialResults.map((result) => (
                <SearchResultCard 
                  key={result.hospital.id + (result.service?.id || '')} 
                  result={result} 
                  isSelected={selectedHospitals.has(result.hospital.id)}
                  onToggleCompare={() => toggleCompare(result.hospital.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <ComparisonBar selectedCount={selectedHospitals.size} />
    </div>
  );
}
