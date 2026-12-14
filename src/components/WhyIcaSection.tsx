'use client';

import React, { useState } from 'react';
import { WHY_ICA_PILLARS } from '@/data/cms';

const ARCHITECTURE_TIERS = [
  {
    code: 'L4',
    name: 'Experience & Intelligence',
    sub: 'Portals · CRM · Applied AI',
    linkedPillars: ['cross-platform', 'adaptable'],
  },
  {
    code: 'L3',
    name: 'Integration & Middleware',
    sub: 'API Governance · Legacy Interoperability',
    linkedPillars: ['integration-focused', 'enterprise-engineering'],
  },
  {
    code: 'L2',
    name: 'Cloud & Delivery Automation',
    sub: 'Cloud-Native · CI/CD · Observability',
    linkedPillars: ['collaborative', 'adaptable'],
  },
  {
    code: 'L1',
    name: 'Security-Conscious Core',
    sub: 'IAM · Configuration Hardening · SDLC',
    linkedPillars: ['security-conscious', 'enterprise-engineering'],
  },
];

export function WhyIcaSection() {
  const [activePillarId, setActivePillarId] = useState(WHY_ICA_PILLARS[0].id);

  return (
    <section className="relative py-28 lg:py-36 border-t border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Sticky Swiss Statement + Interactive Layered System Stack */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] font-display uppercase tracking-[0.26em] text-deep-teal">
                04 — Engineering Principles
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-light tracking-tight leading-[1.08] text-midnight">
                Less complexity.
                <br />
                <span className="font-serif italic text-deep-teal">
                  More clarity.
                </span>
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-ink-secondary font-light max-w-sm">
                Systems built around the way enterprises actually
                work—prioritizing maintainability, clear boundaries, and steady
                execution.
              </p>
            </div>

            {/* Tactile Architectural Stack that responds to hovered principle */}
            <div className="border border-hairline bg-alabaster p-5 space-y-2.5">
              <div className="flex items-center justify-between text-[10px] font-display uppercase tracking-[0.2em] text-slate-muted pb-2">
                <span>ARCHITECTURAL ALIGNMENT</span>
                <span className="text-deep-teal">4-TIER MODEL</span>
              </div>

              {ARCHITECTURE_TIERS.map((tier) => {
                const isHighlighted = tier.linkedPillars.includes(activePillarId);
                return (
                  <div
                    key={tier.code}
                    className={`border px-4 py-3 flex items-center justify-between gap-4 transition-all duration-300 ${
                      isHighlighted
                        ? 'bg-midnight border-deep-teal text-off-white translate-x-1'
                        : 'bg-paper border-hairline text-midnight'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-display font-medium tracking-wide">
                        {tier.name}
                      </p>
                      <p
                        className={`text-[11px] mt-0.5 ${
                          isHighlighted ? 'text-silver/80' : 'text-slate-muted'
                        }`}
                      >
                        {tier.sub}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-display tracking-widest ${
                        isHighlighted ? 'text-teal' : 'text-slate-muted'
                      }`}
                    >
                      {tier.code}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Interactive Architectural Ledger */}
          <div className="lg:col-span-7 divide-y divide-hairline border-y border-hairline">
            {WHY_ICA_PILLARS.map((pillar) => {
              const active = pillar.id === activePillarId;
              return (
                <article
                  key={pillar.id}
                  onMouseEnter={() => setActivePillarId(pillar.id)}
                  onClick={() => setActivePillarId(pillar.id)}
                  className={`py-7 px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline transition-colors cursor-default border-l-2 ${
                    active
                      ? 'bg-alabaster border-l-deep-teal'
                      : 'bg-paper border-l-transparent hover:bg-alabaster/50'
                  }`}
                >
                  <div className="sm:col-span-2">
                    <span
                      className={`font-display text-xs tracking-[0.2em] ${
                        active ? 'text-deep-teal font-medium' : 'text-slate-muted'
                      }`}
                    >
                      {pillar.number}
                    </span>
                  </div>
                  <div className="sm:col-span-10 space-y-2">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-normal text-midnight">
                        {pillar.title}
                      </h3>
                      <span
                        className={`text-[10px] font-display uppercase tracking-[0.18em] px-2.5 py-0.5 ${
                          active
                            ? 'bg-midnight text-teal'
                            : 'bg-alabaster text-slate-muted'
                        }`}
                      >
                        {pillar.engineeringFocus}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-secondary font-light max-w-xl">
                      {pillar.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
