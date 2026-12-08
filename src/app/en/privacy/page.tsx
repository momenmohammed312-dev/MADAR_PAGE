import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { LegalPage } from '@/components/LegalPage';

export const metadata = buildMetadata({
  locale: 'en',
  basePath: '/privacy',
  title: 'Privacy Policy | MO2 Development',
  description: 'Privacy Policy and data ownership standards for MO2 Development, MADAR ERP, and MO2 Loyalty.',
});

export default function PrivacyEnPage() {
  return (
    <PageShell locale="en" section="legal">
      <LegalPage locale="en" kind="privacy" />
    </PageShell>
  );
}
