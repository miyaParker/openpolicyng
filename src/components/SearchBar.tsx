'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: (value: string) => void;
  variant?: 'hero' | 'condensed';
  autofocus?: boolean;
}

const SEARCH_SUGGESTIONS = [
  "data protection",
  "digital economy",
  "petroleum act",
  "cashless policy",
  "universal health coverage",
  "waste control"
];

export default function SearchBar({
  value,
  onChange,
  onSearch,
  variant = 'hero',
  autofocus = false
}: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [suggestionIndex, setSuggestionIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Rotate through placeholder query examples
  useEffect(() => {
    if (value) return; // don't rotate if user typed
    const interval = setInterval(() => {
      setSuggestionIndex((prev) => (prev + 1) % SEARCH_SUGGESTIONS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [value]);

  useEffect(() => {
    if (autofocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autofocus]);

  const handleClear = () => {
    onChange('');
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const currentSuggestion = SEARCH_SUGGESTIONS[suggestionIndex];

  if (variant === 'condensed') {
    return (
      <div
        className={`relative flex items-center w-full max-w-2xl rounded-full border bg-white transition-all ${
          isFocused
            ? 'border-grass-500 ring-2 ring-grass-500/15'
            : 'border-ink-900/10 hover:border-ink-900/25'
        }`}
      >
        <div className="pl-3.5 text-ink-500">
          <Search className="w-4 h-4" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={`Search e.g. "${currentSuggestion}"...`}
          className="w-full px-3 py-2.5 text-sm bg-transparent border-0 outline-none text-ink-900 placeholder-ink-500"
        />
        {value && (
          <button
            onClick={handleClear}
            className="p-2 mr-1 text-ink-500 hover:text-ink-900 rounded-full transition-colors"
            title="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    );
  }

  // Hero Big Variant
  return (
    <form
      className="w-full max-w-3xl mx-auto"
      onSubmit={(e) => {
        e.preventDefault();
        if (onSearch) onSearch(value);
      }}
    >
      <div
        className={`relative flex items-center w-full rounded-full border transition-all bg-white p-1 ${
          isFocused
            ? 'border-grass-500 ring-4 ring-grass-500/10'
            : 'border-ink-900/10 hover:border-ink-900/25'
        }`}
      >
        <div className="pl-4 text-ink-500 flex items-center">
          <Search className="w-5.5 h-5.5" />
        </div>

        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={`Search policies, e.g. "${currentSuggestion}"`}
          className="w-full px-3.5 py-4 text-base md:text-lg bg-transparent border-0 outline-none text-ink-900 placeholder-ink-500 font-sans"
        />

        {value && (
          <button
            type="button"
            onClick={handleClear}
            className="p-2.5 text-ink-500 hover:text-ink-900 rounded-full transition-colors"
            title="Clear search"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <button
          type="submit"
          className="flex items-center gap-1.5 mr-1 pl-4 pr-3.5 py-3 sm:py-3.5 bg-green-900 hover:bg-green-700 text-white rounded-full font-sans font-bold text-sm transition-colors shrink-0"
          title="Search the archive"
        >
          <span className="hidden sm:inline">Search Archive</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Suggested Quick Links beneath the search bar */}
      <div className="mt-3.5 flex flex-wrap items-center gap-2 px-1 text-xs text-ink-500">
        <span className="font-mono">Examples:</span>
        {SEARCH_SUGGESTIONS.slice(0, 4).map((sugg) => (
          <button
            key={sugg}
            type="button"
            onClick={() => {
              onChange(sugg);
              if (onSearch) onSearch(sugg);
            }}
            className="underline decoration-ink-900/20 hover:decoration-grass-500 hover:text-grass-600 transition-colors"
          >
            "{sugg}"
          </button>
        ))}
      </div>
    </form>
  );
}