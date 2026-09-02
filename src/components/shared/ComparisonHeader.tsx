import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function ComparisonHeader() {
  return (
    <div className="flex flex-col gap-4 mb-8">
      <Link href="/search">
        <Button variant="ghost" className="w-fit text-muted-foreground hover:text-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Search
        </Button>
      </Link>
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2">
          Compare <span className="text-gradient">healthcare providers</span>
        </h1>
        <p className="text-lg text-muted-foreground">
          Compare price, quality, distance and availability before you book.
        </p>
      </div>
    </div>
  );
}
