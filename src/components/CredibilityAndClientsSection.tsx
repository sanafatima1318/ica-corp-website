import React from 'react';
import Link from 'next/link';
import { ArrowRight, Lock } from 'lucide-react';
import {
  CREDENTIALS_REGISTRY,
  INDUSTRIES,
  getApprovedClients,
} from '@/data/cms';

export function CredibilityAndClientsSection() {
  const approvedClients = getApprovedClients();

  return (
    <section className="relative py-28 lg:py-32 border-t border-hairline bg-paper">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 space-y-20">
        {/* Clientele Governance with Midnight Navy Contrast Dossier */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-display uppercase tracking-[0.26em] text-deep-teal">
              06 — Corporate Credibility
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-light tracking-tight text-midnight">
              Verified{' '}
              <span className="font-serif italic text-deep-teal">
                accountability.
              </span>
            </h2>
            <p className="text-sm leading-relaxed text-ink-secondary font-light max-w-md">
              Client relationships, vendor designations, and corporate
              identifiers are published strictly following stakeholder
              confirmation and brand authorization.
            </p>
          </div>

          <div className="lg:col-span-7">
            {approvedClients.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-hairline">
                {approvedClients.map((client) => (
                  <div
                    key={client.id}
                    className="border-r border-b border-hairline p-6 space-y-1 bg-paper"
                  >
                    <p className="font-display text-base text-midnight">
                      {client.name}
                    </p>
                    <p className="text-xs text-slate-muted">{client.industry}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border border-dark-border bg-midnight text-off-white p-7 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-display uppercase tracking-[0.2em] border-b border-dark-border pb-4">
                  <span className="inline-flex items-center gap-2 text-off-white">
                    <Lock className="h-3.5 w-3.5 text-teal" />
                    <span>Client Portfolio Governance</span>
                  </span>
                  <span className="border border-deep-teal bg-deep-teal/50 px-2.5 py-0.5 text-[10px] text-teal">
                    Authorization Pending
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-silver/90 font-light">
                  Specific client logos and engagement disclosures remain
                  unpublished pending formal branding approval. Architecture and
                  delivery readiness span six primary verticals:
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {INDUSTRIES.map((s) => (
                    <div
                      key={s.id}
                      className="border border-dark-border bg-elevated px-3 py-2 text-xs text-silver"
                    >
                      {s.name}
                    </div>
                  ))}
                </div>

                <div className="pt-1">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-2 text-xs font-medium text-teal hover:text-off-white transition-colors"
                  >
                    <span>Request capability brief</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Credentials Ledger with Subtle Hairline & Deep-Teal Accents */}
        <div className="border-t border-hairline pt-16 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h3 className="font-display text-2xl sm:text-3xl font-light text-midnight">
              Registrations, ecosystem relationships, and attestations.
            </h3>
            <p className="text-xs text-slate-muted max-w-xs">
              Tracked independently—never inferred or conflated.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREDENTIALS_REGISTRY.map((cred) => {
              const isVerified = cred.status === 'verified';
              return (
                <div
                  key={cred.id}
                  className="border border-hairline border-t-2 border-t-deep-teal bg-alabaster/60 p-7 flex flex-col justify-between space-y-5 transition-colors hover:bg-alabaster"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[10px] font-display uppercase tracking-[0.2em]">
                      <span className="text-slate-muted">{cred.issuer}</span>
                      <span
                        className={`inline-flex items-center gap-1.5 ${
                          isVerified ? 'text-deep-teal' : 'text-slate-muted'
                        }`}
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                        <span>{isVerified ? 'Verified' : 'Verification Pending'}</span>
                      </span>
                    </div>
                    <h4 className="font-display text-lg font-normal text-midnight">
                      {cred.title}
                    </h4>
                    <p className="text-sm leading-relaxed text-ink-secondary font-light">
                      {cred.publicSummary}
                    </p>
                  </div>
                  <p className="text-xs text-slate-muted leading-relaxed pt-3 border-t border-hairline">
                    {cred.governanceBoundary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
