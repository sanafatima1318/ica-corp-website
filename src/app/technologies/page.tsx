import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { ArrowRight, Info } from 'lucide-react';
import { TECHNOLOGIES } from '@/data/cms';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Technologies',
  description:
    'ICA Corp’s enterprise technology expertise across MuleSoft, Java Spring Boot, Oracle APEX, Salesforce, Google Cloud, and Cloud & DevOps engineering.',
};

export default function TechnologiesPage() {
  return (
    <>
      <section className="pt-36 pb-20 border-b border-hairline bg-paper">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-6">
          <p className="text-[11px] font-display uppercase tracking-[0.26em] text-slate-muted">
            Technology Portfolio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-light tracking-tight text-ink max-w-4xl leading-[1.06]">
            Built to work{' '}
            <span className="font-serif italic text-teal-deep">together.</span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-ink-secondary font-light">
            Engineering fluency across the core application, integration, CRM,
            and cloud platforms enterprises rely on.
          </p>

          <div className="inline-flex items-start gap-3 border-l border-teal pl-4 text-xs text-slate-muted max-w-2xl">
            <Info className="h-4 w-4 text-teal-deep shrink-0 mt-0.5" />
            <span>
              Technology profiles describe engineering capabilities. Platform
              references do not imply official vendor partnerships or
              certifications unless explicitly verified.
            </span>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-paper border-b border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 divide-y divide-hairline border-y border-hairline">
          {TECHNOLOGIES.map((tech) => (
            <article
              key={tech.id}
              className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-3">
                <div className="flex items-center gap-3 text-[10px] font-display uppercase tracking-[0.22em]">
                  <span className="text-teal-deep">{tech.annotationCode}</span>
                  <span className="text-slate-muted">{tech.editorialTag}</span>
                </div>
                <h2 className="font-display text-3xl font-light text-ink">
                  {tech.name}
                </h2>
                <p className="text-sm leading-relaxed text-ink-secondary font-light">
                  {tech.detailedSummary}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/services/${tech.relatedServiceSlug}`}
                    className="group inline-flex items-center gap-2 text-xs font-medium text-ink hover:text-teal-deep"
                  >
                    <span>{tech.relatedServiceTitle}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-teal transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:border-l lg:border-hairline lg:pl-10">
                <div className="space-y-2.5">
                  <h3 className="text-[10px] font-display uppercase tracking-[0.22em] text-slate-muted">
                    Business Applications
                  </h3>
                  <ul className="space-y-2">
                    {tech.businessApplications.map((app) => (
                      <li key={app} className="text-sm text-ink-secondary font-light flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 rounded-full bg-teal shrink-0" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-[10px] font-display uppercase tracking-[0.22em] text-slate-muted">
                    Architectural Focus
                  </h3>
                  <ul className="space-y-2">
                    {tech.architecturalFocus.map((focus) => (
                      <li key={focus} className="text-sm text-ink-secondary font-light flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 rounded-full bg-ink/40 shrink-0" />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
