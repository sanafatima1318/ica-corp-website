import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { IcaLogo } from './IcaLogo';
import { SERVICES, SITE_SETTINGS } from '@/data/cms';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-dark-border bg-midnight text-off-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" aria-label="ICA Corp Home" className="inline-block">
              <IcaLogo tone="dark" className="h-10 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed text-muted-dark max-w-sm font-light">
              Enterprise technology solutions and systems engineering—helping
              organizations build, integrate, secure, and modernize connected
              digital ecosystems.
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-teal hover:text-off-white transition-colors"
              >
                <span>Initiate a Business Enquiry</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-[11px] font-display font-medium uppercase tracking-[0.2em] text-muted-dark">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm font-light">
              {SITE_SETTINGS.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-silver hover:text-teal transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[11px] font-display font-medium uppercase tracking-[0.2em] text-muted-dark">
              Service Domains
            </h2>
            <ul className="space-y-2.5 text-sm font-light">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-silver hover:text-teal transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-[11px] font-display font-medium uppercase tracking-[0.2em] text-muted-dark">
              Corporate Communications
            </h2>
            <p className="text-sm leading-relaxed text-muted-dark font-light">
              {SITE_SETTINGS.enquiryChannels.corporateEmailNote}
            </p>
            <p className="border-t border-dark-border pt-4 text-xs leading-relaxed text-muted-dark/85">
              Official corporate contact channels and external profiles are
              published strictly upon stakeholder confirmation.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-dark-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-muted-dark">
          <p>© {currentYear} {SITE_SETTINGS.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link href="/privacy" className="hover:text-off-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-off-white transition-colors">
              Terms of Use
            </Link>
            <Link href="/contact" className="hover:text-off-white transition-colors">
              Business Enquiries
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
