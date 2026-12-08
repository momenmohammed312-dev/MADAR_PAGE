'use client';

import React, { useState } from 'react';
import { CheckCircle2, Loader2, MessageSquare } from 'lucide-react';
import { buildWhatsAppHref, type Locale } from '@/lib/site';
import { ArrowIcon } from './BrandSvgs';

export function ContactForm({
  locale,
  defaultProduct = 'Custom Software',
  accent = 'blue',
}: {
  locale: Locale;
  defaultProduct?: 'Custom Software' | 'MADAR ERP' | 'MO2 Loyalty';
  accent?: 'blue' | 'orange';
}) {
  const ar = locale === 'ar';
  const types = ar
    ? ['نظام ERP / حسابات', 'نظام ولاء ونقاط', 'تطبيق موبايل', 'منصة ويب', 'برمجة مخصصة']
    : ['ERP / Accounting', 'Loyalty & Rewards', 'Mobile App', 'Web Platform', 'Custom System'];

  const initialType =
    defaultProduct === 'MADAR ERP'
      ? types[0]
      : defaultProduct === 'MO2 Loyalty'
        ? types[1]
        : types[4];

  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [projectType, setProjectType] = useState(initialType);
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [deliveryInfo, setDeliveryInfo] = useState<{ email?: boolean; notion?: boolean }>({});

  const accentVar = accent === 'orange' ? 'var(--orange)' : 'var(--blue)';

  const waMessage =
    name || contact || message
      ? `${ar ? 'مرحبًا MO2،' : 'Hello MO2,'}\n${ar ? 'المنتج:' : 'Product:'} ${defaultProduct} (${projectType})\n${name ? `${ar ? 'الاسم:' : 'Name:'} ${name}\n` : ''}${contact ? `${ar ? 'التواصل:' : 'Contact:'} ${contact}\n` : ''}${message ? `${ar ? 'التفاصيل:' : 'Details:'}\n${message}` : ''}`
      : ar
        ? `مرحبًا MO2، أرغب في الاستفسار وطلب تجربة لـ ${defaultProduct}.`
        : `Hello MO2, I would like to request a demo for ${defaultProduct}.`;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          contact,
          projectType,
          product: defaultProduct,
          message,
          locale,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        return;
      }
      setDeliveryInfo(data.channels || {});
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[820px] grid gap-3 text-start">
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {/* Quick Project Type Chips */}
      <div className="flex flex-wrap gap-2 pb-1">
        {types.map((t) => {
          const active = projectType === t;
          return (
            <button
              key={t}
              type="button"
              onClick={() => setProjectType(t)}
              className="px-3 py-1.5 rounded-lg text-xs font-medium border transition-all"
              style={{
                background: active ? `color-mix(in srgb, ${accentVar} 14%, var(--surface))` : 'var(--surface)',
                borderColor: active ? accentVar : 'var(--line)',
                color: active ? 'var(--ink)' : 'var(--sec)',
              }}
            >
              {t}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={ar ? 'الاسم أو اسم النشاط التجاري' : 'Your name or business name'}
          className="w-full rounded-xl px-4 py-3.5 text-sm border outline-none transition-colors"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--line)',
            color: 'var(--ink)',
          }}
        />
        <input
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder={ar ? 'رقم الواتساب أو البريد الإلكتروني' : 'WhatsApp number or email'}
          className="w-full rounded-xl px-4 py-3.5 text-sm border outline-none transition-colors"
          style={{
            background: 'var(--surface)',
            borderColor: 'var(--line)',
            color: 'var(--ink)',
          }}
        />
      </div>

      <textarea
        required
        rows={3}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder={
          ar
            ? 'احكي لنا باختصار عن نشاطك أو فكرة مشروعك وعدد الفروع...'
            : 'Tell us briefly about your business, branch count, or project idea...'
        }
        className="w-full rounded-xl px-4 py-3.5 text-sm border outline-none resize-y min-h-[88px] transition-colors"
        style={{
          background: 'var(--surface)',
          borderColor: 'var(--line)',
          color: 'var(--ink)',
        }}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="submit"
          disabled={status === 'sending'}
          className={`mo2-btn w-full ${accent === 'orange' ? 'mo2-btn-orange' : ''}`}
        >
          {status === 'sending' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{ar ? 'جاري الإرسال...' : 'Sending...'}</span>
            </>
          ) : (
            <>
              <span>{ar ? 'إرسال الطلب الآن' : 'Send request'}</span>
              <ArrowIcon />
            </>
          )}
        </button>

        <a
          href={buildWhatsAppHref(waMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className={`mo2-btn mo2-btn-alt w-full ${accent === 'orange' ? 'mo2-btn-alt-orange' : ''}`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>{ar ? 'تواصل واتساب مباشر' : 'Direct WhatsApp'}</span>
        </a>
      </div>

      {status === 'sent' && (
        <div
          role="status"
          className="mt-2 p-4 rounded-xl border flex items-start gap-3 text-sm"
          style={{
            background: 'color-mix(in srgb, var(--emerald) 10%, var(--surface))',
            borderColor: 'color-mix(in srgb, var(--emerald) 40%, var(--line))',
            color: 'var(--ink)',
          }}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--emerald)' }} />
          <div className="space-y-1">
            <div className="font-semibold">
              {ar ? 'تم استلام طلبك بنجاح!' : 'Your request has been received!'}
            </div>
            <p className="text-xs leading-relaxed" style={{ color: 'var(--sec)' }}>
              {deliveryInfo.email || deliveryInfo.notion
                ? ar
                  ? 'تم تسجيل الطلب في النظام وإشعار الفريق — سنتواصل معك خلال ساعات العمل.'
                  : 'Logged directly to our CRM and emailed to the team — we will reach out shortly.'
                : ar
                  ? 'تم تجهيز طلبك. وللرد الفوري في نفس اللحظة، اضغط زر "تواصل واتساب مباشر" لإرسال التفاصيل مباشرة.'
                  : 'Request recorded. For an instant reply right now, tap "Direct WhatsApp" above.'}
            </p>
          </div>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-2 p-3.5 rounded-xl border text-xs"
          style={{
            background: 'color-mix(in srgb, var(--red) 12%, var(--surface))',
            borderColor: 'color-mix(in srgb, var(--red) 45%, var(--line))',
            color: 'var(--ink)',
          }}
        >
          {ar
            ? 'تعذر الإرسال حاليًا — يمكنك التواصل معنا مباشرة عبر زر الواتساب أعلاه.'
            : 'Unable to submit right now — please tap Direct WhatsApp above to message us instantly.'}
        </div>
      )}
    </form>
  );
}
