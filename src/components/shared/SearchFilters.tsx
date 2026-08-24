// For Phase 2, this is a basic placeholder filter sidebar.
export function SearchFilters() {
  return (
    <div className="glass p-6 rounded-3xl border border-border/50 sticky top-24">
      <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
        Filters
      </h3>
      
      <div className="space-y-6">
        <div>
          <label className="mb-4 block text-sm font-medium text-muted-foreground">Price Range (₹)</label>
          <div className="px-2">
            {/* Using basic input ranges or a placeholder if Slider from UI doesn't fully support 2 thumbs easily in shadcn defaults */}
            <input type="range" className="w-full accent-primary" min="0" max="10000" defaultValue="5000" />
            <div className="flex justify-between text-xs text-muted-foreground mt-2">
              <span>₹0</span>
              <span>₹10,000+</span>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="mb-3 block text-sm font-medium text-muted-foreground">Minimum Rating</label>
          <div className="flex flex-col gap-2">
            {[4, 3, 2].map(rating => (
              <label key={rating} className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="rating" className="accent-primary" />
                <span className="text-sm">{rating} Stars & Up</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border/50">
          <label className="mb-3 block text-sm font-medium text-muted-foreground">Availability</label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" className="accent-primary rounded" />
            <span className="text-sm">Available Today</span>
          </label>
        </div>
      </div>
    </div>
  );
}
