import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Pause,
  Play,
  Rocket,
  RotateCcw,
} from 'lucide-react';
import type { DefiShapeId } from '../../config/defisTram';

interface ThumbnailProps {
  shape: DefiShapeId;
  active: boolean;
}

/**
 * Lightweight static/hover SVG thumbnail for Hub cards #8 to #16.
 * Matches ScratchRadarVisual compact frame (aspect-square, max-w-[196px]).
 */
export function ScratchInteractiveThumbnail({ shape, active }: ThumbnailProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <div className="relative w-full aspect-square max-w-[196px] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#0b102b] shadow-inner dark:border-[#34468f]">
      {shape === 'arrows' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi Pilote de Flèches">
          <defs>
            <linearGradient id={`sky-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
          </defs>
          <rect width="200" height="135" fill={`url(#sky-${uid})`} />
          <rect y="135" width="200" height="65" fill="#4ade80" />
          <line x1="100" y1="16" x2="100" y2="184" stroke="#0f172a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="16" y1="100" x2="184" y2="100" stroke="#0f172a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="100" y="16" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">+Y</text>
          <text x="100" y="194" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0f172a">-Y</text>
          <text x="184" y="96" textAnchor="end" fontSize="11" fontWeight="bold" fill="#0f172a">+X</text>
          <text x="16" y="96" textAnchor="start" fontSize="11" fontWeight="bold" fill="#0f172a">-X</text>
          <g
            style={{
              transform: active ? 'translate(22px, -22px)' : 'translate(-22px, 24px)',
              transition: 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <circle cx="100" cy="100" r="18" fill="#fb923c" stroke="#1e293b" strokeWidth="2.5" />
            <polygon points="86,87 92,74 98,84" fill="#fb923c" stroke="#1e293b" strokeWidth="2" />
            <polygon points="102,84 108,74 114,87" fill="#fb923c" stroke="#1e293b" strokeWidth="2" />
            <circle cx="94" cy="97" r="2.5" fill="#0f172a" />
            <circle cx="106" cy="97" r="2.5" fill="#0f172a" />
            <path d="M 95 105 Q 100 110 105 105" fill="none" stroke="#0f172a" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {shape === 'chase' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi La Course-Poursuite">
          <rect width="200" height="200" fill="#090e26" />
          <g stroke="#1e2d66" strokeWidth="1">
            <line x1="40" y1="0" x2="40" y2="200" />
            <line x1="80" y1="0" x2="80" y2="200" />
            <line x1="120" y1="0" x2="120" y2="200" />
            <line x1="160" y1="0" x2="160" y2="200" />
            <line x1="0" y1="40" x2="200" y2="40" />
            <line x1="0" y1="80" x2="200" y2="80" />
            <line x1="0" y1="120" x2="200" y2="120" />
            <line x1="0" y1="160" x2="200" y2="160" />
          </g>
          <path
            d="M 42 152 Q 86 130 105 95 T 156 48"
            fill="none"
            stroke="#00e5ff"
            strokeWidth="3.5"
            strokeDasharray="6 5"
            opacity="0.85"
          />
          <circle cx="156" cy="48" r="14" fill="none" stroke="#ff3db4" strokeWidth="2" strokeDasharray="3 3" />
          <ellipse cx="156" cy="48" rx="9" ry="7" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.5" />
          <circle cx="151" cy="41" r="3.5" fill="#f472b6" />
          <circle cx="161" cy="41" r="3.5" fill="#f472b6" />
          <g
            style={{
              transform: active ? 'translate(54px, -50px)' : 'translate(0px, 0px)',
              transition: 'transform 0.65s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <circle cx="58" cy="138" r="13" fill="#fb923c" stroke="#fff" strokeWidth="2" />
            <polygon points="48,129 52,120 57,127" fill="#fb923c" />
            <polygon points="59,127 64,120 68,129" fill="#fb923c" />
            <circle cx="54" cy="136" r="2" fill="#0f172a" />
            <circle cx="62" cy="136" r="2" fill="#0f172a" />
          </g>
        </svg>
      )}

      {shape === 'parrot' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi Le Vol du Perroquet">
          <defs>
            <linearGradient id={`jungle-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="55%" stopColor="#16a34a" />
              <stop offset="100%" stopColor="#14532d" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill={`url(#jungle-${uid})`} />
          <circle cx="30" cy="175" r="42" fill="#15803d" />
          <circle cx="170" cy="175" r="48" fill="#166534" />
          <path d="M 30 140 L 170 140" stroke="#fef08a" strokeWidth="2.5" strokeDasharray="5 5" />
          <polygon points="172,140 162,134 162,146" fill="#fef08a" />
          <polygon points="28,140 38,134 38,146" fill="#fef08a" />
          <g
            style={{
              transform: active ? 'translate(22px, -6px)' : 'translate(-12px, 4px)',
              transition: 'transform 0.55s ease',
            }}
          >
            <ellipse cx="96" cy="96" rx="22" ry="13" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
            <path
              d={active ? 'M 86 92 Q 98 56 116 86 Z' : 'M 86 96 Q 100 126 114 98 Z'}
              fill="#3b82f6"
              stroke="#0f172a"
              strokeWidth="2"
            />
            <circle cx="118" cy="90" r="11" fill="#ef4444" stroke="#0f172a" strokeWidth="2" />
            <polygon points="127,86 139,92 127,96" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="121" cy="88" r="2.2" fill="#0f172a" />
            <polygon points="75,92 56,84 62,102" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
          </g>
        </svg>
      )}

      {shape === 'dinos' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi Le Dialogue des Dinosaures">
          <defs>
            <linearGradient id={`dino-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="65%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#7c2d12" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill={`url(#dino-${uid})`} />
          <polygon points="56,150 100,72 144,150" fill="#57534e" />
          <polygon points="91,88 100,72 109,88" fill="#ef4444" />
          <rect y="145" width="200" height="55" fill="#65a30d" />
          {/* Diplodocus */}
          <g transform="translate(22, 102)">
            <ellipse cx="26" cy="44" rx="20" ry="12" fill="#22c55e" stroke="#0f172a" strokeWidth="2" />
            <path d="M 38 38 Q 48 18 46 8" fill="none" stroke="#22c55e" strokeWidth="9" strokeLinecap="round" />
            <circle cx="48" cy="8" r="7" fill="#22c55e" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="50" cy="7" r="1.5" fill="#0f172a" />
          </g>
          {/* Pterodactyl */}
          <g transform="translate(128, 60)">
            <path d="M 6 24 L 24 8 L 44 24 L 26 20 Z" fill="#a855f7" stroke="#0f172a" strokeWidth="1.8" />
            <polygon points="6,24 -4,26 8,28" fill="#facc15" stroke="#0f172a" strokeWidth="1.2" />
          </g>
          {/* Speech Bubble */}
          <rect x="26" y="24" width="114" height="32" rx="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <polygon points="58,56 64,66 72,56" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <text x="83" y="44" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">
            {active ? 'Oui, génial !' : 'Bonjour !'}
          </text>
        </svg>
      )}

      {shape === 'guardian' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi Le Gardien d'Alerte">
          <rect width="200" height="135" fill="#7dd3fc" />
          <rect y="135" width="200" height="65" fill="#22c55e" />
          <circle
            cx="138"
            cy="108"
            r="56"
            fill={active ? 'rgba(244, 63, 94, 0.2)' : 'rgba(14, 165, 233, 0.16)'}
            stroke={active ? '#e11d48' : '#0284c7'}
            strokeWidth="2.5"
            strokeDasharray="6 4"
          />
          <text x="138" y="46" textAnchor="middle" fontSize="11" fontWeight="bold" fill={active ? '#be123c' : '#0369a1'}>
            &lt; 150 pas
          </text>
          {/* Izual Guardian */}
          <g transform="translate(138, 108)">
            <path d="M -6 -8 L -26 -24 L -18 4 Z" fill="#c084fc" stroke="#1e1b4b" strokeWidth="1.8" />
            <path d="M 6 -8 L 26 -24 L 18 4 Z" fill="#c084fc" stroke="#1e1b4b" strokeWidth="1.8" />
            <rect x="-9" y="-12" width="18" height="28" rx="6" fill="#4f46e5" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="0" cy="-20" r="8" fill="#fde68a" stroke="#1e1b4b" strokeWidth="1.8" />
            <line x1="12" y1="-2" x2="26" y2={active ? '-22' : '8'} stroke="#00e5ff" strokeWidth="3.5" strokeLinecap="round" />
          </g>
          {/* Cat Sprite1 */}
          <g
            style={{
              transform: active ? 'translate(44px, 0px)' : 'translate(0px, 0px)',
              transition: 'transform 0.55s ease',
            }}
          >
            <circle cx="48" cy="118" r="14" fill="#fb923c" stroke="#0f172a" strokeWidth="2" />
            <circle cx="44" cy="116" r="2" fill="#0f172a" />
            <circle cx="52" cy="116" r="2" fill="#0f172a" />
          </g>
        </svg>
      )}

      {shape === 'comet' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi La Comète Magique">
          <rect width="200" height="200" fill="#07081a" />
          {[
            [24, 28], [164, 34], [52, 168], [176, 154], [98, 22], [18, 112], [142, 178],
          ].map(([x, y], idx) => (
            <circle key={idx} cx={x} cy={y} r={idx % 2 === 0 ? 1.8 : 1.2} fill="#fff" opacity="0.85" />
          ))}
          {[
            { cx: 44, cy: 152, r: 8, fill: '#22d3ee' },
            { cx: 64, cy: 138, r: 10, fill: '#34d399' },
            { cx: 86, cy: 122, r: 12, fill: '#facc15' },
            { cx: 108, cy: 104, r: 15, fill: '#fb923c' },
            { cx: 130, cy: 84, r: 18, fill: '#f43f5e' },
            { cx: 152, cy: 62, r: 22, fill: '#a855f7' },
          ].map((orb, i) => (
            <circle
              key={i}
              cx={orb.cx}
              cy={orb.cy}
              r={active ? orb.r + 1.5 : orb.r}
              fill={orb.fill}
              opacity={0.45 + i * 0.11}
              style={{ transition: 'r 0.35s ease' }}
            />
          ))}
          <circle cx="145" cy="54" r="6" fill="#ffffff" opacity="0.45" />
        </svg>
      )}

      {shape === 'galactic' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi L'Alerte Galactique">
          <defs>
            <radialGradient id={`nebula-${uid}`} cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#4c1d95" />
              <stop offset="55%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#050714" />
            </radialGradient>
          </defs>
          <rect width="200" height="200" fill={`url(#nebula-${uid})`} />
          {[
            { x: 52, y: 54, c: '#22d3ee', s: 0.8 },
            { x: 146, y: 74, c: '#f472b6', s: 1.0 },
            { x: 96, y: 126, c: '#facc15', s: 1.15 },
            { x: 46, y: 150, c: '#4ade80', s: 0.9 },
          ].map((ship, idx) => (
            <g key={idx} transform={`translate(${ship.x}, ${ship.y}) scale(${ship.s})`}>
              <polygon points="0,-14 14,12 0,6 -14,12" fill={ship.c} stroke="#ffffff" strokeWidth="1.5" />
              <circle cx="0" cy="-2" r="3" fill="#0f172a" />
            </g>
          ))}
          <circle
            cx="96"
            cy="126"
            r={active ? 26 : 22}
            fill="none"
            stroke="#ff3db4"
            strokeWidth="2"
            strokeDasharray="5 3"
          />
          <line x1="96" y1="94" x2="96" y2="108" stroke="#ff3db4" strokeWidth="2" />
          <line x1="96" y1="144" x2="96" y2="158" stroke="#ff3db4" strokeWidth="2" />
        </svg>
      )}

      {shape === 'rocket' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi Le Décollage de la Fusée">
          <rect width="200" height="162" fill="#0b112e" />
          <circle cx="158" cy="36" r="14" fill="#fef08a" opacity="0.9" />
          <rect y="162" width="200" height="38" fill="#334155" />
          <rect x="64" y="156" width="72" height="10" rx="3" fill="#64748b" />
          <g
            style={{
              transform: active ? 'translateY(-36px)' : 'translateY(0px)',
              transition: 'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            <polygon points="86,144 100,174 114,144" fill="#f97316" opacity={active ? 1 : 0.65} />
            <polygon points="92,144 100,164 108,144" fill="#fde047" opacity={active ? 1 : 0.65} />
            <path d="M 100 68 Q 118 92 116 144 L 84 144 Q 82 92 100 68 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="2" />
            <path d="M 100 68 Q 110 80 112 92 L 88 92 Q 90 80 100 68 Z" fill="#ef4444" />
            <polygon points="84,124 70,148 84,144" fill="#ef4444" stroke="#1e293b" strokeWidth="1.5" />
            <polygon points="116,124 130,148 116,144" fill="#ef4444" stroke="#1e293b" strokeWidth="1.5" />
            <circle cx="100" cy="110" r="8" fill="#38bdf8" stroke="#1e293b" strokeWidth="2" />
          </g>
        </svg>
      )}

      {shape === 'quiz' && (
        <svg viewBox="0 0 200 200" className="h-full w-full" role="img" aria-label="Aperçu du défi Le Quiz Sous-Marin">
          <defs>
            <linearGradient id={`sea-${uid}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="200" height="200" fill={`url(#sea-${uid})`} />
          <path d="M 0 172 Q 50 158 100 170 T 200 166 L 200 200 L 0 200 Z" fill="#f59e0b" opacity="0.65" />
          <circle cx="38" cy="48" r="5" fill="#bae6fd" opacity="0.5" />
          <circle cx="52" cy="70" r="3.5" fill="#bae6fd" opacity="0.6" />
          <circle cx="166" cy="56" r="4" fill="#bae6fd" opacity="0.5" />
          {/* Diver */}
          <g transform="translate(52, 118)">
            <ellipse cx="18" cy="12" rx="18" ry="11" fill="#fb923c" stroke="#0f172a" strokeWidth="2" />
            <circle cx="34" cy="8" r="10" fill="#fde68a" stroke="#0f172a" strokeWidth="2" />
            <rect x="33" y="4" width="10" height="7" rx="3" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.5" />
          </g>
          {/* Question Bubble */}
          <rect x="64" y="34" width="114" height="44" rx="12" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <polygon points="88,78 82,92 100,78" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <text x="121" y="61" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#0f172a">
            {active ? '7 × 8 = 56' : '7 × 8 = ?'}
          </text>
        </svg>
      )}
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #8 — LE PILOTE DE FLÈCHES
// ============================================================================

function ArrowsSimulator() {
  const [pos, setPos] = useState({ x: -120, y: -110 });
  const [autoDemo, setAutoDemo] = useState(false);

  const moveBy = useCallback((dx: number, dy: number) => {
    setPos((prev) => ({
      x: Math.max(-210, Math.min(210, prev.x + dx)),
      y: Math.max(-150, Math.min(150, prev.y + dy)),
    }));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setAutoDemo(false);
        moveBy(20, 0);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setAutoDemo(false);
        moveBy(-20, 0);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setAutoDemo(false);
        moveBy(0, 20);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setAutoDemo(false);
        moveBy(0, -20);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveBy]);

  useEffect(() => {
    if (!autoDemo) return;
    const waypoints = [
      { x: 110, y: -110 },
      { x: 110, y: 90 },
      { x: -120, y: 90 },
      { x: -120, y: -110 },
    ];
    let step = 0;
    const id = window.setInterval(() => {
      setPos(waypoints[step]);
      step = (step + 1) % waypoints.length;
    }, 650);
    return () => window.clearInterval(id);
  }, [autoDemo]);

  const svgX = 120 + (pos.x / 240) * 102;
  const svgY = 90 - (pos.y / 180) * 74;

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold tabular-nums text-[#394575] dark:text-[#9cb0e6]">
        <span>x: {pos.x} · y: {pos.y}</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoDemo((v) => !v)}
            className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c3cef2] bg-white px-2.5 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] dark:hover:bg-[#1a2561] cursor-pointer"
          >
            {autoDemo ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            <span>{autoDemo ? 'Stop' : 'Démo'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setAutoDemo(false);
              setPos({ x: -120, y: -110 });
            }}
            aria-label="Réinitialiser la position"
            className="inline-flex min-h-8 items-center rounded-lg border border-[#c3cef2] bg-white px-2 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-white shadow-inner dark:border-[#34468f]">
        <svg viewBox="0 0 240 180" className="h-full w-full" role="img" aria-label="Simulateur directionnel X et Y">
          <rect width="240" height="118" fill="#7dd3fc" />
          <rect y="118" width="240" height="62" fill="#4ade80" />
          <line x1="120" y1="10" x2="120" y2="170" stroke="#0f172a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="12" y1="90" x2="228" y2="90" stroke="#0f172a" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="120" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">+Y</text>
          <text x="120" y="175" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#0f172a">-Y</text>
          <text x="232" y="86" textAnchor="end" fontSize="10" fontWeight="bold" fill="#0f172a">+X</text>
          <text x="8" y="86" textAnchor="start" fontSize="10" fontWeight="bold" fill="#0f172a">-X</text>

          <g style={{ transform: `translate(${svgX}px, ${svgY}px)`, transition: 'transform 0.18s ease-out' }}>
            <circle cx="0" cy="0" r="14" fill="#fb923c" stroke="#0f172a" strokeWidth="2" />
            <polygon points="-11,-10 -6,-21 -1,-13" fill="#fb923c" stroke="#0f172a" strokeWidth="1.6" />
            <polygon points="1,-13 6,-21 11,-10" fill="#fb923c" stroke="#0f172a" strokeWidth="1.6" />
            <circle cx="-4.5" cy="-2" r="2" fill="#0f172a" />
            <circle cx="4.5" cy="-2" r="2" fill="#0f172a" />
            <path d="M -4 4 Q 0 8 4 4" fill="none" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        </svg>
      </div>

      {/* Tactile D-Pad */}
      <div className="grid grid-cols-3 gap-1.5" aria-label="Flèches de déplacement">
        <div />
        <button
          type="button"
          aria-label="Flèche haut (+Y)"
          onClick={() => { setAutoDemo(false); moveBy(0, 20); }}
          className="inline-flex h-10 w-11 items-center justify-center rounded-lg border border-[#c3cef2] bg-white text-[#18214a] hover:bg-[#e7eeff] active:scale-95 dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] dark:hover:bg-[#1a2561] cursor-pointer"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
        <div />
        <button
          type="button"
          aria-label="Flèche gauche (-X)"
          onClick={() => { setAutoDemo(false); moveBy(-20, 0); }}
          className="inline-flex h-10 w-11 items-center justify-center rounded-lg border border-[#c3cef2] bg-white text-[#18214a] hover:bg-[#e7eeff] active:scale-95 dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] dark:hover:bg-[#1a2561] cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Flèche bas (-Y)"
          onClick={() => { setAutoDemo(false); moveBy(0, -20); }}
          className="inline-flex h-10 w-11 items-center justify-center rounded-lg border border-[#c3cef2] bg-white text-[#18214a] hover:bg-[#e7eeff] active:scale-95 dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] dark:hover:bg-[#1a2561] cursor-pointer"
        >
          <ArrowDown className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Flèche droite (+X)"
          onClick={() => { setAutoDemo(false); moveBy(20, 0); }}
          className="inline-flex h-10 w-11 items-center justify-center rounded-lg border border-[#c3cef2] bg-white text-[#18214a] hover:bg-[#e7eeff] active:scale-95 dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] dark:hover:bg-[#1a2561] cursor-pointer"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #9 — LA COURSE-POURSUITE
// ============================================================================

function ChaseSimulator() {
  const [autoMode, setAutoMode] = useState(true);
  const [cat, setCat] = useState({ x: 64, y: 120, angle: 0 });
  const [target, setTarget] = useState({ x: 178, y: 54 });
  const [trail, setTrail] = useState<{ x: number; y: number }[]>([]);

  const targetRef = useRef({ x: 178, y: 54 });
  const catRef = useRef({ x: 64, y: 120, angle: 0 });
  const autoRef = useRef(true);
  autoRef.current = autoMode;

  useEffect(() => {
    let rafId = 0;
    let t = 0;

    const tick = () => {
      t += 0.025;
      if (autoRef.current) {
        const tx = 120 + Math.cos(t) * 76;
        const ty = 90 + Math.sin(t * 2) * 52;
        targetRef.current = { x: tx, y: ty };
      }

      const dx = targetRef.current.x - catRef.current.x;
      const dy = targetRef.current.y - catRef.current.y;
      const dist = Math.hypot(dx, dy);
      const angleRad = Math.atan2(dy, dx);
      const angleDeg = Math.round((angleRad * 180) / Math.PI);

      if (dist > 3.5) {
        const speed = Math.min(2.6, dist);
        catRef.current = {
          x: catRef.current.x + Math.cos(angleRad) * speed,
          y: catRef.current.y + Math.sin(angleRad) * speed,
          angle: angleDeg,
        };
      }

      setTarget({ ...targetRef.current });
      setCat({ ...catRef.current });
      setTrail((prev) => [...prev.slice(-22), { x: catRef.current.x, y: catRef.current.y }]);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  function handlePointerMove(e: ReactPointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 240;
    const y = ((e.clientY - rect.top) / rect.height) * 180;
    setAutoMode(false);
    targetRef.current = {
      x: Math.max(12, Math.min(228, x)),
      y: Math.max(12, Math.min(168, y)),
    };
  }

  const scratchX = Math.round(((cat.x - 120) / 120) * 240);
  const scratchY = Math.round(((90 - cat.y) / 90) * 180);
  const trailPoints = trail.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold tabular-nums text-[#394575] dark:text-[#9cb0e6]">
        <span>dir: {cat.angle}° · x: {scratchX} · y: {scratchY}</span>
        <button
          type="button"
          onClick={() => setAutoMode((v) => !v)}
          className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c3cef2] bg-white px-2.5 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] cursor-pointer"
        >
          {autoMode ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{autoMode ? 'Mode libre' : 'Auto-démo'}</span>
        </button>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#080d24] shadow-inner dark:border-[#34468f]">
        <svg
          viewBox="0 0 240 180"
          className="h-full w-full touch-none cursor-crosshair"
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          role="img"
          aria-label="Radar interactif de poursuite Chat et Souris"
        >
          <g stroke="#1b295c" strokeWidth="1">
            {[40, 80, 120, 160, 200].map((x) => (
              <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="180" />
            ))}
            {[36, 72, 108, 144].map((y) => (
              <line key={`h-${y}`} x1="0" y1={y} x2="240" y2={y} />
            ))}
          </g>

          {trail.length > 1 && (
            <polyline
              points={trailPoints}
              fill="none"
              stroke="#00e5ff"
              strokeWidth="2.5"
              strokeLinecap="round"
              opacity="0.7"
            />
          )}

          <line
            x1={cat.x}
            y1={cat.y}
            x2={target.x}
            y2={target.y}
            stroke="#ff3db4"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            opacity="0.7"
          />

          {/* Mouse target */}
          <g transform={`translate(${target.x}, ${target.y})`}>
            <circle r="11" fill="none" stroke="#ff3db4" strokeWidth="1.5" strokeDasharray="3 3" />
            <ellipse rx="7" ry="5.5" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.2" />
            <circle cx="-4" cy="-5" r="2.8" fill="#f472b6" />
            <circle cx="4" cy="-5" r="2.8" fill="#f472b6" />
          </g>

          {/* 50% Cat Sprite1 */}
          <g transform={`translate(${cat.x}, ${cat.y}) rotate(${cat.angle})`}>
            <circle r="10" fill="#fb923c" stroke="#ffffff" strokeWidth="1.8" />
            <polygon points="8,0 14,-3 14,3" fill="#00e5ff" />
            <circle cx="3" cy="-3" r="1.6" fill="#0f172a" />
            <circle cx="3" cy="3" r="1.6" fill="#0f172a" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #10 — LE VOL DU PERROQUET
// ============================================================================

function ParrotSimulator() {
  const [playing, setPlaying] = useState(true);
  const [wingUp, setWingUp] = useState(true);
  const [parrot, setParrot] = useState({ x: 64, dir: 1 });

  useEffect(() => {
    if (!playing) return;
    const wingTimer = window.setInterval(() => {
      setWingUp((w) => !w);
    }, 200);
    return () => window.clearInterval(wingTimer);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    const tick = () => {
      setParrot((prev) => {
        let nextX = prev.x + prev.dir * 2.1;
        let nextDir = prev.dir;
        if (nextX >= 206) {
          nextX = 206;
          nextDir = -1;
        } else if (nextX <= 34) {
          nextX = 34;
          nextDir = 1;
        }
        return { x: nextX, dir: nextDir };
      });
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [playing]);

  const scratchX = Math.round(((parrot.x - 120) / 100) * 200);

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold tabular-nums text-[#394575] dark:text-[#9cb0e6]">
        <span>S1: x={scratchX} ({parrot.dir > 0 ? '→' : '←'}) · S2: {wingUp ? 'Ailes haut' : 'Ailes bas'}</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c3cef2] bg-white px-2.5 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] cursor-pointer"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{playing ? 'Pause' : 'Voler'}</span>
        </button>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#14532d] shadow-inner dark:border-[#34468f]">
        <svg viewBox="0 0 240 180" className="h-full w-full" role="img" aria-label="Simulateur du vol du perroquet dans la jungle">
          <rect width="240" height="100" fill="#38bdf8" />
          <rect y="95" width="240" height="85" fill="#15803d" />
          <circle cx="28" cy="145" r="36" fill="#166534" />
          <circle cx="212" cy="142" r="42" fill="#14532d" />
          <circle cx="120" cy="162" r="44" fill="#16a34a" />
          <path d="M 32 18 Q 48 64 36 105" fill="none" stroke="#14532d" strokeWidth="4" />
          <path d="M 206 14 Q 186 58 202 96" fill="none" stroke="#14532d" strokeWidth="4" />

          <g transform={`translate(${parrot.x}, ${wingUp ? 74 : 80}) scale(${parrot.dir}, 1)`}>
            <polygon points="-20,-2 -34,-10 -28,6" fill="#facc15" stroke="#0f172a" strokeWidth="1.5" />
            <ellipse cx="0" cy="0" rx="18" ry="10" fill="#ef4444" stroke="#0f172a" strokeWidth="1.8" />
            <path
              d={wingUp ? 'M -8 -4 Q 4 -34 18 -6 Z' : 'M -8 2 Q 6 30 16 4 Z'}
              fill="#2563eb"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <circle cx="18" cy="-4" r="9" fill="#ef4444" stroke="#0f172a" strokeWidth="1.8" />
            <polygon points="26,-7 35,-2 26,1" fill="#facc15" stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="20" cy="-6" r="1.8" fill="#0f172a" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #11 — LE DIALOGUE DES DINOSAURES
// ============================================================================

const DINO_SCRIPT = [
  { speaker: 'dino1' as const, time: '0s → 2s', text: 'Bonjour !', status: 'Dinosaur1 parle · Dinosaur3 attend (2s)' },
  { speaker: 'dino3' as const, time: '2s → 4s', text: 'Bonjour !', status: 'Dinosaur3 parle · Dinosaur1 attend (2s)' },
  { speaker: 'dino1' as const, time: '4s → 6s', text: "C'est bien de voler ?", status: 'Dinosaur1 parle · Dinosaur3 attend (2s)' },
  { speaker: 'dino3' as const, time: '6s → 8s', text: 'Oui, génial !', status: 'Dinosaur3 parle · Dinosaur1 attend (2s)' },
  { speaker: 'dino1' as const, time: '8s → 10s', text: 'Ok !', status: 'Dinosaur1 parle · Dinosaur3 attend (2s)' },
];

function DinosSimulator() {
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setStepIndex((i) => (i + 1) % DINO_SCRIPT.length);
    }, 2000);
    return () => window.clearInterval(id);
  }, [playing]);

  const current = DINO_SCRIPT[stepIndex];

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold text-[#394575] dark:text-[#9cb0e6]">
        <span className="truncate">{current.status}</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-lg border border-[#c3cef2] bg-white px-2.5 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] cursor-pointer"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{playing ? 'Pause' : 'Lire'}</span>
        </button>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#fdba74] shadow-inner dark:border-[#34468f]">
        <svg viewBox="0 0 240 180" className="h-full w-full" role="img" aria-label="Simulateur du dialogue synchronisé des dinosaures">
          <rect width="240" height="132" fill="#fed7aa" />
          <polygon points="70,136 120,62 170,136" fill="#57534e" />
          <polygon points="110,78 120,62 130,78" fill="#ef4444" />
          <rect y="132" width="240" height="48" fill="#65a30d" />

          {/* Dinosaur1 (Diplodocus) */}
          <g transform="translate(26, 98)">
            <ellipse cx="26" cy="40" rx="22" ry="13" fill="#22c55e" stroke="#0f172a" strokeWidth="1.8" />
            <path d="M 38 34 Q 48 16 46 6" fill="none" stroke="#22c55e" strokeWidth="9" strokeLinecap="round" />
            <circle cx="48" cy="6" r="7.5" fill="#22c55e" stroke="#0f172a" strokeWidth="1.5" />
            <circle cx="50" cy="5" r="1.5" fill="#0f172a" />
            <text x="26" y="64" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">Dinosaur1</text>
          </g>

          {/* Dinosaur3 (Pterodactyl) */}
          <g transform="translate(160, 74)">
            <path d="M 6 24 L 26 4 L 50 24 L 28 19 Z" fill="#a855f7" stroke="#0f172a" strokeWidth="1.8" />
            <polygon points="6,24 -6,26 8,29" fill="#facc15" stroke="#0f172a" strokeWidth="1.3" />
            <circle cx="12" cy="21" r="1.6" fill="#0f172a" />
            <text x="24" y="42" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#0f172a">Dinosaur3</text>
          </g>

          {/* Active Speech Bubble */}
          {current.speaker === 'dino1' ? (
            <g>
              <rect x="16" y="20" width="136" height="32" rx="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
              <polygon points="68,52 74,64 82,52" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
              <text x="84" y="40" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">
                {current.text}
              </text>
            </g>
          ) : (
            <g>
              <rect x="92" y="20" width="132" height="32" rx="10" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
              <polygon points="168,52 174,64 182,52" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
              <text x="158" y="40" textAnchor="middle" fontSize="11.5" fontWeight="bold" fill="#0f172a">
                {current.text}
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* 5-step Timeline Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5">
        {DINO_SCRIPT.map((item, idx) => (
          <button
            key={item.time}
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIndex(idx);
            }}
            className={`min-h-8 rounded-lg px-2 py-1 text-xs font-bold tabular-nums cursor-pointer transition-colors ${
              idx === stepIndex
                ? 'bg-[#111633] text-white dark:bg-[#00e5ff] dark:text-[#04141c]'
                : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#d8e3ff]'
            }`}
          >
            {item.time}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #12 — LE GARDIEN D'ALERTE
// ============================================================================

function GuardianSimulator() {
  const [cat, setCat] = useState({ x: 46, y: 112 });
  const [dragging, setDragging] = useState(false);
  const [autoApproach, setAutoApproach] = useState(false);
  const [flap, setFlap] = useState(false);

  const izual = { x: 176, y: 102 };
  const svgDist = Math.hypot(izual.x - cat.x, izual.y - cat.y);
  const scratchDist = Math.round(svgDist * 2);
  const isAlert = scratchDist < 150;

  useEffect(() => {
    if (!isAlert) {
      setFlap(false);
      return;
    }
    const id = window.setInterval(() => setFlap((f) => !f), 160);
    return () => window.clearInterval(id);
  }, [isAlert]);

  useEffect(() => {
    if (!autoApproach) return;
    let t = 0;
    let rafId = 0;
    const tick = () => {
      t += 0.03;
      const x = 104 + Math.sin(t) * 64;
      setCat({ x, y: 112 });
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoApproach]);

  function updateCatFromPointer(e: ReactPointerEvent<SVGSVGElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 240;
    const y = ((e.clientY - rect.top) / rect.height) * 180;
    setAutoApproach(false);
    setCat({
      x: Math.max(20, Math.min(220, x)),
      y: Math.max(24, Math.min(156, y)),
    });
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold tabular-nums">
        <span className={isAlert ? 'text-rose-700 dark:text-rose-300' : 'text-[#394575] dark:text-[#9cb0e6]'}>
          distance = {scratchDist} pas · {isAlert ? 'ALORS : Alerte' : 'SINON : Izual16'}
        </span>
        <button
          type="button"
          onClick={() => setAutoApproach((v) => !v)}
          className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-lg border border-[#c3cef2] bg-white px-2.5 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] cursor-pointer"
        >
          {autoApproach ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{autoApproach ? 'Stop' : 'Approche'}</span>
        </button>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#7dd3fc] shadow-inner dark:border-[#34468f]">
        <svg
          viewBox="0 0 240 180"
          className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
          onPointerDown={(e) => {
            setDragging(true);
            updateCatFromPointer(e);
          }}
          onPointerMove={(e) => {
            if (dragging) updateCatFromPointer(e);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerLeave={() => setDragging(false)}
          role="img"
          aria-label="Simulateur du capteur de distance 150 pas avec Izual"
        >
          <rect width="240" height="122" fill="#7dd3fc" />
          <rect y="122" width="240" height="58" fill="#4ade80" />

          {/* 150-step proximity ring (75 SVG units) */}
          <circle
            cx={izual.x}
            cy={izual.y}
            r="75"
            fill={isAlert ? 'rgba(244, 63, 94, 0.22)' : 'rgba(2, 132, 199, 0.14)'}
            stroke={isAlert ? '#e11d48' : '#0284c7'}
            strokeWidth="2.2"
            strokeDasharray="6 4"
          />

          <line
            x1={cat.x}
            y1={cat.y}
            x2={izual.x}
            y2={izual.y}
            stroke={isAlert ? '#e11d48' : '#0f172a'}
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Izual Guardian */}
          <g transform={`translate(${izual.x}, ${izual.y})`}>
            <path
              d={flap ? 'M -6 -6 L -30 -28 L -18 2 Z' : 'M -6 -4 L -24 -16 L -16 8 Z'}
              fill="#c084fc"
              stroke="#1e1b4b"
              strokeWidth="1.8"
            />
            <path
              d={flap ? 'M 6 -6 L 30 -28 L 18 2 Z' : 'M 6 -4 L 24 -16 L 16 8 Z'}
              fill="#c084fc"
              stroke="#1e1b4b"
              strokeWidth="1.8"
            />
            <rect x="-9" y="-12" width="18" height="28" rx="6" fill="#4f46e5" stroke="#1e1b4b" strokeWidth="2" />
            <circle cx="0" cy="-20" r="8" fill="#fde68a" stroke="#1e1b4b" strokeWidth="1.8" />
            <line
              x1="-12"
              y1="-2"
              x2={isAlert ? (flap ? '-32' : '-26') : '-18'}
              y2={isAlert ? (flap ? '-24' : '-12') : '14'}
              stroke={isAlert ? '#f43f5e' : '#00e5ff'}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </g>

          {/* Draggable Sprite1 */}
          <g transform={`translate(${cat.x}, ${cat.y})`}>
            <circle r="13" fill="#fb923c" stroke="#0f172a" strokeWidth="2" />
            <polygon points="-10,-9 -5,-19 -1,-11" fill="#fb923c" stroke="#0f172a" strokeWidth="1.4" />
            <polygon points="1,-11 5,-19 10,-9" fill="#fb923c" stroke="#0f172a" strokeWidth="1.4" />
            <circle cx="-4" cy="-2" r="2" fill="#0f172a" />
            <circle cx="4" cy="-2" r="2" fill="#0f172a" />
          </g>
        </svg>
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #13 — LA COMÈTE MAGIQUE (Canvas)
// ============================================================================

interface CometClone {
  x: number;
  y: number;
  size: number;
  hue: number;
  step: number;
}

function CometSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [playing, setPlaying] = useState(true);
  const [cloneCount, setCloneCount] = useState(0);
  const playingRef = useRef(true);
  playingRef.current = playing;

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 120,
    y: 90,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 240;
    const height = 180;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const stars = Array.from({ length: 34 }, (_, i) => ({
      x: ((i * 53 + 17) % 232) + 4,
      y: ((i * 37 + 11) % 172) + 4,
      r: i % 3 === 0 ? 1.5 : 0.9,
    }));

    const ball = { x: 120, y: 90 };
    const clones: CometClone[] = [];
    let t = 0;
    let frame = 0;
    let rafId = 0;

    const render = () => {
      if (playingRef.current) {
        t += 0.035;
        frame += 1;

        const targetX = pointerRef.current.active
          ? pointerRef.current.x
          : 120 + Math.cos(t) * 76;
        const targetY = pointerRef.current.active
          ? pointerRef.current.y
          : 90 + Math.sin(t * 2) * 52;

        const dx = targetX - ball.x;
        const dy = targetY - ball.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 2) {
          const step = Math.min(3.4, dist);
          ball.x += (dx / dist) * step;
          ball.y += (dy / dist) * step;
        }

        if (frame % 2 === 0) {
          clones.push({ x: ball.x, y: ball.y, size: 100, hue: 280, step: 0 });
        }

        for (let i = clones.length - 1; i >= 0; i -= 1) {
          clones[i].size -= 3;
          clones[i].hue = (clones[i].hue + 7) % 360;
          clones[i].step += 1;
          if (clones[i].step >= 20) {
            clones.splice(i, 1);
          }
        }

        if (frame % 6 === 0) {
          setCloneCount(clones.length);
        }
      }

      ctx.fillStyle = '#06081a';
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const c of clones) {
        const radius = Math.max(2, (c.size / 100) * 14);
        ctx.fillStyle = `hsla(${c.hue}, 95%, 62%, ${(20 - c.step) / 22})`;
        ctx.beginPath();
        ctx.arc(c.x, c.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Main purple Ball
      const grad = ctx.createRadialGradient(ball.x - 4, ball.y - 4, 2, ball.x, ball.y, 14);
      grad.addColorStop(0, '#f5d0fe');
      grad.addColorStop(0.55, '#a855f7');
      grad.addColorStop(1, '#581c87');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(ball.x, ball.y, 14, 0, Math.PI * 2);
      ctx.fill();

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  function handlePointerMove(e: ReactPointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - rect.left) / rect.width) * 240,
      y: ((e.clientY - rect.top) / rect.height) * 180,
      active: true,
    };
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold tabular-nums text-[#394575] dark:text-[#9cb0e6]">
        <span>Clones actifs : {cloneCount} · Taille 100% → 40%</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c3cef2] bg-white px-2.5 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] cursor-pointer"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{playing ? 'Pause' : 'Lancer'}</span>
        </button>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#06081a] shadow-inner dark:border-[#34468f]">
        <canvas
          ref={canvasRef}
          onPointerMove={handlePointerMove}
          onPointerDown={handlePointerMove}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          className="h-full w-full touch-none cursor-crosshair"
          aria-label="Simulateur interactif de la Comète Magique"
        />
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #14 — L'ALERTE GALACTIQUE (Canvas)
// ============================================================================

interface GalacticShip {
  id: number;
  x: number;
  y: number;
  speed: number;
  size: number;
  color: string;
}

interface GalacticSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

function GalacticSimulator() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shipsRef = useRef<GalacticShip[]>([]);
  const sparksRef = useRef<GalacticSpark[]>([]);
  const nextIdRef = useRef(1);

  const [playing, setPlaying] = useState(true);
  const [destroyed, setDestroyed] = useState(0);
  const [activeCount, setActiveCount] = useState(0);
  const playingRef = useRef(true);
  playingRef.current = playing;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = 240;
    const height = 180;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const colors = ['#22d3ee', '#f472b6', '#facc15', '#4ade80', '#c084fc'];
    let lastSpawn = 0;
    let rafId = 0;

    const render = (now: number) => {
      if (playingRef.current) {
        if (now - lastSpawn > 900 && shipsRef.current.length < 7) {
          lastSpawn = now;
          const id = nextIdRef.current++;
          shipsRef.current.push({
            id,
            x: 24 + Math.random() * 192,
            y: -12,
            speed: 0.75 + Math.random() * 0.65,
            size: 10,
            color: colors[id % colors.length],
          });
        }

        for (let i = shipsRef.current.length - 1; i >= 0; i -= 1) {
          const s = shipsRef.current[i];
          s.y += s.speed;
          s.size = Math.min(18, s.size + 0.045);
          if (s.y > height + 20) {
            shipsRef.current.splice(i, 1);
          }
        }

        for (let i = sparksRef.current.length - 1; i >= 0; i -= 1) {
          const p = sparksRef.current[i];
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 1;
          if (p.life <= 0) {
            sparksRef.current.splice(i, 1);
          }
        }

        setActiveCount(shipsRef.current.length);
      }

      const bg = ctx.createRadialGradient(120, 80, 12, 120, 90, 150);
      bg.addColorStop(0, '#3b0764');
      bg.addColorStop(0.55, '#171547');
      bg.addColorStop(1, '#040612');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      for (const s of shipsRef.current) {
        ctx.save();
        ctx.translate(s.x, s.y);
        ctx.fillStyle = s.color;
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, -s.size);
        ctx.lineTo(s.size * 0.95, s.size * 0.85);
        ctx.lineTo(0, s.size * 0.35);
        ctx.lineTo(-s.size * 0.95, s.size * 0.85);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      for (const p of sparksRef.current) {
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.life / 20);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  function handlePointerDown(e: ReactPointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 240;
    const y = ((e.clientY - rect.top) / rect.height) * 180;

    for (let i = shipsRef.current.length - 1; i >= 0; i -= 1) {
      const s = shipsRef.current[i];
      if (Math.hypot(x - s.x, y - s.y) <= s.size + 10) {
        shipsRef.current.splice(i, 1);
        setDestroyed((d) => d + 1);
        for (let k = 0; k < 10; k += 1) {
          const ang = (Math.PI * 2 * k) / 10;
          sparksRef.current.push({
            x: s.x,
            y: s.y,
            vx: Math.cos(ang) * (1.2 + Math.random() * 1.4),
            vy: Math.sin(ang) * (1.2 + Math.random() * 1.4),
            life: 20,
            color: s.color,
          });
        }
        break;
      }
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold tabular-nums text-[#394575] dark:text-[#9cb0e6]">
        <span>Neutralisés : {destroyed} · Clones : {activeCount}</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#c3cef2] bg-white px-2.5 py-1 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] cursor-pointer"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
          <span>{playing ? 'Pause' : 'Reprendre'}</span>
        </button>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#040612] shadow-inner dark:border-[#34468f]">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          className="h-full w-full touch-none cursor-crosshair"
          aria-label="Simulateur interactif L'Alerte Galactique"
        />
      </div>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #15 — LE DÉCOLLAGE DE LA FUSÉE
// ============================================================================

function RocketSimulator() {
  const [thrusting, setThrusting] = useState(false);
  const [state, setState] = useState({ y: -161, vitesse: 0 });
  const thrustRef = useRef(false);
  thrustRef.current = thrusting;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setThrusting(true);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        setThrusting(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      setState((prev) => {
        let nextV = thrustRef.current
          ? Math.min(5, prev.vitesse + 0.2)
          : Math.max(-4, prev.vitesse - 0.2);

        let nextY = prev.y + nextV;
        if (nextY <= -161) {
          nextY = -161;
          if (!thrustRef.current) nextV = 0;
        } else if (nextY >= 145) {
          nextY = 145;
          if (nextV > 0) nextV = 0;
        }
        return {
          y: Number(nextY.toFixed(1)),
          vitesse: Number(nextV.toFixed(1)),
        };
      });
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const costumeLabel =
    state.y <= -160 && !thrusting
      ? 'rocketship-e (Sol)'
      : thrusting || state.vitesse > 0.2
      ? 'rocketship-e2 (Montée)'
      : 'Rocketship-a (Descente)';

  // Map scratchY [-161..145] -> SVG y [136..28]
  const svgY = 136 - ((state.y + 161) / 306) * 108;

  return (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="flex w-full items-center justify-between gap-2 text-xs font-bold tabular-nums text-[#394575] dark:text-[#9cb0e6]">
        <span>vitesse : {state.vitesse > 0 ? `+${state.vitesse}` : state.vitesse}</span>
        <span>{costumeLabel}</span>
      </div>

      <div
        onPointerDown={() => setThrusting(true)}
        onPointerUp={() => setThrusting(false)}
        onPointerLeave={() => setThrusting(false)}
        onPointerCancel={() => setThrusting(false)}
        className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#090e26] shadow-inner dark:border-[#34468f] touch-none select-none cursor-pointer"
      >
        <svg viewBox="0 0 240 180" className="h-full w-full" role="img" aria-label="Simulateur physique du décollage de la fusée">
          <rect width="240" height="150" fill="#090e26" />
          <circle cx="196" cy="34" r="14" fill="#fef08a" opacity="0.9" />
          {[
            [28, 24], [74, 42], [142, 22], [54, 86], [212, 82],
          ].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.4" fill="#ffffff" opacity="0.8" />
          ))}
          <rect y="150" width="240" height="30" fill="#334155" />
          <rect x="86" y="144" width="68" height="8" rx="2" fill="#64748b" />

          <g transform={`translate(120, ${svgY})`}>
            {(thrusting || state.vitesse > 0.2) && (
              <>
                <polygon points="-11,16 0,44 11,16" fill="#f97316" />
                <polygon points="-6,16 0,34 6,16" fill="#fde047" />
              </>
            )}
            {!thrusting && state.vitesse <= 0.2 && state.y > -160 && (
              <polygon points="-6,16 0,27 6,16" fill="#fb923c" />
            )}
            <path d="M 0 -24 Q 14 -6 12 16 L -12 16 Q -14 -6 0 -24 Z" fill="#f8fafc" stroke="#1e293b" strokeWidth="1.8" />
            <path d="M 0 -24 Q 8 -14 9 -6 L -9 -6 Q -8 -14 0 -24 Z" fill="#ef4444" />
            <polygon points="-12,4 -21,20 -12,16" fill="#ef4444" stroke="#1e293b" strokeWidth="1.4" />
            <polygon points="12,4 21,20 12,16" fill="#ef4444" stroke="#1e293b" strokeWidth="1.4" />
            <circle cx="0" cy="1" r="5.5" fill="#38bdf8" stroke="#1e293b" strokeWidth="1.6" />
          </g>
        </svg>
      </div>

      <button
        type="button"
        onPointerDown={() => setThrusting(true)}
        onPointerUp={() => setThrusting(false)}
        onPointerLeave={() => setThrusting(false)}
        onPointerCancel={() => setThrusting(false)}
        className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2 text-sm font-bold transition-colors select-none cursor-pointer ${
          thrusting
            ? 'bg-orange-600 text-white shadow-[0_0_18px_rgba(249,115,22,0.55)]'
            : 'border border-orange-500/60 bg-orange-50 text-orange-900 hover:bg-orange-100 dark:bg-orange-500/20 dark:text-orange-200 dark:hover:bg-orange-500/30'
        }`}
      >
        <Rocket className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{thrusting ? 'Moteurs à plein régime !' : 'Maintenir (ou Flèche Haut)'}</span>
      </button>
    </div>
  );
}

// ============================================================================
// INTERACTIVE SIMULATOR #16 — LE QUIZ SOUS-MARIN
// ============================================================================

function createRandomPair() {
  return {
    j: Math.floor(Math.random() * 10) + 1,
    f: Math.floor(Math.random() * 10) + 1,
  };
}

function QuizSimulator() {
  const [pair, setPair] = useState(createRandomPair);
  const [questionNum, setQuestionNum] = useState(1);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [finished, setFinished] = useState(false);

  function handleReset() {
    setPair(createRandomPair());
    setQuestionNum(1);
    setScore(0);
    setAnswer('');
    setFeedback(null);
    setFinished(false);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (finished || answer.trim() === '') return;

    const numeric = Number.parseInt(answer.trim(), 10);
    const expected = pair.j * pair.f;
    const isCorrect = numeric === expected;

    if (isCorrect) {
      setScore((s) => s + 1);
      setFeedback('Bravo ! (+1)');
    } else {
      setFeedback(`Non, ${pair.j} × ${pair.f} = ${expected}`);
    }
    setAnswer('');

    if (questionNum >= 10) {
      setFinished(true);
    } else {
      setQuestionNum((q) => q + 1);
      setPair(createRandomPair());
    }
  }

  return (
    <div className="flex w-full flex-col items-center gap-3">
      {/* Live Scratch variables strip */}
      <div className="flex w-full flex-wrap items-center justify-between gap-2 text-xs font-bold tabular-nums text-[#394575] dark:text-[#9cb0e6]">
        <span>J = {pair.j} · F = {pair.f} · score = {score}</span>
        <span>Question {questionNum} / 10</span>
      </div>

      <div className="w-full max-w-[320px] aspect-[4/3] overflow-hidden rounded-xl border-2 border-[#c3cef2] bg-[#0284c7] shadow-inner dark:border-[#34468f]">
        <svg viewBox="0 0 240 180" className="h-full w-full" role="img" aria-label="Simulateur du Quiz Sous-Marin de multiplications">
          <rect width="240" height="180" fill="#0369a1" />
          <path d="M 0 152 Q 60 138 120 152 T 240 148 L 240 180 L 0 180 Z" fill="#f59e0b" opacity="0.7" />
          <circle cx="32" cy="40" r="5" fill="#bae6fd" opacity="0.5" />
          <circle cx="48" cy="64" r="3" fill="#bae6fd" opacity="0.6" />
          <circle cx="204" cy="46" r="4" fill="#bae6fd" opacity="0.5" />

          {/* Diver Sprite1 */}
          <g transform="translate(36, 108)">
            <ellipse cx="18" cy="12" rx="18" ry="11" fill="#fb923c" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="34" cy="8" r="10" fill="#fde68a" stroke="#0f172a" strokeWidth="1.8" />
            <rect x="33" y="4" width="10" height="7" rx="3" fill="#38bdf8" stroke="#0f172a" strokeWidth="1.4" />
          </g>

          {/* Speech Bubble */}
          <rect x="52" y="24" width="170" height="54" rx="12" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          <polygon points="82,78 76,92 94,78" fill="#ffffff" stroke="#0f172a" strokeWidth="1.5" />
          <text x="137" y="46" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#0f172a">
            {finished ? `Score final : ${score} / 10` : `Combien font ${pair.j} × ${pair.f} ?`}
          </text>
          {feedback && (
            <text
              x="137"
              y="66"
              textAnchor="middle"
              fontSize="11"
              fontWeight="bold"
              fill={feedback.startsWith('Bravo') ? '#15803d' : '#be123c'}
            >
              {feedback}
            </text>
          )}
        </svg>
      </div>

      {finished ? (
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-bold text-white hover:bg-emerald-700 cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          <span>Nouvelle série de 10</span>
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="flex w-full max-w-[320px] items-center gap-2">
          <input
            type="number"
            inputMode="numeric"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Ta réponse..."
            aria-label={`Réponse pour ${pair.j} fois ${pair.f}`}
            className="min-h-10 w-full rounded-lg border border-[#c3cef2] bg-white px-3 py-1.5 text-sm font-bold text-[#111633] tabular-nums focus-visible:outline-2 focus-visible:outline-cyan-400 dark:border-[#2e3f85] dark:bg-[#111942] dark:text-white"
          />
          <button
            type="submit"
            className="min-h-10 shrink-0 rounded-lg bg-[#007a99] px-4 py-1.5 text-sm font-bold text-white hover:bg-[#00617a] dark:bg-[#00e5ff] dark:text-[#04141c] cursor-pointer"
          >
            Valider
          </button>
        </form>
      )}
    </div>
  );
}

// ============================================================================
// DISPATCHER EXPORT FOR DETAIL VIEW (#8 TO #16)
// ============================================================================

export function ScratchInteractiveSimulator({ shape }: { shape: DefiShapeId }) {
  switch (shape) {
    case 'arrows':
      return <ArrowsSimulator />;
    case 'chase':
      return <ChaseSimulator />;
    case 'parrot':
      return <ParrotSimulator />;
    case 'dinos':
      return <DinosSimulator />;
    case 'guardian':
      return <GuardianSimulator />;
    case 'comet':
      return <CometSimulator />;
    case 'galactic':
      return <GalacticSimulator />;
    case 'rocket':
      return <RocketSimulator />;
    case 'quiz':
      return <QuizSimulator />;
    default:
      return null;
  }
}
