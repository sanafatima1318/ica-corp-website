'use client';

import React, { useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const EnterpriseGlobeScene = dynamic(
  () =>
    import('./three/EnterpriseGlobeScene').then(
      (mod) => mod.EnterpriseGlobeScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center" aria-hidden="true">
        <div className="h-[340px] w-[340px] rounded-full border border-hairline bg-alabaster" />
      </div>
    ),
  }
);

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const footnoteRef = useRef<HTMLDivElement>(null);
  const scrollPromptRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mqReduced.matches) {
      scrollProgressRef.current = 1;
      return;
    }

    const ctx = gsap.context(() => {
      if (headlineRef.current) {
        gsap.set(headlineRef.current, { opacity: 0, y: 24 });
      }
      if (footnoteRef.current) {
        gsap.set(footnoteRef.current, { opacity: 0, y: 16 });
      }

      ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.65,
        onUpdate: (self) => {
          const p = self.progress;
          scrollProgressRef.current = p;

          const reveal = gsap.utils.clamp(0, 1, (p - 0.14) / 0.68);
          const subReveal = gsap.utils.clamp(0, 1, (p - 0.28) / 0.62);

          if (headlineRef.current) {
            gsap.to(headlineRef.current, {
              opacity: reveal,
              y: (1 - reveal) * 24,
              duration: 0.1,
              overwrite: true,
              ease: 'none',
            });
          }

          if (footnoteRef.current) {
            gsap.to(footnoteRef.current, {
              opacity: subReveal,
              y: (1 - subReveal) * 16,
              duration: 0.1,
              overwrite: true,
              ease: 'none',
            });
          }

          if (scrollPromptRef.current) {
            const promptOpacity = gsap.utils.clamp(0, 1, 1 - p * 4.5);
            gsap.set(scrollPromptRef.current, { opacity: promptOpacity });
          }
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  const handleScrollDown = () => {
    if (!wrapperRef.current) return;
    const targetScroll =
      wrapperRef.current.offsetTop +
      wrapperRef.current.offsetHeight -
      window.innerHeight;
    window.scrollTo({ top: targetScroll, behavior: 'smooth' });
  };

  return (
    <section
      ref={wrapperRef}
      aria-label="ICA Corp Introduction"
      className="relative h-[160vh] bg-paper"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-paper pt-20">
        {/* Centered-to-right 3D Earth Globe on pure white canvas */}
        <div className="absolute inset-0 z-0">
          <EnterpriseGlobeScene scrollProgressRef={scrollProgressRef} />
        </div>

        {/* Pure Swiss Architectural Typography — no boxes, no pills, no buttons */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl flex-col justify-between px-6 lg:px-12 py-12 lg:py-16 pointer-events-none">
          <div />

          {/* Main Left Editorial Title */}
          <div ref={headlineRef} className="max-w-xl">
            <h1 className="font-display text-[2.75rem] sm:text-[4rem] lg:text-[4.85rem] font-light tracking-[-0.035em] leading-[1.02] text-midnight">
              Technology.
              <span className="block text-deep-teal/90 mt-1">
                In its right place.
              </span>
            </h1>
          </div>

          {/* Spatial Lower-Left Margin Statement separated from headline */}
          <div
            ref={footnoteRef}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-hairline/80 pt-6 max-w-2xl"
          >
            <p className="text-[15px] leading-[1.65] text-ink-secondary font-light max-w-md">
              Engineering connected enterprise systems that work better, scale
              smarter, and move business forward.
            </p>
            <a
              href="#services"
              className="pointer-events-auto text-[11px] font-display uppercase tracking-[0.22em] text-slate-muted hover:text-midnight transition-colors shrink-0"
            >
              01 / Services ↓
            </a>
          </div>
        </div>

        {/* Unadorned initial scroll prompt */}
        <div
          ref={scrollPromptRef}
          className="absolute bottom-8 inset-x-0 z-20 flex justify-center pointer-events-auto"
        >
          <button
            type="button"
            onClick={handleScrollDown}
            className="text-[11px] font-display uppercase tracking-[0.28em] text-slate-muted hover:text-midnight transition-colors"
          >
            Scroll
          </button>
        </div>
      </div>
    </section>
  );
}
