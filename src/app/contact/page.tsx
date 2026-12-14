import type { Metadata } from 'next';
import React from 'react';
import { Shield, CheckCircle2, Clock } from 'lucide-react';
import { ContactEnquiryForm } from '@/components/ContactEnquiryForm';
import { SITE_SETTINGS } from '@/data/cms';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Discuss your enterprise integration, modernization, cloud, cybersecurity, or AI automation project with ICA Corp.',
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <section className="pt-36 pb-24 bg-alabaster min-h-screen border-b border-hairline">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <p className="text-[11px] font-display uppercase tracking-[0.26em] text-slate-muted">
                Business Enquiries
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-light tracking-tight text-ink leading-[1.08]">
                Discuss your{' '}
                <span className="font-serif italic text-teal-deep">
                  project.
                </span>
              </h1>
              <p className="text-base leading-relaxed text-ink-secondary font-light">
                Share your integration goals, modernization priorities, or
                infrastructure challenges. Your enquiry is routed securely to
                ICA Corp’s engineering leadership for thoughtful review.
              </p>
            </div>

            <div className="border-t border-hairline pt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Clock className="h-4 w-4 text-teal-deep shrink-0 mt-1" />
                <div>
                  <h2 className="text-sm font-display font-medium text-ink">
                    Structured Discovery Response
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                    Every submission receives a unique reference identifier and
                    is reviewed by technical specialists aligned to your domain.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Shield className="h-4 w-4 text-teal-deep shrink-0 mt-1" />
                <div>
                  <h2 className="text-sm font-display font-medium text-ink">
                    Minimal Data Stewardship
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                    We collect only the details necessary to understand and
                    respond to your business enquiry—never unnecessary personal
                    records.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="h-4 w-4 text-teal-deep shrink-0 mt-1" />
                <div>
                  <h2 className="text-sm font-display font-medium text-ink">
                    Verified Corporate Channels
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-muted">
                    {SITE_SETTINGS.enquiryChannels.corporateEmailNote}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactEnquiryForm defaultService={service ?? ''} />
          </div>
        </div>
      </div>
    </section>
  );
}
