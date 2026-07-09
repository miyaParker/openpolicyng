'use client';

import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { usePolicies } from '../../context/PoliciesContext';
import Breadcrumb from '../../components/Breadcrumb';
import SearchBar from '../../components/SearchBar';
import FilterSidebar from '../../components/FilterSidebar';
import FilterSheet from '../../components/FilterSheet';
import FeaturedPolicyCard from '../../components/FeaturedPolicyCard';
import EmptyState from '../../components/EmptyState';
import { Filter } from 'lucide-react';

function parseList(value: string | null): string[] {
  if (!value) return [];
  return value.split(',').filter(Boolean);
}

// Placeholder card shown while policies are still loading from context, so the grid
// doesn't flash an "no results" EmptyState before real data has had a chance to arrive.
function CardSkeleton() {
  return (
    <div className="rounded-2xl p-6 min-h-[440px] flex flex-col justify-between bg-white/5 animate-pulse">
      <div className="space-y-6">
        <div className="h-7 w-24 rounded-full bg-white/10" />
        <div className="space-y-3">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center justify-between gap-4">
              <div className="h-3 w-16 rounded bg-white/10" />
              <div className="h-3 w-24 rounded bg-white/10" />
            </div>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        <div className="h-5 w-full rounded bg-white/10" />
        <div className="h-5 w-2/3 rounded bg-white/10" />
        <div className="h-3 w-full rounded bg-white/10" />
        <div className="h-3 w-5/6 rounded bg-white/10" />
        <div className="h-3 w-1/2 rounded bg-white/10" />
      </div>
    </div>
  );
}

