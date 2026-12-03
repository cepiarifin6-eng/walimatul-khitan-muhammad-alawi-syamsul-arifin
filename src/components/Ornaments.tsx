import { useId } from 'react';

export function MegaMendungCloud({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 72"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Cloud Silhouette */}
      <path
        d="M24 52C14 52 8 46 8 38C8 31 14 26 22 26C25 18 34 12 45 12C53 12 60 15 65 20C71 10 83 4 97 4C114 4 128 13 134 26C141 23 150 24 156 30C164 31 172 37 172 44C172 52 164 56 152 56H38C31 56 27 54 24 52Z"
        fill="url(#megaGoldGrad)"
        stroke="#F3DFAA"
        strokeWidth="1.2"
      />
      {/* Inner Traditional Swirls */}
      <path
        d="M36 46C28 46 23 42 23 36C23 31 28 28 34 28C38 22 45 19 53 20C58 21 62 24 64 28"
        stroke="#6B2014"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M66 36C69 24 81 16 96 16C110 16 121 24 124 35"
        stroke="#6B2014"
        strokeOpacity="0.45"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M84 42C84 35 90 30 98 30C105 30 110 34 110 39C110 43 106 46 101 46C97 46 95 44 95 41"
        stroke="#6B2014"
        strokeOpacity="0.5"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M130 46C136 46 142 44 146 40C152 36 160 39 160 44C160 48 154 50 146 50H42"
        stroke="#FFF4D2"
        strokeOpacity="0.65"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="megaGoldGrad" x1="8" y1="4" x2="172" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#DFB968" />
          <stop offset="0.5" stopColor="#C99E48" />
          <stop offset="1" stopColor="#B88732" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function BatikPatternSvg({
  patternId,
  className = '',
}: {
  patternId: string;
  className?: string;
}) {
  return (
    <svg className={className}>
      <defs>
        <pattern
          id={patternId}
          width="128"
          height="192"
          patternUnits="userSpaceOnUse"
        >
          <rect width="128" height="192" fill="#5B1418" />
          {/* Outer Half-Mandala Motif anchored at x=0 */}
          <path
            d="M0 8 C36 8, 62 34, 74 68 C80 88, 80 104, 74 124 C62 158, 36 184, 0 184 Z"
            fill="#430D10"
            stroke="#C99E48"
            strokeWidth="1.5"
          />
          {/* Cream/Gold Scalloped Petal Ring */}
          <path
            d="M0 22 C28 22, 48 44, 58 74 C64 90, 64 102, 58 118 C48 148, 28 170, 0 170 Z"
            fill="#F0E3C0"
            stroke="#C99E48"
            strokeWidth="1.3"
          />
          {/* Batik Teal Inner Medallion */}
          <path
            d="M0 38 C20 38, 36 56, 44 78 C48 90, 48 102, 44 114 C36 136, 20 154, 0 154 Z"
            fill="#3B7A7A"
            stroke="#224C4D"
            strokeWidth="1.4"
          />
          {/* Gold Floral Centerpiece */}
          <path
            d="M0 56 C14 56, 24 70, 28 84 C30 92, 30 100, 28 108 C24 122, 14 136, 0 136 Z"
            fill="#D4A84E"
            stroke="#5B1418"
            strokeWidth="1.3"
          />
          <path
            d="M0 74 C8 74, 14 84, 14 96 C14 108, 8 118, 0 118 Z"
            fill="#5B1418"
            stroke="#F3DFAA"
            strokeWidth="1.1"
          />
          {/* Accent Leaf / Ukiran Clusters */}
          <circle cx="76" cy="30" r="5" fill="#3B7A7A" stroke="#F0E3C0" strokeWidth="1.2" />
          <circle cx="84" cy="96" r="7" fill="#D4A84E" stroke="#F0E3C0" strokeWidth="1.3" />
          <circle cx="84" cy="96" r="2.5" fill="#5B1418" />
          <circle cx="76" cy="162" r="5" fill="#3B7A7A" stroke="#F0E3C0" strokeWidth="1.2" />
          <circle cx="44" cy="18" r="4" fill="#D4A84E" />
          <circle cx="44" cy="174" r="4" fill="#D4A84E" />
          <path
            d="M84 50 C92 58, 92 70, 84 76 C76 70, 76 58, 84 50 Z"
            fill="#F0E3C0"
            stroke="#C99E48"
            strokeWidth="1"
          />
          <path
            d="M84 116 C92 124, 92 136, 84 142 C76 136, 76 124, 84 116 Z"
            fill="#F0E3C0"
            stroke="#C99E48"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
}

export function BatikSideBorder({ side }: { side: 'left' | 'right' }) {
  const uid = useId().replace(/:/g, '');
  const patternId = `batik-mandala-${side}-${uid}`;
  const isRight = side === 'right';

  return (
    <div
      className={`pointer-events-none select-none flex h-full ${
        isRight ? 'flex-row-reverse' : 'flex-row'
      }`}
      aria-hidden="true"
    >
      <BatikPatternSvg
        patternId={patternId}
        className={`h-full w-8 sm:w-20 md:w-28 lg:w-32 shrink-0 ${
          isRight ? 'scale-x-[-1]' : ''
        }`}
      />

      {/* Signature Triple Vertical Gold Lines */}
      <div className="flex items-stretch gap-[3px] px-1 sm:px-1.5 bg-[#5B1418]">
        <div className="w-[2px] bg-[#C99E48]" />
        <div className="w-[1px] bg-[#E5C170]/75" />
        <div className="w-[2px] bg-[#C99E48]" />
      </div>
    </div>
  );
}

export function BatikCurtainDoor({ side }: { side: 'left' | 'right' }) {
  const uid = useId().replace(/:/g, '');
  const patternId = `batik-curtain-${side}-${uid}`;
  const isLeft = side === 'left';

  return (
    <div
      className={`w-full h-full flex items-stretch bg-[#5B1418] ${
        isLeft ? 'flex-row' : 'flex-row-reverse'
      }`}
      aria-hidden="true"
    >
      {/* Inner Batik Mandala field meeting at center */}
      <div className="flex-1 h-full overflow-hidden">
        <BatikPatternSvg
          patternId={patternId}
          className={`w-full h-full ${isLeft ? 'scale-x-[-1]' : ''}`}
        />
      </div>

      {/* Triple Gold Door Seam */}
      <div className="flex items-stretch gap-[4px] px-1.5 bg-[#5B1418] shrink-0">
        <div className="w-[3px] bg-[#C99E48]" />
        <div className="w-[1.5px] bg-[#E5C170]/85" />
        <div className="w-[3px] bg-[#C99E48]" />
      </div>
    </div>
  );
}

export function SectionDivider({ light = false }: { light?: boolean }) {
  const stroke = light ? 'rgba(229, 193, 112, 0.45)' : 'rgba(150, 107, 31, 0.32)';
  const accent = light ? '#E5C170' : '#966B1F';

  return (
    <div className="flex items-center justify-center gap-3.5 py-2" aria-hidden="true">
      <div className="h-px w-12 sm:w-20" style={{ backgroundColor: stroke }} />
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
        <rect
          x="12"
          y="3"
          width="12.7"
          height="12.7"
          transform="rotate(45 12 3)"
          stroke={accent}
          strokeWidth="1.2"
        />
        <circle cx="12" cy="12" r="2.2" fill={accent} />
      </svg>
      <div className="h-px w-12 sm:w-20" style={{ backgroundColor: stroke }} />
    </div>
  );
}
