import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { Mo2HomePage } from '@/components/home/Mo2HomePage';

export const metadata = buildMetadata({
  locale: 'en',
  basePath: '/',
  title: 'MO2 Development — Your Vision, Our Engineering',
  description:
    'MO2 Development builds modern software products focused on quality, speed, and productivity — MADAR Universal Accounting ERP, MO2 Loyalty, and custom software.',
});

export default function EnHomePage() {
  return (
    <PageShell locale="en" section="home">
      <Mo2HomePage locale="en" />
    </PageShell>
  );
}
