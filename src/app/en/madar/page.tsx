import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { MadarPage } from '@/components/madar/MadarPage';

export const metadata = buildMetadata({
  locale: 'en',
  basePath: '/madar',
  ogImagePath: '/madar/opengraph-image',
  title: 'MADAR Universal Accounting ERP — Built for Every Sector | MO2 Development',
  description:
    'MADAR Universal Accounting & Operations ERP for schools, universities, clinics, hospitals, factories, warehouses, and enterprises. 100% offline-first, LAN multi-user, Core GL & ETA e-invoicing.',
});

export default function MadarEnRoute() {
  return (
    <PageShell locale="en" section="madar">
      <MadarPage locale="en" />
    </PageShell>
  );
}
