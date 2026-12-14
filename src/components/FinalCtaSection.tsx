import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function FinalCtaSection() {
  return (
    <section className="relative py-28 lg:py-36 border-t border-dark-border bg-elevated text-off-white overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-[radial-gradient(circle_at_80%_40%,rgba(18,61,64,0.45),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
        <div className="lg:col-span-8 space-y-4">
          <p className="text-[11px] font-display uppercase tracking-[0.26em] text-teal">
            Start a Conversation
          </p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-light tracking-tight leading-[1.06] text-off-white">
            Engineering what{' '}
            <span className="font-serif italic text-teal">comes next.</span>
          </h2>
          <p className="max-w-xl text-sm sm:text-base leading-relaxed text-silver/85 font-light">
            Share your integration goals, modernization roadmap, or cloud
            infrastructure priorities with our team.
          </p>
        </div>

        <div className="lg:col-span-4 lg:text-right">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-3 border border-deep-teal bg-midnight px-7 py-4 text-sm font-medium text-off-white transition-colors hover:border-teal hover:bg-deep-teal"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4 text-teal transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
