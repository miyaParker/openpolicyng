'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const PETAL_COUNT = 8;

export default function DaisyCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<SVGGElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setEnabled(canHover);
  }, []);

  useEffect(() => {
    if (!enabled || !cursorRef.current) return;

    const el = cursorRef.current;
    // Jump to the pointer's current position immediately (no easing) so the cursor
    // doesn't glide in from the top-left corner the first time it appears.
    gsap.set(el, { x: -100, y: -100 });
    const moveX = gsap.quickTo(el, 'x', { duration: 0.15, ease: 'power3.out' });
    const moveY = gsap.quickTo(el, 'y', { duration: 0.15, ease: 'power3.out' });

    let hasShown = false;
    const handleMove = (e: MouseEvent) => {
      if (!hasShown) {
        hasShown = true;
        gsap.set(el, { x: e.clientX, y: e.clientY, opacity: 1 });
        return;
      }
      moveX(e.clientX);
      moveY(e.clientY);
    };
    const handleLeave = () => gsap.to(el, { opacity: 0, duration: 0.2 });
    const handleEnter = () => {
      if (hasShown) gsap.to(el, { opacity: 1, duration: 0.2 });
    };
    const handleDown = () => gsap.to(el, { scale: 0.8, duration: 0.15, ease: 'power2.out' });
    const handleUp = () => gsap.to(el, { scale: 1, duration: 0.3, ease: 'back.out(2)' });

    window.addEventListener('mousemove', handleMove);
    document.addEventListener('mouseleave', handleLeave);
    document.addEventListener('mouseenter', handleEnter);
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);

    const spin = gsap.to(petalsRef.current, {
      rotation: 360,
      duration: 16,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    });

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
      document.removeEventListener('mouseenter', handleEnter);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      spin.kill();
    };
  }, [enabled]);

  const petals = Array.from({ length: PETAL_COUNT });

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none opacity-0"
      style={{ transform: 'translate(-50%, -50%)', willChange: 'transform' }}
    >
      <svg width="34" height="34" viewBox="0 0 34 34" className="-translate-x-1/2 -translate-y-1/2">
        <g ref={petalsRef}>
          {petals.map((_, i) => (
            <ellipse
              key={i}
              cx="17"
              cy="6.5"
              rx="4.5"
              ry="7"
              fill="#ffffff"
              stroke="#16281f"
              strokeWidth="1"
              transform={`rotate(${(360 / PETAL_COUNT) * i} 17 17)`}
            />
          ))}
        </g>
        <circle cx="17" cy="17" r="5.5" fill="#f4c430" stroke="#16281f" strokeWidth="1" />
      </svg>
    </div>
  );
}
