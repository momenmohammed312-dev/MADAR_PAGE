'use client';

import React, { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Lenis from 'lenis';

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const VIEWPORT = { once: true, amount: 0.16 as const };

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 24,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.65, delay, ease: EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function WordReveal({
  text,
  as = 'div',
  className = '',
  style,
  delay = 0,
  stagger = 0.055,
  immediate = false,
}: {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  stagger?: number;
  immediate?: boolean;
}) {
  const words = text.trim().split(/\s+/);
  const Tag = as;

  return (
    <Tag className={className} style={style}>
      {words.map((word, i) => (
        <React.Fragment key={`${word}-${i}`}>
          <motion.span
            className="inline-block"
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            {...(immediate
              ? { animate: { opacity: 1, y: 0, filter: 'blur(0px)' } }
              : {
                  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
                  viewport: VIEWPORT,
                })}
            transition={{ duration: 0.55, delay: delay + i * stagger, ease: EASE }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
}

export function Counter({
  to,
  prefix = '',
  suffix = '',
  locale = 'en-US',
  decimals = 0,
}: {
  to: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const ctrl = animate(0, to, {
      duration: 1.35,
      ease: EASE,
      onUpdate: (v) => setVal(v),
    });
    return () => ctrl.stop();
  }, [inView, to]);

  const formatted = Number(val.toFixed(decimals)).toLocaleString(locale, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span ref={ref} dir="ltr" className="tabular-nums inline-block">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

export function useStepLoop(count: number, ms = 3200, active = true) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!active || paused || count <= 1) return;
    const id = setInterval(() => {
      setStep((s) => (s + 1) % count);
    }, ms);
    return () => clearInterval(id);
  }, [count, ms, active, paused]);

  return [step, setStep, paused, setPaused] as const;
}

export function useIsDesktop(breakpoint = 1024) {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(`(min-width: ${breakpoint}px)`);
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [breakpoint]);

  return isDesktop;
}

export function SmoothScrollProvider() {
  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || window.innerWidth < 1024) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let animId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      animId = requestAnimationFrame(raf);
    };
    animId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
    };
  }, []);

  return null;
}
