import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/cms';
import { ServiceDomainVisual } from '@/components/visuals/ServiceDomainVisual';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Enterprise Services',
  description:
    'Explore ICA Corp’s six core enterprise service domains: Middleware & Modernization, Enterprise Integration, Cybersecurity, AI & Automation, Cloud Computing, and DevOps & Infrastructure Engineering.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="pt-36 pb-20 border-b border-hairline bg-paper">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-5">
          <p className="text-[11px] font-display uppercase tracking-[0.26em] text-slate-muted">
            Enterprise Service Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-light tracking-tight text-ink max-w-4xl leading-[1.06]">
            Everything,{' '}
            <span className="font-serif italic text-teal-deep">connected.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary font-light">
            Six core engineering disciplines designed to modernize legacy
            foundations, unify enterprise data, and run reliable systems at
            scale.
          </p>
        </div>
      </section>

      <section className="py-20 lg:py-28 bg-paper">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 divide-y divide-hairline border-b border-hairline">
          {SERVICES.map((service, idx) => (
            <article
              key={service.slug}
              className="py-16 first:pt-0 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
            >
              <div
                className={`lg:col-span-6 space-y-5 ${
                  idx % 2 === 1 ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <span className="text-[11px] font-display uppercase tracking-[0.22em] text-teal-deep">
                  {service.index} — {service.title}
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-light text-ink leading-tight">
                  {service.editorialHeadline}{' '}
                  <span className="font-serif italic text-teal-deep">
                    {service.editorialAccent}
                  </span>
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-ink-secondary font-light">
                  {service.overview}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {service.relevantTechnologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-hairline bg-alabaster px-2.5 py-1 text-[11px] text-slate-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="pt-2">
                  <Link
                    href={`/services/${service.slug}`}
                    className="group inline-flex items-center gap-2.5 border-b border-ink pb-1.5 text-sm font-medium text-ink hover:border-teal hover:text-teal-deep transition-colors"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div
                className={`lg:col-span-6 border border-dark-border bg-midnight p-5 sm:p-7 ${
                  idx % 2 === 1 ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <ServiceDomainVisual type={service.visualType} active size="stage" theme="dark" />
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
