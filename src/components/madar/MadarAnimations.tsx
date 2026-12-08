'use client';

import React, { useRef } from 'react';
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import {
  CheckCircle2,
  CreditCard,
  Database,
  Factory,
  FileText,
  Layers,
  Package,
  Printer,
  ShoppingCart,
  UserCheck,
  Users,
  Wallet,
} from 'lucide-react';
import { Counter, EASE, Reveal, WordReveal, useIsDesktop, useStepLoop } from '@/components/MotionPrimitives';

/* ==========================================================================
   1. MADAR MODULE INTRO — Scroll-linked 10-chip convergence + "وأكتر كمان"
   ========================================================================== */

interface ChipDef {
  id: string;
  ar: string;
  en: string;
  icon: React.ComponentType<{ className?: string }>;
  sx: number;
  sy: number;
  ex: number;
  ey: number;
}

const CHIPS: ChipDef[] = [
  { id: 'sales', ar: 'المبيعات والكاشير', en: 'Sales & POS', icon: ShoppingCart, sx: -260, sy: -155, ex: -215, ey: -95 },
  { id: 'stock', ar: 'المخازن والباركود', en: 'Stock & Barcodes', icon: Package, sx: 260, sy: -155, ex: 215, ey: -95 },
  { id: 'customers', ar: 'العملاء والمديونيات', en: 'Customers & AR', icon: Users, sx: -340, sy: -35, ex: -260, ey: -25 },
  { id: 'suppliers', ar: 'الموردين والفواتير', en: 'Suppliers & AP', icon: FileText, sx: 340, sy: -35, ex: 260, ey: -25 },
  { id: 'bom', ar: 'التصنيع و BOM', en: 'Manufacturing & BOM', icon: Factory, sx: -310, sy: 85, ex: -230, ey: 50 },
  { id: 'hr', ar: 'الموظفين والبصمة', en: 'HR & Biometrics', icon: UserCheck, sx: 310, sy: 85, ex: 230, ey: 50 },
  { id: 'custody', ar: 'العهد المالية', en: 'Cash Custodies', icon: CreditCard, sx: -220, sy: 175, ex: -155, ey: 120 },
  { id: 'treasury', ar: 'الخزينة والمصاريف', en: 'Treasury & Expenses', icon: Wallet, sx: 220, sy: 175, ex: 155, ey: 120 },
  { id: 'reports', ar: 'التقارير والتحليلات', en: 'Reports & Analytics', icon: Layers, sx: 0, sy: -210, ex: 0, ey: -145 },
  { id: 'gl', ar: 'الأستاذ العام GL', en: 'Core Ledger GL', icon: Database, sx: 0, sy: 220, ex: 0, ey: 165 },
];

function FloatingChip({
  chip,
  ar,
  progress,
}: {
  chip: ChipDef;
  ar: boolean;
  progress: MotionValue<number>;
}) {
  const Icon = chip.icon;
  const x = useTransform(progress, [0.05, 0.72], [chip.sx, chip.ex]);
  const y = useTransform(progress, [0.05, 0.72], [chip.sy, chip.ey]);
  const opacity = useTransform(progress, [0.05, 0.25, 0.85], [0, 1, 1]);
  const scale = useTransform(progress, [0.05, 0.72], [0.75, 1]);

  return (
    <motion.div
      style={{ x, y, opacity, scale, background: 'var(--bg)', borderColor: 'var(--line)' }}
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border shadow-xl whitespace-nowrap"
    >
      <span
        className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
        style={{ background: 'color-mix(in srgb, var(--blue) 14%, transparent)', color: 'var(--blue)' }}
      >
        <Icon className="w-4 h-4" />
      </span>
      <span className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
        {ar ? chip.ar : chip.en}
      </span>
    </motion.div>
  );
}

