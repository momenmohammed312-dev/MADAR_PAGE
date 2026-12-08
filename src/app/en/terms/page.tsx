import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { LegalPage } from '@/components/LegalPage';

export const metadata = buildMetadata({
  locale: 'en',
  basePath: '/terms',
  title: 'Terms of Service | MO2 Development',
  description: 'Terms of Service for MO2 Development software products and custom engineering services.',
});

export default function TermsEnPage() {
  return (
    <PageShell locale="en" section="legal">
      <LegalPage locale="en" kind="terms" />
    </PageShell>
  );
}
