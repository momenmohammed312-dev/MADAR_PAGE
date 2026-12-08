'use client';

import React from 'react';
import Link from 'next/link';
import { CONTACT_EMAIL, GITHUB_URL, WHATSAPP_DISPLAY, WHATSAPP_URL, type Locale } from '@/lib/site';
import { FooterWordmarkSvg, Mo2MonochromeBadge } from './BrandSvgs';
import { useComingSoon } from './Providers';

export function Footer({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const prefix = ar ? '' : '/en';
  const { openComingSoon } = useComingSoon();

  return (
    <footer
      className="mt-24 pt-11 overflow-hidden"
      style={{ background: 'var(--fbg)', color: 'var(--fink)' }}
    >
      <div className="wrap">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 text-[13px]">
          <div className="col-span-2 sm:col-span-1 space-y-2">
            <h4 className="font-semibold mb-3">{ar ? 'التواصل' : 'Contact'}</h4>
            <a href={`mailto:${CONTACT_EMAIL}`} className="block opacity-85 hover:opacity-60 transition-opacity break-all">
              {CONTACT_EMAIL}
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block opacity-85 hover:opacity-60 transition-opacity"
            >
              {ar ? 'واتساب:' : 'WhatsApp:'} <span dir="ltr">{WHATSAPP_DISPLAY}</span>
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="block opacity-85 hover:opacity-60 transition-opacity"
            >
              GitHub
            </a>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold mb-3">{ar ? 'المنتجات' : 'Products'}</h4>
            <Link href={`${prefix}/madar`} className="block opacity-85 hover:opacity-60 transition-opacity">
              {ar ? 'مدار ERP' : 'Madar ERP'}
            </Link>
            <Link href={`${prefix}/loyalty`} className="block opacity-85 hover:opacity-60 transition-opacity">
              MO2 Loyalty
            </Link>
            <button
              type="button"
              onClick={() => openComingSoon('Virtual Design')}
              className="block opacity-85 hover:opacity-60 transition-opacity text-start"
            >
              Virtual Design ({ar ? 'قريبًا' : 'Soon'})
            </button>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold mb-3">{ar ? 'الشركة والسياسات' : 'Company & Legal'}</h4>
            <Link href={`${prefix || '/'}#why`} className="block opacity-85 hover:opacity-60 transition-opacity">
              {ar ? 'لماذا MO2' : 'Why MO2'}
            </Link>
            <Link href={`${prefix || '/'}#custom`} className="block opacity-85 hover:opacity-60 transition-opacity">
              {ar ? 'برمجيات مخصصة' : 'Custom Software'}
            </Link>
            <Link href={`${prefix}/privacy`} className="block opacity-85 hover:opacity-60 transition-opacity">
              {ar ? 'سياسة الخصوصية' : 'Privacy Policy'}
            </Link>
            <Link href={`${prefix}/terms`} className="block opacity-85 hover:opacity-60 transition-opacity">
              {ar ? 'الشروط والأحكام' : 'Terms of Service'}
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 py-7 text-xs opacity-75">
          <Mo2MonochromeBadge label={ar ? 'أحد منتجات' : 'Product by'} />
          <span>
            {ar
              ? '© 2026 MO2 Development. جميع الحقوق محفوظة.'
              : '© 2026 MO2 Development. All rights reserved.'}
          </span>
        </div>
      </div>

      <FooterWordmarkSvg />
    </footer>
  );
}
