'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { TECHNOLOGIES } from '@/data/cms';

const NODE_POSITIONS: Record<string, { x: number; y: number }> = {
  mulesoft: { x: 185, y: 92 },
  'java-spring-boot': { x: 500, y: 68 },
  'oracle-apex': { x: 815, y: 96 },
  salesforce: { x: 220, y: 282 },
  'google-cloud': { x: 525, y: 296 },
  'cloud-devops': { x: 825, y: 268 },
};

const ECOSYSTEM_LINKS: Array<[string, string]> = [
  ['mulesoft', 'java-spring-boot'],
  ['java-spring-boot', 'oracle-apex'],
  ['mulesoft', 'salesforce'],
  ['salesforce', 'google-cloud'],
  ['java-spring-boot', 'google-cloud'],
  ['oracle-apex', 'cloud-devops'],
  ['google-cloud', 'cloud-devops'],
  ['mulesoft', 'google-cloud'],
];

export function TechnologyEcosystem() {
  const [selectedId, setSelectedId] = useState(TECHNOLOGIES[0].id);
  const selectedTech =
    TECHNOLOGIES.find((t) => t.id === selectedId) ?? TECHNOLOGIES[0];
  const selectedPos = NODE_POSITIONS[selectedId];

  return (
    <section
      id="technologies"
      className="relative py-28 lg:py-36 border-t border-hairline bg-paper"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-[11px] font-display uppercase tracking-[0.26em] text-deep-teal">
              02 — Technology Ecosystem
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.9rem] font-light tracking-tight text-midnight">
              Built to work{' '}
              <span className="font-serif italic text-deep-teal">together.</span>
            </h2>
          </div>
          <div className="lg:col-span-5 lg:text-right space-y-2">
            <p className="text-sm text-slate-muted font-light">
              Inspect how enterprise platforms connect into one coherent
              operating fabric.
            </p>
            <Link
              href="/technologies"
              className="group inline-flex items-center gap-2 text-xs font-display uppercase tracking-[0.2em] text-midnight hover:text-deep-teal"
            >
              <span>Full Technology Portfolio</span>
              <ArrowRight className="h-3.5 w-3.5 text-teal transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Desktop Spatial Constellation with Midnight Navy Focal Nodes */}
        <div className="hidden lg:block relative border border-hairline bg-alabaster/70 bg-studio-grid h-[380px] overflow-hidden">
          {/* Top Technical Annotation Bar */}
          <div className="relative z-10 flex items-center justify-between px-6 py-3 border-b border-hairline bg-paper/80 text-[10px] font-display uppercase tracking-[0.22em] text-slate-muted">
            <span>PLATFORM CONSTELLATION // 06 CORE STACKS</span>
            <span className="text-deep-teal">
              ACTIVE: {selectedTech.name.toUpperCase()}
            </span>
          </div>

          <svg
            viewBox="0 0 1000 380"
            className="absolute inset-0 w-full h-full pointer-events-none"
            fill="none"
            aria-hidden="true"
          >
            {/* Central Midnight-Teal Orbit Ring */}
            <circle
              cx="500"
              cy="192"
              r="118"
              stroke="#DCE2E2"
              strokeDasharray="3 5"
            />
            <circle
              cx="500"
              cy="192"
              r="34"
              fill="#FFFFFF"
              stroke="#123D40"
              strokeOpacity="0.3"
            />
            <text
              x="474"
              y="196"
              fill="#123D40"
              fontSize="8.5"
              letterSpacing="2"
            >
              ICA CORE
            </text>

            {/* Connecting Mesh Lines */}
            {ECOSYSTEM_LINKS.map(([a, b]) => {
              const p1 = NODE_POSITIONS[a];
              const p2 = NODE_POSITIONS[b];
              const isConnected = a === selectedId || b === selectedId;
              return (
                <line
                  key={`${a}-${b}`}
                  x1={p1.x}
                  y1={p1.y}
                  x2={p2.x}
                  y2={p2.y}
                  stroke={isConnected ? '#38BFB2' : '#D5DCDC'}
                  strokeWidth={isConnected ? 1.8 : 1}
                  strokeDasharray={isConnected ? undefined : '4 4'}
                />
              );
            })}

            {/* Active Beam from Selected Node to Center */}
            {selectedPos && (
              <line
                x1={selectedPos.x}
                y1={selectedPos.y}
                x2="500"
                y2="192"
                stroke="#123D40"
                strokeWidth="1.4"
                strokeDasharray="3 3"
              />
            )}
          </svg>

          {TECHNOLOGIES.map((tech) => {
            const pos = NODE_POSITIONS[tech.id];
            const active = tech.id === selectedId;
            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => setSelectedId(tech.id)}
                onMouseEnter={() => setSelectedId(tech.id)}
                aria-pressed={active}
                style={{
                  left: `${(pos.x / 1000) * 100}%`,
                  top: `${(pos.y / 380) * 100}%`,
                }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 text-center focus-visible:outline-none z-10"
              >
                <div className="flex flex-col items-center gap-2">
                  <span
                    className={`h-3 w-3 rounded-full border transition-all duration-300 ${
                      active
                        ? 'bg-teal border-midnight scale-125'
                        : 'bg-paper border-midnight/35 group-hover:border-teal'
                    }`}
                  />
                  <div
                    className={`px-4 py-2 transition-all duration-200 border ${
                      active
                        ? 'bg-midnight border-deep-teal text-off-white shadow-sm'
                        : 'bg-paper/95 border-hairline text-midnight group-hover:border-deep-teal/50'
                    }`}
                  >
                    <span
                      className={`block text-[9.5px] font-display uppercase tracking-[0.18em] ${
                        active ? 'text-teal' : 'text-slate-muted'
                      }`}
                    >
                      {tech.editorialTag}
                    </span>
                    <span className="block font-display text-base font-normal tracking-tight mt-0.5">
                      {tech.name}
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile/Tablet Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:hidden gap-3">
          {TECHNOLOGIES.map((tech) => {
            const active = tech.id === selectedId;
            return (
              <button
                key={tech.id}
                type="button"
                onClick={() => setSelectedId(tech.id)}
                aria-pressed={active}
                className={`p-4 text-left border transition-colors ${
                  active
                    ? 'border-deep-teal bg-midnight text-off-white'
                    : 'border-hairline bg-alabaster text-midnight'
                }`}
              >
                <span
                  className={`block text-[10px] uppercase tracking-wider ${
                    active ? 'text-teal' : 'text-deep-teal'
                  }`}
                >
                  {tech.domain}
                </span>
                <span className="mt-1 block font-display text-base">
                  {tech.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Asymmetric White + Midnight Navy Detail Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline">
          <div className="lg:col-span-5 bg-paper p-7 sm:p-9 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[10px] font-display uppercase tracking-[0.22em]">
                <span className="text-deep-teal">{selectedTech.domain}</span>
                <span className="text-slate-muted">{selectedTech.annotationCode}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-light text-midnight">
                {selectedTech.name}
              </h3>
              <p className="text-sm leading-relaxed text-ink-secondary font-light">
                {selectedTech.detailedSummary}
              </p>
            </div>

            <div className="pt-4 border-t border-hairline space-y-2">
              <Link
                href={`/services/${selectedTech.relatedServiceSlug}`}
                className="group inline-flex items-center gap-2 text-sm font-medium text-midnight hover:text-deep-teal"
              >
                <span>Related: {selectedTech.relatedServiceTitle}</span>
                <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
              </Link>
              <p className="text-[11px] text-slate-muted">
                Indicates engineering capability—not a vendor partnership claim.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-midnight text-off-white p-7 sm:p-9 grid grid-cols-1 sm:grid-cols-2 gap-8 border-t lg:border-t-0 lg:border-l border-dark-border">
            <div className="space-y-3">
              <h4 className="text-[10px] font-display uppercase tracking-[0.22em] text-teal">
                Business Applications
              </h4>
              <ul className="space-y-2.5">
                {selectedTech.businessApplications.map((app) => (
                  <li
                    key={app}
                    className="text-sm text-silver/90 font-light flex items-start gap-2.5"
                  >
                    <span className="mt-2 h-1 w-1 rounded-full bg-teal shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 bg-elevated p-5 border border-dark-border">
              <h4 className="text-[10px] font-display uppercase tracking-[0.22em] text-teal">
                Architectural Focus
              </h4>
              <ul className="space-y-2.5">
                {selectedTech.architecturalFocus.map((focus) => (
                  <li
                    key={focus}
                    className="text-sm text-off-white/90 font-light flex items-start gap-2.5"
                  >
                    <span className="mt-2 h-1 w-1 rounded-full bg-deep-teal border border-teal shrink-0" />
                    <span>{focus}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
