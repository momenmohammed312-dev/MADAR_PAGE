import type { Metadata, Viewport } from 'next';
import { SITE_URL } from '@/lib/site';
import './globals.css';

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
    <html lang="ar" dir="rtl" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="dark" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700;800&display=swap"
        />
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
