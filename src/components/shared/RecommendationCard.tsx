"use client";

import { Hospital, HealthcareService } from "@/types";
import { ComparisonScores } from "@/services/comparisonService";
import { motion } from "framer-motion";
import { Sparkles, TrendingDown, Clock, MapPin, IndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";

interface RecommendationCardProps {
  hospital: Hospital;
  service?: HealthcareService;
  serviceName?: string; // canonical display name e.g. "MRI Brain"
  scores: ComparisonScores;
  savings: {
    potentialSavings: number;
    averagePrice: number;
    recommendedProviderPrice: number;
    savingsVsAverage: number;
  } | null;
  distance: number;
  isAvailableToday: boolean;
}

export function RecommendationCard({
  hospital,
  service,
  serviceName,
  scores,
  savings,
  distance,
  isAvailableToday,
}: RecommendationCardProps) {
  const displayServiceName = service?.name ?? serviceName;
  const displayPrice = service?.price;

  // Savings vs average among compared providers (same service)
  const savingsVsAvg =
    savings && savings.savingsVsAverage > 0 ? savings.savingsVsAverage : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="relative overflow-hidden rounded-3xl glass border border-accent/50 p-6 md:p-8 mb-12 shadow-[0_0_30px_rgba(251,191,36,0.15)] bg-gradient-to-br from-background via-background to-accent/5"
    >
      <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
        <Sparkles className="w-48 h-48 text-accent" />
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="bg-accent/20 text-accent rounded-full p-2">
          <Sparkles className="w-5 h-5" />
        </div>
        <span className="font-bold text-accent tracking-wide uppercase text-sm">
          Best value for your search
        </span>
      </div>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10">
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-1">{hospital.name}</h2>
          <p className="text-sm text-muted-foreground mb-4">{hospital.city}</p>

          {/* Service + Price */}
          {displayServiceName && (
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-xl px-4 py-2 mb-4">
              <span className="text-sm font-medium text-primary">{displayServiceName}</span>
              {displayPrice && (
                <>
                  <span className="text-muted-foreground">·</span>
                  <span className="font-bold text-accent flex items-center gap-0.5">
                    <IndianRupee className="w-3.5 h-3.5" />
                    {displayPrice.toLocaleString("en-IN")}
                  </span>
                </>
              )}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 text-muted-foreground flex-wrap">
            {savingsVsAvg && (
              <div className="flex items-center gap-2 text-green-400 font-medium bg-green-500/10 px-3 py-1.5 rounded-full border border-green-500/20">
                <TrendingDown className="w-4 h-4" />
                <span>₹{savingsVsAvg.toLocaleString("en-IN")} cheaper than average</span>
              </div>
            )}

            <div className="flex items-center gap-2 font-medium bg-secondary px-3 py-1.5 rounded-full">
              <MapPin className="w-4 h-4 text-primary" />
              <span>{distance} km away</span>
            </div>

            {isAvailableToday && (
              <div className="flex items-center gap-2 font-medium bg-secondary px-3 py-1.5 rounded-full">
                <Clock className="w-4 h-4 text-primary" />
                <span>Available Today</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-6">
          <div className="text-center">
            <div className="text-sm text-muted-foreground mb-1 uppercase tracking-wider font-semibold">
              Overall Score
            </div>
            <div className="text-4xl font-black text-white flex items-baseline justify-center">
              {scores.overallScore}
              <span className="text-xl text-muted-foreground font-medium">/100</span>
            </div>
          </div>

          <Button className="w-full sm:w-auto rounded-full bg-accent text-black hover:bg-accent/90 shadow-[0_0_15px_rgba(251,191,36,0.3)] px-8 py-6 text-lg font-bold">
            Book Now
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
