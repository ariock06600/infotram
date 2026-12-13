import { useId, useMemo } from 'react';
import type { DefiShapeId } from '../../config/defisTram';

interface ScratchRadarVisualProps {
  shape: DefiShapeId;
  active: boolean;
  compact?: boolean;
}

interface RosetteCircle {
  idx: number;
  cx: string;
  cy: string;
  startAngleDeg: number;
  delaySec: string;
}

export function ScratchRadarVisual({
  shape,
  active,
  compact = false,
}: ScratchRadarVisualProps) {
  const uid = useId().replace(/:/g, '');
  const gridId = `scratchGrid-${shape}-${uid}`;

  const rosetteCircles = useMemo<RosetteCircle[]>(() => {
    if (shape !== 'rosette') return [];
    const originX = 100;
    const originY = 100;
    const circleRadius = 36;
    const totalCircles = 18;
    const stepAngleDeg = 20;

    return Array.from({ length: totalCircles }, (_, i) => {
      const rotDeg = i * stepAngleDeg;
      const centerAngleRad = ((rotDeg - 90) * Math.PI) / 180;
      const cx = originX + circleRadius * Math.cos(centerAngleRad);
      const cy = originY + circleRadius * Math.sin(centerAngleRad);
      return {
        idx: i,
        cx: cx.toFixed(2),
        cy: cy.toFixed(2),
        startAngleDeg: rotDeg + 90,
        delaySec: `${(i * 0.055).toFixed(3)}s`,
      };
    });
  }, [shape]);

  return (
    <div
      className={`relative w-full aspect-square overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-white shadow-inner dark:border-[#34468f] ${
        compact ? 'max-w-[196px]' : 'max-w-[260px]'
      }`}
    >
      <svg
        viewBox="0 0 200 200"
        className="h-full w-full"
        role="img"
        aria-label={`Aperçu géométrique de la scène Scratch (${shape})`}
      >
        <defs>
          <pattern id={gridId} width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M 20 0 L 0 0 0 20"
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="200" height="200" fill={`url(#${gridId})`} />

        {shape === 'square' && (
          <>
            <rect
              x="40"
              y="40"
              width="120"
              height="120"
              fill="none"
              stroke="#ef4444"
              strokeWidth="6"
            />
            <path
              d="M 40 160 L 160 160 L 160 40 L 40 40 Z"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 480,
                strokeDashoffset: active ? 0 : 340,
                transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            <circle cx="40" cy="160" r="6.5" fill="#ff9f1c" stroke="#0f172a" strokeWidth="1.5" />
          </>
        )}

        {shape === 'triangle' && (
          <>
            <polygon
              points="40,156 160,156 100,52"
              fill="none"
              stroke="#ef4444"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d="M 40 156 L 160 156 L 100 52 Z"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 360,
                strokeDashoffset: active ? 0 : 250,
                transition: 'stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            <circle cx="40" cy="156" r="6.5" fill="#ff9f1c" stroke="#0f172a" strokeWidth="1.5" />
          </>
        )}

        {shape === 'circle' && (
          <>
            <circle
              cx="100"
              cy="100"
              r="58"
              fill="none"
              stroke="#ef4444"
              strokeWidth="6"
            />
            <circle
              cx="100"
              cy="100"
              r="58"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
              transform="rotate(-90 100 100)"
              style={{
                strokeDasharray: 365,
                strokeDashoffset: active ? 0 : 255,
                transition: 'stroke-dashoffset 1.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            <circle cx="100" cy="42" r="6.5" fill="#ff9f1c" stroke="#0f172a" strokeWidth="1.5" />
          </>
        )}

        {shape === 'hexagon' && (
          <>
            <polygon
              points="70,48 130,48 160,100 130,152 70,152 40,100"
              fill="none"
              stroke="#ef4444"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <polygon
              points="70,48 130,48 160,100 130,152 70,152 40,100"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 360,
                strokeDashoffset: active ? 0 : 240,
                transition: 'stroke-dashoffset 1.3s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            <circle cx="70" cy="48" r="6.5" fill="#ff9f1c" stroke="#0f172a" strokeWidth="1.5" />
          </>
        )}

        {shape === 'dodecagon' && (
          <>
            <polygon
              points="84,42 116,42 143.7,58 159.7,85.7 159.7,117.7 143.7,145.4 116,161.4 84,161.4 56.3,145.4 40.3,117.7 40.3,85.7 56.3,58"
              fill="none"
              stroke="#ef4444"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <polygon
              points="84,42 116,42 143.7,58 159.7,85.7 159.7,117.7 143.7,145.4 116,161.4 84,161.4 56.3,145.4 40.3,117.7 40.3,85.7 56.3,58"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 384,
                strokeDashoffset: active ? 0 : 256,
                transition: 'stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            <circle cx="84" cy="42" r="6.5" fill="#ff9f1c" stroke="#0f172a" strokeWidth="1.5" />
          </>
        )}

        {shape === 'house' && (
          <>
            <rect
              x="58"
              y="94"
              width="84"
              height="84"
              fill="none"
              stroke="#ef4444"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <polygon
              points="58,94 142,94 100,21"
              fill="none"
              stroke="#ef4444"
              strokeWidth="6"
              strokeLinejoin="round"
            />
            <path
              d="M 58 178 L 142 178 L 142 94 L 58 94 Z"
              fill="none"
              stroke="#2563eb"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 336,
                strokeDashoffset: active ? 0 : 210,
                transition: 'stroke-dashoffset 0.9s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            <path
              d="M 58 94 L 142 94 L 100 21 Z"
              fill="none"
              stroke="#0284c7"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{
                strokeDasharray: 252,
                strokeDashoffset: active ? 0 : 252,
                transition: active
                  ? 'stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.85s'
                  : 'stroke-dashoffset 0.35s ease 0s',
              }}
            />
            <circle cx="58" cy="178" r="6" fill="#ff9f1c" stroke="#0f172a" strokeWidth="1.5" />
            <circle
              cx="58"
              cy="94"
              r="5.5"
              fill="#00d4f0"
              stroke="#0f172a"
              strokeWidth="1.5"
              style={{
                opacity: active ? 1 : 0,
                transition: active ? 'opacity 0.25s ease 0.8s' : 'opacity 0.2s ease 0s',
              }}
            />
          </>
        )}

        {shape === 'rosette' && (
          <>
            <line
              x1="100"
              y1="0"
              x2="100"
              y2="200"
              stroke="#64748b"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.55"
            />
            <line
              x1="0"
              y1="100"
              x2="200"
              y2="100"
              stroke="#64748b"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.55"
            />
            <g>
              {rosetteCircles.map((c) => (
                <circle
                  key={`red-${c.idx}`}
                  cx={c.cx}
                  cy={c.cy}
                  r="36"
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="3.2"
                />
              ))}
            </g>
            <g>
              {rosetteCircles.map((c) => {
                const isDrawn = active || c.idx < 3;
                return (
                  <circle
                    key={`blue-${c.idx}`}
                    cx={c.cx}
                    cy={c.cy}
                    r="36"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="2.1"
                    strokeLinecap="round"
                    transform={`rotate(${c.startAngleDeg} ${c.cx} ${c.cy})`}
                    style={{
                      strokeDasharray: 227,
                      strokeDashoffset: isDrawn ? 0 : 227,
                      transition: `stroke-dashoffset 0.42s cubic-bezier(0.4, 0, 0.2, 1) ${
                        active ? c.delaySec : '0s'
                      }`,
                    }}
                  />
                );
              })}
            </g>
            <circle cx="100" cy="100" r="4.5" fill="#ff9f1c" stroke="#0f172a" strokeWidth="1.3" />
          </>
        )}
      </svg>
    </div>
  );
}
