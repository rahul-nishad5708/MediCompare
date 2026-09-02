"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MapPin, Navigation, ChevronDown, Check } from "lucide-react";
import { DEMO_CITIES } from "@/services/locationService";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function LocationSelector() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isOpen, setIsOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  
  const currentCity = searchParams.get('city');
  const hasLat = searchParams.has('lat');
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCitySelect = (city: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('city', city);
    params.delete('lat');
    params.delete('lng');
    router.push(`/search?${params.toString()}`);
    setIsOpen(false);
    setErrorMsg("");
  };

  const handleUseCurrentLocation = () => {
    setIsLocating(true);
    setErrorMsg("");
    
    if (!navigator.geolocation) {
      setErrorMsg("Geolocation is not supported by your browser");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('lat', position.coords.latitude.toString());
        params.set('lng', position.coords.longitude.toString());
        params.delete('city');
        router.push(`/search?${params.toString()}`);
        setIsLocating(false);
        setIsOpen(false);
      },
      (error) => {
        setErrorMsg("Location permission was not granted. Choose a city instead.");
        setIsLocating(false);
      }
    );
  };

  const displayText = hasLat ? "Current location" : (currentCity || "Select Location");

  return (
    <div className="relative" ref={dropdownRef}>
      <button 
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 md:px-4 md:py-2 text-sm text-foreground hover:bg-white/5 rounded-xl transition-colors"
      >
        <MapPin className="h-5 w-5 text-muted-foreground" />
        <span className="truncate max-w-[120px] md:max-w-[150px] whitespace-nowrap font-medium">
          {displayText}
        </span>
        <ChevronDown className={cn("w-4 h-4 text-muted-foreground transition-transform", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-auto md:right-0 w-64 glass bg-background/95 backdrop-blur-xl border border-border/50 rounded-2xl shadow-2xl z-50 overflow-hidden"
          >
            <div className="p-2 border-b border-border/50">
              <button 
                type="button"
                onClick={handleUseCurrentLocation}
                disabled={isLocating}
                className="w-full flex items-center gap-3 p-3 text-left hover:bg-primary/10 rounded-xl transition-colors text-primary font-medium disabled:opacity-50"
              >
                <Navigation className={cn("w-5 h-5", isLocating && "animate-pulse")} />
                {isLocating ? "Locating..." : "Use my current location"}
              </button>
              {errorMsg && (
                <div className="px-3 py-2 text-xs text-red-400 mt-1 bg-red-500/10 rounded-lg">
                  {errorMsg}
                </div>
              )}
            </div>
            
            <div className="p-2 max-h-64 overflow-y-auto custom-scrollbar">
              <div className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Popular Cities
              </div>
              <div className="flex flex-col gap-1">
                {Object.keys(DEMO_CITIES).map(city => (
                  <button
                    key={city}
                    type="button"
                    onClick={() => handleCitySelect(city)}
                    className="flex items-center justify-between w-full p-3 text-left hover:bg-white/5 rounded-xl transition-colors"
                  >
                    <span>{city}</span>
                    {currentCity === city && <Check className="w-4 h-4 text-primary" />}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
