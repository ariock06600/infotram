import { useId } from 'react';
import type { DefiShapeId } from '../../config/defisTram';

interface RobotMascotSvgProps {
  shape: DefiShapeId;
  size?: number;
}

export function RobotMascotSvg({ shape, size = 112 }: RobotMascotSvgProps) {
  const uid = useId().replace(/:/g, '');
  const haloId = `robotHalo-${shape}-${uid}`;

  const config = {
    square: { ear: '#ff2a85', headStroke: '#00d4f0', eye: '#00e5ff', smile: '#ffe600', bodyStroke: '#ff2a85', halo: '#00e5ff' },
    triangle: { ear: '#00d4f0', headStroke: '#ff2a85', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#00d4f0', halo: '#ff2a85' },
    circle: { ear: '#a855f7', headStroke: '#00d4f0', eye: '#00e5ff', smile: '#ff2a85', bodyStroke: '#fbbf24', halo: '#a855f7' },
    hexagon: { ear: '#22c55e', headStroke: '#00d4f0', eye: '#ffe600', smile: '#22c55e', bodyStroke: '#ff2a85', halo: '#22c55e' },
    dodecagon: { ear: '#00d4f0', headStroke: '#ff9f1c', eye: '#00e5ff', smile: '#ffe600', bodyStroke: '#00d4f0', halo: '#ff9f1c' },
    house: { ear: '#00d4f0', headStroke: '#ff2a85', eye: '#00e5ff', smile: '#ffe600', bodyStroke: '#00d4f0', halo: '#00e5ff' },
    rosette: { ear: '#ff2a85', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#ff2a85' },
    arrows: { ear: '#ff2a85', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#00e5ff' },
    chase: { ear: '#ff2a85', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#ff2a85' },
    parrot: { ear: '#00d4f0', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#22c55e' },
    dinos: { ear: '#ff2a85', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#ff9f1c' },
    guardian: { ear: '#a855f7', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#a855f7' },
    comet: { ear: '#b829ea', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#b829ea' },
    galactic: { ear: '#ff2a85', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#00e5ff' },
    rocket: { ear: '#ff9f1c', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#ff2a85', halo: '#ff9f1c' },
    quiz: { ear: '#00d4f0', headStroke: '#00d4f0', eye: '#ffe600', smile: '#00e5ff', bodyStroke: '#22c55e', halo: '#00e5ff' },
  }[shape];

  return (
    <div className="animate-float-gentle shrink-0" aria-hidden="true">
      <svg
        width={size}
        height={size}
        viewBox="0 0 156 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient
            id={haloId}
            cx="0"
            cy="0"
            r="1"
            gradientUnits="userSpaceOnUse"
            gradientTransform="translate(78 74) rotate(90) scale(56)"
          >
            <stop stopColor={config.halo} />
            <stop offset="1" stopColor={config.halo} stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="78" cy="74" r="56" fill={`url(#${haloId})`} opacity="0.28" />

        {/* Special background accessories per theme */}
        {shape === 'parrot' && (
          <>
            <polygon points="36,84 8,66 16,92 36,98" fill="#ff2a85" stroke="#ffe600" strokeWidth="2" />
            <polygon points="120,84 148,66 140,92 120,98" fill="#ff2a85" stroke="#ffe600" strokeWidth="2" />
          </>
        )}
        {shape === 'dinos' && (
          <>
            <rect x="6" y="22" width="24" height="15" rx="5" fill="#090c24" stroke="#00e5ff" strokeWidth="2" />
            <circle cx="14" cy="29.5" r="1.7" fill="#ffe600" />
            <circle cx="22" cy="29.5" r="1.7" fill="#ffe600" />
            <rect x="126" y="18" width="24" height="15" rx="5" fill="#090c24" stroke="#ff2a85" strokeWidth="2" />
            <path d="M132 25.5 H144" stroke="#00e5ff" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {shape === 'quiz' && (
          <>
            <circle cx="20" cy="36" r="4" stroke="#00e5ff" strokeWidth="1.8" fill="rgba(0,229,255,0.15)" />
            <circle cx="136" cy="30" r="4.5" stroke="#ff2a85" strokeWidth="1.8" fill="rgba(255,42,133,0.15)" />
            <circle cx="142" cy="18" r="2.2" fill="#ffe600" />
          </>
        )}
        {(shape === 'comet' || shape === 'galactic' || shape === 'rocket') && (
          <>
            <circle cx="18" cy="26" r="2.5" fill="#ffe600" />
            <circle cx="138" cy="22" r="3" fill="#00e5ff" />
            <circle cx="134" cy="88" r="2.2" fill="#ff2a85" />
          </>
        )}

        {/* Customized retro antenna per challenge */}
        {shape === 'triangle' || shape === 'parrot' ? (
          <>
            <line x1="64" y1="28" x2="56" y2="12" stroke="#00e5ff" strokeWidth="3.5" strokeLinecap="round" />
            <line x1="92" y1="28" x2="100" y2="12" stroke="#00e5ff" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="56" cy="10" r="5" fill="#ffe600" />
            <circle cx="100" cy="10" r="5" fill="#ffe600" />
          </>
        ) : shape === 'house' ? (
          <>
            <polyline
              points="64,22 78,10 92,22"
              stroke="#ffe600"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <circle cx="78" cy="10" r="5.5" fill="#00e5ff" />
          </>
        ) : shape === 'hexagon' ? (
          <>
            <line x1="78" y1="28" x2="78" y2="14" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" />
            <polygon points="78,5 84,9 84,15 78,19 72,15 72,9" fill="#ffe600" />
          </>
        ) : shape === 'guardian' ? (
          <>
            <path d="M 60 12 Q 78 2 96 12" stroke="#00e5ff" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <path d="M 66 17 Q 78 10 90 17" stroke="#ff2a85" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <line x1="78" y1="28" x2="78" y2="16" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" />
            <circle cx="78" cy="14" r="5" fill="#ffe600" />
          </>
        ) : (
          <>
            <line x1="78" y1="28" x2="78" y2="12" stroke="#00e5ff" strokeWidth="4" strokeLinecap="round" />
            <circle cx="78" cy="10" r="6" fill="#ff2a85" />
          </>
        )}

        {/* Retro headphones */}
        <rect x="28" y="50" width="12" height="28" rx="6" fill={config.ear} stroke="#ffffff" strokeWidth="2" />
        <rect x="116" y="50" width="12" height="28" rx="6" fill={config.ear} stroke="#ffffff" strokeWidth="2" />

        {/* Robot head */}
        <rect x="38" y="28" width="80" height="62" rx="18" fill="#1b1f4d" stroke={config.headStroke} strokeWidth="4" />
        <rect x="46" y="37" width="64" height="44" rx="11" fill="#090c24" stroke="#7c3aed" strokeWidth="2" />

        {/* Eyes & smile */}
        <circle cx="63" cy="55" r="7" fill={config.eye} />
        <circle cx="65" cy="53" r="2.5" fill="#ffffff" />
        <circle cx="93" cy="55" r="7" fill={config.eye} />
        <circle cx="95" cy="53" r="2.5" fill="#ffffff" />
        <path d="M64 70 Q78 79 92 70" stroke={config.smile} strokeWidth="3.5" strokeLinecap="round" fill="none" />

        {/* Neck & chest */}
        <rect x="66" y="90" width="24" height="8" fill="#64748b" />
        <rect x="46" y="98" width="64" height="30" rx="12" fill="#1b1f4d" stroke={config.bodyStroke} strokeWidth="3.5" />
        <rect x="55" y="105" width="46" height="16" rx="4" fill="#090c24" stroke="#00e5ff" strokeWidth="1.5" />

        {/* Theme emblem on chest screen */}
        {shape === 'square' && <rect x="73" y="108" width="10" height="10" stroke="#ff2a85" strokeWidth="2" />}
        {shape === 'triangle' && <polygon points="78,107 72,119 84,119" stroke="#ffe600" strokeWidth="2" fill="none" />}
        {shape === 'circle' && <circle cx="78" cy="113" r="5.5" stroke="#00e5ff" strokeWidth="2" fill="none" />}
        {shape === 'hexagon' && (
          <polygon points="74,108 82,108 85,113 82,118 74,118 71,113" stroke="#22c55e" strokeWidth="1.8" fill="none" />
        )}
        {shape === 'dodecagon' && (
          <polygon
            points="76,107 80,107 83,109 84,113 83,117 80,119 76,119 73,117 72,113 73,109"
            stroke="#ffe600"
            strokeWidth="1.7"
            fill="none"
          />
        )}
        {shape === 'house' && (
          <>
            <rect x="73" y="112" width="10" height="7" stroke="#00e5ff" strokeWidth="1.6" fill="none" />
            <polygon points="72,112 78,107 84,112" stroke="#ffe600" strokeWidth="1.6" fill="none" />
          </>
        )}
        {shape === 'rosette' && (
          <>
            <circle cx="75" cy="113" r="4" stroke="#ff2a85" strokeWidth="1.3" fill="none" />
            <circle cx="81" cy="113" r="4" stroke="#00e5ff" strokeWidth="1.3" fill="none" />
            <circle cx="78" cy="110" r="4" stroke="#ffe600" strokeWidth="1.3" fill="none" />
          </>
        )}
        {shape === 'arrows' && (
          <>
            <rect x="65" y="108" width="3.5" height="10" rx="1" fill="#00e5ff" />
            <rect x="61.8" y="111.3" width="10" height="3.5" rx="1" fill="#00e5ff" />
            <circle cx="84" cy="115" r="2.6" fill="#ff2a85" />
            <circle cx="91" cy="111" r="2.6" fill="#ffe600" />
          </>
        )}
        {shape === 'chase' && (
          <>
            <circle cx="78" cy="113" r="5" stroke="#ff2a85" strokeWidth="1.5" />
            <line x1="78" y1="106" x2="78" y2="120" stroke="#ffe600" strokeWidth="1.4" />
            <line x1="71" y1="113" x2="85" y2="113" stroke="#ffe600" strokeWidth="1.4" />
          </>
        )}
        {shape === 'parrot' && (
          <path
            d="M65 113 L91 113 M69 109 L64 113 L69 117 M87 109 L92 113 L87 117"
            stroke="#ffe600"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {shape === 'dinos' && (
          <path
            d="M63 113 H69 L72 108 L76 118 L80 109 L83 115 L86 113 H93"
            stroke="#ffe600"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {shape === 'guardian' && (
          <text x="78" y="116.5" textAnchor="middle" fill="#ffe600" fontSize="9" fontWeight="900">
            &lt;150
          </text>
        )}
        {shape === 'comet' && (
          <>
            <circle cx="67" cy="113" r="2.2" fill="#00e5ff" />
            <circle cx="76" cy="113" r="3.4" fill="#ff2a85" />
            <circle cx="87" cy="113" r="4.8" fill="#a855f7" stroke="#ffffff" strokeWidth="1" />
          </>
        )}
        {shape === 'galactic' && (
          <>
            <polygon points="78,107 85,114 78,118 71,114" fill="#00e5ff" stroke="#ffe600" strokeWidth="1.2" />
            <circle cx="78" cy="112.5" r="2" fill="#ff2a85" />
          </>
        )}
        {shape === 'rocket' && (
          <>
            <polygon points="78,106 82,113 74,113" fill="#ffe600" />
            <polygon points="76,113 80,113 78,119" fill="#ff2a85" />
          </>
        )}
        {shape === 'quiz' && (
          <text x="78" y="116.5" textAnchor="middle" fill="#ffe600" fontSize="8.5" fontWeight="900">
            A × B = ?
          </text>
        )}
      </svg>
    </div>
  );
}
