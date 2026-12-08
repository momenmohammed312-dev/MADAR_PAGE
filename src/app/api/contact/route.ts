import { NextRequest, NextResponse } from 'next/server';
import { CONTACT_EMAIL } from '@/lib/site';

interface ContactPayload {
  name?: string;
  contact?: string;
  projectType?: string;
  product?: string;
  message?: string;
  locale?: string;
  website?: string; // honeypot
}

function clean(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export async function POST(req: NextRequest) {
  let body: ContactPayload;
  try {
    body = (await req.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
  }

  // Honeypot silent success
  if (clean(body.website, 120)) {
    return NextResponse.json({ ok: true, channels: { email: false, notion: false } });
  }

  const name = clean(body.name, 140);
  const contact = clean(body.contact, 160);
  const projectType = clean(body.projectType, 100) || 'General Inquiry';
  const product = clean(body.product, 100) || 'MO2 Development';
  const message = clean(body.message, 3000);
  const locale = clean(body.locale, 8) || 'ar';

  if (!name || !contact || !message) {
    return NextResponse.json(
      { ok: false, error: 'Missing required fields (name, contact, message)' },
      { status: 400 },
    );
  }

  const timestamp = new Date().toISOString();
  let emailSent = false;
  let notionLogged = false;

  // Channel 1: Resend Email Delivery
  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey && !resendKey.startsWith('re_xxx')) {
    try {
      const fromEmail = process.env.CONTACT_FROM_EMAIL || 'MO2 Development <onboarding@resend.dev>';
      const toEmail = process.env.CONTACT_TO_EMAIL || CONTACT_EMAIL;
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          subject: `[MO2 Lead] ${product} — ${name} (${projectType})`,
          html: `
            <div style="font-family:system-ui,-apple-system,sans-serif;max-width:560px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:12px;">
              <h2 style="margin:0 0 16px;color:#0a0a0a;">New Inquiry via MO2 Development</h2>
              <p style="margin:6px 0;"><strong>Product:</strong> ${escapeHtml(product)}</p>
              <p style="margin:6px 0;"><strong>Project Type:</strong> ${escapeHtml(projectType)}</p>
              <p style="margin:6px 0;"><strong>Name / Business:</strong> ${escapeHtml(name)}</p>
              <p style="margin:6px 0;"><strong>Contact:</strong> ${escapeHtml(contact)}</p>
              <p style="margin:6px 0;"><strong>Language:</strong> ${escapeHtml(locale.toUpperCase())}</p>
              <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
              <p style="margin:0 0 8px;"><strong>Details:</strong></p>
              <p style="white-space:pre-wrap;background:#f8fafc;padding:12px;border-radius:8px;margin:0;">${escapeHtml(message)}</p>
              <p style="margin:16px 0 0;font-size:12px;color:#6b7280;">Timestamp: ${timestamp}</p>
            </div>
          `,
        }),
      });
      if (res.ok) emailSent = true;
    } catch {
      // keep non-fatal so Notion/WhatsApp fallback still succeeds
    }
  }

  // Channel 2: Notion CRM Lead Logging
  const notionKey = process.env.NOTION_API_KEY;
  if (notionKey && !notionKey.startsWith('secret_xxx')) {
    try {
      const dbId = process.env.NOTION_LEADS_DATABASE_ID;
      const parentPageId =
        process.env.NOTION_LEADS_PARENT_PAGE_ID || '3f9ac9ca-77d5-81f3-9bd8-d6bf4f33ce50';

      const payload = dbId
        ? {
            parent: { database_id: dbId },
            properties: {
              Name: {
                title: [{ text: { content: `${name} — ${product}` } }],
              },
            },
            children: buildNotionBlocks({ name, contact, product, projectType, message, locale, timestamp }),
          }
        : {
            parent: { page_id: parentPageId },
            icon: { type: 'emoji', emoji: '📩' },
            properties: {
              title: {
                title: [{ text: { content: `${name} · ${product} (${projectType})` } }],
              },
            },
            children: buildNotionBlocks({ name, contact, product, projectType, message, locale, timestamp }),
          };

      const nRes = await fetch('https://api.notion.com/v1/pages', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${notionKey}`,
          'Content-Type': 'application/json',
          'Notion-Version': '2022-06-28',
        },
        body: JSON.stringify(payload),
      });
      if (nRes.ok) notionLogged = true;
    } catch {
      // non-fatal
    }
  }

  return NextResponse.json({
    ok: true,
    channels: {
      email: emailSent,
      notion: notionLogged,
    },
    fallbackWhatsapp: !emailSent && !notionLogged,
  });
}

function buildNotionBlocks(info: {
  name: string;
  contact: string;
  product: string;
  projectType: string;
  message: string;
  locale: string;
  timestamp: string;
}) {
  return [
    {
      object: 'block',
      type: 'bulleted_list_item',
      bulleted_list_item: {
        rich_text: [{ type: 'text', text: { content: `المنتج / المسار: ${info.product}` } }],
      },
    },
    {
      object: 'block',
      type: 'bulleted_list_item',
      bulleted_list_item: {
        rich_text: [{ type: 'text', text: { content: `نوع المشروع: ${info.projectType}` } }],
      },
    },
    {
      object: 'block',
      type: 'bulleted_list_item',
      bulleted_list_item: {
        rich_text: [{ type: 'text', text: { content: `الاسم: ${info.name}` } }],
      },
    },
    {
      object: 'block',
      type: 'bulleted_list_item',
      bulleted_list_item: {
        rich_text: [{ type: 'text', text: { content: `التواصل: ${info.contact}` } }],
      },
    },
    {
      object: 'block',
      type: 'bulleted_list_item',
      bulleted_list_item: {
        rich_text: [{ type: 'text', text: { content: `اللغة: ${info.locale.toUpperCase()} · ${info.timestamp}` } }],
      },
    },
    {
      object: 'block',
      type: 'paragraph',
      paragraph: {
        rich_text: [{ type: 'text', text: { content: `التفاصيل:\n${info.message}` } }],
      },
    },
  ];
}
