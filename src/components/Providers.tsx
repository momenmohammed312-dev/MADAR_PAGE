'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import type { Locale } from '@/lib/site';
import { SmoothScrollProvider } from './MotionPrimitives';

export type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (next: Theme) => void;
}

interface ComingSoonContextValue {
  openComingSoon: (productName: string) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'dark',
  toggleTheme: () => {},
  setTheme: () => {},
});

const ComingSoonContext = createContext<ComingSoonContextValue>({
  openComingSoon: () => {},
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function useComingSoon() {
  return useContext(ComingSoonContext);
}

export function LocaleSync({ locale }: { locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('mo2-lang', locale);
    } catch {
      // ignore storage failure
    }
  }, [locale]);

  return null;
}

export function Providers({
  children,
  locale,
}: {
  children: React.ReactNode;
  locale: Locale;
}) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [modalTitle, setModalTitle] = useState('Virtual Design');
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  const applyTheme = (next: Theme, persist: boolean) => {
    setThemeState(next);
    document.documentElement.setAttribute('data-theme', next);
    const metaCS = document.querySelector('meta[name="color-scheme"]');
    if (metaCS) metaCS.setAttribute('content', next);
    if (persist) {
      try {
        localStorage.setItem('mo2-theme', next);
      } catch {
        // ignore
      }
    }
  };

  useEffect(() => {
    let initial: Theme = 'dark';
    try {
      const saved = localStorage.getItem('mo2-theme');
      if (saved === 'light' || saved === 'dark') initial = saved;
    } catch {
      // ignore
    }
    applyTheme(initial, false);

    const onStorage = (e: StorageEvent) => {
      if (e.key === 'mo2-theme' && (e.newValue === 'light' || e.newValue === 'dark')) {
        applyTheme(e.newValue, false);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Global scroll-reveal observer across route changes
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const nodes = document.querySelectorAll('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('in'));
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = el.dataset.delay ? `${el.dataset.delay}ms` : '0ms';
          el.style.transitionDelay = delay;
          el.classList.add('in');
          obs.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' },
    );
    nodes.forEach((n) => obs.observe(n));
    return () => obs.disconnect();
  });

  const openComingSoon = (productName: string) => {
    setModalTitle(productName);
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
  };

  const closeModal = () => {
    const dlg = dialogRef.current;
    if (!dlg) return;
    if (typeof dlg.close === 'function') dlg.close();
    else dlg.removeAttribute('open');
  };

  const ar = locale === 'ar';

  return (
    <MotionConfig reducedMotion="user">
      <ThemeContext.Provider
        value={{
          theme,
          toggleTheme: () => applyTheme(theme === 'dark' ? 'light' : 'dark', true),
          setTheme: (next) => applyTheme(next, true),
        }}
      >
        <ComingSoonContext.Provider value={{ openComingSoon }}>
          <LocaleSync locale={locale} />
          <SmoothScrollProvider />
          {children}

        <dialog
          ref={dialogRef}
          className="cs-modal"
          aria-labelledby="csModalTitle"
          onClick={(e) => {
            if (e.target === dialogRef.current) closeModal();
          }}
        >
          <div
            className="w-11 h-11 rounded-2xl border flex items-center justify-center mb-4"
            style={{
              background: 'color-mix(in srgb, var(--gold) 14%, var(--surface-2))',
              borderColor: 'color-mix(in srgb, var(--gold) 42%, var(--line))',
            }}
            aria-hidden="true"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <polygon
                points="12,3 20,12 12,21 4,12"
                stroke="#D4B268"
                strokeWidth="2"
                fill="rgba(212,178,104,.22)"
              />
            </svg>
          </div>
          <div className="flex items-center gap-2.5 flex-wrap mb-2.5">
            <h3 id="csModalTitle" className="text-2xl font-semibold">
              {modalTitle}
            </h3>
            <span
              className="text-[11px] font-semibold rounded-full px-2.5 py-0.5 border"
              style={{
                color: 'var(--gold)',
                background: 'color-mix(in srgb, var(--gold) 14%, transparent)',
                borderColor: 'color-mix(in srgb, var(--gold) 40%, transparent)',
              }}
            >
              {ar ? 'قريبًا' : 'Coming Soon'}
            </span>
          </div>
          <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--sec)' }}>
            {ar
              ? 'نعمل حاليًا على تطوير Virtual Design. ترقّب الإطلاق قريبًا ضمن منظومة منتجات MO2 Development.'
              : 'Virtual Design is currently in active development. Stay tuned — launching soon as part of the MO2 ecosystem.'}
          </p>
          <button type="button" className="mo2-btn w-full" onClick={closeModal}>
            {ar ? 'حسنًا' : 'Got it'}
          </button>
        </dialog>
      </ComingSoonContext.Provider>
    </ThemeContext.Provider>
    </MotionConfig>
  );
}
