'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { getAlternateHref, type Locale, type PageSection } from '@/lib/site';
import { useComingSoon, useTheme } from './Providers';
import { Mo2SymbolSvg, Mo2WordmarkSvg } from './BrandSvgs';
import { EASE } from './MotionPrimitives';

export function Navbar({
  locale,
  section,
}: {
  locale: Locale;
  section: PageSection;
}) {
  const ar = locale === 'ar';
  const pathname = usePathname() || '/';
  const { theme, toggleTheme } = useTheme();
  const { openComingSoon } = useComingSoon();
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ddRef = useRef<HTMLDivElement | null>(null);
  const progressRef = useRef<HTMLDivElement | null>(null);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  const prefix = ar ? '' : '/en';
  const homeHref = ar ? '/' : '/en';
  const madarHref = `${prefix}/madar`;
  const loyaltyHref = `${prefix}/loyalty`;
  const customHref = `${homeHref}#custom`;

  const arSwitchHref = getAlternateHref(pathname, 'ar');
  const enSwitchHref = getAlternateHref(pathname, 'en');

  // Sticky border state via IntersectionObserver
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel || !('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver(
      (entries) => setScrolled(!entries[0].isIntersecting),
      { threshold: 0 },
    );
    obs.observe(sentinel);
    return () => obs.disconnect();
  }, []);

  // Scroll progress fallback for browsers without animation-timeline: scroll()
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const native = window.CSS?.supports?.('animation-timeline: scroll()');
    if (reduced || native) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.setProperty('--sp', p.toFixed(4));
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setDdOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDdOpen(false);
        setMenuOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  // Concise desktop nav links (max 4 short whitespace-nowrap items)
  const sectionLinks =
    section === 'madar'
      ? [
          { href: '#order-flow', label: ar ? 'كيف يعمل' : 'How It Works' },
          { href: '#ai-advisor', label: ar ? 'المستشار الذكي' : 'AI Advisor' },
          { href: '#modules', label: ar ? 'الوحدات' : 'Modules' },
          { href: '#downloads', label: ar ? 'التحميل' : 'Download' },
        ]
      : section === 'loyalty'
        ? [
            { href: '#impact', label: ar ? 'النتائج' : 'Impact' },
            { href: '#industries', label: ar ? 'المجالات' : 'Industries' },
            { href: '#explorer', label: ar ? 'جرّب النظام' : 'Live Demo' },
            { href: '#how', label: ar ? 'كيف يعمل' : 'How It Works' },
          ]
        : [
            { href: `${homeHref}#why`, label: ar ? 'لماذا MO2' : 'Why MO2' },
            { href: `${homeHref}#faq`, label: ar ? 'الأسئلة الشائعة' : 'FAQ' },
            { href: customHref, label: ar ? 'برمجيات مخصصة' : 'Custom Software' },
          ];

  const drawerLinks =
    section === 'madar'
      ? [
          { href: '#order-flow', label: ar ? 'كيف يعمل مدار' : 'How It Works' },
          { href: '#ai-advisor', label: ar ? 'المستشار الذكي والتحليل' : 'AI Advisor & Analytics' },
          { href: '#philosophy', label: ar ? 'فلسفة مدار' : 'Philosophy' },
          { href: '#platforms', label: ar ? 'ويندوز وأندرويد' : 'Windows & Android' },
          { href: '#modules', label: ar ? 'الوحدات التفصيلية' : 'Core Modules' },
          { href: '#accounting', label: ar ? 'النظام المحاسبي والقطاعات' : 'Accounting & Sectors' },
          { href: '#downloads', label: ar ? 'التحميل والتفعيل' : 'Download' },
        ]
      : sectionLinks;

  const productsLabel = ar ? 'المنتجات' : 'Products';

  return (
    <>
      <div ref={sentinelRef} className="absolute top-0 left-0 w-px h-4 pointer-events-none" aria-hidden="true" />
      <header className={`nav-wrap ${scrolled ? 'scrolled' : ''}`}>
        <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
        <div className="wrap">
          <nav className="h-[72px] flex items-center justify-between gap-4" aria-label="Primary">
            {/* Brand + Compact Product Pill */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                href={homeHref}
                className="flex items-center gap-2.5 shrink-0 transition-transform duration-300 hover:-translate-y-0.5"
                aria-label="MO2 Development"
              >
                <Mo2SymbolSvg className="w-[28px] h-[28px] sm:w-[30px] sm:h-[30px]" />
                <Mo2WordmarkSvg className="h-[17px] sm:h-[20px] w-auto" />
              </Link>

              {section === 'madar' && (
                <div className="hidden sm:flex items-center gap-2.5 ps-3 border-s shrink-0" style={{ borderColor: 'var(--line)' }}>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 border"
                    style={{
                      background: 'color-mix(in srgb, var(--blue) 12%, var(--surface))',
                      borderColor: 'color-mix(in srgb, var(--blue) 36%, var(--line))',
                      color: 'var(--blue)',
                    }}
                  >
                    MADAR ERP
                  </span>
                </div>
              )}

              {section === 'loyalty' && (
                <div className="hidden sm:flex items-center gap-2.5 ps-3 border-s shrink-0" style={{ borderColor: 'var(--line)' }}>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap shrink-0 border"
                    style={{
                      background: 'color-mix(in srgb, var(--orange) 12%, var(--surface))',
                      borderColor: 'color-mix(in srgb, var(--orange) 38%, var(--line))',
                      color: 'var(--orange)',
                    }}
                  >
                    MO2 Loyalty
                  </span>
                </div>
              )}
            </div>

            {/* Desktop Nav */}
            <div
              className="hidden lg:flex items-center gap-5 xl:gap-7 text-[13.5px] font-medium"
              style={{ color: 'var(--sec)' }}
            >
              {/* Products Dropdown */}
              <div
                ref={ddRef}
                className="relative shrink-0"
                onMouseEnter={() => setDdOpen(true)}
                onMouseLeave={() => setDdOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDdOpen((v) => !v)}
                  aria-expanded={ddOpen}
                  aria-haspopup="true"
                  className="inline-flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-[var(--ink)]"
                  style={{ color: ddOpen ? 'var(--ink)' : undefined }}
                >
                  <span>{productsLabel}</span>
                  <svg
                    className={`w-3 h-3 shrink-0 transition-transform duration-300 ${ddOpen ? 'rotate-180' : ''}`}
                    viewBox="0 0 12 12"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M2.5 4.5L6 8l3.5-3.5"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <AnimatePresence>
                  {ddOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.18, ease: EASE }}
                      className="absolute top-full inset-inline-start-0 pt-2 w-[310px] z-50"
                      role="menu"
                    >
                      <div
                        className="p-2 rounded-2xl border shadow-2xl grid gap-1"
                        style={{
                          background: 'color-mix(in srgb, var(--surface) 97%, transparent)',
                          backdropFilter: 'blur(20px)',
                          borderColor: 'var(--line)',
                        }}
                      >
                        <Link
                          href={madarHref}
                          onClick={() => setDdOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-xl transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                          role="menuitem"
                        >
                          <span
                            className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                            style={{ background: 'var(--blue)', boxShadow: '0 0 10px var(--blue)' }}
                          />
                          <span className="flex flex-col">
                            <strong className="text-[13px] font-semibold" style={{ color: 'var(--ink)' }}>
                              {ar ? 'مدار ERP الشامل' : 'Madar Universal ERP'}
                            </strong>
                            <small className="text-[11.5px]" style={{ color: 'var(--sec)' }}>
                              {ar ? 'نظام محاسبي وتشغيلي لكل القطاعات' : 'Accounting & operations for every sector'}
                            </small>
                          </span>
                        </Link>

                        <Link
                          href={loyaltyHref}
                          onClick={() => setDdOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-xl transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                          role="menuitem"
                        >
                          <span
                            className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                            style={{ background: 'var(--orange)', boxShadow: '0 0 10px var(--orange)' }}
                          />
                          <span className="flex flex-col">
                            <strong className="text-[13px] font-semibold" style={{ color: 'var(--ink)' }}>
                              MO2 Loyalty
                            </strong>
                            <small className="text-[11.5px]" style={{ color: 'var(--sec)' }}>
                              {ar ? 'نظام الولاء والنقاط من المتصفح بدون تطبيق' : 'Browser-based points & rewards platform'}
                            </small>
                          </span>
                        </Link>

                        <button
                          type="button"
                          onClick={() => {
                            setDdOpen(false);
                            openComingSoon('Virtual Design');
                          }}
                          className="flex items-start gap-3 p-2.5 rounded-xl text-start transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                          role="menuitem"
                        >
                          <span
                            className="w-2 h-2 rounded-full mt-1.5 shrink-0"
                            style={{ background: 'var(--gold)', boxShadow: '0 0 10px var(--gold)' }}
                          />
                          <span className="flex flex-col">
                            <strong className="text-[13px] font-semibold inline-flex items-center gap-2" style={{ color: 'var(--ink)' }}>
                              Virtual Design
                              <span
                                className="text-[10px] px-1.5 py-0.5 rounded-full border"
                                style={{ color: 'var(--gold)', borderColor: 'color-mix(in srgb, var(--gold) 45%, transparent)' }}
                              >
                                {ar ? 'قريبًا' : 'Soon'}
                              </span>
                            </strong>
                            <small className="text-[11.5px]" style={{ color: 'var(--sec)' }}>
                              {ar ? 'استوديو التصميم البصري التفاعلي' : 'Interactive visual design workspace'}
                            </small>
                          </span>
                        </button>

                        <Link
                          href={customHref}
                          onClick={() => setDdOpen(false)}
                          className="flex items-start gap-3 p-2.5 rounded-xl transition-colors hover:bg-black/5 dark:hover:bg-white/5"
                          role="menuitem"
                        >
                          <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: 'var(--muted)' }} />
                          <span className="flex flex-col">
                            <strong className="text-[13px] font-semibold" style={{ color: 'var(--ink)' }}>
                              {ar ? 'برمجيات مخصصة' : 'Custom Software'}
                            </strong>
                            <small className="text-[11.5px]" style={{ color: 'var(--sec)' }}>
                              {ar ? 'أنظمة وتطبيقات مصممة لمؤسستك' : 'Tailored enterprise software'}
                            </small>
                          </span>
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {sectionLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2 transition-colors hover:text-[var(--ink)] whitespace-nowrap shrink-0"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-2.5 sm:gap-4 text-xs sm:text-[13px] shrink-0">
              <button
                type="button"
                onClick={toggleTheme}
                className="dots"
                aria-label={
                  theme === 'dark'
                    ? ar
                      ? 'التحويل للوضع الفاتح'
                      : 'Switch to light theme'
                    : ar
                      ? 'التحويل للوضع الداكن'
                      : 'Switch to dark theme'
                }
                title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
              >
                <i />
                <b />
                <u />
              </button>

              <div className="flex items-center gap-1 whitespace-nowrap" style={{ color: 'var(--muted)' }} role="group" aria-label="Language switcher">
                <Link
                  href={arSwitchHref}
                  className={`px-1.5 py-1 rounded-md transition-colors ${
                    ar ? 'font-bold text-[var(--ink)]' : 'text-[var(--sec)] hover:text-[var(--ink)]'
                  }`}
                >
                  AR
                </Link>
                <span>/</span>
                <Link
                  href={enSwitchHref}
                  className={`px-1.5 py-1 rounded-md transition-colors ${
                    !ar ? 'font-bold text-[var(--ink)]' : 'text-[var(--sec)] hover:text-[var(--ink)]'
                  }`}
                >
                  EN
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen((v) => !v)}
                aria-expanded={menuOpen}
                aria-controls="mobileDrawer"
                aria-label={ar ? 'فتح القائمة' : 'Toggle menu'}
                className="lg:hidden w-9 h-9 rounded-xl border flex flex-col items-center justify-center gap-1.5"
                style={{ borderColor: 'var(--line)', background: 'var(--surface)' }}
              >
                <span
                  className={`w-4 h-[1.5px] rounded transition-transform duration-300 ${
                    menuOpen ? 'translate-y-[3.75px] rotate-45' : ''
                  }`}
                  style={{ background: 'var(--ink)' }}
                />
                <span
                  className={`w-4 h-[1.5px] rounded transition-transform duration-300 ${
                    menuOpen ? '-translate-y-[3.75px] -rotate-45' : ''
                  }`}
                  style={{ background: 'var(--ink)' }}
                />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Mobile Full-Height Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobileDrawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE }}
            className="lg:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 p-6 overflow-y-auto"
            style={{
              background: 'color-mix(in srgb, var(--bg) 97%, transparent)',
              backdropFilter: 'blur(20px)',
            }}
          >
            <div className="flex flex-col gap-2">
              <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--muted)' }}>
                {ar ? 'منتجات MO2' : 'MO2 Products'}
              </div>
              <Link
                href={madarHref}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3.5 border-b text-lg font-semibold"
                style={{ borderColor: 'var(--line)' }}
              >
                <span>{ar ? 'مدار ERP الشامل' : 'Madar Universal ERP'}</span>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--blue)' }} />
              </Link>
              <Link
                href={loyaltyHref}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-3.5 border-b text-lg font-semibold"
                style={{ borderColor: 'var(--line)' }}
              >
                <span>MO2 Loyalty</span>
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: 'var(--orange)' }} />
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openComingSoon('Virtual Design');
                }}
                className="flex items-center justify-between py-3.5 border-b text-lg font-semibold text-start"
                style={{ borderColor: 'var(--line)' }}
              >
                <span>Virtual Design</span>
                <span className="text-xs px-2.5 py-0.5 rounded-full border" style={{ color: 'var(--gold)', borderColor: 'var(--line)' }}>
                  {ar ? 'قريبًا' : 'Coming Soon'}
                </span>
              </button>

              <div className="text-[11px] font-bold uppercase tracking-wider mt-5 mb-1" style={{ color: 'var(--muted)' }}>
                {ar ? 'أقسام الصفحة' : 'Page Sections'}
              </div>
              {drawerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 border-b text-base font-medium"
                  style={{ borderColor: 'var(--line)', color: 'var(--sec)' }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