export default function SearchPageClient() {
  const { policies, isLoading } = usePolicies();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const cardsGridRef = useRef<HTMLDivElement>(null);

  // Entrance: the whole page slides in from the right as it mounts. Deferred by a frame
  // so it isn't racing the Suspense boundary's own resolution paint (this route is wrapped
  // in <Suspense> for useSearchParams).
  useEffect(() => {
    if (!pageRef.current) return;
    let ctx: gsap.Context | undefined;
    const raf = requestAnimationFrame(() => {
      ctx = gsap.context(() => {
        gsap.fromTo(
          pageRef.current,
          { x: '100%', opacity: 0 },
          {
            x: '0%',
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            // Otherwise gsap leaves an inline `transform: matrix(1,0,0,1,0,0)` behind —
            // an identity transform, but its mere presence turns this element into a new
            // containing block, which breaks `position: sticky` on the filter sidebar
            // nested inside it.
            clearProps: 'transform',
          }
        );
      }, pageRef);
    });
    return () => {
      cancelAnimationFrame(raf);
      ctx?.revert();
    };
  }, []);

  const searchQuery = searchParams.get('q') ?? '';
  const selectedSectors = useMemo(() => parseList(searchParams.get('sectors')), [searchParams]);
  const selectedAgencies = useMemo(() => parseList(searchParams.get('agencies')), [searchParams]);
  const selectedStatuses = useMemo(() => parseList(searchParams.get('statuses')), [searchParams]);

  const { minYear, maxYear } = useMemo(() => {
    if (policies.length === 0) return { minYear: 2000, maxYear: 2026 };
    const years = policies.map((p) => p.year);
    return { minYear: Math.min(...years), maxYear: Math.max(...years) };
  }, [policies]);

  const yearMinParam = searchParams.get('yearMin');
  const yearMaxParam = searchParams.get('yearMax');
  const selectedYearRange: [number, number] = [
    yearMinParam ? parseInt(yearMinParam, 10) : minYear,
    yearMaxParam ? parseInt(yearMaxParam, 10) : maxYear,
  ];

  const updateParams = (updates: Record<string, string | null>) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value === null || value === '') {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const setSearchQuery = (val: string) => updateParams({ q: val || null });
  const setSelectedSectors = (arr: string[]) => updateParams({ sectors: arr.length ? arr.join(',') : null });
  const setSelectedAgencies = (arr: string[]) => updateParams({ agencies: arr.length ? arr.join(',') : null });
  const setSelectedStatuses = (arr: string[]) => updateParams({ statuses: arr.length ? arr.join(',') : null });
  const setSelectedYearRange = (range: [number, number]) =>
    updateParams({
      yearMin: range[0] === minYear ? null : String(range[0]),
      yearMax: range[1] === maxYear ? null : String(range[1]),
    });

  const handleClearFilters = () => {
    updateParams({ sectors: null, agencies: null, statuses: null, yearMin: null, yearMax: null });
  };

  const filteredPolicies = useMemo(() => {
    return policies.filter((p) => {
      if (searchQuery.trim() !== '') {
        const query = searchQuery.toLowerCase();
        const matchesTitle = p.title.toLowerCase().includes(query);
        const matchesSummary = p.summary.toLowerCase().includes(query);
        const matchesAgency = p.agency.toLowerCase().includes(query) || p.agencyFullName.toLowerCase().includes(query);
        const matchesSections = p.sections.some(
          (sec) =>
            sec.title.toLowerCase().includes(query) ||
            sec.paragraphs.some((pText) => pText.toLowerCase().includes(query))
        );

        if (!matchesTitle && !matchesSummary && !matchesAgency && !matchesSections) {
          return false;
        }
      }

      if (selectedSectors.length > 0 && !selectedSectors.includes(p.sector)) {
        return false;
      }

      if (selectedAgencies.length > 0 && !selectedAgencies.includes(p.agency)) {
        return false;
      }

      if (selectedStatuses.length > 0 && !selectedStatuses.includes(p.status)) {
        return false;
      }

      if (p.year < selectedYearRange[0] || p.year > selectedYearRange[1]) {
        return false;
      }

      return true;
    });
  }, [policies, searchQuery, selectedSectors, selectedAgencies, selectedStatuses, selectedYearRange]);

  const activeFiltersCount = selectedSectors.length + selectedAgencies.length + selectedStatuses.length;

  // Staggered card entrance, driven by an IntersectionObserver + CSS transition
  // (matching the landing page's FeaturedDocuments section) rather than gsap
  // ScrollTrigger, which proved unreliable for this exact scroll-triggered-stagger case —
  // cards would sometimes stay stuck at partial opacity.
  //
  // Each card is observed individually (not the grid as a whole) so a card only reveals
  // once the user has actually scrolled to its position — otherwise, with many rows of
  // results, the whole list would trigger the instant the grid's top edge came into view.
  const [visibleIds, setVisibleIds] = useState<Set<string>>(new Set());
  const cardElsRef = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    if (filteredPolicies.length === 0) return;
    setVisibleIds(new Set());
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.policyId;
            if (id) {
              setVisibleIds((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.2 }
    );
    cardElsRef.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [filteredPolicies.length]);

  return (
    <div ref={pageRef} className="px-8 sm:px-12 lg:px-20 xl:px-32 pt-28 pb-16 space-y-8">
      <div className="[&_button]:!text-white/60 [&_button:hover]:!text-white [&_span]:!text-white [&_svg]:!text-white/40">
        <Breadcrumb
          items={[
            { label: 'Archive Home', onClick: () => router.push('/') },
            { label: searchQuery ? `Search: "${searchQuery}"` : 'Database Archive' },
          ]}
        />
      </div>

      <div className="space-y-1">
        <span className="block font-sans text-xs font-bold text-grass-100 uppercase tracking-widest">
          Verified Registry
        </span>
        <h1 className="font-headline uppercase text-4xl sm:text-6xl text-white tracking-tight leading-none">
          Database Archive
        </h1>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:max-w-lg flex-1">
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={(term) => setSearchQuery(term)}
            variant="condensed"
          />
        </div>

        <button
          onClick={() => setIsMobileFilterOpen(true)}
          className="w-full sm:hidden flex items-center justify-center gap-2 bg-white hover:bg-grass-100 text-green-900 font-sans font-bold text-xs py-2.5 px-4 rounded-full"
        >
          <Filter className="w-4 h-4" />
          <span>FILTER DATABASE ({activeFiltersCount})</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        <div className="hidden lg:block lg:col-span-1 sticky top-28">
          <FilterSidebar
            policies={policies}
            selectedSectors={selectedSectors}
            setSelectedSectors={setSelectedSectors}
            selectedAgencies={selectedAgencies}
            setSelectedAgencies={setSelectedAgencies}
            selectedStatuses={selectedStatuses}
            setSelectedStatuses={setSelectedStatuses}
            selectedYearRange={selectedYearRange}
            setSelectedYearRange={setSelectedYearRange}
            onClear={handleClearFilters}
          />
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2.5 text-xs text-white/60 font-mono">
            <div>
              {isLoading ? (
                'Loading verified documents…'
              ) : (
                <>
                  Showing <span className="font-bold text-white">{filteredPolicies.length}</span> verified documents
                  {searchQuery && (
                    <span>
                      {' '}
                      matching &quot;<span className="font-bold text-white">{searchQuery}</span>&quot;
                    </span>
                  )}
                </>
              )}
            </div>

            {activeFiltersCount > 0 && (
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-green-900 bg-white px-2 py-0.5 rounded-full">
                  {activeFiltersCount} parameters active
                </span>
                <button onClick={handleClearFilters} className="underline text-grass-100 hover:text-white font-bold">
                  Reset Filters
                </button>
              </div>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : filteredPolicies.length > 0 ? (
            <div ref={cardsGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPolicies.map((policy, idx) => (
                <div
                  key={policy.id}
                  data-policy-id={policy.id}
                  ref={(el) => {
                    if (el) cardElsRef.current.set(policy.id, el);
                    else cardElsRef.current.delete(policy.id);
                  }}
                  className={`transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                    visibleIds.has(policy.id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${(idx % 3) * 120}ms` }}
                >
                  <FeaturedPolicyCard
                    policy={policy}
                    searchQuery={searchQuery}
                    tintClassName="bg-mint-600"
                    onClick={() => router.push(`/policy/${policy.id}`)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              query={searchQuery}
              onClearFilters={handleClearFilters}
              onSelectSuggestion={(sugg) => setSearchQuery(sugg)}
            />
          )}
        </div>
      </div>

      <FilterSheet
        isOpen={isMobileFilterOpen}
        onClose={() => setIsMobileFilterOpen(false)}
        policies={policies}
        selectedSectors={selectedSectors}
        setSelectedSectors={setSelectedSectors}
        selectedAgencies={selectedAgencies}
        setSelectedAgencies={setSelectedAgencies}
        selectedStatuses={selectedStatuses}
        setSelectedStatuses={setSelectedStatuses}
        selectedYearRange={selectedYearRange}
        setSelectedYearRange={setSelectedYearRange}
        onClear={handleClearFilters}
      />
    </div>
  );
}
