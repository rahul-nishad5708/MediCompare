import Image from "next/image";
import { Hospital } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { MapPin, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HospitalCard({ hospital }: { hospital: Hospital }) {
  return (
    <Card className="overflow-hidden hover:border-primary/50 transition-colors group">
      <div className="relative h-48 w-full overflow-hidden">
        <Image 
          src={hospital.imageUrl} 
          alt={hospital.name} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-1 rounded-full text-xs font-medium">
            <Star className="w-3 h-3 text-accent fill-accent" />
            <span>{hospital.rating}</span>
            <span className="text-muted-foreground">({hospital.reviewCount})</span>
          </div>
        </div>
      </div>
      
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-bold text-lg leading-tight line-clamp-1">{hospital.name}</h3>
            <div className="flex items-center text-sm text-muted-foreground mt-1">
              <MapPin className="w-3 h-3 mr-1" />
              <span className="line-clamp-1">{hospital.address}, {hospital.city}</span>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex flex-wrap gap-1 mt-2">
          {hospital.facilities.slice(0, 3).map(facility => (
            <span key={facility} className="text-[10px] bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
              {facility}
            </span>
          ))}
          {hospital.facilities.length > 3 && (
            <span className="text-[10px] bg-muted text-muted-foreground px-2 py-1 rounded-full">
              +{hospital.facilities.length - 3}
            </span>
          )}
        </div>
      </CardContent>
      
      <CardFooter className="flex justify-between border-t border-border/50 pt-4">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground">Overall Score</span>
          <span className="font-bold text-primary">{hospital.overallScore}/10</span>
        </div>
        <Button variant="outline" size="sm" className="rounded-full">
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
