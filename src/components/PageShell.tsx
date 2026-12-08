'use client';

import React from 'react';
import type { Locale, PageSection } from '@/lib/site';
import { Providers } from './Providers';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function PageShell({
  locale,
  section,
  children,
}: {
  locale: Locale;
  section: PageSection;
  children: React.ReactNode;
}) {
  return (
    <Providers locale={locale}>
      <div dir={locale === 'ar' ? 'rtl' : 'ltr'} lang={locale}>
        <a
          href="#main-content"
          className="fixed -top-24 inset-inline-start-4 z-50 px-4 py-2.5 rounded-lg text-xs font-semibold focus:top-4 transition-all"
          style={{ background: 'var(--ink)', color: 'var(--bg)' }}
        >
          {locale === 'ar' ? 'تخطي إلى المحتوى' : 'Skip to content'}
        </a>
        <Navbar locale={locale} section={section} />
        {children}
        <Footer locale={locale} />
      </div>
    </Providers>
  );
}
