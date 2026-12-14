import type { MetadataRoute } from 'next';
import { SITE_SETTINGS } from '@/data/cms';

export default function robots(): MetadataRoute.Robots {
  const isStaging = process.env.NEXT_PUBLIC_ENV === 'staging';

  if (isStaging) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${SITE_SETTINGS.domain}/sitemap.xml`,
  };
}
