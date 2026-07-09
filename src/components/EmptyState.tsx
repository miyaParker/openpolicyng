import React from 'react';
import { FileSearch, Sparkles, RotateCcw } from 'lucide-react';

interface EmptyStateProps {
  query?: string;
  onClearFilters?: () => void;
  onSelectSuggestion?: (sugg: string) => void;
}

export default function EmptyState({
  query = '',
  onClearFilters,
  onSelectSuggestion
}: EmptyStateProps) {
  const suggestions = [
    "data protection",
    "digital economy",
    "petroleum act",
    "health coverage"
  ];

  return (
    <div className="text-center py-16 px-4 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/40 shadow-xl">
      {/* Icon */}
      <div className="w-14 h-14 rounded-full bg-grass-100 text-grass-600 flex items-center justify-center mx-auto mb-5">
        <FileSearch className="w-6 h-6" />
      </div>

      {/* Message */}
      <h3 className="font-display font-bold text-lg text-ink-900 leading-tight">
        No Policies Match Your Query
      </h3>
      <p className="mt-2 text-sm text-ink-500 max-w-md mx-auto leading-relaxed">
        {query 
          ? `We couldn't find any documents matching "${query}". Try broadening your search or choosing from the official sectors below.`
          : "No policies match the current active filters. Adjust your parameters to explore the database."}
      </p>

      {/* Action shortcuts */}
      <div className="mt-8 flex flex-col items-center justify-center gap-3.5">
        {onClearFilters && (
          <button
            onClick={onClearFilters}
            className="inline-flex items-center gap-2 bg-green-900 hover:bg-green-700 text-white font-sans font-bold text-xs px-4 py-2.5 rounded-full shadow-sm transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>RESET ACTIVE FILTERS</span>
          </button>
        )}

        {onSelectSuggestion && (
          <div className="mt-2 space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-ink-500 font-bold">
              Try one of these indexed searches:
            </p>
            <div className="flex flex-wrap justify-center gap-2 max-w-md">
              {suggestions.map((sugg) => (
                <button
                  key={sugg}
                  onClick={() => onSelectSuggestion(sugg)}
                  className="px-3 py-1 bg-ink-100 hover:bg-grass-100 hover:text-grass-600 border border-transparent hover:border-grass-500/20 rounded-full text-xs text-ink-900 transition-all font-sans font-medium"
                >
                  "{sugg}"
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
