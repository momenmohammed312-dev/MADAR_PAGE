import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { LoyaltyPage } from '@/components/loyalty/LoyaltyPage';

export const metadata = buildMetadata({
  locale: 'ar',
  basePath: '/loyalty',
  ogImagePath: '/loyalty/opengraph-image',
  title: 'MO2 Loyalty — نظام ولاء ونقاط باسم وهوية مشروعك بدون تحميل تطبيق',
  description:
    'حوّل كل عميل جديد لعميل دائم بنظام ولاء ونقاط يشتغل من المتصفح فوراً بدون تحميل تطبيق — مناسب للصيدليات، الجيمات، السوبرماركت، الكافيهات، العيادات، والتجزئة.',
});

export default function LoyaltyArRoute() {
  return (
    <PageShell locale="ar" section="loyalty">
      <LoyaltyPage locale="ar" />
    </PageShell>
  );
}
