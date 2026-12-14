'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/cms';
import { ServiceDomainVisual } from './visuals/ServiceDomainVisual';

export function ServicesShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = SERVICES[activeIndex];

  return (
    <section
      id="services"
      className="relative py-28 lg:py-36 border-t border-dark-border bg-midnight text-off-white"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-dark-border pb-8">
          <div className="space-y-3">
            <p className="text-[11px] font-display uppercase tracking-[0.26em] text-muted-dark">
              01 — Enterprise Services
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-light tracking-tight text-off-white">
              Everything,{' '}
              <span className="font-serif italic text-teal">connected.</span>
            </h2>
          </div>

          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.2em] text-silver hover:text-teal transition-colors"
          >
            <span>All Six Domains</span>
            <ArrowRight className="h-3.5 w-3.5 text-teal transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Minimal Interactive Vertical Service Index */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Vertical Numbered Index */}
          <div
            role="tablist"
            aria-label="Service Domains"
            className="lg:col-span-5 divide-y divide-dark-border border-b border-dark-border"
          >
            {SERVICES.map((service, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={service.slug}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="group w-full py-5 text-left flex items-baseline justify-between gap-6 transition-colors"
                >
                  <div className="flex items-baseline gap-5">
                    <span
                      className={`text-xs font-display tracking-[0.2em] transition-colors ${
                        selected ? 'text-teal font-medium' : 'text-muted-dark/65'
                      }`}
                    >
                      {service.index}
                    </span>
                    <span
                      className={`font-display text-xl sm:text-2xl tracking-tight transition-all duration-300 ${
                        selected
                          ? 'text-off-white font-normal translate-x-1.5'
                          : 'text-silver/55 font-light group-hover:text-off-white'
                      }`}
                    >
                      {service.title}
                    </span>
                  </div>
                  <span
                    aria-hidden="true"
                    className={`h-px transition-all duration-300 ${
                      selected ? 'w-8 bg-teal' : 'w-0 bg-dark-border group-hover:w-4'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Dark Elevated Surface Stage (#141A24) with Deep Teal (#123D40) accents */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.slug}
                role="tabpanel"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-8"
              >
                <div className="border border-dark-border bg-elevated p-5 sm:p-8">
                  <ServiceDomainVisual
                    type={activeService.visualType}
                    active
                    size="stage"
                    theme="dark"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
                  <div className="sm:col-span-7 space-y-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-light text-off-white">
                      {activeService.editorialHeadline}{' '}
                      <span className="font-serif italic text-teal">
                        {activeService.editorialAccent}
                      </span>
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-silver/85 font-light">
                      {activeService.tagline}
                    </p>
                  </div>

                  <div className="sm:col-span-5 sm:text-right pt-1 space-y-4">
                    <div className="flex flex-wrap sm:justify-end gap-1.5">
                      {activeService.relevantTechnologies.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="border border-deep-teal bg-deep-teal/45 px-2.5 py-1 text-[11px] text-silver"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div>
                      <Link
                        href={`/services/${activeService.slug}`}
                        className="group inline-flex items-center gap-2.5 border-b border-silver/40 pb-1.5 text-sm font-medium text-off-white hover:border-teal hover:text-teal transition-colors"
                      >
                        <span>{activeService.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
