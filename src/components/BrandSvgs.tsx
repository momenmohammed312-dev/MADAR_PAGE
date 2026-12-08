import React from 'react';

export function Mo2SymbolSvg({ className = 'w-[30px] h-[30px]' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mo2g1" x1="14" y1="90" x2="106" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3794FF" />
          <stop offset=".5" stopColor="#C23F3F" />
          <stop offset="1" stopColor="#D4B268" />
        </linearGradient>
      </defs>
      <path
        d="M 14 90 L 32 36 L 50 64 L 68 24 C 86 20 104 32 102 49 C 100 63 82 71 71 88 L 106 88"
        stroke="url(#mo2g1)"
        strokeWidth="13.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Mo2WordmarkSvg({ className = 'h-[19px] w-auto' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 230 76" fill="none" aria-hidden="true">
      <path
        d="M 14 66 L 26 20 L 48 48 L 68 12 L 80 66"
        stroke="currentColor"
        strokeWidth="11.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="100"
        y="14"
        width="46"
        height="52"
        rx="23"
        stroke="currentColor"
        strokeWidth="11.5"
      />
      <path
        d="M 168 26 C 174 12 208 10 212 27 C 215 41 182 48 168 66 L 216 66"
        stroke="currentColor"
        strokeWidth="11.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Mo2MonochromeBadge({ label = 'Product by' }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span>{label}</span>
      <svg className="w-4 h-4" viewBox="0 0 120 120" fill="none" aria-hidden="true">
        <path
          d="M 14 90 L 32 36 L 50 64 L 68 24 C 86 20 104 32 102 49 C 100 63 82 71 71 88 L 106 88"
          stroke="currentColor"
          strokeWidth="13.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <strong className="tracking-tight font-bold">MO2</strong>
    </span>
  );
}

export function ArrowIcon({ className = 'ico-arrow' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ClockIcon({ className = 'w-4 h-4 shrink-0' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 4.8V8l2.2 1.4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroRibbonSvg() {
  return (
    <svg viewBox="-30 0 480 560" fill="none" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="mo2g3" gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="520">
          <stop offset="0" stopColor="#ffd35a" />
          <stop offset=".2" stopColor="#f2a31a" />
          <stop offset=".36" stopColor="#e2561c" />
          <stop offset=".52" stopColor="#b81d1d" />
          <stop offset=".7" stopColor="#cf2a20" />
          <stop offset=".86" stopColor="#2f7cff" />
          <stop offset="1" stopColor="#1b5fe0" />
        </linearGradient>
        <filter id="mo2b3">
          <feGaussianBlur stdDeviation="14" />
        </filter>
      </defs>
      <path
        id="mo2rb"
        d="M 330 80 C 395 70 400 150 310 190 C 190 245 150 290 250 335 C 350 380 330 450 200 495 C 150 512 120 495 135 462"
      />
      <use
        className="aura"
        href="#mo2rb"
        stroke="url(#mo2g3)"
        strokeWidth="50"
        strokeLinecap="round"
        opacity=".45"
        filter="url(#mo2b3)"
      />
      <use href="#mo2rb" stroke="url(#mo2g3)" strokeWidth="46" strokeLinecap="round" />
      <use href="#mo2rb" stroke="#000" strokeOpacity=".28" strokeWidth="22" strokeLinecap="round" />
      <use
        href="#mo2rb"
        stroke="url(#mo2g3)"
        strokeWidth="10"
        strokeLinecap="round"
        transform="translate(-3 -2)"
      />
      <use
        href="#mo2rb"
        stroke="#fff"
        strokeOpacity=".55"
        strokeWidth="3"
        strokeLinecap="round"
        transform="translate(-15 -12)"
      />
      <use
        href="#mo2rb"
        stroke="#fff"
        strokeOpacity=".25"
        strokeWidth="2"
        strokeLinecap="round"
        transform="translate(14 10)"
      />
    </svg>
  );
}

export function FooterWordmarkSvg() {
  return (
    <svg className="w-full block -mb-[4%]" viewBox="0 0 1376 480" fill="currentColor" aria-label="MO2">
      <path d="M 10 470 L 10 20 L 165 20 L 260 225 L 355 20 L 510 20 L 510 470 L 395 470 L 395 190 L 298 395 L 222 395 L 125 190 L 125 470 Z" />
      <path
        fillRule="evenodd"
        d="M 760 12 C 895 12 995 112 995 245 C 995 378 895 478 760 478 C 625 478 525 378 525 245 C 525 112 625 12 760 12 Z M 760 112 C 686 112 634 168 634 245 C 634 322 686 378 760 378 C 834 378 886 322 886 245 C 886 168 834 112 760 112 Z"
      />
      <path d="M 1020 470 L 1020 392 L 1178 242 C 1228 194 1250 165 1250 134 C 1250 100 1222 76 1184 76 C 1144 76 1116 104 1110 152 L 1008 140 C 1022 52 1094 12 1188 12 C 1294 12 1362 66 1362 144 C 1362 204 1328 248 1252 316 L 1170 388 L 1366 388 L 1366 470 Z" />
    </svg>
  );
}
