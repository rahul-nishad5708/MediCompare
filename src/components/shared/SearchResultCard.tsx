import { SearchResult } from "@/services/searchService";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Star, Clock, Check, TrendingDown } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

interface SearchResultCardProps {
  result: SearchResult;
  isSelected?: boolean;
  onToggleCompare?: () => void;
  isMaxSelected?: boolean; // True when 4 hospitals are already selected and this isn't one
  index?: number; // Position in list — first card gets priority image loading
}

export function SearchResultCard({ result, isSelected, onToggleCompare, isMaxSelected, index = 0 }: SearchResultCardProps) {
  const { hospital, service, distance, nearbyAveragePrice, priceDifference } = result;

  const isBestPrice = priceDifference && priceDifference < -500;
  const isTopRated = hospital.rating >= 4.5;
  const isNearest = distance <= 5;
  const isAvailableToday = service?.availableSlots.some(slot => new Date(slot).toDateString() === new Date().toDateString());

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <Card className={`overflow-hidden hover:border-primary/50 transition-colors group relative ${isSelected ? 'border-primary' : ''}`}>
        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="relative h-48 md:h-auto md:w-1/3 overflow-hidden">
            <Image 
              src={hospital.imageUrl} 
              alt={hospital.name} 
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              priority={index < 2}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-background to-transparent" />
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {isTopRated && <span className="bg-accent text-black text-xs font-bold px-2 py-1 rounded-full shadow-lg">Top Rated</span>}
              {isNearest && <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg">Nearest</span>}
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2">
              <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full text-xs font-medium">
                <Star className="w-3 h-3 text-accent fill-accent" />
                <span>{hospital.rating}</span>
                <span className="text-muted-foreground">({hospital.reviewCount})</span>
              </div>
            </div>
          </div>
          
          {/* Content Section */}
          <div className="flex flex-col flex-1 p-4 md:p-6">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="font-bold text-xl leading-tight mb-1">{hospital.name}</h3>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>{hospital.address}, {hospital.city} • {distance} km away</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={isSelected ? "default" : "outline"}
                  size="sm"
                  disabled={!isSelected && isMaxSelected}
                  className={`${
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : isMaxSelected
                      ? "opacity-40 cursor-not-allowed"
                      : ""
                  }`}
                  onClick={onToggleCompare}
                >
                  {isSelected ? <Check className="w-4 h-4 mr-1" /> : null}
                  {isSelected ? "Selected" : isMaxSelected ? "Max Reached" : "Compare"}
                </Button>
              </div>
            </div>
            
            {service && (
              <div className="mt-4 p-4 rounded-xl glass bg-primary/5 border border-primary/20 flex flex-col gap-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-lg text-primary">{service.name}</h4>
                    <span className="text-xs text-muted-foreground">{service.category}</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-2xl text-accent">₹{service.price}</div>
                    {isBestPrice && (
                      <div className="flex items-center justify-end text-xs text-green-400 mt-1">
                        <TrendingDown className="w-3 h-3 mr-1" />
                        <span>Best Price (₹{Math.abs(priceDifference!)} cheaper)</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground border-t border-border/50 pt-3">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1 text-primary" />
                    <span>Wait: {service.estimatedWaitTime} min</span>
                  </div>
                  {nearbyAveragePrice && (
                    <div className="text-xs opacity-80">
                      Nearby avg: ₹{nearbyAveragePrice}
                    </div>
                  )}
                  {isAvailableToday && (
                    <div className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full ml-auto">
                      Available Today
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="mt-auto pt-4 flex justify-between items-end gap-4">
              <div className="flex flex-wrap gap-1">
                {hospital.facilities.slice(0, 3).map(facility => (
                  <span key={facility} className="text-[10px] bg-secondary text-secondary-foreground px-2 py-1 rounded-full border border-border/50">
                    {facility}
                  </span>
                ))}
              </div>
              <Button size="sm" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground min-w-[120px]">
                View Details
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}
