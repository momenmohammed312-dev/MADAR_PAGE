'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import type { Locale } from '@/lib/site';
import { ArrowIcon, ClockIcon, HeroRibbonSvg } from '@/components/BrandSvgs';
import { ContactForm } from '@/components/ContactForm';
import { useComingSoon } from '@/components/Providers';
import { EASE, Reveal, WordReveal } from '@/components/MotionPrimitives';

export function Mo2HomePage({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';
  const prefix = ar ? '' : '/en';
  const { openComingSoon } = useComingSoon();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleCardPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const faqs = ar
    ? [
        {
          q: 'ما هي MO2 Development وما الذي يميز منتجاتها؟',
          a: 'MO2 استوديو هندسة برمجيات يبني منتجات عملية للشركات والمؤسسات في العالم العربي — مثل نظام مدار المحاسبي والتشغيلي الشامل (MADAR ERP)، ومنصة الولاء من المتصفح (MO2 Loyalty) — مع تصميم نظيف وأداء سريع وملكية كاملة للبيانات.',
        },
        {
          q: 'هل يعمل نظام مدار ERP لجميع الأنشطة أم للمصانع والتجارة فقط؟',
          a: 'مدار مصمم بنواة محاسبية موحدة (Universal Accounting ERP) وقوالب نشاط جاهزة؛ لذلك يناسب المدارس والجامعات والحضانات، المستشفيات والعيادات، المصانع والمخازن، شركات التوزيع والتجزئة، مكاتب المحاماة والمقاولات.',
        },
        {
          q: 'هل يعمل مدار بدون إنترنت وعلى أكثر من جهاز؟',
          a: 'نعم، مدار يعمل أوفلاين 100% على جهاز واحد أو عبر سيرفر محلي (LAN) يربط الاستقبال والكاشير والمحاسب والمدير في نفس الشبكة مع طابور رفع تلقائي للفاتورة الإلكترونية (ETA) عند عودة الإنترنت.',
        },
        {
          q: 'هل يحتاج عملاء MO2 Loyalty إلى تحميل تطبيق؟',
          a: 'لا إطلاقًا. العميل يمسح كود QR عند الكاشير أو الاستقبال، ويسجل برقم موبايله ورسالة تأكيد في أقل من 15 ثانية، ويفتح كارت عضويته الرقمي مباشرة من المتصفح.',
        },
        {
          q: 'كيف أطلب نظامًا مخصصًا لشركتي وكم تستغرق المدة؟',
          a: 'أرسل لنا فكرة مشروعك أو تواصل معنا عبر واتساب (+20 102 554 5211). نبدأ بتحليل المتطلبات وتحديد المراحل والمدة والباقة المناسبة ثم التصميم والتطوير والإطلاق.',
        },
      ]
    : [
        {
          q: 'What is MO2 Development and what makes its products different?',
          a: 'MO2 is a software products studio building practical systems for businesses across the Arab world — including MADAR Universal Accounting ERP and MO2 Loyalty — focused on clean UX, speed, and full data ownership.',
        },
        {
          q: 'Does MADAR ERP work for non-retail businesses like schools and clinics?',
          a: 'Yes. MADAR uses a single Universal Core GL Engine paired with ready industry templates — serving schools, universities, nurseries, clinics, hospitals, factories, warehouses, law firms, and multi-branch enterprises.',
        },
        {
          q: 'Can MADAR run offline and across multiple devices on a local network?',
          a: 'Yes. MADAR runs 100% offline-first on a single machine or over a local LAN server linking reception, cashier, accountant, and management, with automatic ETA e-invoice queuing when online.',
        },
        {
          q: 'Do MO2 Loyalty customers have to download an app?',
          a: 'No app download required. Customers scan a QR code at checkout, verify with phone + OTP in under 15 seconds, and use their digital membership pass straight from their mobile browser.',
        },
        {
          q: 'How can I request custom software for my organization?',
          a: 'Send your project idea using the form below or message us directly on WhatsApp (+20 102 554 5211). We scope your workflow, design the architecture, build in clear milestones, and launch.',
        },
      ];

  const madarChips = ar
    ? [
        'المحاسبة والأستاذ العام',
        'المبيعات ونقاط البيع',
        'المخزون والتصنيع',
        'الموارد البشرية والرواتب',
        'الشيكات والضرائب',
        'المستشار الذكي',
        'لكل القطاعات',
      ]
    : [
        'Accounting & GL',
        'Sales & POS',
        'Inventory & BOM',
        'HR & Payroll',
        'Cheques & Tax (ETA)',
        'AI Advisor',
        'All Sectors',
      ];

  const madarPoints = ar
    ? [
        'أوفلاين 100% + سيرفر محلي LAN وطابور الفاتورة الإلكترونية',
        'دورة الشيكات كاملة، إيراد مؤجل آلي، وعرض مزدوج نقدي واستحقاق',
        'محقق «ليه الرقم ده؟» بشرح عربي ورقابة مالية ذكية ضد التلاعب',
      ]
    : [
        '100% offline-first + local LAN multi-user & auto ETA queue',
        'Full cheque lifecycle, auto deferred revenue & cash vs. accrual',
        '"Why this number?" instant audit drill-down & anti-fraud AI',
      ];

  return (
    <main id="main-content" className="wrap">
      {/* HERO */}
      <header className="grid grid-cols-1 md:grid-cols-[1.05fr_0.95fr] gap-6 md:gap-8 items-center pt-7 sm:pt-12 md:pt-[76px] pb-6 min-h-[480px] md:min-h-[600px] relative overflow-x-clip">
        <div className="relative z-10 min-w-0">
          <h1
            className={`font-medium tracking-[-0.04em] ${
              ar
                ? 'text-[clamp(2.25rem,8vw,4.5rem)] leading-[1.3] font-bold'
                : 'text-[clamp(2.3rem,6.2vw,5.75rem)] leading-[1.08]'
            }`}
          >
            <WordReveal
              immediate
              as="span"
              text={ar ? 'رؤيتك،' : 'Your vision,'}
              className="block"
            />
            <WordReveal
              immediate
              as="span"
              delay={0.18}
              text={ar ? 'هندستنا.' : 'our engineering.'}
              className="block pb-[0.16em] -mb-[0.16em]"
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.34, ease: EASE }}
            className="mt-7 max-w-[460px] text-[15px] sm:text-base leading-relaxed"
            style={{ color: 'var(--sec)' }}
          >
            <strong style={{ color: 'var(--ink)' }}>
              {ar ? 'نبني منتجات برمجية حديثة' : 'We build modern software products'}
            </strong>{' '}
            {ar
              ? '— تركز على الجودة والسرعة والإنتاجية، لتسبق سوقك بخطوات.'
              : '— focused on quality, speed, and productivity to keep you ahead of your market.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44, ease: EASE }}
            className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3.5 sm:p-2 sm:-mx-2"
          >
            <motion.a
              href="#products"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mo2-btn w-full sm:w-auto"
            >
              <span>{ar ? 'استكشف المنتجات' : 'Explore Products'}</span>
              <ArrowIcon />
            </motion.a>
            <motion.a
              href="#custom"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mo2-btn mo2-btn-alt w-full sm:w-auto"
            >
              <span>{ar ? 'اطلب برمجية مخصصة' : 'Request Custom Software'}</span>
              <ArrowIcon />
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="art-float pointer-events-none flex items-center justify-center md:justify-end h-[360px] md:h-[540px] max-md:absolute max-md:inset-0 max-md:h-full max-md:opacity-30 max-md:blur-[5px] max-md:z-0"
        >
          <HeroRibbonSvg />
        </motion.div>
      </header>

      {/* OUR PRODUCTS */}
      <section id="products" className="mt-20 md:mt-[120px]">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-5">
          <WordReveal
            as="h2"
            text={ar ? 'منتجاتنا' : 'Our Products'}
            className="text-3xl sm:text-[52px] sm:leading-[56px] font-semibold sm:font-medium tracking-[-0.03em]"
          />
          <Reveal delay={0.1}>
            <span className="inline-flex items-center gap-2 text-sm font-medium" style={{ color: 'var(--sec)' }}>
              <i
                className="w-2 h-2 rounded-full inline-block"
                style={{
                  background: 'linear-gradient(135deg, var(--blue), var(--red), var(--gold))',
                  boxShadow: '0 0 12px color-mix(in srgb, var(--blue) 60%, transparent)',
                }}
                aria-hidden="true"
              />
              <span>{ar ? 'من الفكرة إلى الأثر' : 'From ideas to impact'}</span>
            </span>
          </Reveal>
        </div>

        <div className="mt-8 sm:mt-12 grid grid-cols-1 lg:grid-cols-[1.38fr_1fr] gap-4 sm:gap-5">
          {/* MADAR ERP BIG CARD */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.65, ease: EASE }}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: EASE } }}
            className="lg:row-span-2 flex"
          >
          <Link
            href={`${prefix}/madar`}
            onPointerMove={handleCardPointerMove}
            className="group relative overflow-hidden rounded-[20px] border p-6 sm:p-8 flex flex-col justify-between w-full min-h-[340px] lg:min-h-[660px]"
            style={{
              background: 'var(--bg)',
              borderColor: 'var(--line)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(460px circle at var(--mx, 100%) var(--my, 100%), color-mix(in srgb, var(--blue) 18%, transparent), transparent 65%)',
              }}
            />
            <div className="relative z-10 max-w-[470px]">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-2xl sm:text-[30px] font-semibold tracking-tight">
                  {ar ? 'مدار ERP' : 'Madar ERP'}
                </h3>
                <span
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full border"
                  style={{
                    background: 'var(--surface)',
                    borderColor: 'var(--line)',
                    color: 'var(--sec)',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--blue)' }} />
                  <span>{ar ? 'متاح الآن' : 'Live'}</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                {ar
                  ? 'نظام ERP محاسبي وتشغيلي شامل لكل القطاعات في العالم العربي — المدارس والجامعات، العيادات والمستشفيات، المصانع والمخازن، والشركات متعددة الفروع.'
                  : 'Universal Accounting & Operations ERP built for every sector across the Arab world — schools, universities, clinics, hospitals, factories, warehouses, and enterprises.'}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {madarChips.map((chip) => (
                  <span
                    key={chip}
                    className="text-[11.5px] px-2.5 py-1 rounded-lg border"
                    style={{
                      background: 'var(--surface)',
                      borderColor: 'var(--line)',
                      color: 'var(--sec)',
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </div>

              <ul className="mt-5 grid gap-2.5 text-[13px] leading-relaxed" style={{ color: 'var(--sec)' }}>
                {madarPoints.map((pt) => (
                  <li key={pt} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{ background: 'var(--blue)', boxShadow: '0 0 8px var(--blue)' }}
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <span
              className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:text-[var(--blue)]"
            >
              <span>{ar ? 'اعرف المزيد عن مدار ERP' : 'Explore Madar ERP'}</span>
              <ArrowIcon />
            </span>

            <svg
              className="pointer-events-none absolute inset-inline-end-0 bottom-0 w-[60%] opacity-85 transition-all duration-500 group-hover:scale-105 group-hover:-translate-y-1.5"
              viewBox="0 0 360 322"
              fill="none"
              stroke="currentColor"
              strokeOpacity=".2"
              aria-hidden="true"
            >
              <polygon points="74,140 162,98 232,132 144,174" />
              <polygon points="144,174 232,132 232,150 144,192" />
              <polygon points="74,140 144,174 144,192 74,158" />
              <polygon points="164,184 252,142 322,176 234,218" />
              <polygon points="234,218 322,176 322,194 234,236" />
              <polygon points="18,214 114,168 188,204 92,250" />
              <polygon points="92,250 188,204 188,224 92,270" />
              <polygon points="116,260 212,214 286,250 190,296" />
              <g className="madar-cross">
                <line x1="94" y1="209" x2="112" y2="209" stroke="#3794FF" strokeOpacity="1" strokeWidth="2" />
                <line x1="103" y1="200" x2="103" y2="218" stroke="#3794FF" strokeOpacity="1" strokeWidth="2" />
              </g>
            </svg>
          </Link>
          </motion.div>

          {/* MO2 LOYALTY CARD */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: EASE } }}
            className="flex"
          >
          <Link
            href={`${prefix}/loyalty`}
            onPointerMove={handleCardPointerMove}
            className="group relative overflow-hidden rounded-[20px] border p-6 sm:p-8 flex flex-col justify-between w-full min-h-[290px]"
            style={{
              background: 'var(--bg)',
              borderColor: 'var(--line)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(420px circle at var(--mx, 100%) var(--my, 100%), color-mix(in srgb, var(--orange) 18%, transparent), transparent 65%)',
              }}
            />
            <div className="relative z-10 max-w-[380px]">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-2xl sm:text-[30px] font-semibold tracking-tight">MO2 Loyalty</h3>
                <span
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full border"
                  style={{
                    background: 'var(--surface)',
                    borderColor: 'var(--line)',
                    color: 'var(--sec)',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--orange)' }} />
                  <span>{ar ? 'نظام ولاء شامل' : 'Live Platform'}</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                {ar
                  ? 'حوّل كل عميل جديد لعميل دائم بنظام ولاء ونقاط باسم وهوية مشروعك — يشتغل من المتصفح فوراً بدون تحميل تطبيق.'
                  : 'Turn first-time buyers into loyal regulars with a browser-based points and rewards system branded around your business.'}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {(ar
                  ? ['بدون تحميل تطبيق', 'كارت QR ذكي', 'لكل المجالات']
                  : ['Zero App Download', 'QR Membership', 'All Industries']
                ).map((chip) => (
                  <span
                    key={chip}
                    className="text-[11.5px] px-2.5 py-1 rounded-lg border"
                    style={{
                      background: 'var(--surface)',
                      borderColor: 'var(--line)',
                      color: 'var(--sec)',
                    }}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:text-[var(--orange)]">
              <span>{ar ? 'اكتشف MO2 Loyalty' : 'Explore MO2 Loyalty'}</span>
              <ArrowIcon />
            </span>

            <svg
              className="pointer-events-none absolute inset-inline-end-0 bottom-0 w-[48%] opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:-rotate-2"
              viewBox="0 0 360 322"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="180" cy="161" r="118" stroke="currentColor" strokeOpacity=".15" />
              <ellipse cx="180" cy="161" rx="118" ry="38" stroke="currentColor" strokeOpacity=".15" />
              <path
                d="M 52 246 C 88 140 144 48 196 56 C 244 64 258 178 312 222"
                stroke="#e8622c"
                strokeWidth="9"
                strokeLinecap="round"
                strokeOpacity=".35"
              />
              <path
                className="loyalty-wave"
                d="M 52 246 C 88 140 144 48 196 56 C 244 64 258 178 312 222"
                stroke="#e8622c"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          </motion.div>

          {/* VIRTUAL DESIGN COMING SOON CARD */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.14 }}
            transition={{ duration: 0.65, delay: 0.16, ease: EASE }}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: EASE } }}
            className="flex"
          >
          <button
            type="button"
            onClick={() => openComingSoon('Virtual Design')}
            onPointerMove={handleCardPointerMove}
            className="group relative overflow-hidden rounded-[20px] border p-6 sm:p-8 flex flex-col justify-between w-full min-h-[280px] text-start"
            style={{
              background: 'var(--bg)',
              borderColor: 'var(--line)',
            }}
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{
                background:
                  'radial-gradient(420px circle at var(--mx, 100%) var(--my, 100%), color-mix(in srgb, var(--gold) 18%, transparent), transparent 65%)',
              }}
            />
            <div className="relative z-10 max-w-[380px]">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-2xl sm:text-[30px] font-semibold tracking-tight">Virtual Design</h3>
                <span
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-medium px-2.5 py-1 rounded-full border"
                  style={{
                    background: 'var(--surface)',
                    borderColor: 'var(--line)',
                    color: 'var(--sec)',
                  }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--gold)' }} />
                  <span>{ar ? 'قريبًا' : 'Coming Soon'}</span>
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                {ar
                  ? 'مساحة تصميم بصري تفاعلية تحوّل الأفكار إلى عروض وتصاميم مصقولة جاهزة للعملاء في دقائق.'
                  : 'Interactive visual design workspace that turns concepts into polished, client-ready visuals and presentations in minutes.'}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {(ar ? ['نماذج سريعة', 'جودة بصرية', 'جاهز للهوية'] : ['Rapid Concepts', 'Visual Polish', 'Brand Ready']).map(
                  (chip) => (
                    <span
                      key={chip}
                      className="text-[11.5px] px-2.5 py-1 rounded-lg border"
                      style={{
                        background: 'var(--surface)',
                        borderColor: 'var(--line)',
                        color: 'var(--sec)',
                      }}
                    >
                      {chip}
                    </span>
                  ),
                )}
              </div>
            </div>

            <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors group-hover:text-[var(--gold)]">
              <span>{ar ? 'قريبًا' : 'Coming Soon'}</span>
              <ClockIcon />
            </span>

            <svg
              className="pointer-events-none absolute inset-inline-end-0 bottom-0 w-[48%] opacity-85 transition-transform duration-500 group-hover:scale-105 group-hover:-translate-y-1.5"
              viewBox="0 0 360 322"
              fill="none"
              aria-hidden="true"
            >
              <polygon points="180,82 280,136 280,244 180,298 80,244 80,136" stroke="currentColor" strokeOpacity=".18" />
              <line x1="180" y1="82" x2="180" y2="190" stroke="currentColor" strokeOpacity=".18" />
              <line x1="80" y1="136" x2="180" y2="190" stroke="currentColor" strokeOpacity=".18" />
              <line x1="280" y1="136" x2="180" y2="190" stroke="currentColor" strokeOpacity=".18" />
              <polygon className="diamond-bob" points="180,32 194,48 180,64 166,48" fill="#D4B268" />
            </svg>
          </button>
          </motion.div>
        </div>
      </section>

      {/* WHY MO2 */}
      <section id="why" className="mt-20 md:mt-[120px]">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <WordReveal
            as="h2"
            text={ar ? 'لماذا MO2؟' : 'Why MO2?'}
            className="text-3xl sm:text-[52px] sm:leading-[56px] font-semibold sm:font-medium tracking-[-0.03em]"
          />
          <Reveal delay={0.1}>
            <span className="text-sm font-medium" style={{ color: 'var(--sec)' }}>
              {ar ? 'لأن الجودة تصنع الفارق.' : 'Because quality matters.'}
            </span>
          </Reveal>
        </div>

        <div className="mt-8 sm:mt-12">
          {[
            {
              title: ar ? 'تعمل فعليًا في شركات ومؤسسات حقيقية' : 'Proven across real businesses & enterprises',
              desc: ar
                ? 'مصممة للعمليات اليومية في التجارة والتوزيع والتصنيع والتعليم والخدمات والمؤسسات متعددة الفروع — مش مجرد عروض تجريبية.'
                : 'Built for daily operations across retail, distribution, manufacturing, education, clinics, and multi-branch organizations — not just demos.',
              tag: ar ? 'واقعية وعملية' : 'Real-world scale',
            },
            {
              title: ar ? 'ملكية كاملة للبيانات واعتمادية بدون توقف' : 'Full data ownership & zero-downtime reliability',
              desc: ar
                ? 'بنية محلية وهجينة تضمن خصوصية بياناتك الكاملة وتحكمك التام واستمرارية العمل بدون انقطاع.'
                : 'Local-first and hybrid architectures that keep your data private, under your control, and always running.',
              tag: ar ? 'ملكية البيانات' : 'Data ownership',
            },
            {
              title: ar ? 'مصممة للسرعة والجودة والميزة التنافسية' : 'Built for speed, quality, and competitive edge',
              desc: ar
                ? 'تصميم نظيف وأداء سريع عشان فريقك يتحرك أسرع.'
                : 'Clean design and fast performance, so your team moves faster.',
              tag: ar ? 'منتج حقيقي' : 'Product',
            },
          ].map((row, idx) => (
            <Reveal key={row.tag} delay={idx * 0.08}>
              <div
                className="grid grid-cols-1 md:grid-cols-[34%_40%_26%] gap-3 py-7 px-3 border-t last:border-b rounded-xl transition-colors hover:bg-[var(--surface)]"
                style={{ borderColor: 'var(--line)' }}
              >
                <h3 className="text-lg sm:text-[21px] font-semibold sm:font-medium">{row.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                  {row.desc}
                </p>
                <b className="text-base sm:text-xl font-semibold md:text-end self-center">{row.tag}</b>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATEMENT BAND */}
      <Reveal>
        <div
          className="mt-20 md:mt-[120px] rounded-[26px] sm:rounded-[40px] overflow-hidden relative min-h-[260px] sm:min-h-[420px] flex items-end p-7 sm:p-12 text-[#faf8f8]"
          style={{
            background: 'radial-gradient(ellipse at 80% 20%, #1d3a8a 0, #0f1530 45%, #07080f 100%)',
          }}
        >
          <svg
            className="absolute inset-inline-end-0 top-0 h-full w-[56%] opacity-85 pointer-events-none"
            viewBox="0 0 400 440"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#fff" strokeOpacity=".14">
              <rect x="150" y="50" width="130" height="190" rx="65" />
              <rect x="250" y="150" width="130" height="190" rx="65" />
              <rect x="50" y="200" width="130" height="190" rx="65" />
            </g>
            <path d="M215 40 V260 C215 330 315 330 315 260 V120" stroke="#D4B268" strokeWidth="3" strokeLinecap="round" />
          </svg>

          <WordReveal
            as="h2"
            text={ar ? 'نبني منتجات برمجية حديثة — مُهندَسة لتدوم.' : 'We build modern software products — engineered to last.'}
            className="relative z-10 text-[clamp(1.65rem,4.5vw,3.35rem)] leading-[1.2] font-semibold sm:font-medium max-w-[660px]"
          />
        </div>
      </Reveal>

      {/* FAQ SECTION (AEO & SEO) */}
      <section id="faq" className="mt-20 md:mt-[120px] max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <WordReveal
            as="h2"
            text={ar ? 'أسئلة شائعة' : 'Frequently Asked Questions'}
            className="text-3xl sm:text-4xl font-semibold tracking-tight"
          />
          <p className="mt-3 text-sm" style={{ color: 'var(--sec)' }}>
            {ar
              ? 'إجابات واضحة عن منتجات MO2 Development وتشغيل الأنظمة في شركتك.'
              : 'Clear answers about MO2 Development products and deployment.'}
          </p>
        </div>

        <div className="grid gap-3">
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-2xl border overflow-hidden transition-colors"
                style={{
                  background: 'var(--surface)',
                  borderColor: isOpen ? 'var(--blue)' : 'var(--line)',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 text-start font-semibold text-sm sm:text-base"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    style={{ color: 'var(--sec)' }}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-sm leading-relaxed" style={{ color: 'var(--sec)' }}>
                        {item.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* CUSTOM SOFTWARE CTA */}
      <section id="custom" className="mt-20 md:mt-[120px] text-center flex flex-col items-center">
        <WordReveal
          as="h2"
          text={ar ? 'عندك فكرة مخصصة؟ يلا نبنيها سوا.' : 'Have a custom idea in mind? Let’s build it together.'}
          className="text-2xl sm:text-[44px] sm:leading-[50px] font-semibold sm:font-medium max-w-[760px]"
        />

        <div className="mt-6 sm:mt-9 grid grid-cols-3 gap-2 sm:gap-4 w-full max-w-[820px] text-center sm:text-start">
          {[
            { n: '1', t: ar ? 'احكي لنا فكرتك' : 'Tell us your idea' },
            { n: '2', t: ar ? 'نصمم ونبني' : 'We design & build' },
            { n: '3', t: ar ? 'تنطلق وتكبر' : 'Launch & grow' },
          ].map((step) => (
            <div
              key={step.n}
              className="rounded-xl sm:rounded-none border sm:border-0 sm:border-s p-3 sm:px-4 sm:py-1 text-xs sm:text-sm"
              style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
            >
              <small className="block font-bold mb-1" style={{ color: 'var(--blue)' }}>
                {step.n}
              </small>
              <span>{step.t}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 w-full flex justify-center">
          <ContactForm locale={locale} defaultProduct="Custom Software" accent="blue" />
        </div>
      </section>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'Organization',
                name: 'MO2 Development',
                url: 'https://mo2development.vercel.app/',
                email: 'momenmohammed132@icloud.com',
                telephone: '+201025545211',
                sameAs: ['https://github.com/momenmohammed312-dev'],
              },
              {
                '@type': 'FAQPage',
                mainEntity: faqs.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: f.a,
                  },
                })),
              },
            ],
          }),
        }}
      />
    </main>
  );
}
