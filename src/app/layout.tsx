import type { Metadata, Viewport } from 'next';
import {
  Inter,
  Manrope,
  Instrument_Serif,
} from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { SITE_SETTINGS } from '@/data/cms';

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-manrope',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  colorScheme: 'light',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_SETTINGS.domain),
  title: {
    default: 'ICA Corp — Enterprise Technology Solutions & Systems Engineering',
    template: '%s | ICA Corp',
  },
  description: SITE_SETTINGS.heroSubheadline,
  keywords: [
    'ICA Corp',
    'enterprise integration services',
    'middleware modernization',
    'Oracle APEX development',
    'MuleSoft integration services',
    'Salesforce solutions',
    'Java Spring Boot development',
    'cloud engineering',
    'DevOps consulting',
    'enterprise AI integration',
  ],
  openGraph: {
    type: 'website',
    siteName: 'ICA Corp',
    title: 'ICA Corp — Technology. In its right place.',
    description: SITE_SETTINGS.heroSubheadline,
    url: SITE_SETTINGS.domain,
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ICA Corp — Enterprise Technology Solutions',
    description: SITE_SETTINGS.heroSubheadline,
  },
  robots: {
    index: process.env.NEXT_PUBLIC_ENV !== 'staging',
    follow: process.env.NEXT_PUBLIC_ENV !== 'staging',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'ICA Corp',
    url: SITE_SETTINGS.domain,
    description: SITE_SETTINGS.heroSubheadline,
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${instrumentSerif.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-paper text-ink font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
