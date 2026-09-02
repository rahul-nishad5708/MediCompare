import { getComparisonData } from "@/services/comparisonService";
import { DEMO_CITIES } from "@/services/locationService";
import { ComparisonHeader } from "@/components/shared/ComparisonHeader";
import { RecommendationCard } from "@/components/shared/RecommendationCard";
import { ComparisonTable } from "@/components/shared/ComparisonTable";
import { Button } from "@/components/ui/button";
import { Activity, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  // ── Parse hospital IDs ────────────────────────────────────────────────────
  const idsParam = params.ids;
  let rawIds: string[] = [];
  if (typeof idsParam === "string") {
    rawIds = idsParam.split(",").map((s) => s.trim()).filter(Boolean);
  } else if (Array.isArray(idsParam)) {
    rawIds = idsParam.map((s) => s.trim()).filter(Boolean);
  }

  // ── Parse service query ───────────────────────────────────────────────────
  const serviceQuery =
    typeof params.service === "string" && params.service.trim()
      ? params.service.trim()
      : undefined;

  // ── Parse user location ───────────────────────────────────────────────────
  let userLocation: { lat: number; lng: number } | undefined;

  const latParam = typeof params.lat === "string" ? parseFloat(params.lat) : NaN;
  const lngParam = typeof params.lng === "string" ? parseFloat(params.lng) : NaN;

  if (!isNaN(latParam) && !isNaN(lngParam)) {
    userLocation = { lat: latParam, lng: lngParam };
  } else if (typeof params.city === "string" && DEMO_CITIES[params.city]) {
    userLocation = DEMO_CITIES[params.city];
  }

  // ── Run comparison (deduplication & validation happens inside) ────────────
  const { hospitalsData, recommendations, selectedServiceName, savings } =
    getComparisonData(rawIds, serviceQuery, userLocation);

  // ── Build back-to-search URL preserving context ───────────────────────────
  const backParams = new URLSearchParams();
  if (serviceQuery) backParams.set("q", serviceQuery);
  if (typeof params.city === "string") backParams.set("city", params.city);
  if (!isNaN(latParam) && !isNaN(lngParam)) {
    backParams.set("lat", String(latParam));
    backParams.set("lng", String(lngParam));
  }
  if (typeof params.distance === "string") backParams.set("distance", params.distance);
  if (typeof params.maxPrice === "string") backParams.set("maxPrice", params.maxPrice);
  if (typeof params.rating === "string") backParams.set("rating", params.rating);
  if (typeof params.availableToday === "string")
    backParams.set("availableToday", params.availableToday);

  const backUrl = backParams.toString()
    ? `/search?${backParams.toString()}`
    : "/search";

  // ── Empty / invalid state ─────────────────────────────────────────────────
  if (hospitalsData.length < 2) {
    const reason =
      rawIds.length === 0
        ? "No providers specified."
        : rawIds.length === 1
        ? "Only one provider specified."
        : "Could not find enough valid providers for the given IDs.";

    return (
      <div className="min-h-screen bg-background flex flex-col pt-24 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Activity className="w-10 h-10 text-primary opacity-50" />
          </div>
          <h2 className="text-3xl font-bold mb-4">Not enough providers to compare</h2>
          <p className="text-lg text-muted-foreground mb-4">
            Please select at least two valid healthcare providers from the search
            results to see a comparison.
          </p>
          <p className="text-sm text-muted-foreground mb-8 italic">{reason}</p>
          <Link href={backUrl}>
            <Button className="rounded-full bg-primary hover:bg-primary/90 px-8 py-6 text-lg">
              <ArrowLeft className="mr-2 h-5 w-5" /> Back to Search
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // ── Find the best-overall provider for the recommendation card ─────────────
  const bestOverallData = recommendations.bestOverall
    ? hospitalsData.find((d) => d.hospital.id === recommendations.bestOverall)
    : hospitalsData[0];

  const isAvailableToday =
    bestOverallData?.service?.availableSlots.some(
      (slot) => new Date(slot).toDateString() === new Date().toDateString()
    ) ?? false;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <div className="container mx-auto px-4 py-12 md:py-16">
        {/* Back link */}
        <Link
          href={backUrl}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Search
          {serviceQuery && (
            <span className="text-primary font-medium">
              &ldquo;{serviceQuery}&rdquo;
            </span>
          )}
        </Link>

        <ComparisonHeader />

        {bestOverallData && (
          <RecommendationCard
            hospital={bestOverallData.hospital}
            service={bestOverallData.service}
            serviceName={selectedServiceName ?? undefined}
            scores={bestOverallData.scores}
            savings={savings}
            distance={bestOverallData.distance}
            isAvailableToday={isAvailableToday}
          />
        )}

        <div className="bg-card/30 rounded-3xl p-4 md:p-8 border border-border/50 backdrop-blur-xl">
          <ComparisonTable
            data={hospitalsData}
            recommendations={recommendations}
            selectedServiceName={selectedServiceName}
          />
        </div>
      </div>
    </div>
  );
}
