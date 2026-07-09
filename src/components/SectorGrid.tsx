'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { SectorCount } from '../types';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface SectorGridProps {
  sectors: SectorCount[];
  onSelectSector: (sectorName: string) => void;
}

const SECTOR_META: Record<string, { title: string; desc: string; index: string }> = {
  "Tech": {
    title: "Technology & Digital",
    index: "01",
    desc: "National digital economy strategies, cyber defense standards, startups bills, and federal data privacy rules.",
  },
  "Economy": {
    title: "Finance & Economy",
    index: "02",
    desc: "Central Bank naira parameters, agricultural funding, petroleum acts, and investment corridor regulations.",
  },
  "Health": {
    title: "Healthcare Delivery",
    index: "03",
    desc: "National primary medical care standards, drug safety logs, and universal coverage insurance statutes.",
  },
  "Education": {
    title: "Education & Literacy",
    index: "04",
    desc: "Primary education acts, vocational learning structures, and national basic education curricula guidelines.",
  },
  "Environment": {
    title: "Environment & Climate",
    index: "05",
    desc: "Sanitation boundaries, hazardous waste limits, carbon offsets, and subnational climate actions.",
  },
  "Social Development": {
    title: "Social Development",
    index: "06",
    desc: "Gender inclusion standards, civic equality guidelines, and community protection acts.",
  }
};

export default function SectorGrid({ sectors, onSelectSector }: SectorGridProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Entrance animation: header fades/slides up first, then list rows stagger in behind it.
  // `sectors` loads asynchronously (from context), so this re-runs once real rows exist —
  // otherwise it captures an empty children list on first mount and never animates.
  useEffect(() => {
    if (sectors.length === 0) return;
    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.from(headerRef.current, {
          y: 30,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out',
          clearProps: 'opacity,transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
          },
        });
      }
      // Note: a stagger reveal on this list was attempted here but proved unreliable —
      // rows would sometimes stay stuck at partial opacity. Left unanimated (always
      // visible) until that's root-caused, since visible-but-static beats invisible.
    }, sectionRef);
    return () => ctx.revert();
  }, [sectors.length]);

  return (
    <section ref={sectionRef} className="relative z-20 w-full min-h-screen flex flex-col justify-center bg-green-900">
      <div className="px-8 sm:px-12 lg:px-20 xl:px-32 py-16 md:py-24 space-y-8">
        {/* Section Header */}
        <div ref={headerRef} className="space-y-1 pb-4">
          <span className="block font-sans text-xs font-bold text-grass-100 uppercase tracking-widest">
            Policy Registry Index
          </span>
          <h2 className="font-headline text-6xl sm:text-7xl lg:text-8xl text-white leading-none uppercase tracking-tight">
            Our Sectors For
          </h2>
        </div>

        {/* 2-column Sector List */}
        <div>
          <div className="border-t border-white/15" />
          <div ref={listRef} className="grid grid-cols-1 md:grid-cols-2">
            {sectors.map((sector) => {
              const meta = SECTOR_META[sector.name] || {
                title: sector.name,
                desc: `National parameters and statutory records cataloged under ${sector.name}.`,
                index: '00',
              };

              return (
                <button
                  key={sector.name}
                  onClick={() => onSelectSector(sector.name)}
                  className="group flex items-start justify-between gap-4 py-6 md:px-6 text-left border-b border-white/15 md:odd:border-r md:odd:border-white/15 transition-colors hover:bg-white/5 cursor-pointer outline-none"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs font-bold text-white/40 pt-1.5 shrink-0">
                      {meta.index}
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-xl sm:text-2xl leading-tight text-white group-hover:text-grass-100 transition-colors">
                        {meta.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/60 max-w-md">
                        {meta.desc}
                      </p>
                      <span className="mt-3 inline-block font-mono text-[11px] font-bold text-white/40 uppercase tracking-wide">
                        {sector.count} Document{sector.count === 1 ? '' : 's'}
                      </span>
                    </div>
                  </div>

                  <ArrowUpRight className="w-5 h-5 shrink-0 text-grass-100 opacity-0 -translate-x-1 -translate-y-1 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300 ease-out" />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
