import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'MO2 Loyalty — Browser-Based Points & Rewards Platform';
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
          background: 'linear-gradient(135deg, #0a0a0a 0%, #24130d 100%)',
          color: '#faf8f8',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 26, color: '#e8622c', fontWeight: 700 }}>
          <span>MO2 LOYALTY</span>
          <span style={{ color: '#80807b' }}>•</span>
          <span style={{ color: '#faf8f8' }}>Zero App Download</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.12, letterSpacing: -2 }}>
            Browser-Based Points &amp; Rewards Under Your Brand
          </div>
          <div style={{ fontSize: 26, color: '#b9b8b3' }}>
            Pharmacies · Gyms · Retail · Cafés · Clinics · Multi-Brand Networks
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#80807b' }}>
          <span>mo2development.vercel.app/loyalty</span>
          <span style={{ color: '#e8622c' }}>+25%–40% Repeat Visits</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
