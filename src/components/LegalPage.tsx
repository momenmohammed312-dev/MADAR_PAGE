import React from 'react';
import Link from 'next/link';
import { CONTACT_EMAIL, WHATSAPP_DISPLAY, type Locale } from '@/lib/site';

export function LegalPage({ locale, kind }: { locale: Locale; kind: 'privacy' | 'terms' }) {
  const ar = locale === 'ar';
  const homeHref = ar ? '/' : '/en';

  return (
    <main id="main-content" className="wrap py-12 sm:py-16 max-w-3xl">
      <Link href={homeHref} className="text-xs font-semibold inline-block mb-6" style={{ color: 'var(--blue)' }}>
        {ar ? '← العودة إلى MO2 Development' : '← Back to MO2 Development'}
      </Link>

      {kind === 'privacy' ? (
        <article className="space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold">{ar ? 'سياسة الخصوصية' : 'Privacy Policy'}</h1>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
            {ar
              ? 'تلتزم شركة MO2 Development بحماية خصوصية بيانات زوار الموقع وعملائنا في منتجات MADAR ERP وMO2 Loyalty والحلول المخصصة.'
              : 'MO2 Development is committed to protecting the privacy of visitors and customers across MADAR ERP, MO2 Loyalty, and custom software solutions.'}
          </p>
          <div className="rounded-2xl border p-6 space-y-3 text-sm leading-relaxed" style={{ background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--sec)' }}>
            <h2 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
              {ar ? '1. البيانات التي نجمعها عبر نماذج التواصل' : '1. Information Submitted via Contact Forms'}
            </h2>
            <p>
              {ar
                ? 'عند إرسال طلب تجربة أو برمجة مخصصة، نستخدم الاسم ورقم الواتساب أو البريد الإلكتروني وتفاصيل المشروع فقط للتواصل معك وتجهيز العرض المطلوب، ولا نبيع أو نشارك بياناتك مع أي جهات تسويقية.'
                : 'When you request a demo or custom build, we collect your name, contact details, and project notes solely to respond and provision your trial. We never sell or share data with third-party marketers.'}
            </p>
            <h2 className="text-base font-bold pt-2" style={{ color: 'var(--ink)' }}>
              {ar ? '2. ملكية البيانات في الأنظمة المحلية' : '2. Data Ownership in Local-First Products'}
            </h2>
            <p>
              {ar
                ? 'في نظام مدار ERP، تبقى قاعدة البيانات التشغيلية والمحاسبية ملكًا كاملاً للمنشأة على أجهزتها أو خادمها المحلي (LAN).'
                : 'In MADAR ERP, your operational and accounting databases remain 100% owned and hosted on your own devices or local LAN server.'}
            </p>
            <p className="pt-2 text-xs">
              {ar ? `للاستفسارات: ${CONTACT_EMAIL} · واتساب: ${WHATSAPP_DISPLAY}` : `Questions: ${CONTACT_EMAIL} · WhatsApp: ${WHATSAPP_DISPLAY}`}
            </p>
          </div>
        </article>
      ) : (
        <article className="space-y-5">
          <h1 className="text-3xl sm:text-4xl font-bold">{ar ? 'الشروط والأحكام' : 'Terms of Service'}</h1>
          <div className="rounded-2xl border p-6 space-y-3 text-sm leading-relaxed" style={{ background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--sec)' }}>
            <h2 className="text-base font-bold" style={{ color: 'var(--ink)' }}>
              {ar ? '1. نطاق الخدمات والمنتجات' : '1. Scope of Software & Services'}
            </h2>
            <p>
              {ar
                ? 'توفر MO2 Development تراخيص استخدام أنظمة MADAR ERP وMO2 Loyalty وخدمات تطوير البرمجيات المخصصة وفق الاتفاق والباقة المعتمدة لكل عميل.'
                : 'MO2 Development provides licenses for MADAR ERP, MO2 Loyalty, and custom software engineering governed by each customer agreement and tier.'}
            </p>
            <h2 className="text-base font-bold pt-2" style={{ color: 'var(--ink)' }}>
              {ar ? '2. الأرقام التقديرية والعروض التوضيحية' : '2. Illustrative Demos & Estimates'}
            </h2>
            <p>
              {ar
                ? 'البيانات المعروضة داخل شاشات التجربة التفاعلية هي بيانات توضيحية، والنسب المذكورة لتحسن المبيعات هي نطاقات تقديرية تختلف حسب طبيعة النشاط وطريقة التشغيل.'
                : 'Figures inside interactive product previews are illustrative demo data, and projected ROI ranges depend on sector and campaign execution.'}
            </p>
            <p className="pt-2 text-xs">
              {ar ? `التواصل الرسمي: ${CONTACT_EMAIL} · ${WHATSAPP_DISPLAY}` : `Official contact: ${CONTACT_EMAIL} · ${WHATSAPP_DISPLAY}`}
            </p>
          </div>
        </article>
      )}
    </main>
  );
}
