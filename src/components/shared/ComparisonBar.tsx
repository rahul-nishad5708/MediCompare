import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

interface ComparisonBarProps {
  selectedCount: number;
}

export function ComparisonBar({ selectedCount }: ComparisonBarProps) {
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
              <span className="font-medium text-foreground">Hospitals selected</span>
            </div>
            <Link href="/compare">
              <Button className="rounded-full bg-accent text-black hover:bg-accent/90 shadow-[0_0_15px_rgba(251,191,36,0.3)]">
                Compare Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
