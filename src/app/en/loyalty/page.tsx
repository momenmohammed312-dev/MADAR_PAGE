import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { LoyaltyPage } from '@/components/loyalty/LoyaltyPage';

export const metadata = buildMetadata({
  locale: 'en',
  basePath: '/loyalty',
  ogImagePath: '/loyalty/opengraph-image',
  title: 'MO2 Loyalty — Browser-Based Points & Rewards Under Your Brand',
  description:
    'Turn first-time buyers into loyal regulars with a browser-based points and rewards system with zero app download — built for pharmacies, gyms, retail, cafés, and clinics.',
});

export default function LoyaltyEnRoute() {
  return (
    <PageShell locale="en" section="loyalty">
      <LoyaltyPage locale="en" />
    </PageShell>
  );
}
