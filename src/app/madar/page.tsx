import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { MadarPage } from '@/components/madar/MadarPage';

export const metadata = buildMetadata({
  locale: 'ar',
  basePath: '/madar',
  ogImagePath: '/madar/opengraph-image',
  title: 'مدار ERP — نظام محاسبي وتشغيلي شامل لكل القطاعات | MO2 Development',
  description:
    'مدار ERP: نظام محاسبة وتشغيل شامل للمدارس والجامعات والمستشفيات والمصانع والمخازن والشركات في العالم العربي. أوفلاين 100%، سيرفر محلي LAN، شيكات، ضرائب ETA، ومستشار ذكي.',
});

export default function MadarArRoute() {
  return (
    <PageShell locale="ar" section="madar">
      <MadarPage locale="ar" />
    </PageShell>
  );
}
