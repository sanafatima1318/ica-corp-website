import type { Metadata } from 'next';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '@/data/cms';
import { CredibilityAndClientsSection } from '@/components/CredibilityAndClientsSection';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about ICA Corp’s enterprise engineering philosophy, proposed mission and vision, core values, and commitment to verified corporate credibility.',
};

export default function AboutPage() {
  return (
    <>
      <section className="pt-36 pb-20 border-b border-hairline bg-paper">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-display uppercase tracking-[0.26em] text-slate-muted">
              About ICA Corp
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-light tracking-tight text-ink leading-[1.06]">
              Systems.{' '}
              <span className="font-serif italic text-teal-deep">
                Simplified.
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-ink-secondary font-light">
              {ABOUT_CONTENT.overview}
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] border border-hairline overflow-hidden bg-alabaster">
              <Image
                src="/assets/architecture.jpg"
                alt="Architectural structure representing enterprise engineering precision"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-24 bg-midnight text-off-white border-b border-dark-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="border-l border-teal pl-6 space-y-3">
            <div className="flex items-center justify-between gap-2 text-[10px] font-display uppercase tracking-[0.2em]">
              <span className="text-teal">Proposed Mission</span>
              <span className="text-muted-dark">Pending Approval</span>
            </div>
            <p className="font-display text-xl sm:text-2xl font-light leading-relaxed text-off-white">
              {ABOUT_CONTENT.mission.statement}
            </p>
          </div>

          <div className="border-l border-deep-teal pl-6 space-y-3">
            <div className="flex items-center justify-between gap-2 text-[10px] font-display uppercase tracking-[0.2em]">
              <span className="text-teal">Proposed Vision</span>
              <span className="text-muted-dark">Pending Approval</span>
            </div>
            <p className="font-display text-xl sm:text-2xl font-light leading-relaxed text-off-white">
              {ABOUT_CONTENT.vision.statement}
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-paper border-b border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="max-w-xl space-y-2">
            <p className="text-[11px] font-display uppercase tracking-[0.26em] text-slate-muted">
              Core Principles
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light text-ink">
              How we engineer and collaborate.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-hairline">
            {ABOUT_CONTENT.coreValues.map((value, i) => (
              <div
                key={value.title}
                className="p-8 border-r border-b border-hairline bg-paper space-y-3"
              >
                <span className="text-[11px] font-display tracking-[0.2em] text-teal-deep">
                  0{i + 1}
                </span>
                <h3 className="font-display text-xl font-normal text-ink">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary font-light">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-alabaster border-b border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <p className="text-[11px] font-display uppercase tracking-[0.26em] text-slate-muted">
                Engagement Approach
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-light text-ink">
                From discovery to operational continuity.
              </h2>
            </div>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-ink hover:text-teal-deep"
            >
              <span>Schedule a discovery discussion</span>
              <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline bg-paper">
            {ABOUT_CONTENT.engagementApproach.map((item) => (
              <div
                key={item.step}
                className="border-r border-b border-hairline p-7 space-y-4"
              >
                <span className="font-display text-xl font-light text-teal-deep">
                  {item.step}
                </span>
                <h3 className="font-display text-lg font-normal text-ink">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-secondary font-light">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CredibilityAndClientsSection />
      <FinalCtaSection />
    </>
  );
}
