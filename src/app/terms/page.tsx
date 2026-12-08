import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { LegalPage } from '@/components/LegalPage';

export const metadata = buildMetadata({
  locale: 'ar',
  basePath: '/terms',
  title: 'الشروط والأحكام | MO2 Development',
  description: 'الشروط والأحكام الخاصة باستخدام موقع وخدمات MO2 Development.',
});

export default function TermsArPage() {
  return (
    <PageShell locale="ar" section="legal">
      <LegalPage locale="ar" kind="terms" />
    </PageShell>
  );
}
