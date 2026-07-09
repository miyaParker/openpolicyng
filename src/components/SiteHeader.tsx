'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function SiteHeader() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const lastScrollY = useRef(0);

  // Glassmorphism kicks in once the user has scrolled past the hero — or almost
  // immediately on routes without one, since those pages don't reserve a transparent
  // "safe zone" at the top the way the homepage's hero does — so the transparent nav
  // never fights for contrast against whatever section is currently scrolling underneath.
  useEffect(() => {
    const getThreshold = () => {
      const hero = document.getElementById('hero');
      return hero ? hero.offsetHeight : 10;
    };
    const handleScroll = () => setIsScrolledPastHero(window.scrollY > getThreshold() - 80);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Hide the nav while scrolling down, reveal it again as soon as the user scrolls up
  // (or is near the very top, so it doesn't hide before the user has gone anywhere).
  useEffect(() => {
    lastScrollY.current = window.scrollY;
    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingDown = currentY > lastScrollY.current;
      setIsHidden(scrollingDown && currentY > 120);
      lastScrollY.current = currentY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`);

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`font-sans text-xs font-bold uppercase tracking-wide transition-colors outline-none ${
        isActive(href) ? 'text-green-900 underline underline-offset-4 decoration-2 decoration-grass-500' : 'text-ink-900/70 hover:text-green-900'
      }`}
    >
      {label}
    </Link>
  );

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isHidden && !isMobileMenuOpen ? '-translate-y-full' : 'translate-y-0'
        } ${
          isScrolledPastHero
            ? 'bg-white/50 backdrop-blur-xl border-b border-white/40 shadow-sm shadow-ink-900/5'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="px-8 sm:px-12 lg:px-20 xl:px-32 h-20 flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 hover:opacity-80 transition-opacity outline-none">
            <div className="w-9 h-9 rounded-full bg-green-900 flex items-center justify-center">
              <span className="font-headline text-grass-100 text-base leading-none pt-0.5">N</span>
            </div>
            <span className="font-headline text-lg leading-none uppercase tracking-tight text-ink-900">
              OpenPolicy <span className="text-grass-600">NG</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navLink('/contribute', 'Contribute')}
            <span className="h-4 w-px bg-ink-900/15" />
            <Link
              href="/database"
              className="flex items-center gap-2 px-6 py-3 rounded-full font-sans text-xs font-bold uppercase bg-green-900 hover:bg-grass-600 text-white transition-colors"
            >
              <span>Browse Archive</span>
            </Link>
          </nav>

          {/* Mobile hamburger menu toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full border border-ink-900/15 text-ink-900 hover:border-green-900 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile full-screen navigation menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 top-20 bg-green-900 z-30 text-white p-6 flex flex-col justify-between md:hidden">
          <nav className="space-y-6 pt-4">
            <Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left text-2xl font-headline uppercase tracking-tight hover:text-grass-100 transition-colors">
              Homepage
            </Link>
            <Link href="/contribute" onClick={() => setIsMobileMenuOpen(false)} className="block w-full text-left text-2xl font-headline uppercase tracking-tight hover:text-grass-100 transition-colors">
              Contribute
            </Link>
            <div className="h-px bg-white/15 my-4" />
            <Link
              href="/database"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full bg-grass-500 hover:bg-grass-600 text-white py-3 px-4 font-sans text-xs font-bold uppercase rounded-full flex items-center justify-center gap-2"
            >
              <span>Browse Archive</span>
            </Link>
          </nav>

          <div className="border-t border-white/15 pt-6 text-center font-mono text-[10px] text-grass-100 opacity-70">
            <p>© 2026 Federal Archive Directory Project</p>
            <p className="mt-1">Federal Republic of Nigeria</p>
          </div>
        </div>
      )}
    </>
  );
}
