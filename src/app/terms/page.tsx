import type { Metadata } from 'next';
import React from 'react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'Conditions governing the use of the ICA Corp corporate website and published technical materials.',
};

export default function TermsPage() {
  return (
    <section className="pt-36 pb-24 bg-paper min-h-screen">
      <div className="mx-auto max-w-3xl px-6 lg:px-10 space-y-10">
        <div className="space-y-3 border-b border-hairline pb-8">
          <p className="text-[11px] font-display uppercase tracking-[0.26em] text-teal-deep">
            Governance &amp; Legal
          </p>
          <h1 className="font-display text-4xl font-light text-ink">
            Terms of Use
          </h1>
          <p className="text-xs text-slate-muted">
            Status: Baseline Website Terms — Subject to Final Legal Review
          </p>
        </div>

        <div className="space-y-8 text-sm sm:text-base leading-relaxed text-ink-secondary font-light">
          <div className="space-y-2">
            <h2 className="font-display text-xl font-normal text-ink">
              1. Informational Purpose
            </h2>
            <p>
              This website provides general corporate information regarding ICA
              Corp’s enterprise technology services and engineering capabilities.
              Materials published here do not constitute a binding commercial
              offer or service-level guarantee until formalized in a written
              agreement.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-normal text-ink">
              2. Intellectual Property &amp; Trademarks
            </h2>
            <p>
              The ICA Corp name, corporate logo, visual assets, and original
              copy remain the property of ICA Corp. Third-party technology names
              referenced on this site (including Oracle APEX, MuleSoft,
              Salesforce, Java Spring Boot, and Google Cloud) are the trademarks
              of their respective owners and are cited solely to describe
              engineering capabilities.
            </p>
          </div>

          <div className="space-y-2">
            <h2 className="font-display text-xl font-normal text-ink">
              3. Acceptable Use
            </h2>
            <p>
              Visitors agree not to interfere with website availability, probe
              underlying endpoints, or submit automated spam through public
              enquiry forms. For questions, contact us through the{' '}
              <Link
                href="/contact"
                className="text-ink underline underline-offset-4 hover:text-teal-deep"
              >
                Contact page
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
