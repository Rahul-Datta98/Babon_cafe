import React from 'react';
import type { HeroSpotlightKey } from '../data/cafeData';

export const BabonsCrestLogo: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16',
}) => (
  <div
    className={`relative flex items-center justify-center rounded-full bg-[#3B1F0E] border-2 border-[#D98E32] shadow-[0_8px_24px_rgba(24,11,4,0.42)] select-none ${className}`}
    aria-hidden="true"
  >
    <svg viewBox="0 0 80 80" className="w-full h-full p-1" fill="none">
      <circle
        cx="40"
        cy="40"
        r="35"
        stroke="#D98E32"
        strokeWidth="1.25"
        strokeDasharray="2.5 2.5"
        opacity="0.85"
      />
      <circle cx="40" cy="40" r="29" stroke="#FEF4E8" strokeWidth="0.75" opacity="0.4" />
      <path d="M27 39h22v7c0 6-4.5 10.5-11 10.5S27 52 27 46v-7Z" fill="#D98E32" />
      <path
        d="M49 41h3.5a3.5 3.5 0 0 1 0 7H49"
        stroke="#D98E32"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path d="M23 58.5h30" stroke="#FEF4E8" strokeWidth="2" strokeLinecap="round" />
      <path d="M33 34c0-3 2-3.5 2-6.5" stroke="#FEF4E8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M38.5 33c0-3 2-4 2-7.5" stroke="#FEF4E8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M44 34c0-3 2-3.5 2-6.5" stroke="#FEF4E8" strokeWidth="1.6" strokeLinecap="round" />
      <text
        x="40"
        y="21"
        textAnchor="middle"
        fill="#FEF4E8"
        fontSize="6.7"
        fontWeight="700"
        letterSpacing="1.3"
      >
        BABONS
      </text>
      <text
        x="40"
        y="68"
        textAnchor="middle"
        fill="#D98E32"
        fontSize="6.4"
        fontWeight="700"
        letterSpacing="1.4"
      >
        CAFE
      </text>
    </svg>
  </div>
);

export const BotanicalBranchWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 280"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g stroke="#8C6D55" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.28">
      <path d="M18 14C62 56 82 118 52 248" />
      <path d="M55 72C98 44 150 38 192 22" />
      <path d="M192 22C168 58 124 84 62 84" />
      <path d="M68 112C118 96 164 104 206 94" />
      <path d="M206 94C178 130 128 144 66 126" />
      <path d="M56 156C106 144 152 162 190 176" />
      <path d="M190 176C150 198 102 196 54 170" />
      <path d="M46 196C16 178 8 144 10 112" />
      <path d="M10 112C34 134 52 162 52 198" />
      <ellipse cx="92" cy="96" rx="8" ry="11" transform="rotate(-24 92 96)" />
      <ellipse cx="110" cy="108" rx="7" ry="10" transform="rotate(14 110 108)" />
      <ellipse cx="80" cy="146" rx="8" ry="11" transform="rotate(-12 80 146)" />
    </g>
  </svg>
);

export const BistroAwningWatermark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 280 280"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    <g stroke="#8C6D55" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" opacity="0.25">
      <path d="M52 118C74 72 134 48 186 48C226 48 258 68 272 96" />
      <path d="M52 118C72 128 96 128 114 116C136 128 164 128 186 116C208 128 236 126 266 112" />
      <path d="M186 48L114 116" />
      <path d="M186 48L186 116" />
      <path d="M186 48L244 114" />
      <line x1="186" y1="36" x2="186" y2="254" />
      <ellipse cx="186" cy="196" rx="58" ry="14" />
      <path d="M148 254C160 236 174 230 186 230C198 230 212 236 224 254" />
      <path d="M96 184C96 164 110 156 120 156C130 156 136 164 136 184" />
      <line x1="94" y1="208" x2="142" y2="208" />
      <line x1="98" y1="208" x2="94" y2="254" />
      <line x1="138" y1="208" x2="142" y2="254" />
    </g>
  </svg>
);

export const CaramelBrushUnderline: React.FC<{ className?: string }> = ({
  className = 'w-44 h-4',
}) => (
  <svg viewBox="0 0 210 18" fill="none" className={className} aria-hidden="true">
    <path
      d="M6 12.5C56 4.5 148 3.5 204 10.5"
      stroke="#C9873B"
      strokeWidth="5.5"
      strokeLinecap="round"
      opacity="0.72"
    />
    <path
      d="M18 14.5C78 9.2 146 8.8 192 12.8"
      stroke="#D98E32"
      strokeWidth="2.5"
      strokeLinecap="round"
      opacity="0.85"
    />
  </svg>
);

