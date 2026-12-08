import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { Mo2HomePage } from '@/components/home/Mo2HomePage';

export const metadata = buildMetadata({
  locale: 'ar',
  basePath: '/',
  title: 'MO2 Development — رؤيتك، هندستنا | منتجات برمجية حديثة',
  description:
    'MO2 Development — نبني منتجات برمجية حديثة للشركات والمؤسسات: نظام مدار ERP المحاسبي الشامل لكل القطاعات، ونظام الولاء MO2 Loyalty، وحلول مخصصة.',
});

export default function HomePage() {
  return (
    <PageShell locale="ar" section="home">
      <Mo2HomePage locale="ar" />
    </PageShell>
  );
}
