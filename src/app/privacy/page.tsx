import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How ICA Corp handles business enquiry information with data minimization, security, and transparency.',
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-36 pb-24 bg-paper min-h-screen">
      <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-10">
        <div className="space-y-3 border-b border-hairline pb-8">
          <p className="text-[11px] font-display uppercase tracking-[0.26em] text-teal-deep">
            Governance &amp; Legal
          </p>
          <h1 className="font-display text-4xl font-light text-ink">
            Privacy Policy
          </h1>
          <p className="text-xs text-slate-muted">
            Status: Baseline Corporate Policy — Subject to Final Legal Review
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-ink-secondary font-light">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-normal text-ink">
              1. Scope and Purpose
            </h2>
            <p>
              ICA Corp respects visitor privacy and minimizes the collection of
              personal information on this corporate website. Information
              submitted through our business enquiry interface is used solely to
              evaluate and respond to prospective client and partner requests.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-normal text-ink">
              2. Information Collected
            </h2>
            <p>
              When you submit an enquiry, we collect only the details you
              explicitly provide: your name, business email address, optional
              organization name, optional service area of interest, and project
              requirements message.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-normal text-ink">
              3. Data Security &amp; Retention
            </h2>
            <p>
              Enquiries are transmitted over encrypted HTTPS connections and
              validated using automated abuse-prevention controls. ICA Corp does
              not sell, rent, or distribute enquiry records to unrelated third
              parties. Records are retained only as long as required to manage
              the business communication or comply with applicable obligations.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-normal text-ink">
              4. Contact Regarding Privacy
            </h2>
            <p>
              To request updates or deletion of submitted enquiry information,
              please submit a request via our{' '}
              <Link
                href="/contact"
                className="text-ink underline underline-offset-4 hover:text-teal-deep"
              >
                Business Enquiry page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
