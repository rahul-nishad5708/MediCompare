import { motion } from "framer-motion";
import { ParsedQuery } from "@/lib/searchParser";
import { Stethoscope, MapPin, Tag, Star } from "lucide-react";

export function SearchInterpretation({ query }: { query: ParsedQuery }) {
  if (!query.service && !query.location && !query.maxPrice && !query.minRating) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2 mb-6">
      <span className="text-sm text-muted-foreground">Understanding your search:</span>
      <div className="flex flex-wrap gap-2">
        {query.service && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
            <Stethoscope className="w-3.5 h-3.5" />
            <span className="capitalize">{query.service}</span>
          </motion.div>
        )}
        {query.location && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.1 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
            <MapPin className="w-3.5 h-3.5" />
            <span className="capitalize">{query.location}</span>
          </motion.div>
        )}
        {query.maxPrice && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
            <Tag className="w-3.5 h-3.5" />
            <span>Under ₹{query.maxPrice}</span>
          </motion.div>
        )}
        {query.minRating && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.3 }} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary">
            <Star className="w-3.5 h-3.5" />
            <span>{query.minRating}+ Stars</span>
          </motion.div>
        )}
      </div>
    </div>
  );
}
