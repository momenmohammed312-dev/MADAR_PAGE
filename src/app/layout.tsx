import type { Metadata, Viewport } from 'next';
import { Cairo, Inter } from 'next/font/google';
import { SITE_URL } from '@/lib/site';
import './globals.css';

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cairo',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'MO2 Development — منتجات برمجية حديثة',
    template: '%s | MO2 Development',
  },
  description:
    'MO2 Development — نبني منتجات برمجية حديثة للشركات والمؤسسات في العالم العربي: مدار ERP المحاسبي الشامل، MO2 Loyalty، وحلول مخصصة.',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0a' },
    { media: '(prefers-color-scheme: light)', color: '#faf8f8' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" data-theme="dark" suppressHydrationWarning className={`${cairo.variable} ${inter.variable}`}>
      <head>
        <meta name="color-scheme" content="dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var r=document.documentElement;var p=location.pathname;var isEn=(p==='/en'||p.indexOf('/en/')===0);r.lang=isEn?'en':'ar';r.dir=isEn?'ltr':'rtl';var t=localStorage.getItem('mo2-theme');var theme=(t==='light'||t==='dark')?t:'dark';r.setAttribute('data-theme',theme);var m=document.querySelector('meta[name="color-scheme"]');if(m)m.setAttribute('content',theme);}catch(e){}})();`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
