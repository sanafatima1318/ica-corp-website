import type { MetadataRoute } from 'next';
import { SERVICES, SITE_SETTINGS } from '@/data/cms';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_SETTINGS.domain;
  const now = new Date();

  const staticRoutes = [
    '',
    '/about',
    '/services',
    '/technologies',
    '/industries',
    '/contact',
    '/privacy',
    '/terms',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }));

  const serviceRoutes = SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...serviceRoutes];
}
