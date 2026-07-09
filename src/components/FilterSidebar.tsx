'use client';

import React from 'react';
import { Policy } from '../types';
import { Check, RotateCcw, Filter, Calendar } from 'lucide-react';

interface FilterSidebarProps {
  policies: Policy[];
  selectedSectors: string[];
  setSelectedSectors: (sectors: string[]) => void;
  selectedAgencies: string[];
  setSelectedAgencies: (agencies: string[]) => void;
  selectedStatuses: string[];
  setSelectedStatuses: (statuses: string[]) => void;
  selectedYearRange: [number, number];
  setSelectedYearRange: (range: [number, number]) => void;
  onClear: () => void;
}

export default function FilterSidebar({
  policies,
  selectedSectors,
  setSelectedSectors,
  selectedAgencies,
  setSelectedAgencies,
  selectedStatuses,
  setSelectedStatuses,
  selectedYearRange,
  setSelectedYearRange,
  onClear
}: FilterSidebarProps) {
  
  // Get all unique sectors and counts
  const sectorsWithCounts = React.useMemo(() => {
    const map: Record<string, number> = {};
    policies.forEach((p) => {
      map[p.sector] = (map[p.sector] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [policies]);

  // Get all unique agencies and counts
  const agenciesWithCounts = React.useMemo(() => {
    const map: Record<string, number> = {};
    policies.forEach((p) => {
      map[p.agency] = (map[p.agency] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [policies]);

  // Get min/max years
  const { minYear, maxYear } = React.useMemo(() => {
    if (policies.length === 0) return { minYear: 2000, maxYear: 2026 };
    const years = policies.map((p) => p.year);
    return {
      minYear: Math.min(...years),
      maxYear: Math.max(...years)
    };
  }, [policies]);

  const toggleSector = (sector: string) => {
    if (selectedSectors.includes(sector)) {
      setSelectedSectors(selectedSectors.filter((s) => s !== sector));
    } else {
      setSelectedSectors([...selectedSectors, sector]);
    }
  };

  const toggleAgency = (agency: string) => {
    if (selectedAgencies.includes(agency)) {
      setSelectedAgencies(selectedAgencies.filter((a) => a !== agency));
    } else {
      setSelectedAgencies([...selectedAgencies, agency]);
    }
  };

  const toggleStatus = (status: string) => {
    if (selectedStatuses.includes(status)) {
      setSelectedStatuses(selectedStatuses.filter((s) => s !== status));
    } else {
      setSelectedStatuses([...selectedStatuses, status]);
    }
  };

  const hasActiveFilters = 
    selectedSectors.length > 0 || 
    selectedAgencies.length > 0 || 
    selectedStatuses.length > 0 ||
    selectedYearRange[0] !== minYear ||
    selectedYearRange[1] !== maxYear;

  return (
    <div className="space-y-7 bg-white/90 backdrop-blur-xl border border-white/40 shadow-xl p-5 rounded-2xl">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-ink-900/10">
        <div className="flex items-center gap-2 font-display font-bold text-ink-900">
          <Filter className="w-4 h-4 text-green-900" />
          <span>Filters</span>
        </div>
        {hasActiveFilters && (
          <button
            onClick={onClear}
            className="flex items-center gap-1.5 text-xs font-mono font-medium text-brass-500 hover:text-green-900 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear All</span>
          </button>
        )}
      </div>

      {/* Sector Filter */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold">
          Sector
        </h4>
        <div className="space-y-2">
          {sectorsWithCounts.map(([sector, count]) => {
            const isChecked = selectedSectors.includes(sector);
            return (
              <button
                key={sector}
                onClick={() => toggleSector(sector)}
                className="flex items-center justify-between w-full text-left text-sm font-sans transition-colors py-0.5 group"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      isChecked
                        ? 'bg-grass-500 border-grass-500 text-white'
                        : 'border-ink-200 group-hover:border-grass-500'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className={isChecked ? 'text-green-900 font-medium' : 'text-ink-900'}>
                    {sector}
                  </span>
                </div>
                <span className="font-mono text-xs text-ink-500 bg-ink-100 px-1.5 py-0.2 rounded-full">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Agency Filter */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold">
          Agency
        </h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          {agenciesWithCounts.map(([agency, count]) => {
            const isChecked = selectedAgencies.includes(agency);
            return (
              <button
                key={agency}
                onClick={() => toggleAgency(agency)}
                className="flex items-center justify-between w-full text-left text-sm font-sans transition-colors py-0.5 group"
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                      isChecked
                        ? 'bg-grass-500 border-grass-500 text-white'
                        : 'border-ink-200 group-hover:border-grass-500'
                    }`}
                  >
                    {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span className={isChecked ? 'text-green-900 font-medium' : 'text-ink-900'}>
                    {agency}
                  </span>
                </div>
                <span className="font-mono text-xs text-ink-500 bg-ink-100 px-1.5 py-0.2 rounded-full">
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Filter */}
      <div className="space-y-3">
        <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold">
          Status
        </h4>
        <div className="space-y-2">
          {['active', 'superseded', 'archived'].map((status) => {
            const isChecked = selectedStatuses.includes(status);
            const label = status.charAt(0).toUpperCase() + status.slice(1);
            return (
              <button
                key={status}
                onClick={() => toggleStatus(status)}
                className="flex items-center gap-2.5 w-full text-left text-sm font-sans transition-colors py-0.5 group"
              >
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-all ${
                    isChecked
                      ? 'bg-grass-500 border-grass-500 text-white'
                      : 'border-ink-200 group-hover:border-grass-500'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </div>
                <span className={isChecked ? 'text-green-900 font-medium' : 'text-ink-900'}>
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Year Range Filter */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold">
            Year Range
          </h4>
          <span className="font-mono text-xs text-green-900 font-medium flex items-center gap-1">
            <Calendar className="w-3 h-3 text-ink-500" />
            {selectedYearRange[0]} - {selectedYearRange[1]}
          </span>
        </div>
        
        <div className="space-y-4 pt-1">
          <input
            type="range"
            min={minYear}
            max={maxYear}
            value={selectedYearRange[1]}
            onChange={(e) => setSelectedYearRange([selectedYearRange[0], parseInt(e.target.value)])}
            className="w-full accent-grass-500 h-1 bg-ink-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between font-mono text-[10px] text-ink-500">
            <span>{minYear}</span>
            <span>Upper limit: {selectedYearRange[1]}</span>
            <span>{maxYear}</span>
          </div>
        </div>
      </div>
    </div>
  );
}