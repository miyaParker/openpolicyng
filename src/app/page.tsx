'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { usePolicies } from '../context/PoliciesContext';
import { getSectors } from '../data/policies';
import SearchBar from '../components/SearchBar';
import SectorGrid from '../components/SectorGrid';
import FeaturedDocuments from '../components/FeaturedDocuments';
import NigeriaMap from '../components/NigeriaMap';
import AboutContributeScroller from '../components/AboutContributeScroller';

// Wraps each character in its own masked span (grouped by word, so words still wrap
// as a whole): an outer overflow-hidden box clips an inner span, so when gsap animates
// the inner span's yPercent, the character looks like it's rising up out of a block
// rather than just fading in place.
function AnimatedHeadline({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, wi) => (
        <React.Fragment key={wi}>
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((char, ci) => (
              <span key={ci} className="inline-block overflow-hidden align-top">
                <span className="headline-char inline-block">{char}</span>
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </>
  );
}

export default function HomePage() {
  const router = useRouter();
  const { policies } = usePolicies();
  const [heroQuery, setHeroQuery] = useState('');
  const heroRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);
  const gridSpotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      const headline = heroRef.current!.querySelector('h1');
      const subheadline = heroRef.current!.querySelector('p');
      const chars = heroRef.current!.querySelectorAll('.headline-char');
      const subheadlineLines = heroRef.current!.querySelectorAll('.subheadline-line');
      const restChildren = Array.from(heroRef.current!.children).filter(
        (el) => el !== headline && el !== subheadline
      );

      const tl = gsap.timeline();
      tl.from(chars, {
        yPercent: 120,
        opacity: 0,
        duration: 0.8,
        stagger: 0.02,
        ease: 'back.out(1.25)',
      })
        .from(
          subheadlineLines,
          {
            yPercent: 120,
            opacity: 0,
            duration: 0.7,
            stagger: 0.15,
            ease: 'back.out(1.15)',
          },
          '-=0.3'
        )
        .from(
          restChildren,
          {
            y: 24,
            opacity: 0,
            duration: 0.7,
            stagger: 0.12,
            ease: 'back.out(1.1)',
          },
          '-=0.2'
        );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // Let the hero's dotted grid react to the cursor: a brighter "spotlight" copy of the
  // same dot pattern is masked to a soft circle that follows the pointer.
  useEffect(() => {
    const section = heroSectionRef.current;
    const spotlight = gridSpotlightRef.current;
    if (!section || !spotlight) return;

    const moveX = gsap.quickTo(spotlight, '--x', { duration: 0.4, ease: 'power3.out' });
    const moveY = gsap.quickTo(spotlight, '--y', { duration: 0.4, ease: 'power3.out' });

    const handleMove = (e: MouseEvent) => {
      const rect = section.getBoundingClientRect();
      moveX(e.clientX - rect.left);
      moveY(e.clientY - rect.top);
    };
    const handleEnter = () => gsap.to(spotlight, { opacity: 1, duration: 0.3 });
    const handleLeave = () => gsap.to(spotlight, { opacity: 0, duration: 0.3 });

    section.addEventListener('mousemove', handleMove);
    section.addEventListener('mouseenter', handleEnter);
    section.addEventListener('mouseleave', handleLeave);

    return () => {
      section.removeEventListener('mousemove', handleMove);
      section.removeEventListener('mouseenter', handleEnter);
      section.removeEventListener('mouseleave', handleLeave);
    };
  }, []);

  // Parallax: the sticky hero would otherwise stay perfectly frozen at top:0. Nudge it
  // upward at a fraction of scroll speed instead, so it still creeps in the same
  // direction as the page but slower — the sectors section (normal speed) overtakes
  // and covers it well before the hero has "caught up".
  useEffect(() => {
    const hero = heroSectionRef.current;
    if (!hero) return;
    const ctx = gsap.context(() => {
      gsap.to(hero, {
        y: -120,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  // Sections below the hero (SectorGrid, FeaturedDocuments, ...) render empty/collapsed
  // on first mount because `policies` loads asynchronously from context, then expand once
  // real data arrives. Each section's own ScrollTrigger is created against whatever layout
  // existed at that moment, so once every section has resized to its final height, force a
  // global refresh so all trigger start/end positions get recalculated against final layout.
  useEffect(() => {
    if (policies.length === 0) return;
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [policies.length]);

  // Smooth (inertia) scrolling for the landing page, kept in sync with GSAP's
  // ScrollTrigger so the scroll-driven section animations still fire at the right time.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  const totalSectors = useMemo(() => new Set(policies.map((p) => p.sector)).size, [policies]);
  const sectorsWithCounts = useMemo(() => getSectors(policies), [policies]);

  const goToSearch = (term: string) => {
    router.push(`/database?q=${encodeURIComponent(term)}`);
  };

  const handleSectorCardClick = (sectorName: string) => {
    router.push(`/database?sectors=${encodeURIComponent(sectorName)}`);
  };

  return (
    <div>

      {/* Hero Block */}
      <section
        id="hero"
        ref={heroSectionRef}
        className="sticky top-0 z-0 min-h-[calc(100dvh+3rem)] sm:min-h-[calc(100dvh+4rem)] flex flex-col justify-center pt-28 sm:pt-36 pb-24 sm:pb-32 text-center px-8 sm:px-12 lg:px-20 xl:px-32 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#16281f 1.5px, transparent 1.5px)`,
            backgroundSize: '24px 24px',
          }}
        />
        {/* Brighter copy of the same grid, masked to a soft circle that follows the cursor */}
        <div
          ref={gridSpotlightRef}
          className="absolute inset-0 pointer-events-none opacity-0"
          style={{
            backgroundImage: `radial-gradient(#3fae54 1.5px, transparent 1.5px)`,
            backgroundSize: '24px 24px',
            ['--x' as string]: '0px',
            ['--y' as string]: '0px',
            WebkitMaskImage: 'radial-gradient(220px circle, black, transparent 100%)',
            maskImage: 'radial-gradient(220px circle, black, transparent 100%)',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskSize: '440px 440px',
            maskSize: '440px 440px',
            WebkitMaskPosition: 'calc(var(--x) - 220px) calc(var(--y) - 220px)',
            maskPosition: 'calc(var(--x) - 220px) calc(var(--y) - 220px)',
          }}
        />

        <div ref={heroRef} className="max-w-4xl mx-auto space-y-6 relative z-10 w-full">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 text-green-900 font-mono text-[10px] font-bold tracking-wider uppercase">
            <span className="w-2 h-2 rounded-full bg-grass-500 animate-pulse" />
            <span>Verified Public Gazette Repository</span>
          </div>

          <h1 className="font-headline uppercase text-5xl sm:text-7xl lg:text-8xl text-green-900 leading-[0.95] tracking-tight max-w-4xl mx-auto">
            <AnimatedHeadline text="Find any Nigerian government policy." />
          </h1>
          <p className="font-sans text-base sm:text-lg text-ink-900/70 max-w-2xl mx-auto leading-relaxed">
            <span className="block overflow-hidden">
              <span className="subheadline-line block">
                Get to verified statutory regulatory documents in the fewest clicks.
              </span>
            </span>
            <span className="block overflow-hidden">
              <span className="subheadline-line block">
                Fully audited, searchable, and structured with plain-language summaries.
              </span>
            </span>
          </p>

          <div className="pt-4">
            <SearchBar
              value={heroQuery}
              onChange={setHeroQuery}
              onSearch={(term) => goToSearch(term)}
              variant="hero"
              autofocus={true}
            />
          </div>
        </div>
      </section>

      {/* Sector Directory Grid, Nigeria Map, and Co-Authoring sections — full-width and flush against each other */}
      <div>
        <section className="relative z-10 -mt-12 sm:-mt-16 px-8 sm:px-12 lg:px-20 xl:px-32">
          <div className="flex justify-end mb-4">
            <Link
              href="/database"
              className="flex items-center gap-1 text-xs font-mono font-bold text-green-900 hover:text-grass-600 transition-colors uppercase"
            >
              <span>Explore All Documents</span>
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        <SectorGrid
          sectors={sectorsWithCounts}
          onSelectSector={handleSectorCardClick}
        />

        <FeaturedDocuments
          policies={policies}
          onSelectPolicy={(id) => router.push(`/policy/${id}`)}
          bgClassName="bg-canvas-mint"
          cardTintClassName="bg-mint-600"
        />

        <NigeriaMap onSelectPolicyState={(query) => goToSearch(query)} />

        <AboutContributeScroller policyCount={policies.length} sectorCount={totalSectors} />
      </div>
    </div>
  );
}