export const RoastedBeanCluster: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 180 180"
    fill="none"
    className={`pointer-events-none select-none ${className}`}
    aria-hidden="true"
  >
    {[
      { cx: 42, cy: 36, r: 16, rot: -32 },
      { cx: 88, cy: 26, r: 14, rot: 22 },
      { cx: 132, cy: 48, r: 17, rot: -15 },
      { cx: 66, cy: 78, r: 15, rot: 40 },
      { cx: 118, cy: 96, r: 16, rot: -45 },
      { cx: 146, cy: 132, r: 14, rot: 18 },
      { cx: 82, cy: 136, r: 15, rot: -18 },
    ].map((bean, i) => (
      <g key={i} transform={`translate(${bean.cx}, ${bean.cy}) rotate(${bean.rot})`}>
        <ellipse
          cx="0"
          cy="0"
          rx={bean.r * 0.72}
          ry={bean.r}
          fill="#5C3A27"
          stroke="#24130A"
          strokeWidth="1.5"
        />
        <path
          d={`M0 ${-bean.r * 0.8}C${bean.r * 0.22} ${-bean.r * 0.25} ${-bean.r * 0.22} ${bean.r * 0.25} 0 ${bean.r * 0.8}`}
          stroke="#24130A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>
    ))}
  </svg>
);

export const EditorialOrnamentDivider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px flex-1 bg-[#3B1F0E]/12" />
    <svg viewBox="0 0 36 16" className="w-9 h-4 text-[#B6711E]" fill="none">
      <ellipse cx="18" cy="8" rx="6.5" ry="4.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 8c3.2-1.8 6.8 1.8 10 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="5" cy="8" r="1.5" fill="currentColor" opacity="0.65" />
      <circle cx="31" cy="8" r="1.5" fill="currentColor" opacity="0.65" />
    </svg>
    <span className="h-px flex-1 bg-[#3B1F0E]/12" />
  </div>
);

/* Undulating liquid amber-tea / espresso water wave accent */
export const LiquidBrewWave: React.FC<{ className?: string; flip?: boolean }> = ({
  className = '',
  flip = false,
}) => (
  <div
    aria-hidden="true"
    className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
      flip ? 'rotate-180' : ''
    } ${className}`}
  >
    <svg
      viewBox="0 0 1200 72"
      preserveAspectRatio="none"
      className="w-[112%] -ml-[6%] h-10 sm:h-14 block"
    >
      <path
        d="M0,36 C180,68 340,6 540,38 C760,72 960,12 1200,34 L1200,72 L0,72 Z"
        fill="#D98E32"
        fillOpacity="0.18"
        className="animate-liquid-reverse"
      />
      <path
        d="M0,44 C220,12 420,66 640,34 C860,2 1040,58 1200,36 L1200,72 L0,72 Z"
        fill="#3B1F0E"
        fillOpacity="0.92"
        className="animate-liquid-slow"
      />
    </svg>
  </div>
);

/* Subtle rising aromatic steam lines */
export const AromaticSteamOverlay: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 90 60"
    fill="none"
    aria-hidden="true"
    className={`pointer-events-none select-none ${className}`}
  >
    <path
      d="M24 52C20 40 30 30 24 16"
      stroke="#FEF4E8"
      strokeWidth="2.2"
      strokeLinecap="round"
      className="animate-steam-1"
    />
    <path
      d="M46 54C42 40 52 28 46 12"
      stroke="#F5C17A"
      strokeWidth="2.4"
      strokeLinecap="round"
      className="animate-steam-2"
    />
    <path
      d="M68 50C64 38 74 30 68 18"
      stroke="#FEF4E8"
      strokeWidth="2"
      strokeLinecap="round"
      className="animate-steam-1"
    />
  </svg>
);

export const HeroCategoryIcon: React.FC<{ kind: HeroSpotlightKey; active: boolean }> = ({
  kind,
  active,
}) => {
  const strokeColor = active ? '#3B1F0E' : '#FEF4E8';

  if (kind === 'snacks') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
        <path
          d="M5 17.5C6.5 11.5 10 8.5 14 8.5s7.5 3 9 9c.3 1.2-.5 2.5-1.8 2.5H6.8c-1.3 0-2.1-1.3-1.8-2.5Z"
          stroke={strokeColor}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path
          d="M9.5 14.5l2.5-2.5m4.5 2.5L14 12m4.5 2.5l-1.2-1.2"
          stroke={strokeColor}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M7.5 17.5h13" stroke={strokeColor} strokeWidth="1.3" opacity="0.7" />
      </svg>
    );
  }

  if (kind === 'tea') {
    return (
      <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
        <path
          d="M7.5 11.5h13l-1.5 9.2c-.2 1.3-1.3 2.3-2.6 2.3h-4.8c-1.3 0-2.4-1-2.6-2.3l-1.5-9.2Z"
          stroke={strokeColor}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        <path d="M6.5 11.5h15" stroke={strokeColor} strokeWidth="1.7" strokeLinecap="round" />
        <path
          d="M11 8.5c0-1.6 1.2-2 1.2-3.5M15.8 8.5c0-1.6 1.2-2 1.2-3.5"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 28 28" fill="none" className="w-6 h-6" aria-hidden="true">
      <path d="M7 8h14l-1.6 15H8.6L7 8Z" stroke={strokeColor} strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M5.5 8h17" stroke={strokeColor} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8.5 5.2h11L21 8H7l1.5-2.8Z" stroke={strokeColor} strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M8 14h12" stroke={strokeColor} strokeWidth="1.3" opacity="0.8" />
    </svg>
  );
};
