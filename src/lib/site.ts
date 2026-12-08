import type { Metadata } from 'next';

export type Locale = 'ar' | 'en';
export type PageSection = 'home' | 'madar' | 'loyalty' | 'legal';

export const SITE_URL = 'https://mo2development.vercel.app';
export const WHATSAPP_NUMBER = '+201025545211';
export const WHATSAPP_DISPLAY = '+20 102 554 5211';
export const WHATSAPP_URL = 'https://wa.me/201025545211';
export const CONTACT_EMAIL = 'momenmohammed132@icloud.com';
export const GITHUB_URL = 'https://github.com/momenmohammed312-dev';

export const MADAR_DOWNLOADS = {
  version: 'v2.3.0',
  trialDurationDays: 7,
  windows: {
    trial7Days: 'https://drive.google.com/file/d/1ZhU7b9LpI0I045viOgfB6h3FA21Hle39/view?usp=drive_link',
    standard: 'https://drive.google.com/file/d/1-rTEnwMeu7sRZ-uImMUIq_crZfh_e-TX/view?usp=drive_link',
  },
  android: {
    trial7Days: 'https://drive.google.com/file/d/1Gy_A6khciu036YCAx2yhkTIaOESoPzTH/view?usp=drive_link',
    standard: 'https://drive.google.com/file/d/1MKuxGTOvzMWjHWx5OC5V9KPt6biYZaSy/view?usp=drive_link',
  },
} as const;

export function buildWhatsAppHref(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}

export function getAlternateHref(pathname: string, targetLocale: Locale): string {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  const isEn = clean === '/en' || clean.startsWith('/en/');
  const basePath = isEn ? (clean === '/en' ? '/' : clean.slice(3)) : clean;
  if (targetLocale === 'ar') {
    return basePath;
  }
  return basePath === '/' ? '/en' : `/en${basePath}`;
}

export function buildMetadata({
  locale,
  basePath,
  title,
  description,
  ogImagePath,
}: {
  locale: Locale;
  basePath: '/' | '/madar' | '/loyalty' | '/privacy' | '/terms';
  title: string;
  description: string;
  ogImagePath?: string;
}): Metadata {
  const arUrl = basePath === '/' ? `${SITE_URL}/` : `${SITE_URL}${basePath}`;
  const enUrl = basePath === '/' ? `${SITE_URL}/en` : `${SITE_URL}/en${basePath}`;
  const canonical = locale === 'ar' ? arUrl : enUrl;
  const image = ogImagePath ? `${SITE_URL}${ogImagePath}` : `${SITE_URL}/opengraph-image`;

  return {
    title,
    description,
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
    alternates: {
      canonical,
      languages: {
        ar: arUrl,
        en: enUrl,
        'x-default': arUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: 'MO2 Development',
      locale: locale === 'ar' ? 'ar_EG' : 'en_US',
      type: 'website',
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
}
