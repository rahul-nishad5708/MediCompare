"use client";

import { HospitalComparisonData, RecommendationBadges } from "@/services/comparisonService";
import { Star, MapPin, Clock, Check, IndianRupee, Info } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface ComparisonTableProps {
  data: HospitalComparisonData[];
  recommendations: RecommendationBadges;
  selectedServiceName?: string | null;
}

export function ComparisonTable({
  data,
  recommendations,
  selectedServiceName,
}: ComparisonTableProps) {
  const isBest = (id: string, badgeType: keyof RecommendationBadges) =>
    recommendations[badgeType] === id;

  const renderBestBadge = (label: string) => (
    <span className="ml-2 inline-flex items-center text-[10px] uppercase font-bold tracking-wider text-accent bg-accent/10 px-2 py-0.5 rounded-sm border border-accent/20">
      <Check className="w-3 h-3 mr-1" /> {label}
    </span>
  );

  /** Highlight cell yellow if this hospital wins this metric */
  const winnerClass = (id: string, badgeType: keyof RecommendationBadges) =>
    isBest(id, badgeType) ? "text-accent font-bold" : "";

  return (
    <div className="relative w-full overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
      <div className="min-w-[max-content] md:min-w-full">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              {/* Sticky metric label column */}
              <th className="sticky left-0 z-20 bg-background/95 backdrop-blur-md p-4 min-w-[160px] md:min-w-[210px] border-b border-border/50 text-left align-bottom">
                <span className="text-sm font-semibold text-muted-foreground uppercase tracking-widest">
                  Metrics
                </span>
                {selectedServiceName && (
                  <p className="text-xs text-primary mt-1 font-normal normal-case tracking-normal">
                    Comparing: {selectedServiceName}
                  </p>
                )}
              </th>

              {/* Hospital header columns */}
              {data.map((d, i) => (
                <th
                  key={d.hospital.id}
                  className="p-4 min-w-[260px] max-w-[320px] border-b border-border/50 snap-start align-top"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="flex flex-col relative glass p-4 rounded-2xl border border-border/50 h-full"
                  >
                    {isBest(d.hospital.id, "bestOverall") && (
                      <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-black text-xs font-bold px-3 py-1 rounded-full shadow-lg whitespace-nowrap z-10">
                        🏆 Best Overall
                      </div>
                    )}

                    <div className="relative w-full h-32 mb-4 rounded-xl overflow-hidden bg-muted">
                      <Image
                        src={d.hospital.imageUrl}
                        alt={d.hospital.name}
                        fill
                        priority
                        sizes="(max-width: 768px) 260px, 320px"
                        className="object-cover"
                      />
                    </div>

                    <h3 className="font-bold text-lg mb-0.5 line-clamp-1">
                      {d.hospital.name}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-1 mb-1">
                      {d.hospital.city}
                    </p>

                    {/* Show matched service name */}
                    {d.service && (
                      <p className="text-xs text-primary font-medium mb-3 line-clamp-1">
                        {d.service.name}
                      </p>
                    )}
                    {!d.service && selectedServiceName && (
                      <p className="text-xs text-muted-foreground italic mb-3">
                        Service not offered
                      </p>
                    )}

                    <div className="flex gap-1 flex-wrap mt-auto">
                      {d.hospital.facilities.slice(0, 2).map((f) => (
                        <span
                          key={f}
                          className="text-[10px] bg-secondary text-secondary-foreground px-2 py-1 rounded-full"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </th>
              ))}
            </tr>
          </thead>

          <tbody className="text-sm md:text-base">

            {/* ── Price Row ───────────────────────────────────────────────── */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30">
                <div className="flex items-center gap-2">
                  <IndianRupee className="w-4 h-4 text-primary" />
                  Service Price
                </div>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5 ml-6">
                  <Info className="w-2.5 h-2.5" /> Lower is better
                </div>
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-b border-border/30">
                  <div className={`font-bold text-lg ${winnerClass(d.hospital.id, "bestPrice")}`}>
                    {d.service ? `₹${d.service.price.toLocaleString("en-IN")}` : "N/A"}
                    {isBest(d.hospital.id, "bestPrice") && renderBestBadge("Best Price")}
                  </div>
                  {d.service && (
                    <div className="text-xs text-muted-foreground mt-1">{d.service.name}</div>
                  )}
                </td>
              ))}
            </tr>

            {/* Price Score */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30 pl-8 text-xs">
                Price Score (35%)
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-b border-border/30">
                  <div className="w-full bg-secondary rounded-full h-1.5 mt-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.scores.priceScore}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        isBest(d.hospital.id, "bestPrice") ? "bg-accent" : "bg-primary"
                      }`}
                    />
                  </div>
                  <div className={`text-right text-xs mt-1 ${isBest(d.hospital.id, "bestPrice") ? "text-accent font-bold" : "text-muted-foreground"}`}>
                    {d.scores.priceScore}/100
                  </div>
                </td>
              ))}
            </tr>

            {/* ── Rating Row ──────────────────────────────────────────────── */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30">
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-primary" /> Rating
                </div>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5 ml-6">
                  <Info className="w-2.5 h-2.5" /> Higher is better
                </div>
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-b border-border/30">
                  <div className={`font-bold flex items-center ${winnerClass(d.hospital.id, "highestRated")}`}>
                    {d.hospital.rating}
                    <Star className="w-4 h-4 ml-1 text-accent fill-accent" />
                    {isBest(d.hospital.id, "highestRated") && renderBestBadge("Highest")}
                  </div>
                  <div className="text-xs text-muted-foreground mt-1">
                    ({d.hospital.reviewCount} reviews)
                  </div>
                </td>
              ))}
            </tr>

            {/* Rating Score */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30 pl-8 text-xs">
                Rating Score (25%)
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-b border-border/30">
                  <div className="w-full bg-secondary rounded-full h-1.5 mt-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.scores.ratingScore}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        isBest(d.hospital.id, "highestRated") ? "bg-accent" : "bg-primary"
                      }`}
                    />
                  </div>
                  <div className={`text-right text-xs mt-1 ${isBest(d.hospital.id, "highestRated") ? "text-accent font-bold" : "text-muted-foreground"}`}>
                    {d.scores.ratingScore}/100
                  </div>
                </td>
              ))}
            </tr>

            {/* ── Distance Row ────────────────────────────────────────────── */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> Distance
                </div>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5 ml-6">
                  <Info className="w-2.5 h-2.5" /> Lower is better
                </div>
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-b border-border/30">
                  <div className={`font-bold ${winnerClass(d.hospital.id, "nearest")}`}>
                    {d.distance} km
                    {isBest(d.hospital.id, "nearest") && renderBestBadge("Nearest")}
                  </div>
                </td>
              ))}
            </tr>

            {/* Distance Score */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30 pl-8 text-xs">
                Distance Score (20%)
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-b border-border/30">
                  <div className="w-full bg-secondary rounded-full h-1.5 mt-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.scores.distanceScore}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        isBest(d.hospital.id, "nearest") ? "bg-accent" : "bg-primary"
                      }`}
                    />
                  </div>
                  <div className={`text-right text-xs mt-1 ${isBest(d.hospital.id, "nearest") ? "text-accent font-bold" : "text-muted-foreground"}`}>
                    {d.scores.distanceScore}/100
                  </div>
                </td>
              ))}
            </tr>

            {/* ── Availability Row ────────────────────────────────────────── */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" /> Availability
                </div>
                <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5 ml-6">
                  <Info className="w-2.5 h-2.5" /> Lower wait = better
                </div>
              </td>
              {data.map((d) => {
                const isAvailableToday = d.service?.availableSlots.some(
                  (slot) => new Date(slot).toDateString() === new Date().toDateString()
                );
                return (
                  <td key={d.hospital.id} className="p-4 border-b border-border/30">
                    <div className={`font-bold ${winnerClass(d.hospital.id, "fastestAvailability")}`}>
                      {d.service ? (
                        <>
                          {d.service.estimatedWaitTime} min wait
                          {isBest(d.hospital.id, "fastestAvailability") &&
                            renderBestBadge("Fastest")}
                        </>
                      ) : (
                        "N/A"
                      )}
                    </div>
                    {isAvailableToday && (
                      <div className="text-xs text-green-400 mt-1">✓ Available Today</div>
                    )}
                  </td>
                );
              })}
            </tr>

            {/* Availability Score */}
            <tr className="group hover:bg-secondary/30 transition-colors">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md group-hover:bg-secondary/50 p-4 font-medium text-muted-foreground border-b border-border/30 pl-8 text-xs">
                Availability Score (20%)
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-b border-border/30">
                  <div className="w-full bg-secondary rounded-full h-1.5 mt-2 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${d.scores.availabilityScore}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`h-full rounded-full ${
                        isBest(d.hospital.id, "fastestAvailability") ? "bg-accent" : "bg-primary"
                      }`}
                    />
                  </div>
                  <div className={`text-right text-xs mt-1 ${isBest(d.hospital.id, "fastestAvailability") ? "text-accent font-bold" : "text-muted-foreground"}`}>
                    {d.scores.availabilityScore}/100
                  </div>
                </td>
              ))}
            </tr>

            {/* ── Overall Score Row ───────────────────────────────────────── */}
            <tr className="group">
              <td className="sticky left-0 z-10 bg-background/95 backdrop-blur-md p-4 font-bold text-foreground border-t border-border/50 text-lg">
                Overall Score
              </td>
              {data.map((d) => (
                <td key={d.hospital.id} className="p-4 border-t border-border/50">
                  <div
                    className={`text-3xl font-black ${
                      isBest(d.hospital.id, "bestOverall")
                        ? "text-accent"
                        : "text-foreground"
                    }`}
                  >
                    {d.scores.overallScore}
                    <span className="text-sm font-normal text-muted-foreground ml-1">
                      /100
                    </span>
                  </div>
                  {isBest(d.hospital.id, "bestOverall") && (
                    <div className="text-xs text-accent mt-1 font-semibold">
                      🏆 Best Overall
                    </div>
                  )}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
