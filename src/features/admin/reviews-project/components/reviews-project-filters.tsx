import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";

type ReviewsProjectFiltersProps = {
  rating: number | undefined;
  search: string;
  onRatingChange: (rating: number | undefined) => void;
  onSearchChange: (search: string) => void;
  onClear: () => void;
};

export function ReviewsProjectFilters({
  rating,
  search,
  onRatingChange,
  onSearchChange,
  onClear,
}: ReviewsProjectFiltersProps) {
  const [localSearch, setLocalSearch] = useState(search);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(localSearch);
    }, 300);

    return () => clearTimeout(timer);
  }, [localSearch, onSearchChange]);

  const hasFilters = rating !== undefined || search.trim() !== "";

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name, email, or comment..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="w-full rounded-md border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>

        {/* Rating filter */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Rating:</span>
          <div className="flex gap-1">
            <button
              onClick={() => onRatingChange(undefined)}
              className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                rating === undefined
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All
            </button>
            {[5, 4, 3, 2, 1].map((star) => (
              <button
                key={star}
                onClick={() => onRatingChange(star)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                  rating === star
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {star}★
              </button>
            ))}
          </div>
        </div>

        {/* Clear filters */}
        {hasFilters && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 rounded-md border border-gray-300 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            <X className="h-4 w-4" />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
