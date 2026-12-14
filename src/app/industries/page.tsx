import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { INDUSTRIES, SERVICES } from '@/data/cms';
import { IndustryDomainVisual } from '@/components/visuals/IndustryDomainVisual';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Industries',
  description:
    'Explore how ICA Corp applies integration, modernization, cloud, security, and automation capabilities across six core enterprise industries.',
};

export default function IndustriesPage() {
  return (
    <>
      <section className="pt-36 pb-20 border-b border-hairline bg-paper">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-6">
          <p className="text-[11px] font-display uppercase tracking-[0.26em] text-slate-muted">
            Industry Expertise
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-light tracking-tight text-ink max-w-4xl leading-[1.06]">
            Technology{' '}
            <span className="font-serif italic text-teal-deep">in motion.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary font-light">
            Each enterprise environment carries distinct integration boundaries
            and reliability expectations. Explore how our engineering disciplines
            adapt across six core sectors.
          </p>

          <div className="inline-flex items-start gap-3 border-l border-teal pl-4 text-xs text-slate-muted max-w-2xl">
            <ShieldCheck className="h-4 w-4 text-teal-deep shrink-0 mt-0.5" />
            <span>
              Sector profiles reflect technical and architectural capabilities
              only and do not imply regulatory certifications unless verified.
            </span>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-paper border-b border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 divide-y divide-hairline border-b border-hairline">
          {INDUSTRIES.map((industry, idx) => {
            const linkedServices = SERVICES.filter((s) =>
              industry.relatedServiceSlugs.includes(s.slug)
            );
            const reversed = idx % 2 === 1;
            return (
              <article
                key={industry.id}
                className="py-16 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
              >
                <div
                  className={`lg:col-span-5 border border-dark-border bg-midnight p-5 space-y-3 ${
                    reversed ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="flex items-center justify-between text-[10px] font-display uppercase tracking-[0.2em] text-muted-dark">
                    <span>{industry.code}</span>
                    <span className="text-teal">{industry.name}</span>
                  </div>
                  <IndustryDomainVisual sectorId={industry.id} theme="dark" />
                </div>

                <div
                  className={`lg:col-span-7 space-y-5 ${
                    reversed ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div className="space-y-2">
                    <p className="text-[11px] font-display uppercase tracking-[0.22em] text-teal-deep">
                      {industry.name}
                    </p>
                    <h2 className="font-display text-2xl sm:text-3xl font-light text-ink">
                      {industry.editorialStatement}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-ink-secondary font-light">
                    {industry.overview}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-hairline">
                    <div>
                      <h3 className="text-[10px] font-display uppercase tracking-[0.2em] text-slate-muted mb-2">
                        Challenges Addressed
                      </h3>
                      <ul className="space-y-1.5">
                        {industry.challenges.map((c) => (
                          <li key={c} className="text-xs sm:text-sm text-ink-secondary font-light">
                            — {c}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="text-[10px] font-display uppercase tracking-[0.2em] text-slate-muted mb-2">
                        ICA Capabilities
                      </h3>
                      <ul className="space-y-1.5">
                        {industry.icaCapabilities.map((cap) => (
                          <li key={cap} className="text-xs sm:text-sm text-ink-secondary font-light">
                            — {cap}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-4">
                    {linkedServices.map((srv) => (
                      <Link
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        className="text-xs font-medium text-ink border-b border-hairline pb-0.5 hover:border-teal hover:text-teal-deep transition-colors"
                      >
                        {srv.title} →
                      </Link>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
