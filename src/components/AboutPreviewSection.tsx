'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '@/data/cms';

gsap.registerPlugin(ScrollTrigger);

export function AboutPreviewSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mqReduced.matches) return;

    const ctx = gsap.context(() => {
      if (imageWrapRef.current) {
        gsap.fromTo(
          imageWrapRef.current,
          { yPercent: -6 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-28 lg:py-36 border-t border-hairline bg-alabaster overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Architectural Photography with Midnight Navy Caption Anchor */}
          <div className="lg:col-span-6 relative">
            <div className="relative aspect-[4/3] overflow-hidden border border-hairline bg-paper">
              <div ref={imageWrapRef} className="absolute -inset-6">
                <Image
                  src="/assets/architecture.jpg"
                  alt="Minimalist architectural facade representing structural clarity"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="relative sm:absolute sm:-bottom-5 sm:right-6 bg-midnight text-off-white border border-dark-border px-5 py-3.5 flex items-center justify-between gap-6">
              <div>
                <p className="text-[10px] font-display uppercase tracking-[0.22em] text-teal">
                  Structural Clarity
                </p>
                <p className="text-xs text-silver mt-0.5">
                  Dependable systems engineered for longevity
                </p>
              </div>
              <span className="h-2 w-2 rounded-full bg-teal shrink-0" />
            </div>
          </div>

          {/* Right White + Midnight Navy Editorial Composition */}
          <div className="lg:col-span-6 space-y-7 pt-4 sm:pt-0">
            <div className="space-y-4">
              <p className="text-[11px] font-display uppercase tracking-[0.26em] text-deep-teal">
                05 — About ICA Corp
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-light tracking-tight leading-[1.08] text-midnight">
                Systems.{' '}
                <span className="font-serif italic text-deep-teal">
                  Simplified.
                </span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-ink-secondary font-light">
                {ABOUT_CONTENT.overview}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-hairline bg-paper p-5 space-y-2">
                <p className="text-[10px] font-display uppercase tracking-[0.2em] text-deep-teal">
                  Proposed Mission
                </p>
                <p className="text-xs leading-relaxed text-ink-secondary font-light">
                  {ABOUT_CONTENT.mission.statement}
                </p>
              </div>

              <div className="border border-dark-border bg-midnight text-off-white p-5 space-y-2">
                <p className="text-[10px] font-display uppercase tracking-[0.2em] text-teal">
                  Proposed Vision
                </p>
                <p className="text-xs leading-relaxed text-silver/90 font-light">
                  {ABOUT_CONTENT.vision.statement}
                </p>
              </div>
            </div>

            {/* Subtle Core Values Strip */}
            <div className="flex flex-wrap gap-2 pt-1">
              {ABOUT_CONTENT.coreValues.map((val, idx) => (
                <span
                  key={val.title}
                  className="border border-hairline bg-paper px-3 py-1.5 text-[11px] text-midnight/85"
                >
                  <span className="text-deep-teal mr-1.5 font-display">0{idx + 1}</span>
                  {val.title}
                </span>
              ))}
            </div>

            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2.5 border-b border-midnight pb-1.5 text-sm font-medium text-midnight hover:border-teal hover:text-deep-teal transition-colors"
              >
                <span>Explore organization &amp; philosophy</span>
                <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
