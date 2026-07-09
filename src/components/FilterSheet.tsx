'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Policy } from '../types';
import { X, Check, RotateCcw, Calendar } from 'lucide-react';

interface FilterSheetProps {
  isOpen: boolean;
  onClose: () => void;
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

export default function FilterSheet({
  isOpen,
  onClose,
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
}: FilterSheetProps) {

  // Get unique filters
  const sectorsWithCounts = React.useMemo(() => {
    const map: Record<string, number> = {};
    policies.forEach((p) => {
      map[p.sector] = (map[p.sector] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [policies]);

  const agenciesWithCounts = React.useMemo(() => {
    const map: Record<string, number> = {};
    policies.forEach((p) => {
      map[p.agency] = (map[p.agency] || 0) + 1;
    });
    return Object.entries(map).sort((a, b) => b[1] - a[1]);
  }, [policies]);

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
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40"
          />

          {/* Bottom Sheet Panel */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-white rounded-t-[2rem] shadow-xl z-50 flex flex-col"
          >
            {/* Drawer Handle */}
            <div className="w-12 h-1.5 bg-ink-200 rounded-full mx-auto my-3 flex-shrink-0" />

            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-4 border-b border-ink-200">
              <h3 className="font-display font-bold text-lg text-ink-900">
                Filter Archive
              </h3>
              <div className="flex items-center gap-4">
                {hasActiveFilters && (
                  <button
                    onClick={onClear}
                    className="flex items-center gap-1 text-xs font-mono font-bold text-brass-500"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 bg-ink-100 rounded-full text-ink-500 hover:text-ink-900"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Area - Scrollable */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              {/* Sector Filter */}
              <div className="space-y-3">
                <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold">
                  Sector
                </h4>
                <div className="flex flex-wrap gap-2">
                  {sectorsWithCounts.map(([sector, count]) => {
                    const isChecked = selectedSectors.includes(sector);
                    return (
                      <button
                        key={sector}
                        onClick={() => toggleSector(sector)}
                        className={`px-3 py-1.5 rounded-full text-sm font-sans flex items-center gap-1.5 transition-all ${
                          isChecked
                            ? 'bg-grass-500 text-white font-medium border border-grass-500'
                            : 'bg-ink-100 text-ink-900 border border-transparent'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3" />}
                        <span>{sector}</span>
                        <span className={`text-xs font-mono rounded-full px-1.5 ${isChecked ? 'bg-white/20 text-white' : 'bg-ink-200 text-ink-500'}`}>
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
                <div className="flex flex-wrap gap-2">
                  {agenciesWithCounts.map(([agency, count]) => {
                    const isChecked = selectedAgencies.includes(agency);
                    return (
                      <button
                        key={agency}
                        onClick={() => toggleAgency(agency)}
                        className={`px-3 py-1.5 rounded-full text-sm font-sans flex items-center gap-1.5 transition-all ${
                          isChecked
                            ? 'bg-grass-500 text-white font-medium border border-grass-500'
                            : 'bg-ink-100 text-ink-900 border border-transparent'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3" />}
                        <span>{agency}</span>
                        <span className={`text-xs font-mono rounded-full px-1.5 ${isChecked ? 'bg-white/20 text-white' : 'bg-ink-200 text-ink-500'}`}>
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
                <div className="flex gap-2">
                  {['active', 'superseded', 'archived'].map((status) => {
                    const isChecked = selectedStatuses.includes(status);
                    const label = status.charAt(0).toUpperCase() + status.slice(1);
                    return (
                      <button
                        key={status}
                        onClick={() => toggleStatus(status)}
                        className={`flex-1 px-3 py-2 rounded-full text-sm font-sans text-center transition-all ${
                          isChecked
                            ? 'bg-grass-500 text-white font-medium border border-grass-500'
                            : 'bg-ink-100 text-ink-900 border border-transparent'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Year Filter */}
              <div className="space-y-3 pb-6">
                <div className="flex items-center justify-between">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-ink-500 font-bold">
                    Year Range
                  </h4>
                  <span className="font-mono text-xs text-green-900 font-medium">
                    {selectedYearRange[0]} - {selectedYearRange[1]}
                  </span>
                </div>
                <input
                  type="range"
                  min={minYear}
                  max={maxYear}
                  value={selectedYearRange[1]}
                  onChange={(e) => setSelectedYearRange([selectedYearRange[0], parseInt(e.target.value)])}
                  className="w-full accent-grass-500 h-1 bg-ink-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            {/* Bottom Action Button */}
            <div className="p-4 border-t border-ink-200 bg-ink-100/50 flex-shrink-0">
              <button
                onClick={onClose}
                className="w-full bg-green-900 hover:bg-green-700 text-white py-3 font-sans font-bold text-sm uppercase rounded-full transition-colors tracking-wide"
              >
                Apply Filters
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}