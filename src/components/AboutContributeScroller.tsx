'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ShieldCheck, Languages, UploadCloud } from 'lucide-react';
import PillButton from './ui/PillButton';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const REVEALED_COLOR = '#16281f';
const MUTED_COLOR = '#9fb0a8';

const CARDS = [
  {
    icon: ShieldCheck,
    title: 'Verify',
    tint: 'bg-mint-600',
    iconWrap: 'bg-white text-grass-600',
    titleClass: 'text-green-900',
    bodyClass: 'text-green-900/70',
    body: 'Audit reference codes and cross-check gazette details against official sources. A single verified citation strengthens the whole registry.',
  },
  {
    icon: Languages,
    title: 'Translate',
    tint: 'bg-mint-600',
    iconWrap: 'bg-white text-grass-600',
    titleClass: 'text-green-900',
    bodyClass: 'text-green-900/70',
    body: 'Help make the law legible. Translate statutes into Hausa, Yoruba, Igbo, and Pidgin so more citizens can read their rights in their own language.',
  },
  {
    icon: UploadCloud,
    title: 'Submit',
    tint: 'bg-mint-600',
    iconWrap: 'bg-white text-grass-600',
    titleClass: 'text-green-900',
    bodyClass: 'text-green-900/70',
    body: 'Locate and upload missing gazettes and state-level statutes. Every submission you index closes a gap in the public record.',
  },
];

interface AboutContributeScrollerProps {
  policyCount: number;
  sectorCount: number;
}

