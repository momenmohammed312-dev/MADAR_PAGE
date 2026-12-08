import React from 'react';
import { buildMetadata } from '@/lib/site';
import { PageShell } from '@/components/PageShell';
import { LegalPage } from '@/components/LegalPage';

export const metadata = buildMetadata({
  locale: 'ar',
  basePath: '/privacy',
  title: 'سياسة الخصوصية | MO2 Development',
  description: 'سياسة الخصوصية وحماية البيانات في MO2 Development ومنتجات MADAR ERP وMO2 Loyalty.',
});

export default function PrivacyArPage() {
  return (
    <PageShell locale="ar" section="legal">
      <LegalPage locale="ar" kind="privacy" />
    </PageShell>
  );
}
