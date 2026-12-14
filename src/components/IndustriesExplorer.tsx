'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, SERVICES } from '@/data/cms';
import { IndustryDomainVisual } from './visuals/IndustryDomainVisual';

export function IndustriesExplorer() {
  const [activeId, setActiveId] = useState(INDUSTRIES[0].id);
  const activeIndustry =
    INDUSTRIES.find((ind) => ind.id === activeId) ?? INDUSTRIES[0];

  const linkedServices = SERVICES.filter((s) =>
    activeIndustry.relatedServiceSlugs.includes(s.slug)
  );

  return (
    <section
      id="industries"
      className="relative py-28 lg:py-36 border-t border-dark-border bg-midnight text-off-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="text-[11px] font-display uppercase tracking-[0.26em] text-muted-dark">
              03 — Industry Context
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-light tracking-tight text-off-white">
              Technology{' '}
              <span className="font-serif italic text-teal">in motion.</span>
            </h2>
          </div>

          <Link
            href="/industries"
            className="group inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.2em] text-silver hover:text-teal transition-colors"
          >
            <span>All Six Sectors</span>
            <ArrowRight className="h-3.5 w-3.5 text-teal transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Minimal Large Typographic Industry Selector */}
        <div
          role="tablist"
          aria-label="Industry Sectors"
          className="flex flex-wrap gap-x-8 gap-y-4 border-y border-dark-border py-6"
        >
          {INDUSTRIES.map((industry) => {
            const selected = industry.id === activeId;
            return (
              <button
                key={industry.id}
                role="tab"
                type="button"
                aria-selected={selected}
                onClick={() => setActiveId(industry.id)}
                className={`text-left font-display text-lg sm:text-2xl tracking-tight transition-all duration-200 pb-1 border-b ${
                  selected
                    ? 'text-off-white font-normal border-teal'
                    : 'text-muted-dark/70 font-light border-transparent hover:text-off-white'
                }`}
              >
                {industry.name}
              </button>
            );
          })}
        </div>

        {/* Editorial Reveal on Dark Elevated Surface (#141A24) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndustry.id}
            role="tabpanel"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
          >
            <div className="lg:col-span-5 border border-dark-border bg-elevated p-5 space-y-4">
              <div className="flex items-center justify-between text-[10px] font-display uppercase tracking-[0.2em] text-muted-dark">
                <span>{activeIndustry.code}</span>
                <span className="text-teal">{activeIndustry.name}</span>
              </div>
              <IndustryDomainVisual sectorId={activeIndustry.id} theme="dark" />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h3 className="font-display text-2xl sm:text-3xl font-light text-off-white leading-snug">
                {activeIndustry.editorialStatement}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-silver/85 font-light max-w-2xl">
                {activeIndustry.overview}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-dark-border">
                <div className="space-y-2">
                  <p className="text-[10px] font-display uppercase tracking-[0.2em] text-muted-dark">
                    Sector Challenges
                  </p>
                  <ul className="space-y-1.5">
                    {activeIndustry.challenges.map((c) => (
                      <li key={c} className="text-xs sm:text-sm text-silver/85 font-light">
                        — {c}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <p className="text-[10px] font-display uppercase tracking-[0.2em] text-muted-dark">
                    Relevant Capabilities
                  </p>
                  <ul className="space-y-1.5">
                    {activeIndustry.icaCapabilities.map((cap) => (
                      <li key={cap} className="text-xs sm:text-sm text-silver/85 font-light">
                        — {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-3">
                  {linkedServices.map((srv) => (
                    <Link
                      key={srv.slug}
                      href={`/services/${srv.slug}`}
                      className="text-xs font-medium text-off-white border-b border-deep-teal pb-0.5 hover:border-teal hover:text-teal transition-colors"
                    >
                      {srv.title} →
                    </Link>
                  ))}
                </div>
                <span className="text-[11px] text-muted-dark">
                  Capability alignment only — no unverified compliance claims
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
