'use client';

import React from 'react';
import type { ServiceDomain } from '@/data/cms';

interface ServiceDomainVisualProps {
  type: ServiceDomain['visualType'];
  active?: boolean;
  size?: 'compact' | 'stage';
  theme?: 'light' | 'dark';
}

/**
 * Architectural CAD schematics supporting both white daylight surfaces (`light`)
 * and Dark Elevated Surface `#141A24` / Deep Teal `#123D40` (`dark`).
 */
export function ServiceDomainVisual({
  type,
  active = true,
  size = 'stage',
  theme = 'light',
}: ServiceDomainVisualProps) {
  const heightClass = size === 'compact' ? 'h-32' : 'h-64 sm:h-72';
  const isDark = theme === 'dark';

  const teal = '#38BFB2';
  const deepTealFill = isDark ? '#123D40' : '#EEF8F7';
  const accentStroke = isDark ? '#38BFB2' : '#248F84';
  const surfaceFill = isDark ? '#0D121B' : '#FFFFFF';
  const borderLine = isDark ? '#273244' : '#D5DADA';
  const ink = isDark ? '#F4F7FA' : '#171A1C';
  const muted = isDark ? '#929DAB' : '#777E83';
  const gridStroke = isDark ? 'rgba(185, 195, 209, 0.055)' : 'rgba(23, 26, 28, 0.045)';

  return (
    <div className={`relative w-full ${heightClass} overflow-hidden select-none`}>
      <svg
        viewBox="0 0 560 280"
        className="relative w-full h-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id={`grid-${theme}-${type}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke={gridStroke} strokeWidth="0.75" />
          </pattern>
        </defs>

        <rect width="560" height="280" fill={`url(#grid-${theme}-${type})`} />

        {type === 'middleware' && (
          <g>
            <g opacity="0.82">
              <rect x="44" y="64" width="112" height="152" stroke={muted} strokeOpacity="0.4" strokeDasharray="4 4" />
              <rect x="60" y="82" width="80" height="24" fill={surfaceFill} stroke={borderLine} />
              <rect x="60" y="120" width="80" height="24" fill={surfaceFill} stroke={borderLine} />
              <rect x="60" y="158" width="80" height="24" fill={surfaceFill} stroke={borderLine} />
              <text x="60" y="52" fill={muted} fontSize="9" letterSpacing="2">LEGACY CORE</text>
            </g>

            <g>
              <polygon
                points="220,66 340,48 340,214 220,232"
                fill={deepTealFill}
                fillOpacity={isDark ? 0.65 : 1}
                stroke={teal}
                strokeOpacity={active ? 0.95 : 0.5}
              />
              <polygon
                points="238,82 322,68 322,198 238,212"
                fill={surfaceFill}
                stroke={accentStroke}
                strokeOpacity="0.45"
              />
              <circle cx="280" cy="140" r="18" fill={deepTealFill} stroke={teal} />
              <circle cx="280" cy="140" r="4.5" fill={teal} />
              <text x="234" y="38" fill={accentStroke} fontSize="9" letterSpacing="2">ORCHESTRATION</text>
            </g>

            <g>
              <rect x="404" y="56" width="112" height="44" fill={surfaceFill} stroke={borderLine} />
              <rect x="404" y="118" width="112" height="44" fill={surfaceFill} stroke={teal} />
              <rect x="404" y="180" width="112" height="44" fill={surfaceFill} stroke={borderLine} />
              <text x="404" y="44" fill={ink} fontSize="9" letterSpacing="2">MODULAR TIER</text>
            </g>

            <path d="M140 94H220M140 132H220M140 170H220" stroke={muted} strokeOpacity="0.45" strokeWidth="1.2" />
            <path d="M340 78H404M340 140H404M340 202H404" stroke={teal} strokeWidth="1.5" />
            {[94, 132, 170].map((y) => (
              <circle key={`l-${y}`} cx="220" cy={y} r="3" fill={teal} />
            ))}
            {[78, 140, 202].map((y) => (
              <circle key={`r-${y}`} cx="404" cy={y} r="3.5" fill={accentStroke} />
            ))}
          </g>
        )}

        {type === 'integration' && (
          <g>
            <ellipse cx="280" cy="140" rx="190" ry="72" stroke={borderLine} strokeDasharray="3 5" />
            <ellipse cx="280" cy="140" rx="126" ry="48" stroke={teal} strokeOpacity="0.55" />

            {[
              { x: 46, y: 58, label: 'CRM' },
              { x: 46, y: 186, label: 'ERP' },
              { x: 422, y: 58, label: 'DATA' },
              { x: 422, y: 186, label: 'PARTNER' },
            ].map((node) => (
              <g key={node.label}>
                <rect x={node.x} y={node.y} width="92" height="36" fill={surfaceFill} stroke={borderLine} />
                <text x={node.x + 14} y={node.y + 22} fill={ink} fontSize="10" letterSpacing="2">
                  {node.label}
                </text>
              </g>
            ))}

            <path d="M138 76 C 210 76, 220 140, 280 140 C 340 140, 350 76, 422 76" stroke={teal} strokeWidth="1.6" />
            <path d="M138 204 C 210 204, 220 140, 280 140 C 340 140, 350 204, 422 204" stroke={accentStroke} strokeOpacity="0.65" strokeWidth="1.4" />

            <polygon
              points="280,104 316,125 316,155 280,176 244,155 244,125"
              fill={deepTealFill}
              stroke={teal}
              strokeWidth="1.6"
            />
            <circle cx="280" cy="140" r="6" fill={teal} />
            <text x="242" y="216" fill={accentStroke} fontSize="9" letterSpacing="2">UNIFIED API HUB</text>
          </g>
        )}

        {type === 'cybersecurity' && (
          <g>
            {[104, 78, 52, 26].map((r, i) => (
              <polygon
                key={r}
                points={`280,${140 - r} ${280 + r * 1.4},${140 - r * 0.45} ${280 + r * 1.4},${140 + r * 0.45} 280,${140 + r} ${280 - r * 1.4},${140 + r * 0.45} ${280 - r * 1.4},${140 - r * 0.45}`}
                fill={i === 2 ? deepTealFill : surfaceFill}
                fillOpacity={i === 2 ? 0.7 : 0.45}
                stroke={i >= 2 ? teal : borderLine}
                strokeWidth={i === 3 ? 1.8 : 1.1}
              />
            ))}
            <line x1="70" y1="140" x2="490" y2="140" stroke={borderLine} />
            <line x1="280" y1="24" x2="280" y2="256" stroke={borderLine} />
            <circle cx="280" cy="140" r="5.5" fill={teal} />
            <text x="48" y="48" fill={muted} fontSize="9" letterSpacing="2">PERIMETER // IAM</text>
            <text x="372" y="242" fill={accentStroke} fontSize="9" letterSpacing="2">HARDENED CORE</text>
          </g>
        )}

        {type === 'ai' && (
          <g>
            {[60, 140, 220].map((y1) =>
              [52, 110, 170, 228].map((y2) => (
                <line key={`a-${y1}-${y2}`} x1="100" y1={y1} x2="250" y2={y2} stroke={borderLine} />
              ))
            )}
            {[52, 110, 170, 228].map((y1) =>
              [84, 140, 196].map((y2) => (
                <line key={`b-${y1}-${y2}`} x1="250" y1={y1} x2="400" y2={y2} stroke={teal} strokeOpacity="0.45" />
              ))
            )}
            {[84, 140, 196].map((y) => (
              <line key={`c-${y}`} x1="400" y1={y} x2="486" y2="140" stroke={accentStroke} strokeWidth="1.5" />
            ))}

            {[60, 140, 220].map((y) => (
              <circle key={`n1-${y}`} cx="100" cy={y} r="5.5" fill={surfaceFill} stroke={borderLine} />
            ))}
            {[52, 110, 170, 228].map((y) => (
              <circle key={`n2-${y}`} cx="250" cy={y} r="6.5" fill={deepTealFill} stroke={teal} />
            ))}
            {[84, 140, 196].map((y) => (
              <circle key={`n3-${y}`} cx="400" cy={y} r="6.5" fill={surfaceFill} stroke={accentStroke} />
            ))}
            <circle cx="486" cy="140" r="10" fill={deepTealFill} stroke={teal} strokeWidth="1.5" />
            <circle cx="486" cy="140" r="4" fill={teal} />
            <text x="64" y="34" fill={muted} fontSize="9" letterSpacing="2">INGESTION</text>
            <text x="218" y="32" fill={accentStroke} fontSize="9" letterSpacing="2">REASONING</text>
            <text x="444" y="112" fill={ink} fontSize="9" letterSpacing="2">ACTION</text>
          </g>
        )}

        {type === 'cloud' && (
          <g>
            {[
              { y: 196, rx: 165, ry: 30, stroke: borderLine, label: 'NETWORK & IAM' },
              { y: 142, rx: 132, ry: 25, stroke: teal, label: 'MANAGED COMPUTE' },
              { y: 88, rx: 94, ry: 18, stroke: accentStroke, label: 'CLOUD-NATIVE SERVICES' },
            ].map((tier, idx) => (
              <g key={tier.label}>
                <ellipse
                  cx="280"
                  cy={tier.y}
                  rx={tier.rx}
                  ry={tier.ry}
                  fill={idx === 2 ? deepTealFill : surfaceFill}
                  fillOpacity={idx === 2 ? 0.75 : 0.85}
                  stroke={tier.stroke}
                  strokeWidth="1.4"
                />
                <text x="412" y={tier.y + 4} fill={idx === 2 ? accentStroke : muted} fontSize="9" letterSpacing="1.8">
                  {tier.label}
                </text>
              </g>
            ))}
            <line x1="280" y1="54" x2="280" y2="232" stroke={teal} strokeDasharray="3 4" />
            <line x1="186" y1="88" x2="115" y2="196" stroke={borderLine} />
            <line x1="374" y1="88" x2="445" y2="196" stroke={borderLine} />
            <circle cx="280" cy="88" r="5" fill={teal} />
            <circle cx="280" cy="142" r="4" fill={accentStroke} />
          </g>
        )}

        {type === 'devops' && (
          <g>
            <line x1="56" y1="140" x2="504" y2="140" stroke={borderLine} />
            <path
              d="M84 140 C 84 82, 168 82, 168 140 C 168 198, 252 198, 252 140 C 252 82, 336 82, 336 140 C 336 198, 420 198, 420 140"
              stroke={teal}
              strokeWidth="1.8"
            />
            {[
              { x: 84, label: 'BUILD' },
              { x: 196, label: 'VERIFY' },
              { x: 308, label: 'STAGE' },
              { x: 420, label: 'OBSERVE' },
            ].map((stage, i) => (
              <g key={stage.label}>
                <rect
                  x={stage.x - 12}
                  y="128"
                  width="24"
                  height="24"
                  fill={i >= 2 ? deepTealFill : surfaceFill}
                  stroke={i >= 2 ? accentStroke : teal}
                  strokeWidth="1.4"
                />
                <circle cx={stage.x} cy="140" r="3" fill={i === 3 ? teal : accentStroke} />
                <text
                  x={stage.x - 20}
                  y="178"
                  fill={i === 3 ? ink : muted}
                  fontSize="9"
                  letterSpacing="2"
                >
                  {stage.label}
                </text>
              </g>
            ))}
            <circle cx="492" cy="140" r="5.5" fill={teal} />
          </g>
        )}
      </svg>
    </div>
  );
}
