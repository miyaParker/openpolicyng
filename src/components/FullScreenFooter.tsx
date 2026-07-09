'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function FullScreenFooter() {
  const pathname = usePathname();
  const contentRef = useRef<HTMLDivElement>(null);
  const watermarkWrapRef = useRef<HTMLDivElement>(null);
  const watermarkTextRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!contentRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current!.children, {
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 90%',
        },
      });
    }, contentRef);
    return () => ctx.revert();
  }, []);

  // Scale the watermark text up so it spans edge to edge regardless of viewport width or
  // font metrics. Uses a uniform scale (not scaleX) so letters stay proportional instead
  // of stretching/squishing; capped so it can't grow tall enough on very wide viewports
  // to need more room than the footer has.
  useEffect(() => {
    const MAX_SCALE = 4;
    const fit = () => {
      const el = watermarkTextRef.current;
      const wrap = watermarkWrapRef.current;
      if (!el || !wrap) return;
      el.style.transform = 'scale(1)';
      const naturalWidth = el.scrollWidth;
      const containerWidth = wrap.clientWidth;
      if (naturalWidth > 0) {
        const scale = Math.min(containerWidth / naturalWidth, MAX_SCALE);
        el.style.transform = `scale(${scale})`;
      }
    };
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  const stateSearchHref = (stateName: string) => `/database?q=${encodeURIComponent(stateName)}`;

  return (
    <footer id="main-footer" className="bg-green-900 text-white pt-20 pb-80 md:pb-96 rounded-tr-[2.5rem] sm:rounded-tr-[6.5rem] relative z-20 overflow-hidden">
      {/* Decorative large watermarked background lettering, stretched edge to edge via
          scaleX (see effect above). Sits fully inside the footer's own bounds — no
          negative-offset overhang — so the tall glyphs never get clipped by the footer's
          overflow-hidden/rounded corner. */}
      <div ref={watermarkWrapRef} className="absolute bottom-8 md:bottom-10 right-0 left-0 text-center select-none pointer-events-none opacity-[0.05]">
        <h2
          ref={watermarkTextRef}
          className="inline-block font-headline text-6xl sm:text-7xl tracking-tighter uppercase whitespace-nowrap leading-none origin-bottom"
        >
          OPENPOLICY NG
        </h2>
      </div>

      {/* Background glowing gradients */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-grass-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-96 h-96 bg-grass-500/10 rounded-full blur-3xl pointer-events-none" />

      <div ref={contentRef} className="px-8 sm:px-12 lg:px-20 xl:px-32 relative z-10 space-y-16">

        {/* Upper Split Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-12 items-start">

          {/* Column 1: App Identity & Statement */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              {/* Logo Emblem */}
              <div className="w-10 h-10 rounded-full bg-grass-500 text-white flex items-center justify-center font-headline text-lg pt-0.5">
                OP
              </div>
              <div>
                <span className="block font-headline text-xl tracking-tight leading-none uppercase">
                  OPENPOLICY <span className="text-grass-100">NG</span>
                </span>
                <span className="block font-mono text-[9px] tracking-widest text-green-100 uppercase mt-1">
                  Nigeria's Democratic Gazette Archive
                </span>
              </div>
            </div>

            <p className="font-sans text-xs sm:text-sm text-green-100/70 leading-relaxed max-w-sm">
              The deterministic platform designed to resolve regulatory ambiguity, democratize public statutes, and link citizens to verified gazette summaries in three clicks or less.
            </p>
          </div>

          {/* Column 2: Structural Navigation Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-green-100/80">
              CORE DIRECTORIES
            </h4>

            <ul className="space-y-3 font-sans text-sm text-green-100/70">
              <li>
                <Link
                  href="/database"
                  className={`hover:text-white transition-colors text-left ${pathname === '/database' ? 'text-white font-bold' : ''}`}
                >
                  Verified Index
                </Link>
              </li>
              <li>
                <Link
                  href="/"
                  className={`hover:text-white transition-colors text-left ${pathname === '/' ? 'text-white font-bold' : ''}`}
                >
                  Sectors Grid
                </Link>
              </li>
              <li>
                <Link
                  href="/map"
                  className={`hover:text-white transition-colors text-left ${pathname === '/map' ? 'text-white font-bold' : ''}`}
                >
                  Adaptation Map
                </Link>
              </li>
              <li>
                <Link
                  href="/contribute"
                  className={`hover:text-white transition-colors text-left ${pathname === '/contribute' ? 'text-white font-bold' : ''}`}
                >
                  Co-Authoring
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className={`hover:text-white transition-colors text-left ${pathname === '/admin' ? 'text-white font-bold' : ''}`}
                >
                  Admin Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Prominent Subnational Hub Links */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-green-100/80">
              REGIONAL Adaptations
            </h4>

            <ul className="space-y-3 font-mono text-xs text-green-100/60">
              <li>
                <Link href={stateSearchHref('Lagos State')} className="hover:text-white transition-colors text-left">
                  Lagos smart laws (LASG)
                </Link>
              </li>
              <li>
                <Link href={stateSearchHref('Abuja (FCT)')} className="hover:text-white transition-colors text-left">
                  FCT land acts (AGIS)
                </Link>
              </li>
              <li>
                <Link href={stateSearchHref('Kano State')} className="hover:text-white transition-colors text-left">
                  Kano mechanized farm
                </Link>
              </li>
              <li>
                <Link href={stateSearchHref('Rivers State')} className="hover:text-white transition-colors text-left">
                  Rivers eco-sanitation
                </Link>
              </li>
              <li>
                <Link href={stateSearchHref('Enugu State')} className="hover:text-white transition-colors text-left">
                  Enugu tech SME grants
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources & Public Guidelines */}
          <div className="lg:col-span-2 space-y-5">
            <h4 className="font-display font-bold text-xs uppercase tracking-widest text-green-100/80">
              RESOURCES & LAWS
            </h4>

            <ul className="space-y-3 font-mono text-xs text-green-100/60">
              <li>
                <Link href="/contribute" className="hover:text-white transition-colors text-left">
                  Gazette Submission Form
                </Link>
              </li>
              <li>
                <span className="text-green-100/40 select-none block text-left">
                  Civic Authoring Rules
                </span>
              </li>
              <li>
                <span className="text-green-100/40 select-none block text-left">
                  NITDA Portal Sync
                </span>
              </li>
              <li>
                <span className="text-green-100/40 select-none block text-left">
                  National Portability Draft
                </span>
              </li>
              <li>
                <span className="text-green-100/40 select-none block text-left">
                  Open Data Standards
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower copyright bar */}
        <div className="border-t border-white/10 pt-8 text-xs font-mono text-green-100/50">
          &copy; {new Date().getFullYear()} OpenPolicy Nigeria. Built as a civic public registry.
        </div>

      </div>
    </footer>
  );
}
