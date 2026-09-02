"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

interface ComparisonBarProps {
  selectedIds: string[];
}

export function ComparisonBar({ selectedIds }: ComparisonBarProps) {
  const selectedCount = selectedIds.length;
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleCompare = () => {
    if (selectedIds.length < 2) return;

    const params = new URLSearchParams();

    // Always include the selected IDs
    params.set("ids", selectedIds.join(","));

    // Preserve search context — service / query
    const q = searchParams.get("q");
    if (q) params.set("service", q);

    // Preserve location context
    const city = searchParams.get("city");
    if (city) params.set("city", city);

    const lat = searchParams.get("lat");
    const lng = searchParams.get("lng");
    if (lat && lng) {
      params.set("lat", lat);
      params.set("lng", lng);
    }

    // Preserve filter context
    const distance = searchParams.get("distance");
    if (distance) params.set("distance", distance);

    const maxPrice = searchParams.get("maxPrice");
    if (maxPrice) params.set("maxPrice", maxPrice);

    const rating = searchParams.get("rating");
    if (rating) params.set("rating", rating);

    const availableToday = searchParams.get("availableToday");
    if (availableToday) params.set("availableToday", availableToday);

    router.push(`/compare?${params.toString()}`);
  };

  return (
    <AnimatePresence>
      {selectedCount >= 2 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md"
        >
          <div className="glass shadow-2xl rounded-full p-2 pl-6 pr-2 flex items-center justify-between border border-primary/30 bg-background/80 backdrop-blur-xl">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                {selectedCount}
              </div>
              <span className="font-medium text-foreground">
                {selectedCount === 4 ? "Max" : ""} Hospitals selected
              </span>
            </div>
            <Button
              onClick={handleCompare}
              className="rounded-full bg-accent text-black hover:bg-accent/90 shadow-[0_0_15px_rgba(251,191,36,0.3)]"
            >
              Compare Now <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
