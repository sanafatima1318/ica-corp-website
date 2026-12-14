import React from 'react';

interface IndustryDomainVisualProps {
  sectorId: string;
  theme?: 'light' | 'dark';
}

/**
 * Architectural line-work supporting both white surfaces and `#141A24` / `#123D40` panels.
 */
export function IndustryDomainVisual({
  sectorId,
  theme = 'light',
}: IndustryDomainVisualProps) {
  const isDark = theme === 'dark';
  const teal = '#38BFB2';
  const accent = isDark ? '#38BFB2' : '#248F84';
  const surface = isDark ? '#0D121B' : '#FFFFFF';
  const deepTealFill = isDark ? '#123D40' : '#EEF8F7';
  const line = isDark ? '#273244' : '#D2D8D8';
  const gridStroke = isDark ? 'rgba(185, 195, 209, 0.05)' : 'rgba(23, 26, 28, 0.04)';

  return (
    <svg
      viewBox="0 0 420 150"
      className="w-full h-36 select-none"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`ind-${theme}-${sectorId}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" stroke={gridStroke} strokeWidth="0.7" />
        </pattern>
      </defs>
      <rect width="420" height="150" fill={`url(#ind-${theme}-${sectorId})`} />

      {sectorId === 'banking-financial-services' && (
        <g>
          <rect x="44" y="30" width="90" height="90" fill={surface} stroke={line} />
          <rect x="165" y="44" width="90" height="62" fill={deepTealFill} stroke={teal} />
          <rect x="286" y="30" width="90" height="90" fill={surface} stroke={accent} strokeOpacity="0.55" />
          <path d="M134 75H165M255 75H286" stroke={accent} strokeWidth="1.5" />
          <circle cx="210" cy="75" r="4.5" fill={teal} />
        </g>
      )}

      {sectorId === 'healthcare' && (
        <g>
          <circle cx="130" cy="75" r="34" fill={surface} stroke={line} />
          <circle cx="210" cy="75" r="44" fill={deepTealFill} stroke={teal} />
          <circle cx="290" cy="75" r="34" fill={surface} stroke={accent} strokeOpacity="0.6" />
          <line x1="80" y1="75" x2="340" y2="75" stroke={accent} strokeOpacity="0.55" />
          <circle cx="210" cy="75" r="4.5" fill={teal} />
        </g>
      )}

      {sectorId === 'hospitality' && (
        <g>
          {[70, 140, 210, 280, 350].map((x, idx) => (
            <g key={x}>
              <line x1={x} y1="110" x2="210" y2="36" stroke={teal} strokeOpacity={0.35 + idx * 0.12} />
              <circle cx={x} cy="110" r="4.5" fill={surface} stroke={teal} />
            </g>
          ))}
          <circle cx="210" cy="36" r="8" fill={deepTealFill} stroke={accent} />
        </g>
      )}

      {sectorId === 'retail-commerce' && (
        <g>
          <path d="M48 48H372M48 75H372M48 102H372" stroke={line} />
          <path d="M60 102 C 135 102, 150 48, 210 48 C 270 48, 285 102, 360 102" stroke={accent} strokeWidth="1.6" />
          <circle cx="210" cy="48" r="5.5" fill={teal} />
          <circle cx="60" cy="102" r="4" fill={accent} />
          <circle cx="360" cy="102" r="4" fill={accent} />
        </g>
      )}

      {sectorId === 'government-public-sector' && (
        <g>
          <polygon points="210,20 330,50 330,102 210,130 90,102 90,50" fill={surface} stroke={line} />
          <polygon points="210,40 292,60 292,92 210,112 128,92 128,60" fill={deepTealFill} stroke={teal} />
          <circle cx="210" cy="75" r="4.5" fill={teal} />
        </g>
      )}

      {sectorId === 'technology-infrastructure' && (
        <g>
          <ellipse cx="210" cy="106" rx="124" ry="18" fill={surface} stroke={line} />
          <ellipse cx="210" cy="75" rx="94" ry="15" fill={surface} stroke={teal} />
          <ellipse cx="210" cy="44" rx="64" ry="12" fill={deepTealFill} stroke={accent} />
          <line x1="210" y1="32" x2="210" y2="124" stroke={accent} strokeOpacity="0.45" strokeDasharray="3 3" />
        </g>
      )}
    </svg>
  );
}
