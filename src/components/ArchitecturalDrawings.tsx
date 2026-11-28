import React from 'react';
import { ArchitecturalProject } from '../data/portfolioData';

export function BrutalistGlobeSvg() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-12 h-12 text-[#111111]"
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="24" stroke="currentColor" strokeWidth="1.75" />
      <ellipse cx="32" cy="32" rx="11" ry="24" stroke="currentColor" strokeWidth="1.5" />
      <line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="1.5" />
      <line x1="32" y1="8" x2="32" y2="56" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 20.5C18 22.5 25 23.5 32 23.5C39 23.5 46 22.5 52 20.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 43.5C18 41.5 25 40.5 32 40.5C39 40.5 46 41.5 52 43.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function BrutalistAsteriskSvg() {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-24 h-24 md:w-28 md:h-28 text-[#111111]"
      aria-hidden="true"
    >
      <rect x="52" y="10" width="16" height="100" fill="currentColor" />
      <rect x="10" y="52" width="100" height="16" fill="currentColor" />
      <rect
        x="52"
        y="10"
        width="16"
        height="100"
        fill="currentColor"
        transform="rotate(45 60 60)"
      />
      <rect
        x="52"
        y="10"
        width="16"
        height="100"
        fill="currentColor"
        transform="rotate(-45 60 60)"
      />
    </svg>
  );
}

export function RestorationElevationSvg() {
  return (
    <svg
      viewBox="0 0 640 480"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full bg-[#141414] text-[#F6F6F2]"
      role="img"
      aria-label="Architectural elevation drawing of Foundry Arts Conservatory restoration"
    >
      <g stroke="currentColor" strokeOpacity="0.09" strokeWidth="1">
        <line x1="0" y1="80" x2="640" y2="80" />
        <line x1="0" y1="160" x2="640" y2="160" />
        <line x1="0" y1="240" x2="640" y2="240" />
        <line x1="0" y1="320" x2="640" y2="320" />
        <line x1="0" y1="400" x2="640" y2="400" />
        <line x1="128" y1="0" x2="128" y2="480" />
        <line x1="256" y1="0" x2="256" y2="480" />
        <line x1="384" y1="0" x2="384" y2="480" />
        <line x1="512" y1="0" x2="512" y2="480" />
      </g>

      <path
        d="M64 185 L168 112 L168 185 L272 112 L272 185 L376 112 L376 185 L480 112 L480 185 L576 185"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <g stroke="currentColor" strokeOpacity="0.55" strokeWidth="1">
        <line x1="116" y1="149" x2="168" y2="185" />
        <line x1="220" y1="149" x2="272" y2="185" />
        <line x1="324" y1="149" x2="376" y2="185" />
        <line x1="428" y1="149" x2="480" y2="185" />
      </g>

      <rect x="64" y="185" width="512" height="215" stroke="currentColor" strokeWidth="1.8" />

      {[92, 210, 328, 446].map((x, idx) => (
        <g key={x}>
          <path
            d={`M ${x} 400 L ${x} 248 A 50 50 0 0 1 ${x + 100} 248 L ${x + 100} 400`}
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <line x1={x + 50} y1="198" x2={x + 50} y2="400" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <line x1={x} y1="265" x2={x + 100} y2="265" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          <line x1={x} y1="330" x2={x + 100} y2="330" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1" />
          {idx > 0 && idx < 3 && (
            <rect
              x={x + 2}
              y="294"
              width="96"
              height="6"
              fill="#F03D25"
              fillOpacity="0.85"
            />
          )}
        </g>
      ))}

      <line x1="28" y1="400" x2="612" y2="400" stroke="currentColor" strokeWidth="2" />
      <text
        x="64"
        y="432"
        fill="currentColor"
        fillOpacity="0.7"
        fontSize="11"
        fontFamily="JetBrains Mono, monospace"
        letterSpacing="1.5"
      >
        SOUTH ELEVATION — 1894 MASONRY & CLT INSERTION (SCALE 1:200)
      </text>
    </svg>
  );
}

export function ProjectBlueprintPlate({
  variant,
  dark = false,
}: {
  variant: ArchitecturalProject['blueprintVariant'];
  dark?: boolean;
}) {
  const strokeColor = dark ? '#F6F6F2' : '#111111';
  const accentColor = '#F03D25';
  const bgClass = dark ? 'bg-[#141414] text-[#F6F6F2]' : 'bg-[#FFFFFF] text-[#111111]';

  return (
    <div className={`relative w-full aspect-[16/10] border border-[#111111] overflow-hidden ${bgClass}`}>
      <svg
        viewBox="0 0 640 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        role="img"
        aria-label={`Architectural section blueprint for ${variant} typology`}
      >
        <g stroke={strokeColor} strokeOpacity="0.09" strokeWidth="1">
          {[80, 160, 240, 320].map((y) => (
            <line key={y} x1="0" y1={y} x2="640" y2={y} />
          ))}
          {[128, 256, 384, 512].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="400" />
          ))}
        </g>

        {variant === 'cantilever' && (
          <g>
            <path d="M24 270 L180 270 L280 340 L616 340" stroke={strokeColor} strokeOpacity="0.4" strokeWidth="1.5" />
            <rect x="170" y="196" width="240" height="74" stroke={strokeColor} strokeWidth="1.5" />
            <rect x="120" y="106" width="380" height="90" stroke={strokeColor} strokeWidth="2" />
            <line x1="120" y1="192" x2="500" y2="192" stroke={accentColor} strokeWidth="3" />
            <line x1="360" y1="270" x2="560" y2="270" stroke={accentColor} strokeWidth="2" strokeDasharray="6 4" />
            <line x1="120" y1="84" x2="500" y2="84" stroke={strokeColor} strokeOpacity="0.5" strokeWidth="1" />
            <circle cx="120" cy="84" r="3" fill={strokeColor} />
            <circle cx="500" cy="84" r="3" fill={strokeColor} />
            <text x="245" y="75" fill={strokeColor} fontSize="11" fontFamily="JetBrains Mono, monospace">
              14 FT CANTILEVER SPAN
            </text>
          </g>
        )}

        {variant === 'tower' && (
          <g>
            <rect x="230" y="42" width="180" height="308" stroke={strokeColor} strokeWidth="1.8" />
            {[90, 140, 190, 240, 290].map((y) => (
              <g key={y}>
                <line x1="230" y1={y} x2="410" y2={y + 50} stroke={strokeColor} strokeOpacity="0.65" strokeWidth="1" />
                <line x1="410" y1={y} x2="230" y2={y + 50} stroke={strokeColor} strokeOpacity="0.65" strokeWidth="1" />
                <line x1="230" y1={y} x2="410" y2={y} stroke={accentColor} strokeOpacity="0.7" strokeWidth="1" />
              </g>
            ))}
            <line x1="120" y1="350" x2="520" y2="350" stroke={strokeColor} strokeWidth="2" />
            <text x="230" y="376" fill={strokeColor} fontSize="11" fontFamily="JetBrains Mono, monospace">
              DIAGRID SECTION · 392 FT
            </text>
          </g>
        )}

        {variant === 'pavilion' && (
          <g>
            <path d="M84 286 L250 286 L340 164 L548 118 L548 148 L360 190 L282 286" stroke={strokeColor} strokeWidth="2" />
            <path d="M120 286 C160 220 260 198 370 198" stroke={accentColor} strokeWidth="2.5" />
            <line x1="60" y1="286" x2="580" y2="286" stroke={strokeColor} strokeWidth="2" />
            <line x1="340" y1="304" x2="560" y2="304" stroke={accentColor} strokeWidth="2" strokeDasharray="8 4" />
            <text x="84" y="338" fill={strokeColor} fontSize="11" fontFamily="JetBrains Mono, monospace">
              CIVIC CANOPY SECTION · 95 FT CLEAR SPAN
            </text>
          </g>
        )}

        {variant === 'foundry' && (
          <g>
            <path d="M90 170 L180 110 L180 170 L270 110 L270 170 L360 110 L360 170 L450 110 L450 170 L550 170" stroke={strokeColor} strokeWidth="1.8" />
            <rect x="90" y="170" width="460" height="160" stroke={strokeColor} strokeWidth="1.8" />
            <rect x="134" y="236" width="372" height="10" fill={accentColor} fillOpacity="0.85" />
            <line x1="60" y1="330" x2="580" y2="330" stroke={strokeColor} strokeWidth="2" />
            <text x="90" y="362" fill={strokeColor} fontSize="11" fontFamily="JetBrains Mono, monospace">
              HERITAGE MASONRY + REVERSIBLE CLT MEZZANINE
            </text>
          </g>
        )}

        {variant === 'interior' && (
          <g>
            <rect x="108" y="96" width="424" height="234" stroke={strokeColor} strokeWidth="1.8" />
            <line x1="108" y1="210" x2="360" y2="210" stroke={strokeColor} strokeOpacity="0.45" strokeWidth="1.5" />
            <rect x="278" y="246" width="84" height="84" stroke={accentColor} strokeWidth="2.5" />
            <path d="M108 96 L320 62 L532 96" stroke={strokeColor} strokeWidth="1.8" />
            <line x1="60" y1="330" x2="580" y2="330" stroke={strokeColor} strokeWidth="2" />
            <text x="108" y="362" fill={strokeColor} fontSize="11" fontFamily="JetBrains Mono, monospace">
              AXIAL PAVILION · DOUBLE-HEIGHT TRAVERTINE CORE
            </text>
          </g>
        )}

        {variant === 'oculus' && (
          <g>
            <circle cx="320" cy="192" r="126" stroke={strokeColor} strokeWidth="1.8" />
            <circle cx="320" cy="192" r="78" stroke={strokeColor} strokeOpacity="0.55" strokeWidth="1.4" />
            <circle cx="320" cy="192" r="34" stroke={accentColor} strokeWidth="2.5" />
            <line x1="164" y1="192" x2="476" y2="192" stroke={strokeColor} strokeOpacity="0.35" strokeDasharray="4 4" />
            <line x1="320" y1="44" x2="320" y2="340" stroke={strokeColor} strokeOpacity="0.35" strokeDasharray="4 4" />
            <text x="195" y="362" fill={strokeColor} fontSize="11" fontFamily="JetBrains Mono, monospace">
              OCULUS PLAN · 26 FT ZENITHAL APERTURE
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
