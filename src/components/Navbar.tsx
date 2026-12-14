'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, X } from 'lucide-react';
import { IcaLogo } from './IcaLogo';
import { SITE_SETTINGS } from '@/data/cms';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? 'bg-paper/90 backdrop-blur-md border-b border-hairline'
          : 'bg-paper/65 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="flex h-20 items-center justify-between gap-8">
          <Link
            href="/"
            className="flex items-center rounded-sm focus-visible:outline-none"
            aria-label="ICA Corp Home"
          >
            <IcaLogo className="h-9 w-auto" priority />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {SITE_SETTINGS.navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative py-2 text-[13px] font-normal tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-ink font-medium'
                      : 'text-slate-muted hover:text-ink'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-teal"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 border border-midnight bg-midnight px-5 py-2.5 text-[13px] font-medium text-off-white transition-all duration-200 hover:border-deep-teal hover:bg-deep-teal"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-3.5 w-3.5 text-teal transition-transform duration-200 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-ink border border-hairline bg-paper"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-hairline bg-paper px-6 py-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {SITE_SETTINGS.navigation.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between py-3.5 border-b border-hairline text-base ${
                    isActive ? 'text-teal-deep font-medium' : 'text-ink/80 hover:text-ink'
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowRight className="h-4 w-4 text-slate-muted" />
                </Link>
              );
            })}
            <div className="pt-5">
              <Link
                href="/contact"
                className="flex w-full items-center justify-center gap-2 border border-ink px-5 py-3 text-sm font-medium text-ink hover:border-teal hover:text-teal-deep"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4 text-teal" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
