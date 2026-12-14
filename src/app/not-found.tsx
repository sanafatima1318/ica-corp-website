import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="min-h-[82vh] flex items-center justify-center bg-paper px-6 pt-20">
      <div className="max-w-xl text-center space-y-6 border border-hairline bg-alabaster p-10 sm:p-14">
        <p className="text-[11px] font-display uppercase tracking-[0.24em] text-teal-deep">
          Error 404
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-light text-ink">
          The requested page could not be located.
        </h1>
        <p className="text-sm sm:text-base text-ink-secondary font-light leading-relaxed">
          The resource may have moved or its URL may have changed. Return to the
          ICA Corp homepage or explore our enterprise service domains.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 border border-ink bg-ink px-6 py-3 text-sm font-medium text-paper hover:border-teal hover:bg-teal-deep transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Home</span>
          </Link>
          <Link
            href="/services"
            className="inline-flex items-center border border-hairline bg-paper px-6 py-3 text-sm font-medium text-ink hover:border-teal transition-colors"
          >
            Explore Services
          </Link>
        </div>
      </div>
    </section>
  );
}
