import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'MADAR Universal Accounting ERP — MO2 Development';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #0f1b33 100%)',
          color: '#faf8f8',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#3794FF', fontWeight: 700 }}>
          <span>MADAR ERP</span>
          <span style={{ color: '#80807b' }}>•</span>
          <span style={{ color: '#faf8f8' }}>Product by MO2</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 66, fontWeight: 700, lineHeight: 1.12, letterSpacing: -2 }}>
            Universal Accounting &amp; Operations ERP
          </div>
          <div style={{ fontSize: 26, color: '#b9b8b3' }}>
            Schools · Clinics · Factories · Warehouses · Retail · 100% Offline &amp; LAN
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#80807b' }}>
          <span>mo2development.vercel.app/madar</span>
          <span style={{ color: '#3794FF' }}>Core GL · ETA · Smart Advisor</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