// Wraps each character in its own masked span (grouped by word, so words still wrap
// as a whole) so gsap can stagger-animate them individually, rising out of a clipped box.
function AnimatedTitle({ text }: { text: string }) {
  const words = text.split(' ');
  return (
    <>
      {words.map((word, wi) => (
        <React.Fragment key={wi}>
          <span className="inline-block whitespace-nowrap">
            {word.split('').map((char, ci) => (
              <span key={ci} className="inline-block overflow-hidden align-top">
                <span className="about-title-char inline-block">{char}</span>
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </>
  );
}

export default function AboutContributeScroller({ policyCount, sectorCount }: AboutContributeScrollerProps) {
  const wrapperRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  const introRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const buttonsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // About's title/description entrance plays as the combined section approaches,
      // before the pin below ever engages.
      const chars = titleRef.current?.querySelectorAll('.about-title-char');
      const introTl = gsap.timeline({
        scrollTrigger: { trigger: wrapperRef.current, start: 'top 80%' },
      });
      if (chars && chars.length) {
        introTl.from(chars, {
          yPercent: 120,
          opacity: 0,
          duration: 0.7,
          stagger: 0.015,
          ease: 'back.out(1.2)',
        });
      }
      if (descRef.current) {
        introTl.from(
          descRef.current,
          { yPercent: 100, opacity: 0, duration: 0.6, ease: 'power2.out' },
          '-=0.4'
        );
      }

      if (headingRef.current) {
        headingRef.current.style.backgroundImage = `linear-gradient(to right, ${MUTED_COLOR} 0%, ${MUTED_COLOR} 100%)`;
      }

      // One continuous pinned horizontal scroll: About and Contribute sit side by side in
      // a 200vw track. Scrolling down pans the track from About to Contribute, and
      // Contribute's own reveal (headline color, cards, buttons) rides the same scrubbed
      // timeline so it settles right as it arrives, instead of fighting the pin.
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapperRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: 1,
          pin: true,
        },
      });

      if (trackRef.current) {
        tl.to(trackRef.current, { xPercent: -50, ease: 'none', duration: 1 }, 0);
      }

      if (introRef.current) {
        tl.from(introRef.current, { y: 36, ease: 'power1.out', duration: 0.2 }, 0.6);
      }

      if (headingRef.current) {
        const el = headingRef.current;
        const state = { progress: 0 };
        const paint = () => {
          const pct = Math.round(state.progress * 100);
          el.style.backgroundImage = `linear-gradient(to right, ${REVEALED_COLOR} 0%, ${REVEALED_COLOR} ${pct}%, ${MUTED_COLOR} ${pct}%, ${MUTED_COLOR} 100%)`;
        };
        tl.to(state, { progress: 1, ease: 'none', duration: 0.25, onUpdate: paint }, 0.65);
      }

      if (cardsRef.current) {
        tl.from(cardsRef.current.children, { y: 40, ease: 'power1.out', duration: 0.2 }, 0.7);
      }

      if (buttonsRef.current) {
        tl.from(buttonsRef.current, { y: 20, ease: 'power1.out', duration: 0.15 }, 0.85);
      }
    }, wrapperRef);

    // Other async layout work on the page (e.g. the Nigeria map's marker positions,
    // which are computed from real path geometry after mount) can shift section
    // offsets after ScrollTrigger's first measurement. Refresh once things settle.
    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    window.addEventListener('load', () => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
      window.clearTimeout(refreshId);
    };
  }, []);

  const stats = [
    { value: `${policyCount}+`, label: 'Verified policies indexed' },
    { value: `${sectorCount}`, label: 'Sectors covered' },
    { value: '36 + FCT', label: 'States mapped' },
    { value: '100%', label: 'Free & public access' },
  ];

  return (
    <section ref={wrapperRef} className="relative z-20 w-full h-screen overflow-hidden">
      <div ref={trackRef} className="flex w-[200vw] h-full">
        {/* Panel 1: About */}
        <div className="w-screen h-full shrink-0 flex flex-col justify-center bg-canvas-mint">
          <div className="px-8 sm:px-12 lg:px-20 xl:px-32 py-16 space-y-12">
            <div className="max-w-5xl space-y-5">
              <span className="block font-sans text-xs font-bold text-green-700 uppercase tracking-widest">
                About The Project
              </span>
              <h2
                ref={titleRef}
                className="font-headline text-6xl sm:text-7xl lg:text-8xl text-green-900 leading-[0.95] uppercase tracking-tight"
              >
                <AnimatedTitle text="Putting government policy back in the hands of every Nigerian" />
              </h2>
              <div className="overflow-hidden">
                <p
                  ref={descRef}
                  className="font-sans text-base sm:text-lg text-ink-900/70 leading-relaxed max-w-2xl"
                >
                  OpenPolicy NG exists to close the distance between government paperwork and the citizens it affects.
                  We verify and plain-language every gazette, statute, and policy document from federal and state
                  agencies — so a trader in Onitsha, a student in Kano, and a policymaker in Abuja can all read the
                  same law and understand exactly what it means for them. No legalese, no gatekeeping, no guessing
                  whether a document is authentic.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-green-900/15 border-t border-b border-green-900/15">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-2 px-6 py-8 first:pl-0">
                  <div className="font-headline text-6xl sm:text-7xl text-green-900 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="font-mono text-[11px] font-bold uppercase tracking-wide text-green-900/60">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Panel 2: Contribute */}
        <div className="w-screen h-full shrink-0 relative flex flex-col bg-canvas-mint border-l border-green-900/15">
          <div className="absolute top-0 right-0 w-72 h-72 bg-white/30 rounded-full blur-3xl pointer-events-none" />

          <div className="px-8 sm:px-12 lg:px-20 xl:px-32 py-16 space-y-12 relative z-10 flex-1 flex flex-col justify-center">
            <div ref={introRef} className="max-w-3xl mx-auto text-center space-y-4">
              <h2
                ref={headingRef}
                className="font-headline uppercase text-6xl sm:text-7xl lg:text-8xl leading-[0.95] tracking-tight bg-clip-text text-transparent"
              >
                Be part of the archive
              </h2>

              <p className="font-sans text-sm sm:text-base text-ink-900/80 leading-relaxed max-w-xl mx-auto">
                Every verified fact counts. Together, we can build the most accurate, accessible record of Nigerian government policy — for every citizen, in every language.
              </p>
            </div>

            <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div key={card.title} className={`${card.tint} rounded-2xl p-7 space-y-5 flex flex-col`}>
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${card.iconWrap}`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="space-y-2">
                      <h3 className={`font-display font-bold text-2xl ${card.titleClass}`}>{card.title}</h3>
                      <p className={`font-sans text-sm leading-relaxed ${card.bodyClass}`}>{card.body}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div ref={buttonsRef} className="flex flex-wrap justify-center gap-4">
              <PillButton href="/contribute#contribute-form-anchor" variant="dark" icon={false}>
                Submit Missing Gazette
              </PillButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
