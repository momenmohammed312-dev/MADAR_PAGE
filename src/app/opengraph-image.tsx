import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'MO2 Development — Your Vision, Our Engineering';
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
          background: '#0a0a0a',
          color: '#faf8f8',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="56" height="56" viewBox="0 0 120 120" fill="none">
            <defs>
              <linearGradient id="og1" x1="14" y1="90" x2="106" y2="24" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#3794FF" />
                <stop offset="0.5" stopColor="#C23F3F" />
                <stop offset="1" stopColor="#D4B268" />
              </linearGradient>
            </defs>
            <path
              d="M 14 90 L 32 36 L 50 64 L 68 24 C 86 20 104 32 102 49 C 100 63 82 71 71 88 L 106 88"
              stroke="url(#og1)"
              strokeWidth="13.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span style={{ fontSize: 34, fontWeight: 700, letterSpacing: -1 }}>MO2 Development</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.08, letterSpacing: -2 }}>
            Your vision, our engineering.
          </div>
          <div style={{ fontSize: 28, color: '#b9b8b3' }}>
            MADAR Universal ERP · MO2 Loyalty · Custom Software
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 22, color: '#80807b' }}>
          <span>mo2development.vercel.app</span>
          <span style={{ color: '#3794FF' }}>+20 102 554 5211</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