function DesktopModuleIntro({ ar }: { ar: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const badgeScale = useTransform(scrollYProgress, [0, 0.35], [0.9, 1]);
  const titleOpacity = useTransform(scrollYProgress, [0.02, 0.24], [0.4, 1]);
  const moreOpacity = useTransform(scrollYProgress, [0.58, 0.82], [0, 1]);
  const moreScale = useTransform(scrollYProgress, [0.58, 0.84], [0.85, 1]);

  return (
    <div ref={containerRef} className="relative h-[185vh]">
      <div className="sticky top-[72px] h-[calc(100vh-72px)] min-h-[540px] flex items-center justify-center overflow-hidden">
        <div className="wrap relative w-full h-full flex flex-col items-center justify-center">
          {/* Center Stage Text + Clean Pill Badge (no heavy navbar icon) */}
          <motion.div
            style={{
              scale: badgeScale,
              opacity: titleOpacity,
              background: 'color-mix(in srgb, var(--surface) 92%, transparent)',
              backdropFilter: 'blur(18px)',
              borderColor: 'var(--line)',
            }}
            className="relative z-10 text-center max-w-xl px-6 py-8 rounded-3xl border shadow-2xl"
          >
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border text-xs font-bold mb-4"
              style={{
                background: 'color-mix(in srgb, var(--blue) 14%, var(--bg))',
                borderColor: 'color-mix(in srgb, var(--blue) 40%, var(--line))',
                color: 'var(--blue)',
              }}
            >
              <span>MADAR ERP</span>
              <span>•</span>
              <span>{ar ? '11 وحدة متكاملة' : '11 Connected Modules'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
              {ar ? 'كل أدوات عملك تجتمع في نظام واحد' : 'Every Tool Your Team Needs, Under One Core'}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sec)' }}>
              {ar
                ? 'مرّر لأسفل لتشاهد كيف تجتمع المبيعات، المخازن، التصنيع، الموظفين، والأستاذ العام حول قاعدة بيانات موحدة.'
                : 'Scroll to watch sales, inventory, manufacturing, HR, and core accounting converge around one unified engine.'}
            </p>
            <motion.div style={{ opacity: moreOpacity, scale: moreScale }} className="mt-5 inline-block">
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-lg"
                style={{ background: 'var(--blue)' }}
              >
                <span>✨</span>
                <span>{ar ? 'وأكتر كمان — في شاشة واحدة سريعة' : 'and much more — in one fast desktop & mobile core'}</span>
              </span>
            </motion.div>
          </motion.div>

          {/* Orbiting / Converging Module Chips */}
          <div className="pointer-events-none absolute inset-0">
            {CHIPS.map((chip) => (
              <FloatingChip key={chip.id} chip={chip} ar={ar} progress={scrollYProgress} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function MadarModuleIntro({ ar }: { ar: boolean }) {
  const isDesktop = useIsDesktop(1024);

  return (
    <section
      id="intro"
      className="border-t"
      style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
    >
      {isDesktop ? (
        <DesktopModuleIntro ar={ar} />
      ) : (
        <div className="wrap py-16 sm:py-20">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-bold mb-3"
              style={{
                background: 'color-mix(in srgb, var(--blue) 12%, var(--bg))',
                borderColor: 'color-mix(in srgb, var(--blue) 35%, var(--line))',
                color: 'var(--blue)',
              }}
            >
              MADAR ERP
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {ar ? 'كل أدوات عملك تجتمع في نظام واحد' : 'Every Tool Your Team Needs, Under One Core'}
            </h2>
            <p className="mt-3 text-sm" style={{ color: 'var(--sec)' }}>
              {ar
                ? '11 وحدة متصلة على قاعدة بيانات موحدة بتحدّث بعضها في نفس اللحظة.'
                : '11 integrated modules wired to one shared ledger & real-time stock database.'}
            </p>
          </Reveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl mx-auto">
            {CHIPS.map((chip, idx) => {
              const Icon = chip.icon;
              return (
                <Reveal key={chip.id} delay={idx * 0.04}>
                  <div
                    className="flex items-center gap-2.5 p-3 rounded-xl border text-xs font-semibold"
                    style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
                  >
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: 'color-mix(in srgb, var(--blue) 14%, transparent)', color: 'var(--blue)' }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    <span className="truncate">{ar ? chip.ar : chip.en}</span>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}

/* ==========================================================================
   2. MADAR ORDER FLOW — Interactive 4-stage live order -> partial pay -> thermal receipt -> GL sync
   ========================================================================== */

export function MadarOrderFlow({ ar }: { ar: boolean }) {
  const [step, setStep, paused, setPaused] = useStepLoop(4, 3400);

  const stages = ar
    ? [
        {
          id: 0,
          tag: '01 · نقطة البيع والفاتورة',
          title: 'إصدار فاتورة بيع بالباركود في ثوانٍ',
          desc: 'الكاشير يمسح الأصناف (نقدي أو آجل أو أقساط) حتى بدون إنترنت، ويظهر الإجمالي والخصم فورًا.',
        },
        {
          id: 1,
          tag: '02 · تحصيل مرن وسداد جزئي',
          title: 'دفع جزء نقدي وترحيل المتبقي لحساب العميل',
          desc: 'مدار يقبل التحصيل المختلط (كاش + شبكة + آجل/شيك) ويحسب رصيد العميل المتبقي لحظيًا.',
        },
        {
          id: 2,
          tag: '03 · الطباعة الحرارية و ETA',
          title: 'طباعة الإيصال الحراري 80mm تلقائيًا',
          desc: 'إيصال احترافي يحمل شعارك وبيانات العميل وباركود الفاتورة مع تهيئة لطابور الفاتورة الإلكترونية.',
        },
        {
          id: 3,
          tag: '04 · تحديث محاسبي وتشغيلي شامل',
          title: 'المخزن والخزينة والأستاذ العام يتحدّثوا معًا',
          desc: 'بمجرد حفظ الفاتورة: ينقص المخزون، يدخل النقدي للدرج، ويتولّد القيد المحاسبي الصامت بدقة القروش.',
        },
      ]
    : [
        {
          id: 0,
          tag: '01 · POS & Invoicing',
          title: 'Close barcode sales invoices in seconds',
          desc: 'Scan items at the counter (cash, credit, or installments) 100% offline with instant totals.',
        },
        {
          id: 1,
          tag: '02 · Split & Partial Payment',
          title: 'Collect partial cash & post remaining balance',
          desc: 'Accept mixed tenders (Cash + Card + Credit/Cheque) while tracking customer receivable limits.',
        },
        {
          id: 2,
          tag: '03 · Thermal Receipt & ETA',
          title: 'Print crisp 80mm thermal receipts immediately',
          desc: 'Branded receipts with invoice QR/barcode and offline ETA e-invoicing queue support.',
        },
        {
          id: 3,
          tag: '04 · Instant GL & Stock Sync',
          title: 'Inventory, Cashbox & Core GL update together',
          desc: 'One save deducts stock, credits the drawer, updates customer AR, and posts balanced double entries.',
        },
      ];

  const active = stages[step];

  return (
    <section
      id="order-flow"
      className="border-t py-16 sm:py-24"
      style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wrap">
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--blue)' }}>
            {ar ? 'دورة العمل الحية في مدار' : 'Live Transaction Lifecycle'}
          </div>
          <WordReveal
            as="h2"
            text={ar ? 'شوف فاتورة واحدة بتعمل إيه جوه مدار في نفس اللحظة' : 'Watch One Single Invoice Power Your Entire Company'}
            className="text-2xl sm:text-4xl font-bold tracking-tight"
          />
          <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--sec)' }}>
            {ar
              ? 'اضغط على أي خطوة أو تابع العرض التلقائي — مفيش إعادة إدخال بيانات بين الكاشير والمخزن والمحاسب.'
              : 'Click any stage or watch the live cycle — zero manual double-entry between cashier, warehouse, and finance.'}
          </p>
        </div>

        {/* Interactive Stage Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 mb-8">
          {stages.map((st, idx) => {
            const isSelected = step === idx;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStep(idx)}
                className="relative p-4 rounded-2xl border text-start transition-colors overflow-hidden"
                style={{
                  background: isSelected ? 'color-mix(in srgb, var(--blue) 12%, var(--surface))' : 'var(--surface)',
                  borderColor: isSelected ? 'var(--blue)' : 'var(--line)',
                }}
              >
                <div className="text-[11px] font-bold mb-1" style={{ color: isSelected ? 'var(--blue)' : 'var(--muted)' }}>
                  {st.tag}
                </div>
                <div className="text-xs sm:text-sm font-bold leading-snug">{st.title}</div>
                {isSelected && (
                  <motion.div
                    layoutId="madar-orderflow-indicator"
                    className="mt-3 h-1 rounded-full"
                    style={{ background: 'var(--blue)' }}
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Animated Stage Canvas */}
        <div
          className="rounded-3xl border p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-8 items-center"
          style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
        >
          {/* Left Explanation + Live Impact Pills */}
          <div className="space-y-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="space-y-3"
              >
                <span
                  className="inline-block text-xs font-bold px-3 py-1 rounded-full border"
                  style={{
                    background: 'color-mix(in srgb, var(--blue) 12%, var(--bg))',
                    borderColor: 'color-mix(in srgb, var(--blue) 35%, var(--line))',
                    color: 'var(--blue)',
                  }}
                >
                  {active.tag}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold leading-snug">{active.title}</h3>
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sec)' }}>
                  {active.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Real-time Module Status Cards reacting to active step */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div
                className="rounded-xl border p-3.5 transition-all"
                style={{
                  background: 'var(--bg)',
                  borderColor: step >= 3 ? 'var(--emerald)' : 'var(--line)',
                }}
              >
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                  {ar ? 'درج الخزينة' : 'Cash Drawer'}
                </div>
                <div className="text-lg font-extrabold tabular-nums mt-0.5" style={{ color: step >= 1 ? 'var(--emerald)' : 'var(--ink)' }}>
                  {step === 0 ? '14,200' : '16,200'} <span className="text-[11px] font-medium">{ar ? 'ج.م' : 'EGP'}</span>
                </div>
              </div>

              <div
                className="rounded-xl border p-3.5 transition-all"
                style={{
                  background: 'var(--bg)',
                  borderColor: step >= 3 ? 'var(--blue)' : 'var(--line)',
                }}
              >
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                  {ar ? 'رصيد الصنف' : 'Stock Qty'}
                </div>
                <div className="text-lg font-extrabold tabular-nums mt-0.5" style={{ color: step >= 3 ? 'var(--blue)' : 'var(--ink)' }}>
                  {step >= 3 ? '42 → 37' : '42'} <span className="text-[11px] font-medium">{ar ? 'قطعة' : 'pcs'}</span>
                </div>
              </div>

              <div
                className="rounded-xl border p-3.5 transition-all"
                style={{
                  background: 'var(--bg)',
                  borderColor: step >= 1 ? 'var(--gold)' : 'var(--line)',
                }}
              >
                <div className="text-[11px]" style={{ color: 'var(--muted)' }}>
                  {ar ? 'آجل العميل' : 'Customer AR'}
                </div>
                <div className="text-lg font-extrabold tabular-nums mt-0.5" style={{ color: step >= 1 ? 'var(--gold)' : 'var(--ink)' }}>
                  {step >= 1 ? '+1,450' : '0'} <span className="text-[11px] font-medium">{ar ? 'ج.م' : 'EGP'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Animated Invoice + Thermal Receipt Preview */}
          <div className="flex flex-col items-center justify-center min-h-[340px]">
            <AnimatePresence mode="wait">
              {step === 2 ? (
                <motion.div
                  key="receipt-print"
                  initial={{ y: -36, opacity: 0, scale: 0.96 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="w-full max-w-[300px] bg-white text-[#0a0a0a] p-5 pb-8 shadow-2xl border madar-receipt-zigzag font-mono text-xs space-y-2.5"
                  style={{ borderColor: 'var(--line)' }}
                >
                  <div className="flex items-center justify-between border-b border-dashed border-black/20 pb-2">
                    <span className="font-black text-sm">MADAR POS</span>
                    <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                      <Printer className="w-3.5 h-3.5" /> 80mm
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>{ar ? 'فاتورة #INV-2094' : 'Invoice #INV-2094'}</span>
                    <span>14:32</span>
                  </div>
                  <div className="border-y border-dashed border-black/20 py-2 space-y-1">
                    <div className="flex justify-between">
                      <span>{ar ? 'طقم مستلزمات × 5' : 'Bundle Item × 5'}</span>
                      <span>3,450</span>
                    </div>
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>{ar ? 'مدفوع نقدي' : 'Paid Cash'}</span>
                      <span>2,000</span>
                    </div>
                    <div className="flex justify-between text-amber-700 font-bold">
                      <span>{ar ? 'متبقي آجل' : 'Credit Balance'}</span>
                      <span>1,450</span>
                    </div>
                  </div>
                  <div className="text-center text-[10px] text-black/60 pt-1">
                    {ar ? 'ETA Queue: Ready ✓' : 'ETA E-Invoice Queued ✓'}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`card-${step}`}
                  initial={{ opacity: 0, scale: 0.96, y: 14 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -14 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="w-full rounded-2xl border p-5 space-y-4 shadow-xl"
                  style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
                >
                  <div className="flex items-center justify-between border-b pb-3" style={{ borderColor: 'var(--line)' }}>
                    <div>
                      <div className="text-[11px] font-bold" style={{ color: 'var(--blue)' }}>
                        {ar ? 'فاتورة مبيعات #INV-2094' : 'Sales Invoice #INV-2094'}
                      </div>
                      <div className="font-bold text-sm mt-0.5">
                        {ar ? 'شركة النور للتجارة والتوريد' : 'Al-Nour Trading & Supply'}
                      </div>
                    </div>
                    <span
                      className="text-[11px] px-2.5 py-1 rounded-full font-bold"
                      style={{
                        background:
                          step === 3
                            ? 'color-mix(in srgb, var(--emerald) 16%, transparent)'
                            : 'color-mix(in srgb, var(--blue) 16%, transparent)',
                        color: step === 3 ? 'var(--emerald)' : 'var(--blue)',
                      }}
                    >
                      {step === 3
                        ? ar
                          ? 'مُرحّل للأستاذ العام'
                          : 'Posted to GL'
                        : step === 1
                          ? ar
                            ? 'سداد جزئي'
                            : 'Split Payment'
                          : ar
                            ? 'أوفلاين 100%'
                            : '100% Offline'}
                    </span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="flex justify-between p-2.5 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}>
                      <span>{ar ? 'الإجمالي المستحق' : 'Invoice Total'}</span>
                      <strong className="font-mono text-sm">3,450.00 EGP</strong>
                    </div>
                    {step >= 1 && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="grid grid-cols-2 gap-2"
                      >
                        <div className="p-2.5 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--emerald)' }}>
                          <div className="text-[10px]" style={{ color: 'var(--muted)' }}>
                            {ar ? 'تحصيل نقدي' : 'Cash Paid'}
                          </div>
                          <div className="font-bold font-mono" style={{ color: 'var(--emerald)' }}>
                            2,000.00
                          </div>
                        </div>
                        <div className="p-2.5 rounded-xl border" style={{ background: 'var(--surface)', borderColor: 'var(--gold)' }}>
                          <div className="text-[10px]" style={{ color: 'var(--muted)' }}>
                            {ar ? 'آجل للعميل' : 'Due on Account'}
                          </div>
                          <div className="font-bold font-mono" style={{ color: 'var(--gold)' }}>
                            1,450.00
                          </div>
                        </div>
                      </motion.div>
                    )}
                    {step === 3 && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-3 rounded-xl border text-xs flex items-center gap-2"
                        style={{
                          background: 'color-mix(in srgb, var(--emerald) 10%, var(--surface))',
                          borderColor: 'color-mix(in srgb, var(--emerald) 40%, var(--line))',
                        }}
                      >
                        <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--emerald)' }} />
                        <span>
                          {ar
                            ? 'تم خصم 5 قطع من المخزن + تسجيل قيد يومية مزدوج متوازن (#GL-8812)'
                            : '5 units deducted + Balanced Double-Entry Journal Posted (#GL-8812)'}
                        </span>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div className="mt-3 text-[11px]" style={{ color: 'var(--muted)' }}>
              {paused ? (ar ? 'متوقف مؤقتًا للمعاينة' : 'Paused on hover') : ar ? 'دورة تفاعلية تلقائية' : 'Auto-cycling workflow'}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   3. MADAR MODULES CONNECT — Radial 6-node SVG hub with animated dashed flow
   ========================================================================== */

export function MadarModulesConnect({ ar }: { ar: boolean }) {
  const [activeIdx, setActiveIdx, , setPaused] = useStepLoop(6, 3000);

  const nodes = ar
    ? [
        {
          id: 'sales',
          label: 'المبيعات و POS',
          icon: ShoppingCart,
          x: 210,
          y: 52,
          caption: 'كل فاتورة بتسحب من المخزن وتدخل الخزينة وترحّل لحساب الإيرادات تلقائيًا.',
        },
        {
          id: 'stock',
          label: 'المخازن والجرد',
          icon: Package,
          x: 365,
          y: 132,
          caption: 'تكلفة متوسط مرجح لحظية وتنبيهات قبل نفاد أي صنف عبر كل الفروع.',
        },
        {
          id: 'customers',
          label: 'العملاء والأقساط',
          icon: Users,
          x: 365,
          y: 268,
          caption: 'كشف حساب وشيكات وسقوف ائتمان مربوطة مباشرة بأعمار الديون.',
        },
        {
          id: 'bom',
          label: 'التصنيع و BOM',
          icon: Factory,
          x: 210,
          y: 348,
          caption: 'صرف خامات التشغيل وحساب تكلفة المنتج التام والهالك آليًا.',
        },
        {
          id: 'hr',
          label: 'الموظفين والبصمة',
          icon: UserCheck,
          x: 55,
          y: 268,
          caption: 'سحب البصمة وخصم السلف والعهد من مسير المرتبات بضغطة.',
        },
        {
          id: 'gl',
          label: 'الأستاذ العام GL',
          icon: Database,
          x: 55,
          y: 132,
          caption: 'ميزان مراجعة وقائمة دخل وميزانية عمومية متوازنة في كل ثانية.',
        },
      ]
    : [
        {
          id: 'sales',
          label: 'Sales & POS',
          icon: ShoppingCart,
          x: 210,
          y: 52,
          caption: 'Every invoice deducts inventory, credits cashboxes, and posts revenue silently.',
        },
        {
          id: 'stock',
          label: 'Multi-Warehouse',
          icon: Package,
          x: 365,
          y: 132,
          caption: 'Real-time weighted average costing and predictive low-stock alerts.',
        },
        {
          id: 'customers',
          label: 'Clients & Credit',
          icon: Users,
          x: 365,
          y: 268,
          caption: 'Unified customer ledgers, post-dated cheques, and credit ceiling enforcement.',
        },
        {
          id: 'bom',
          label: 'Manufacturing BOM',
          icon: Factory,
          x: 210,
          y: 348,
          caption: 'Issue raw components, absorb costs, and receive finished goods seamlessly.',
        },
        {
          id: 'hr',
          label: 'HR & Payroll',
          icon: UserCheck,
          x: 55,
          y: 268,
          caption: 'Sync ZKTeco attendance and liquidate staff advances inside monthly payroll.',
        },
        {
          id: 'gl',
          label: 'Core GL Engine',
          icon: Database,
          x: 55,
          y: 132,
          caption: 'Balanced trial balance, P&L, and balance sheet updated every second.',
        },
      ];

  const activeNode = nodes[activeIdx];

  return (
    <section
      id="connect"
      className="border-t py-16 sm:py-24"
      style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="wrap grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
        {/* Left Explanatory Text */}
        <div className="space-y-5">
          <div className="text-xs font-bold uppercase tracking-wider" style={{ color: 'var(--blue)' }}>
            {ar ? 'معمارية الترابط اللحظي' : 'Real-Time Connected Architecture'}
          </div>
          <WordReveal
            as="h2"
            text={ar ? 'كل قسم في شركتك بيكلم الأقسام التانية تلقائيًا' : 'Every Department Talks to Every Other Department'}
            className="text-2xl sm:text-4xl font-bold tracking-tight"
          />
          <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--sec)' }}>
            {ar
              ? 'وداعًا للملفات المنفصلة وتضارب الأرقام. في مدار، كل حركة تشغيلية تعبر من خلال محرك واحد لتحديث كافة التقارير في نفس اللحظة.'
              : 'Say goodbye to disconnected spreadsheets. Every transaction passes through one core engine, syncing every ledger and department instantaneously.'}
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="rounded-2xl border p-5"
              style={{
                background: 'var(--bg)',
                borderColor: 'color-mix(in srgb, var(--blue) 45%, var(--line))',
              }}
            >
              <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--blue)' }}>
                {activeNode.label}
              </div>
              <p className="text-sm leading-relaxed">{activeNode.caption}</p>
            </motion.div>
          </AnimatePresence>

          <div className="flex flex-wrap gap-2">
            {nodes.map((n, i) => (
              <button
                key={n.id}
                type="button"
                onClick={() => setActiveIdx(i)}
                className="px-3 py-1.5 rounded-xl border text-xs font-semibold transition-all"
                style={{
                  background: i === activeIdx ? 'var(--blue)' : 'var(--bg)',
                  borderColor: i === activeIdx ? 'var(--blue)' : 'var(--line)',
                  color: i === activeIdx ? '#fff' : 'var(--sec)',
                }}
              >
                {n.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right Radial Hub SVG */}
        <div
          className="relative rounded-3xl border p-4 sm:p-6 flex items-center justify-center"
          style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
        >
          <svg viewBox="0 0 420 400" className="w-full max-w-[440px] h-auto" aria-label="MADAR Connected Hub">
            {/* Dashed flow lines from nodes to center (210, 200) */}
            {nodes.map((n, i) => {
              const isAct = i === activeIdx;
              return (
                <line
                  key={`line-${n.id}`}
                  x1={n.x}
                  y1={n.y}
                  x2={210}
                  y2={200}
                  stroke={isAct ? '#3794ff' : 'currentColor'}
                  strokeOpacity={isAct ? 0.9 : 0.22}
                  strokeWidth={isAct ? 2.5 : 1.5}
                  strokeDasharray="6 6"
                  className={isAct ? 'madar-flow' : undefined}
                />
              );
            })}

            {/* Center Pulsing Core Ring */}
            <motion.circle
              cx="210"
              cy="200"
              r="52"
              fill="none"
              stroke="#3794ff"
              strokeOpacity="0.28"
              strokeWidth="1.5"
              animate={{ r: [46, 58, 46], opacity: [0.55, 0.15, 0.55] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            />
            <circle cx="210" cy="200" r="42" fill="var(--surface)" stroke="#3794ff" strokeWidth="2.5" />
            <text
              x="210"
              y="196"
              textAnchor="middle"
              fill="var(--ink)"
              fontSize="12"
              fontWeight="800"
            >
              MADAR
            </text>
            <text
              x="210"
              y="214"
              textAnchor="middle"
              fill="#3794ff"
              fontSize="10"
              fontWeight="700"
            >
              CORE DB
            </text>

            {/* Peripheral Interactive Nodes */}
            {nodes.map((n, i) => {
              const isAct = i === activeIdx;
              return (
                <g
                  key={n.id}
                  className="cursor-pointer"
                  onClick={() => setActiveIdx(i)}
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={isAct ? 29 : 25}
                    fill={isAct ? '#3794ff' : 'var(--surface)'}
                    stroke={isAct ? '#3794ff' : 'var(--line)'}
                    strokeWidth="2"
                  />
                  <text
                    x={n.x}
                    y={n.y + 42}
                    textAnchor="middle"
                    fill={isAct ? '#3794ff' : 'var(--sec)'}
                    fontSize="11"
                    fontWeight={isAct ? '700' : '600'}
                  >
                    {n.label}
                  </text>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r="5"
                    fill={isAct ? '#ffffff' : '#3794ff'}
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   4. MADAR STATS BAND — Animated Counter KPIs
   ========================================================================== */

export function MadarStatsBand({ ar }: { ar: boolean }) {
  const numLocale = ar ? 'ar-EG' : 'en-US';
  const stats = ar
    ? [
        { value: 11, suffix: '+', label: 'وحدة تشغيل ومحاسبة مترابطة' },
        { value: 7, suffix: '', label: 'أيام تجربة مجانية كاملة' },
        { value: 2, suffix: '', label: 'منصات تشغيل: ويندوز وأندرويد' },
        { value: 2, suffix: '', label: 'أوضاع عرض: فاتح وداكن' },
      ]
    : [
        { value: 11, suffix: '+', label: 'Integrated ERP Modules' },
        { value: 7, suffix: '', label: 'Day Full Free Trial' },
        { value: 2, suffix: '', label: 'Platforms: Windows & Android' },
        { value: 2, suffix: '', label: 'Native Light & Dark Modes' },
      ];

  return (
    <section
      id="stats"
      className="border-t py-14 sm:py-20"
      style={{ background: 'var(--bg)', borderColor: 'var(--line)' }}
    >
      <div className="wrap">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((st, idx) => (
            <Reveal key={st.label} delay={idx * 0.08}>
              <div
                className="rounded-2xl border p-6 sm:p-7 text-center"
                style={{ background: 'var(--surface)', borderColor: 'var(--line)' }}
              >
                <div className="text-3xl sm:text-5xl font-black tracking-tight" style={{ color: 'var(--blue)' }}>
                  <Counter to={st.value} suffix={st.suffix} locale={numLocale} />
                </div>
                <div className="mt-2.5 text-xs sm:text-sm font-semibold" style={{ color: 'var(--sec)' }}>
                  {st.label}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
