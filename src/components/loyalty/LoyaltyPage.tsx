'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  BarChart3,
  BellRing,
  Building2,
  CheckCircle2,
  Coffee,
  Dumbbell,
  Palette,
  Pill,
  PlugZap,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';
import { WHATSAPP_URL, type Locale } from '@/lib/site';
import { ArrowIcon } from '@/components/BrandSvgs';
import { ContactForm } from '@/components/ContactForm';
import { Counter, EASE, Reveal, WordReveal } from '@/components/MotionPrimitives';

export function LoyaltyPage({ locale }: { locale: Locale }) {
  const ar = locale === 'ar';

  const industries = ar
    ? [
        {
          id: 'pharmacy',
          label: 'الصيدليات ومستحضرات التجميل',
          icon: Pill,
          rule: 'استثناء الأدوية قليلة الهامش · 2x نقاط على العناية بالبشرة والشعر',
          body: 'نقاط على المشتريات اليومية، استثناء الأدوية قليلة الهامش، ومضاعفة النقاط على منتجات العناية بالبشرة والشعر لتشجيع العملاء يرجعوا لصيدليتك دايمًا.',
        },
        {
          id: 'gym',
          label: 'الجيم والنوادي الرياضية',
          icon: Dumbbell,
          rule: 'نقاط التجديد والحضور + مكافآت ترشيح الأصدقاء + شرائح VIP',
          body: 'مكافأة الأعضاء على تجديد الاشتراك، حضور الحصص، شراء المكملات، أو ترشيح أصدقاء، مع ترقية تلقائية لشرائح VIP.',
        },
        {
          id: 'supermarket',
          label: 'السوبرماركت ومحلات التجزئة',
          icon: ShoppingCart,
          rule: 'باركود 1D سريع على الكاشير + بونص الفاتورة + عكس تلقائي للمرتجع',
          body: 'كارت عضوية بباركود سريع على الكاشير، قواعد نقاط ذكية لكل قسم، بونص على حجم الفاتورة، وتعامل دقيق مع المرتجعات.',
        },
        {
          id: 'cafe',
          label: 'الكافيهات والمطاعم',
          icon: Coffee,
          rule: 'تسجيل فوري من QR الطاولة + عرض المنيو والمكافآت في ثوانٍ',
          body: 'تسجيل فوري من QR الطاولة أو الكاشير، عرض المنيو والمكافآت، وتحويل الزبون العابر لعميل أسبوعي.',
        },
        {
          id: 'clinic',
          label: 'العيادات ومراكز التجميل والسبا',
          icon: Stethoscope,
          rule: 'نقاط على الجلسات + تنبيهات تلقائية ترجع العميل لحجز جلسته الجاية',
          body: 'نقاط على الجلسات والخدمات، عروض حصرية للعملاء الدائمين، وتنبيهات تلقائية ترجّع العميل لحجز جلسته الجاية.',
        },
        {
          id: 'fashion',
          label: 'الملابس والإكسسوارات والإلكترونيات',
          icon: ShoppingBag,
          rule: 'شرائح حسب إجمالي الإنفاق + كوبونات موسمية ذكية',
          body: 'شرائح عملاء حسب إجمالي الإنفاق، كوبونات خصم للمشتريات الجاية، وعروض موسمية مخصصة.',
        },
        {
          id: 'group',
          label: 'المجموعات التجارية وأصحاب أكثر من براند',
          icon: Building2,
          rule: 'شبكة ولاء مشتركة: اجمع في براند واستبدل في أي براند بالشبكة',
          body: 'شبكة ولاء مشتركة تخلي العميل يجمع نقاط في فرع أو براند ويستبدلها في براند تاني تابع لنفس المجموعة.',
        },
      ]
    : [
        {
          id: 'pharmacy',
          label: 'Pharmacies & Cosmetics',
          icon: Pill,
          rule: 'Exclude low-margin meds · 2x points on skincare & haircare',
          body: 'Award points on everyday essentials while excluding thin-margin prescription items and doubling points on high-margin beauty & skincare.',
        },
        {
          id: 'gym',
          label: 'Gyms & Fitness Clubs',
          icon: Dumbbell,
          rule: 'Renewal + class check-in points + referral rewards + VIP tiers',
          body: 'Reward members for subscription renewals, class attendance, supplement purchases, and friend referrals with automatic VIP upgrades.',
        },
        {
          id: 'supermarket',
          label: 'Supermarkets & Retail',
          icon: ShoppingCart,
          rule: 'Fast 1D barcode scan + basket bonuses + partial refund reversal',
          body: 'Instant barcode membership card at checkout, category-level point rules, minimum bill thresholds, and automated return point reversals.',
        },
        {
          id: 'cafe',
          label: 'Cafés & Restaurants',
          icon: Coffee,
          rule: 'Table QR instant join + digital menu & rewards in browser',
          body: 'Instant registration from table QR or counter, menu & reward showcase, turning walk-in guests into weekly regulars.',
        },
        {
          id: 'clinic',
          label: 'Clinics, Beauty & Spa Centers',
          icon: Stethoscope,
          rule: 'Session points + automated reminders for next booking',
          body: 'Points on sessions and treatments, exclusive VIP offers for loyal clients, and smart reminders bringing patients back for follow-ups.',
        },
        {
          id: 'fashion',
          label: 'Fashion, Accessories & Electronics',
          icon: ShoppingBag,
          rule: 'Spend-based tiers + targeted seasonal discount vouchers',
          body: 'Automatic customer tiers based on total spend, targeted discount vouchers for repeat orders, and seasonal campaigns.',
        },
        {
          id: 'group',
          label: 'Multi-Brand Retail Groups',
          icon: Building2,
          rule: 'Cross-brand network: earn at one branch, redeem across the group',
          body: 'Shared loyalty network allowing customers to earn points at one branch or brand and redeem seamlessly across your entire group.',
        },
      ];

  const [activeIndustryId, setActiveIndustryId] = useState(industries[0].id);
  const activeIndustry = industries.find((i) => i.id === activeIndustryId) || industries[0];

  // 3D hero phone tilt
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Interactive Cashier Simulator state
  const [cashierTab, setCashierTab] = useState<'redeem' | 'log'>('redeem');
  const [voucherCode, setVoucherCode] = useState('987654');
  const [redeemState, setRedeemState] = useState<'PENDING' | 'APPROVED' | 'REJECTED'>('PENDING');
  const [shiftLog, setShiftLog] = useState<Array<{ time: string; label: string; status: string; tone: 'mint' | 'coral' | 'neutral' }>>([
    { time: '14:18', label: '#987654', status: ar ? 'بانتظار التأكيد' : 'PENDING', tone: 'neutral' },
    { time: '14:04', label: '#441209', status: ar ? 'تم الاعتماد' : 'APPROVED', tone: 'mint' },
  ]);

  const [billAmount, setBillAmount] = useState('320');
  const [custPhone, setCustPhone] = useState('+20 106 555 0192');
  const [manualLogs, setManualLogs] = useState<Array<{ time: string; label: string; pts: string }>>([
    { time: '14:12', label: '+20 106...0192', pts: '+240 PTS' },
  ]);

  // Interactive Owner Dashboard manual credits
  const [cust1Pts, setCust1Pts] = useState(1240);
  const [cust2Pts, setCust2Pts] = useState(980);

  // Live voucher timer countdown
  const [secondsLeft, setSecondsLeft] = useState(3582);
  useEffect(() => {
    const id = setInterval(() => setSecondsLeft((s) => (s > 1 ? s - 1 : 3599)), 1000);
    return () => clearInterval(id);
  }, []);
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const nowTime = () => {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  };

  const billVal = Math.max(0, Number(billAmount) || 0);

  const features = ar
    ? [
        {
          icon: Smartphone,
          title: 'بدون تحميل تطبيق',
          desc: 'العميل بيسجل برقم موبايله ورسالة تأكيد (OTP) في أقل من 15 ثانية وبيفتح محفظته مباشرة من المتصفح.',
        },
        {
          icon: ShieldCheck,
          title: 'كارت عضوية رقمي بخصوصية كاملة',
          desc: 'كارت أنيق فيه QR وباركود برقم عضوية خاص للعميل، بيتمسح على الكاشير في ثانية بدون ما يكشف رقم موبايله.',
        },
        {
          icon: Palette,
          title: 'بهوية مشروعك بالكامل',
          desc: 'ألوانك، شعارك، ولغتك (عربي وإنجليزي) — العميل بيحس إن ده نظام البراند بتاعك إنت.',
        },
        {
          icon: Activity,
          title: 'قواعد نقاط مرنة على مقاس ربحيتك',
          desc: 'تحكّم كامل في إيه اللي يدي نقاط وإيه اللي يستثنى، ومضاعفة النقاط على الأقسام أو الخدمات اللي هامش ربحها أعلى.',
        },
        {
          icon: BellRing,
          title: 'تنبيهات ترجّع العميل تلقائيًا',
          desc: 'نظام ذكي لصلاحية النقاط بيبعت رسالة للعميل قبل ما نقاطه تنتهي عشان يفتكر يرجع ويشتري تاني.',
        },
        {
          icon: CheckCircle2,
          title: 'رقابة كاملة على الفروع والكاشير',
          desc: 'صلاحيات منفصلة (مالك، مدير، كاشير)، سجل واضح لكل حركة، وحد يومي أقصى للنقاط اليدوية لمنع أي أخطاء أو تلاعب.',
        },
        {
          icon: QrCode,
          title: 'حملات وعروض واستوديو QR',
          desc: 'إطلاق عروض وكوبونات في لحظات، وتجهيز أكواد QR جاهزة للطباعة لكل فرع أو كاونتر.',
        },
        {
          icon: PlugZap,
          title: 'ربط مرن أو تشغيل فوري',
          desc: 'يشتغل بربط مباشر مع نظام الكاشير عندك (API)، أو يشتغل فوراً بالوضع اليدوي في نفس اليوم بدون أي تعقيد.',
        },
      ]
    : [
        {
          icon: Smartphone,
          title: 'Zero App Download',
          desc: 'Customers join with phone + OTP in under 15 seconds and open their digital loyalty wallet directly in the browser.',
        },
        {
          icon: ShieldCheck,
          title: 'Privacy-First Digital Card',
          desc: 'Clean QR + 1D barcode pass with a unique member ID — scanned in 1 second at checkout without exposing phone numbers.',
        },
        {
          icon: Palette,
          title: '100% Your Brand Identity',
          desc: 'Your colors, your logo, and bilingual Arabic/English — customers feel it is your own proprietary loyalty system.',
        },
        {
          icon: Activity,
          title: 'Margin-Protected Point Rules',
          desc: 'Full control over eligible items, exclusions, minimum bills, and bonus multipliers on higher-margin categories.',
        },
        {
          icon: BellRing,
          title: 'Automated Expiry Win-Back Alerts',
          desc: 'Smart point-expiry alerts remind customers before points expire so they come back and buy again.',
        },
        {
          icon: CheckCircle2,
          title: 'Branch & Cashier Anti-Abuse Control',
          desc: 'Role-based permissions (Owner, Manager, Cashier), full ledger audit trail, and daily manual-credit caps.',
        },
        {
          icon: QrCode,
          title: 'Instant Campaigns & QR Studio',
          desc: 'Launch flash vouchers and print-ready QR posters for every counter, table, or branch in seconds.',
        },
        {
          icon: PlugZap,
          title: 'POS API Integration or Day-1 Standalone',
          desc: 'Sync automatically with your existing POS via API, or launch standalone the very same day with zero IT setup.',
        },
      ];

  return (
    <main id="main-content" className="wrap">
      {/* HERO */}
      <header className="pt-10 sm:pt-14 pb-12 grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-10 items-center">
        <div>
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-bold mb-5"
            style={{
              background: 'color-mix(in srgb, var(--orange) 12%, var(--surface))',
              borderColor: 'color-mix(in srgb, var(--orange) 38%, var(--line))',
              color: 'var(--orange)',
            }}
          >
            <span>MO2 LOYALTY</span>
            <span style={{ color: 'var(--muted)' }}>•</span>
            <span style={{ color: 'var(--ink)' }}>{ar ? 'بدون تحميل تطبيق' : 'Zero App Download'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.22] tracking-tight">
            <WordReveal
              immediate
              as="span"
              text={ar ? 'حوّل كل عميل جديد لعميل دائم..' : 'Turn every first-time buyer'}
              className="block"
            />
            <WordReveal
              immediate
              as="span"
              delay={0.2}
              text={ar ? 'بنظام ولاء ونقاط باسم وهوية مشروعك' : 'into a loyal regular — under your brand'}
              className="block mt-1"
              style={{ color: 'var(--orange)' }}
            />
          </h1>

          <Reveal delay={0.26}>
            <p className="mt-5 text-base sm:text-lg leading-relaxed max-w-2xl" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'منصة ولاء ذكية بتشتغل من المتصفح فوراً بدون تحميل تطبيق، تناسب كل المجالات — من الكافيهات والسوبرماركت لحد الصيدليات، الجيمات، العيادات، ومحلات التجزئة — عشان تزوّد تكرار الزيارات وترفع مبيعاتك بأقل مجهود.'
                : 'A smart loyalty & rewards platform running directly in the browser with zero app downloads — tailored for cafés, supermarkets, pharmacies, gyms, clinics, and retail to boost repeat visits and grow sales effortlessly.'}
            </p>
          </Reveal>

          <Reveal delay={0.34}>
            <div className="mt-7 flex flex-col sm:flex-row flex-wrap gap-3.5">
              <motion.a
                href="#contact-loyalty"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="mo2-btn mo2-btn-orange"
              >
                <span>{ar ? 'اطلب تجربة مجانية' : 'Request Free Trial'}</span>
                <ArrowIcon />
              </motion.a>
              <motion.a
                href="#explorer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="mo2-btn mo2-btn-alt mo2-btn-alt-orange"
              >
                <span>{ar ? 'شاهد عرض توضيحي' : 'Interactive Product Demo'}</span>
              </motion.a>
            </div>
          </Reveal>
        </div>

        {/* Interactive 3D Pass Phone (Strictly in MO2 Neutral Surfaces + Orange Accent) */}
        <div
          className="flex justify-center items-center py-4"
          style={{ perspective: '1100px' }}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            setTilt({ x: x * 10, y: -y * 8 });
          }}
          onPointerLeave={() => setTilt({ x: 0, y: 0 })}
        >
          <div
            className="relative transition-transform duration-200 ease-out"
            style={{ transform: `rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}
          >
            {/* Floating Chips */}
            <div
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold shadow-lg absolute -top-3 -end-6 z-20"
              style={{ background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--orange)' }} />
              <span>{ar ? 'استبدال في أقل من 5 ثوانٍ' : 'Redeem in < 5s'}</span>
            </div>
            <div
              className="hidden sm:inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold shadow-lg absolute bottom-20 -start-8 z-20"
              style={{ background: 'var(--surface)', borderColor: 'var(--line)', color: 'var(--ink)' }}
            >
              <span className="w-2 h-2 rounded-full" style={{ background: 'var(--emerald)' }} />
              <span>{ar ? '+180 نقطة · مباشر' : '+180 pts · Live'}</span>
            </div>

            <div
              className="w-[280px] rounded-[42px] p-3 border shadow-2xl"
              style={{
                background: 'var(--surface)',
                borderColor: 'color-mix(in srgb, var(--orange) 35%, var(--line))',
              }}
            >
              <div
                className="rounded-[32px] p-4 flex flex-col gap-3 border"
                style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
              >
                <div className="flex items-center justify-between text-[11px] font-semibold" style={{ color: 'var(--muted)' }}>
                  <span>9:41</span>
                  <span className="w-14 h-2.5 rounded-full" style={{ background: 'var(--line)' }} />
                  <span>100%</span>
                </div>

                {/* Branded Pass Card */}
                <div
                  className="rounded-2xl p-4 text-white"
                  style={{
                    background: 'linear-gradient(135deg, #e8622c 0%, #c23f3f 100%)',
                  }}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="font-bold text-base">{ar ? 'سالم حسن' : 'Salem Hassan'}</div>
                      <div className="text-[11px] opacity-85">
                        {ar ? 'عضو ذهبي · #48291' : 'Gold Member · #48291'}
                      </div>
                    </div>
                    <div className="w-10 h-10 bg-white rounded-lg p-1.5 text-[#0a0a0a]">
                      <QrCode className="w-full h-full" />
                    </div>
                  </div>
                  <div className="h-px bg-white/20 my-3" />
                  <div className="text-2xl font-bold tabular-nums">1,240</div>
                  <div className="text-[10px] tracking-wider opacity-85 uppercase">
                    {ar ? 'نقطة متاحة' : 'AVAILABLE POINTS'}
                  </div>
                </div>

                <div
                  className="rounded-xl px-3.5 py-2.5 flex items-center justify-between text-xs font-bold border"
                  style={{
                    background: 'color-mix(in srgb, var(--gold) 18%, var(--surface))',
                    borderColor: 'color-mix(in srgb, var(--gold) 45%, var(--line))',
                    color: 'var(--ink)',
                  }}
                >
                  <span>{ar ? 'بطاقة VIP' : 'VIP PASS'}</span>
                  <span style={{ color: 'var(--orange)' }}>{ar ? 'خصم 10%' : '10% OFF'}</span>
                </div>

                <div className="rounded-xl p-3 border text-[11px]" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                  <div className="flex justify-between mb-1.5" style={{ color: 'var(--sec)' }}>
                    <span>{ar ? 'اكسب 1 نقطة لكل 1 جنيه' : 'Earn 1 pt per 1 EGP'}</span>
                    <span className="font-bold" style={{ color: 'var(--orange)' }}>68%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--line)' }}>
                    <div className="h-full w-[68%] rounded-full" style={{ background: 'var(--orange)' }} />
                  </div>
                </div>

                {/* 1D Barcode Strip */}
                <div className="rounded-xl p-2.5 border text-center" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                  <div className="flex items-stretch justify-center gap-[2px] h-7 mb-1.5" aria-hidden="true">
                    {[2, 4, 1, 3, 2, 5, 2, 1, 4, 2, 3, 1, 4, 2, 3, 2, 5, 2].map((w, i) => (
                      <span
                        key={i}
                        style={{ width: `${w}px`, background: 'var(--ink)', borderRadius: '1px' }}
                      />
                    ))}
                  </div>
                  <div className="text-[10px] tracking-widest font-mono" style={{ color: 'var(--muted)' }}>
                    4829 · 1094 · 8821
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* EXPECTED BUSINESS IMPACT / ROI */}
      <section id="impact" className="mt-16 md:mt-24">
        <Reveal>
          <div
            className="rounded-3xl border p-6 sm:p-10"
            style={{
              background: 'var(--surface)',
              borderColor: 'color-mix(in srgb, var(--orange) 32%, var(--line))',
            }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--orange)' }}>
                  <TrendingUp className="w-4 h-4" />
                  <span>{ar ? 'الأثر المتوقع على مبيعاتك وعملائك' : 'Expected Business & Sales Impact'}</span>
                </div>
                <WordReveal
                  as="h2"
                  text={ar ? 'لماذا الاستثمار في ولاء العميل يضاعف أرباحك؟' : 'Measurable Uplift in Repeat Customers & Revenue'}
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                />
              </div>
              <p className="text-xs max-w-md" style={{ color: 'var(--muted)' }}>
                {ar
                  ? 'نسب تقديرية متوقعة بناءً على تطبيق أنظمة الولاء الرقمية وتختلف حسب نوع النشاط وهيكل المكافآت.'
                  : 'Typical expected ranges for browser-based loyalty programs; actual lift varies by sector and reward rules.'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  to: 35,
                  prefix: '+',
                  suffix: '%',
                  title: ar ? 'زيادة في تكرار زيارات العملاء' : 'Higher Repeat Visit Rate',
                  desc: ar
                    ? 'تحويل الزائر الجديد لعميل منتظم بفضل رصيد النقاط وتنبيهات الصلاحية (متوسط 25%–40%).'
                    : 'Convert one-time shoppers into recurring regulars via active point balances (+25–40%).',
                },
                {
                  to: 28,
                  prefix: '+',
                  suffix: '%',
                  title: ar ? 'نمو متوقع في مبيعات العملاء العائدين' : 'Returning-Customer Sales Growth',
                  desc: ar
                    ? 'العميل العائد يشتري بثقة أكبر وبمتوسط إنفاق أعلى من العميل الجديد (20%–35%).'
                    : 'Returning members spend more frequently without costly blanket discounts (+20–35%).',
                },
                {
                  to: 20,
                  prefix: '+',
                  suffix: '%',
                  title: ar ? 'زيادة في متوسط قيمة الفاتورة' : 'Higher Average Order Value',
                  desc: ar
                    ? 'عبر قواعد البونص والحد الأدنى للفاتورة ومضاعفة النقاط على الأقسام المربحة.'
                    : 'Driven by minimum bill thresholds and bonus multipliers on high-margin lines.',
                },
                {
                  to: 5,
                  prefix: '',
                  suffix: 'x',
                  title: ar ? 'توفير مقارنةً بتكلفة جذب عميل جديد' : 'Cheaper Than New Acquisition',
                  desc: ar
                    ? 'الاحتفاظ بالعميل الحالي وتنشيطه أقل تكلفة بـ 5 أضعاف من استقطاب عميل جديد بالإعلانات.'
                    : 'Retaining and reactivating existing buyers costs roughly 5x less than paid ads.',
                },
              ].map((stat, idx) => (
                <Reveal key={stat.title} delay={idx * 0.06}>
                  <motion.div
                    whileHover={{ y: -4, transition: { duration: 0.22, ease: EASE } }}
                    className="h-full rounded-2xl border p-5"
                    style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
                  >
                    <div className="text-2xl sm:text-3xl font-extrabold tabular-nums" style={{ color: 'var(--orange)' }}>
                      <Counter to={stat.to} prefix={stat.prefix} suffix={stat.suffix} locale={ar ? 'ar-EG' : 'en-US'} />
                    </div>
                    <div className="mt-2 font-bold text-sm">{stat.title}</div>
                    <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--sec)' }}>
                      {stat.desc}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7 INDUSTRIES */}
      <section id="industries" className="mt-20 md:mt-28">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--orange)' }}>
            {ar ? 'مناسب لكل المجالات' : 'Built for Every Industry'}
          </div>
          <WordReveal
            as="h2"
            text={ar ? 'نظام واحد مرن بتقدر تظبّط قواعده ومكافآته على مقاس نشاطك' : 'One Flexible Engine Tailored to Your Sector'}
            className="text-2xl sm:text-4xl font-bold tracking-tight"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-5 items-start">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
            {industries.map((ind) => {
              const Icon = ind.icon;
              const active = ind.id === activeIndustryId;
              return (
                <button
                  key={ind.id}
                  type="button"
                  onClick={() => setActiveIndustryId(ind.id)}
                  className="relative flex items-center gap-3 p-4 rounded-xl border text-start transition-colors"
                  style={{
                    background: active ? 'color-mix(in srgb, var(--orange) 12%, var(--surface))' : 'var(--surface)',
                    borderColor: active ? 'var(--orange)' : 'var(--line)',
                  }}
                >
                  <span
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      background: active ? 'var(--orange)' : 'var(--surface-2)',
                      color: active ? '#ffffff' : 'var(--orange)',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="font-semibold text-sm flex-1">{ind.label}</span>
                  {active && (
                    <motion.span
                      layoutId="loyalty-ind-dot"
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ background: 'var(--orange)' }}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndustry.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="rounded-2xl border p-6 sm:p-8"
              style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
            >
              <span
                className="inline-block text-xs font-semibold px-3 py-1 rounded-full border mb-4"
                style={{
                  background: 'color-mix(in srgb, var(--orange) 12%, var(--bg))',
                  borderColor: 'color-mix(in srgb, var(--orange) 35%, var(--line))',
                  color: 'var(--orange)',
                }}
              >
                {activeIndustry.rule}
              </span>
              <h3 className="text-xl sm:text-2xl font-bold mb-3">{activeIndustry.label}</h3>
              <p className="text-sm sm:text-base leading-relaxed mb-6" style={{ color: 'var(--sec)' }}>
                {activeIndustry.body}
              </p>
              <div className="pt-5 border-t flex flex-wrap items-center justify-between gap-3" style={{ borderColor: 'var(--line)' }}>
                <span className="text-xs" style={{ color: 'var(--muted)' }}>
                  {ar ? 'جاهز للتشغيل الفوري في نفس اليوم' : 'Ready to launch the very same day'}
                </span>
                <a href="#contact-loyalty" className="text-sm font-semibold inline-flex items-center gap-1.5" style={{ color: 'var(--orange)' }}>
                  <span>{ar ? 'اطلب تجربة لنشاطك' : 'Try for your industry'}</span>
                  <ArrowIcon />
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section id="features" className="mt-20 md:mt-28">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--orange)' }}>
            {ar ? 'أهم المميزات' : 'Core Features'}
          </div>
          <WordReveal
            as="h2"
            text={ar ? 'كل ما تحتاجه لتشغيل برنامج ولاء مربح وآمن' : 'Everything You Need for a Profitable, Abuse-Proof Program'}
            className="text-2xl sm:text-4xl font-bold tracking-tight"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <Reveal key={f.title} delay={(idx % 4) * 0.06}>
                <motion.div
                  whileHover={{ y: -4, transition: { duration: 0.22, ease: EASE } }}
                  className="h-full rounded-2xl border p-5 flex flex-col gap-3"
                  style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                >
                  <span
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: 'color-mix(in srgb, var(--orange) 14%, transparent)', color: 'var(--orange)' }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <h3 className="text-base font-bold">{f.title}</h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--sec)' }}>
                    {f.desc}
                  </p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE 3-SURFACE DEMO EXPLORER */}
      <section id="explorer" className="mt-20 md:mt-28">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--orange)' }}>
            {ar ? 'شاهد عرض توضيحي تفاعلي' : 'Interactive 3-Surface Demo'}
          </div>
          <WordReveal
            as="h2"
            text={ar ? 'نظام واحد.. 3 واجهات متكاملة للعميل والكاشير والمالك' : 'One System. Three Surfaces. Zero Complexity.'}
            className="text-2xl sm:text-4xl font-bold tracking-tight"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Surface 1: Customer Browser Pass */}
          <div className="rounded-2xl border p-5 flex flex-col justify-between gap-4" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
            <div>
              <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--orange)' }}>
                {ar ? '1. محفظة العميل في المتصفح' : '1. Customer Browser Pass'}
              </div>
              <div className="rounded-2xl p-4 border text-center" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                <div className="text-xs font-semibold" style={{ color: 'var(--orange)' }}>
                  {ar ? 'قسيمة خصم فورية · 50 جنيه' : 'Instant Discount Voucher · 50 EGP'}
                </div>
                <div className="text-3xl font-extrabold font-mono tracking-widest my-2">987654</div>
                <div className="text-[11px]" style={{ color: 'var(--emerald)' }}>
                  {ar ? `ينتهي خلال ${mins}:${secs} · استخدام لمرة واحدة` : `Expires in ${mins}:${secs} · Single-use`}
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'كود استبدال مؤقت بمدة صلاحية لمنع مشاركة لقطات الشاشة (Screenshots)، مع عرض الرصيد وقيمة المكافآت لحظيًا.'
                : 'Single-use expiring voucher codes prevent screenshot abuse while keeping points and rewards crystal clear.'}
            </p>
          </div>

          {/* Surface 2: Interactive Cashier Terminal */}
          <div className="rounded-2xl border p-5 flex flex-col justify-between gap-4" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--orange)' }}>
                  {ar ? '2. شاشة الكاشير (جرّبها الآن)' : '2. Cashier Terminal (Try It)'}
                </div>
                <div className="flex gap-1 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setCashierTab('redeem')}
                    className="px-2.5 py-1 rounded-lg border font-semibold"
                    style={{
                      background: cashierTab === 'redeem' ? 'var(--orange)' : 'var(--bg)',
                      borderColor: cashierTab === 'redeem' ? 'var(--orange)' : 'var(--line)',
                      color: cashierTab === 'redeem' ? '#fff' : 'var(--sec)',
                    }}
                  >
                    {ar ? 'استبدال' : 'Redeem'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setCashierTab('log')}
                    className="px-2.5 py-1 rounded-lg border font-semibold"
                    style={{
                      background: cashierTab === 'log' ? 'var(--orange)' : 'var(--bg)',
                      borderColor: cashierTab === 'log' ? 'var(--orange)' : 'var(--line)',
                      color: cashierTab === 'log' ? '#fff' : 'var(--sec)',
                    }}
                  >
                    {ar ? 'بدون POS' : 'No-POS'}
                  </button>
                </div>
              </div>

              {cashierTab === 'redeem' ? (
                <div className="rounded-2xl p-4 border space-y-3" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                  <input
                    type="text"
                    value={voucherCode}
                    onChange={(e) => setVoucherCode(e.target.value)}
                    aria-label="Voucher code"
                    className="w-full px-3 py-2 rounded-lg border text-sm font-mono"
                    style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                  />
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold">{ar ? 'قسيمة 50 جنيه' : '50 EGP Voucher'}</span>
                    <motion.span
                      key={redeemState}
                      initial={{ scale: 0.85, opacity: 0.5 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                      className="px-2 py-0.5 rounded font-bold text-[10px]"
                      style={{
                        color:
                          redeemState === 'APPROVED'
                            ? 'var(--emerald)'
                            : redeemState === 'REJECTED'
                              ? 'var(--red)'
                              : 'var(--sec)',
                      }}
                    >
                      {redeemState}
                    </motion.span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => {
                        setRedeemState('APPROVED');
                        setShiftLog((prev) => [
                          { time: nowTime(), label: `#${voucherCode || '987654'}`, status: ar ? 'تم الاعتماد' : 'APPROVED', tone: 'mint' },
                          ...prev.slice(0, 3),
                        ]);
                      }}
                      className="py-2 rounded-lg font-bold text-white"
                      style={{ background: 'var(--emerald)' }}
                    >
                      {ar ? 'اعتماد (< 5ث)' : 'Approve (< 5s)'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRedeemState('REJECTED');
                        setShiftLog((prev) => [
                          { time: nowTime(), label: `#${voucherCode || '987654'}`, status: ar ? 'مرفوض' : 'REJECTED', tone: 'coral' },
                          ...prev.slice(0, 3),
                        ]);
                      }}
                      className="py-2 rounded-lg font-bold border"
                      style={{ borderColor: 'var(--line)', color: 'var(--red)' }}
                    >
                      {ar ? 'رفض' : 'Decline'}
                    </button>
                  </div>
                  <div className="text-[11px] space-y-1 pt-1" style={{ color: 'var(--muted)' }}>
                    {shiftLog.map((l, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{l.time} · {l.label}</span>
                        <span style={{ color: l.tone === 'mint' ? 'var(--emerald)' : l.tone === 'coral' ? 'var(--red)' : 'var(--sec)' }}>
                          {l.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl p-4 border space-y-3" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={custPhone}
                      onChange={(e) => setCustPhone(e.target.value)}
                      className="px-2.5 py-2 rounded-lg border text-xs"
                      style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                    />
                    <input
                      type="number"
                      value={billAmount}
                      onChange={(e) => setBillAmount(e.target.value)}
                      min={0}
                      className="px-2.5 py-2 rounded-lg border text-xs font-mono"
                      style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span>{billVal >= 100 ? `+${billVal} ${ar ? 'نقطة' : 'pts'}` : ar ? 'أقل من الحد الأدنى (100)' : 'Below 100 EGP min'}</span>
                    <button
                      type="button"
                      onClick={() => {
                        if (billVal >= 100) {
                          setManualLogs((prev) => [{ time: nowTime(), label: custPhone, pts: `+${billVal} PTS` }, ...prev.slice(0, 2)]);
                        }
                      }}
                      className="px-3 py-1.5 rounded-lg font-bold text-white"
                      style={{ background: 'var(--orange)' }}
                    >
                      {ar ? 'إضافة النقاط' : 'Credit Points'}
                    </button>
                  </div>
                  <div className="text-[11px] space-y-1" style={{ color: 'var(--muted)' }}>
                    {manualLogs.map((m, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>{m.time} · {m.label}</span>
                        <span style={{ color: 'var(--emerald)' }}>{m.pts}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'يعمل بربط API مع الكاشير أو بالوضع اليدوي الفوري في نفس اليوم في أقل من 5 ثوانٍ للعملية.'
                : 'Runs integrated via POS API or standalone from day one in under 5 seconds per transaction.'}
            </p>
          </div>

          {/* Surface 3: Owner Analytics Dashboard */}
          <div className="rounded-2xl border p-5 flex flex-col justify-between gap-4" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
            <div>
              <div className="flex items-center justify-between mb-3">
                <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--orange)' }}>
                  {ar ? '3. لوحة تحكم المالك' : '3. Owner Dashboard'}
                </div>
                <BarChart3 className="w-4 h-4" style={{ color: 'var(--orange)' }} />
              </div>

              <div className="rounded-2xl p-4 border space-y-3" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                    <div className="text-[10px]" style={{ color: 'var(--muted)' }}>{ar ? 'معدل العودة' : 'Repeat Rate'}</div>
                    <div className="text-lg font-bold" style={{ color: 'var(--emerald)' }}>53.4%</div>
                  </div>
                  <div className="p-2.5 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                    <div className="text-[10px]" style={{ color: 'var(--muted)' }}>{ar ? 'متوسط الزيادة' : 'Avg Lift'}</div>
                    <div className="text-lg font-bold" style={{ color: 'var(--orange)' }}>+24%</div>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between p-2 rounded-lg border" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                    <span>{ar ? 'سالم حسن' : 'Salem Hassan'} · <strong className="font-mono">{cust1Pts.toLocaleString()}</strong></span>
                    <button
                      type="button"
                      onClick={() => setCust1Pts((v) => v + 50)}
                      className="px-2 py-1 rounded text-[11px] font-bold text-white"
                      style={{ background: 'var(--orange)' }}
                    >
                      +50
                    </button>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg border" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                    <span>{ar ? 'نور الدين' : 'Nour El-Din'} · <strong className="font-mono">{cust2Pts.toLocaleString()}</strong></span>
                    <button
                      type="button"
                      onClick={() => setCust2Pts((v) => v + 100)}
                      className="px-2 py-1 rounded text-[11px] font-bold text-white"
                      style={{ background: 'var(--orange)' }}
                    >
                      +100
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'اعرف أكتر عملائك ولاءً، أداء كل فرع، وتأثير كل عرض لحظة بلحظة بالوضعين الفاتح والداكن.'
                : 'Track top regulars, branch performance, and campaign ROI in real time in both Light & Dark modes.'}
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS & VALUE PROPOSITION */}
      <section id="how" className="mt-20 md:mt-28 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Reveal>
          <div className="h-full rounded-3xl border p-6 sm:p-8" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
            <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--orange)' }}>
              {ar ? 'إزاي بيشتغل في 3 خطوات؟' : 'How It Works in 3 Steps'}
            </div>
            <WordReveal
              as="h2"
              text={ar ? 'اشتراك فوري.. نقاط تلقائية.. عودة مستمرة' : 'Join in Seconds. Earn Every Visit. Return Often.'}
              className="text-2xl font-bold mb-6"
            />
          <div className="space-y-4">
            {(ar
              ? [
                  {
                    n: '01',
                    t: 'العميل يشترك في ثواني',
                    d: 'يمسح الـ QR عند الاستقبال أو الكاشير وياخد كارت عضويته الرقمي فوراً بدون تحميل تطبيق.',
                  },
                  {
                    n: '02',
                    t: 'يجمع نقاط مع كل زيارة أو فاتورة',
                    d: 'الكاشير بيمسح الكارت أو بتتسجل تلقائيًا من نظام المبيعات، والنقاط بتتضاف حسب القواعد اللي محددها.',
                  },
                  {
                    n: '03',
                    t: 'يستبدل مكافآته ويرجع لك تاني',
                    d: 'العميل بيشوف رصيده وقيمته الحقيقية ومكافآته، ومع العروض وتنبيهات النقاط بيفضل عميلك الدائم.',
                  },
                ]
              : [
                  {
                    n: '01',
                    t: 'Customer joins in seconds',
                    d: 'Scans QR at checkout or reception and gets a browser-based digital pass instantly.',
                  },
                  {
                    n: '02',
                    t: 'Earns points on every invoice',
                    d: 'Staff scan the card or POS syncs automatically, crediting points per your profit-safe rules.',
                  },
                  {
                    n: '03',
                    t: 'Redeems rewards & returns regularly',
                    d: 'Visible point values and smart expiry reminders keep customers coming back.',
                  },
                ]
            ).map((s) => (
              <div key={s.n} className="flex gap-4 items-start p-4 rounded-2xl border" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                <span className="font-mono font-bold text-sm px-2.5 py-1 rounded-lg text-white shrink-0" style={{ background: 'var(--orange)' }}>
                  {s.n}
                </span>
                <div>
                  <h3 className="font-bold text-sm sm:text-base">{s.t}</h3>
                  <p className="text-xs sm:text-sm mt-1 leading-relaxed" style={{ color: 'var(--sec)' }}>
                    {s.d}
                  </p>
                </div>
              </div>
            ))}
          </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="h-full rounded-3xl border p-6 sm:p-8 flex flex-col justify-between" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--orange)' }}>
              {ar ? 'ليه تختار MO2 Loyalty لمشروعك؟' : 'Why Choose MO2 Loyalty?'}
            </div>
            <h2 className="text-2xl font-bold mb-6">
              {ar ? 'نتائج ملموسة بأقل تكلفة وتشغيل في نفس اليوم' : 'Real Retention ROI, Same-Day Launch'}
            </h2>
            <div className="space-y-4">
              {(ar
                ? [
                    {
                      t: 'تكلفة الاحتفاظ بالعميل أقل بكتير من تكلفة جذب عميل جديد',
                      d: 'خلّي كل عميل دخل لك مرة يرجع تاني وتالت بدل ما تصرف ميزانية إعلانات جديدة لنفس العميل.',
                    },
                    {
                      t: 'تشغيل سريع في نفس اليوم',
                      d: 'بدون أجهزة إضافية وبدون إقناع العميل ينزّل تطبيق جديد على موبايله.',
                    },
                    {
                      t: 'بيانات واضحة تساعدك تاخد قرار',
                      d: 'اعرف مين أكتر عملائك ولاءً، إيه العروض اللي بتجيب مبيعات فعلية، وأداء كل فرع لحظة بلحظة.',
                    },
                  ]
                : [
                    {
                      t: 'Retention is far cheaper than constant acquisition',
                      d: 'Keep every customer coming back instead of paying ad platforms twice for the same buyer.',
                    },
                    {
                      t: 'Same-day launch without hardware',
                      d: 'No extra terminals and zero friction convincing shoppers to install an app.',
                    },
                    {
                      t: 'Clear analytics for smarter decisions',
                      d: 'See your most loyal customers, top-performing offers, and branch metrics in real time.',
                    },
                  ]
              ).map((v) => (
                <div key={v.t} className="flex items-start gap-3 p-4 rounded-2xl border" style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}>
                  <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--orange)' }} />
                  <div>
                    <h3 className="font-bold text-sm sm:text-base">{v.t}</h3>
                    <p className="text-xs sm:text-sm mt-1 leading-relaxed" style={{ color: 'var(--sec)' }}>
                      {v.d}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t flex items-center justify-between text-xs" style={{ borderColor: 'var(--line)', color: 'var(--muted)' }}>
            <span>{ar ? 'واتساب موحد:' : 'Official WhatsApp:'} <span dir="ltr">+20 102 554 5211</span></span>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="font-semibold" style={{ color: 'var(--orange)' }}>
              {ar ? 'محادثة فورية ↗' : 'Chat Now ↗'}
            </a>
          </div>
          </div>
        </Reveal>
      </section>

      {/* FREE TRIAL REQUEST FORM */}
      <section id="contact-loyalty" className="mt-20 md:mt-28 text-center flex flex-col items-center">
        <Reveal className="w-full max-w-4xl">
          <div
            className="w-full rounded-3xl border p-6 sm:p-10 flex flex-col items-center"
            style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
          >
            <span
              className="text-xs font-bold px-3 py-1 rounded-full border mb-4"
              style={{
                background: 'color-mix(in srgb, var(--orange) 12%, transparent)',
                borderColor: 'color-mix(in srgb, var(--orange) 38%, transparent)',
                color: 'var(--orange)',
              }}
            >
              {ar ? 'جاهز تبدأ؟' : 'Ready to Launch?'}
            </span>
            <WordReveal
              as="h2"
              text={ar ? 'اطلب تجربة مجانية لـ MO2 Loyalty باسم مشروعك' : 'Request Your Free MO2 Loyalty Trial'}
              className="text-2xl sm:text-4xl font-bold tracking-tight"
            />
            <p className="mt-3 text-sm max-w-xl leading-relaxed" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'بدون أجهزة إضافية وبدون متاجر تطبيقات — شاركنا اسم مشروعك ومجالك وعدد الفروع وسنجهز لك النسخة التجريبية بهوية علامتك التجارية.'
                : 'Share your business name, industry, and branch count — we will set up a branded trial pass for your business.'}
            </p>
            <div className="mt-7 w-full flex justify-center">
              <ContactForm locale={locale} defaultProduct="MO2 Loyalty" accent="orange" />
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
