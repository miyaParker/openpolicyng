'use client';

import Link from 'next/link';
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { Policy } from '../types';
import FeaturedPolicyCard from './FeaturedPolicyCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface FeaturedDocumentsProps {
  policies: Policy[];
  onSelectPolicy: (policyId: string) => void;
  bgClassName?: string;
  cardTintClassName?: string;
}

export default function FeaturedDocuments({
  policies,
  onSelectPolicy,
  bgClassName = 'bg-canvas-cream',
  cardTintClassName = 'bg-cream-600',
}: FeaturedDocumentsProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [gridVisible, setGridVisible] = useState(false);

  // `policies` loads asynchronously (from context), so this re-runs once real cards
  // exist — otherwise it captures an empty children list on first mount and never animates.
  useEffect(() => {
    if (policies.length === 0) return;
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
    }, sectionRef);
    return () => ctx.revert();
  }, [policies.length]);

  // The grid's stagger reveal previously used gsap.from() on the card list, but that
  // proved unreliable (cards would sometimes stay stuck at partial opacity). Driving
  // it instead with a plain IntersectionObserver + CSS transition sidesteps whatever
  // gsap/ScrollTrigger desync was causing that, at the cost of losing scrub/easing finesse.
  useEffect(() => {
    if (policies.length === 0 || !gridRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setGridVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(gridRef.current);
    return () => observer.disconnect();
  }, [policies.length]);

  const featured = [...policies]
    .sort((a, b) => b.downloadCount - a.downloadCount)
    .slice(0, 3);

  return (
    <section ref={sectionRef} className={`relative z-20 w-full min-h-screen flex flex-col justify-center ${bgClassName}`}>
      <div className="px-8 sm:px-12 lg:px-20 xl:px-32 py-16 md:py-24 space-y-8">
        {/* Section Header */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4">
          <div className="space-y-1">
            <span className="block font-sans text-xs font-bold text-green-700 uppercase tracking-widest">
              Verified Gazette Records
            </span>
            <h2 className="font-headline text-6xl sm:text-7xl lg:text-8xl text-green-900 leading-none uppercase tracking-tight">
              Most Referenced Policies
            </h2>
          </div>

          <Link
            href="/database"
            className="flex items-center gap-1 text-xs font-mono font-bold text-green-900 hover:text-grass-600 transition-colors uppercase"
          >
            <span>Explore All Documents</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Documents Grid: three tall rectangular cards */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featured.map((policy, idx) => (
            <div
              key={policy.id}
              className={`transition-all duration-1000 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                gridVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${idx * 220}ms` }}
            >
              <FeaturedPolicyCard
                policy={policy}
                onClick={() => onSelectPolicy(policy.id)}
                tintClassName={cardTintClassName}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
