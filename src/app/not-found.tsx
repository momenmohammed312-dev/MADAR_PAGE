import React from 'react';
import Link from 'next/link';
import { PageShell } from '@/components/PageShell';
import { Mo2SymbolSvg } from '@/components/BrandSvgs';

export default function NotFound() {
  return (
    <PageShell locale="ar" section="home">
      <main id="main-content" className="wrap py-24 sm:py-32 text-center flex flex-col items-center">
        <Mo2SymbolSvg className="w-12 h-12 mb-6" />
        <h1 className="text-5xl sm:text-6xl font-bold mb-4">404</h1>
        <p className="text-base sm:text-lg max-w-md mb-8" style={{ color: 'var(--sec)' }}>
          الصفحة التي تبحث عنها غير موجودة أو تم نقلها. يمكنك العودة للرئيسية أو تصفح منتجات MO2.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/" className="mo2-btn">
            الرئيسية · MO2
          </Link>
          <Link href="/madar" className="mo2-btn mo2-btn-alt">
            مدار ERP
          </Link>
          <Link href="/loyalty" className="mo2-btn mo2-btn-alt">
            MO2 Loyalty
          </Link>
        </div>
      </main>
    </PageShell>
  );
}
