import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes: Array<{ ar: string; en: string; priority: number; freq: 'weekly' | 'monthly' }> = [
    { ar: '/', en: '/en', priority: 1.0, freq: 'weekly' },
    { ar: '/madar', en: '/en/madar', priority: 0.95, freq: 'weekly' },
    { ar: '/loyalty', en: '/en/loyalty', priority: 0.95, freq: 'weekly' },
    { ar: '/privacy', en: '/en/privacy', priority: 0.3, freq: 'monthly' },
    { ar: '/terms', en: '/en/terms', priority: 0.3, freq: 'monthly' },
  ];

  const entries: MetadataRoute.Sitemap = [];
  for (const r of routes) {
    const arUrl = r.ar === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.ar}`;
    const enUrl = `${SITE_URL}${r.en}`;
    const languages = {
      ar: arUrl,
      en: enUrl,
      'x-default': arUrl,
    };
    entries.push({
      url: arUrl,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
      alternates: { languages },
    });
    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: r.freq,
      priority: Number((r.priority - 0.05).toFixed(2)),
      alternates: { languages },
    });
  }

  return entries;
}
