import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { SERVICES } from '@/data/cms';
import { ServiceDomainVisual } from '@/components/visuals/ServiceDomainVisual';
import { FinalCtaSection } from '@/components/FinalCtaSection';

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <>
      <section className="pt-32 pb-20 border-b border-hairline bg-paper">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[11px] font-display uppercase tracking-[0.22em] text-slate-muted hover:text-ink mb-10 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Six Service Domains</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] font-display uppercase tracking-[0.24em] text-teal-deep">
                {service.index} — {service.title}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-light tracking-tight leading-[1.06] text-ink">
                {service.editorialHeadline}{' '}
                <span className="block font-serif italic text-teal-deep">
                  {service.editorialAccent}
                </span>
              </h1>
              <p className="text-base leading-relaxed text-ink-secondary font-light max-w-xl">
                {service.overview}
              </p>
              <div className="pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="group inline-flex items-center gap-3 border border-ink px-6 py-3.5 text-sm font-medium text-ink hover:border-teal hover:text-teal-deep transition-colors"
                >
                  <span>Discuss {service.shortTitle} Requirements</span>
                  <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 border border-dark-border bg-midnight p-6 sm:p-8 space-y-4">
              <ServiceDomainVisual type={service.visualType} active size="stage" theme="dark" />
              <div className="pt-3 border-t border-dark-border flex flex-wrap gap-2">
                {service.relevantTechnologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-deep-teal bg-deep-teal/40 px-2.5 py-1 text-[11px] text-silver"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-midnight text-off-white border-b border-dark-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5 space-y-6">
            <p className="text-[11px] font-display uppercase tracking-[0.24em] text-muted-dark">
              Business Challenges Addressed
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-light text-off-white">
              Operational friction resolved
            </h2>
            <ul className="divide-y divide-dark-border border-y border-dark-border">
              {service.challengesAddressed.map((item, idx) => (
                <li
                  key={item}
                  className="py-4 flex items-start gap-4 text-sm text-silver/85 font-light leading-relaxed"
                >
                  <span className="text-[11px] font-display text-teal pt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-dark-border lg:pl-12 space-y-6">
            <p className="text-[11px] font-display uppercase tracking-[0.24em] text-muted-dark">
              Core Technical Capabilities
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-light text-off-white">
              Engineering &amp; delivery scope
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.capabilities.map((cap) => (
                <div
                  key={cap}
                  className="border border-dark-border bg-elevated p-5 flex items-start gap-3 text-sm text-off-white font-light"
                >
                  <Check className="h-4 w-4 shrink-0 text-teal mt-0.5" />
                  <span className="leading-relaxed">{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-paper border-b border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-[11px] font-display uppercase tracking-[0.24em] text-slate-muted">
              Enterprise Use Cases
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-light text-ink">
              Practical application scenarios
            </h2>
            <div className="divide-y divide-hairline border-y border-hairline">
              {service.useCases.map((uc, idx) => (
                <div key={uc} className="py-5 flex items-start gap-5">
                  <span className="font-display text-xs tracking-widest text-teal-deep pt-1">
                    0{idx + 1}
                  </span>
                  <p className="text-sm sm:text-base text-ink-secondary font-light leading-relaxed">
                    {uc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border border-hairline bg-alabaster p-8 space-y-5 h-fit">
            <p className="text-[11px] font-display uppercase tracking-[0.24em] text-slate-muted">
              Potential Business Benefits
            </p>
            <h2 className="font-display text-2xl font-light text-ink">
              Targeted outcomes
            </h2>
            <ul className="space-y-4">
              {service.potentialBenefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm text-ink-secondary font-light leading-relaxed border-b border-hairline pb-3.5 last:border-b-0 last:pb-0"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-paper border-b border-hairline">
        <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-6">
          <p className="text-[11px] font-display uppercase tracking-[0.24em] text-slate-muted">
            Adjacent Domains
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-hairline">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="border-r border-b border-hairline bg-paper p-5 hover:bg-alabaster transition-colors space-y-1.5"
              >
                <span className="text-[10px] font-display tracking-[0.2em] text-teal-deep">
                  {other.index}
                </span>
                <p className="font-display text-sm font-normal text-ink">
                  {other.title}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
