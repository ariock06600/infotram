import { motion } from 'motion/react';
import type { FractionShape } from '../../utils/fractionGames';

interface FractionNotationProps {
  num: number | string;
  den: number | string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  highlightNum?: boolean;
  className?: string;
}

export function FractionNotation({
  num,
  den,
  size = 'md',
  highlightNum = false,
  className = '',
}: FractionNotationProps) {
  const sizeMap = {
    sm: { text: 'text-lg leading-none', bar: 'h-0.5 my-1 min-w-6' },
    md: { text: 'text-2xl leading-none', bar: 'h-0.5 my-1 min-w-8' },
    lg: { text: 'text-3xl sm:text-4xl leading-none', bar: 'h-[3px] my-1.5 min-w-11' },
    xl: { text: 'text-4xl sm:text-5xl leading-none', bar: 'h-[3px] my-2 min-w-14' },
  }[size];

  return (
    <span
      className={`inline-flex flex-col items-center justify-center font-bold tabular-nums align-middle ${className}`}
      aria-label={`${num} sur ${den}`}
    >
      <span
        className={`${sizeMap.text} ${
          highlightNum
            ? 'rounded-lg border-2 border-dashed border-cyan-500 px-2 py-0.5 text-cyan-700 dark:border-cyan-400 dark:text-cyan-300 animate-pulse'
            : ''
        }`}
      >
        {num}
      </span>
      <span className={`w-full rounded-full bg-current ${sizeMap.bar}`} aria-hidden="true" />
      <span className={sizeMap.text}>{den}</span>
    </span>
  );
}

interface FractionVisualProps {
  shape: FractionShape;
  num: number;
  den: number;
  size?: number;
  interactive?: boolean;
  selectedIndices?: number[];
  onTogglePart?: (index: number) => void;
  ariaLabel?: string;
}

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function createSlicePath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number
): string {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArc = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${cx} ${cy} L ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)} Z`;
}

function PizzaSvg({
  den,
  activeSet,
  size,
  interactive,
  onTogglePart,
}: {
  den: number;
  activeSet: Set<number>;
  size: number;
  interactive: boolean;
  onTogglePart?: (index: number) => void;
}) {
  const cx = 100;
  const cy = 100;
  const crustR = 86;
  const innerR = 74;
  const step = 360 / den;

  return (
    <svg
      width={size}
      height={size}
      viewBox="-10 -10 220 220"
      className="select-none overflow-visible drop-shadow-[0_6px_14px_rgba(245,158,11,0.22)]"
    >
      {/* Outer empty plate ring */}
      <circle
        cx={cx}
        cy={cy}
        r={92}
        className="fill-[#e9eeff] stroke-[#b7c5f0] dark:fill-[#111940] dark:stroke-[#2b3c82]"
        strokeWidth="3"
      />

      {Array.from({ length: den }, (_, idx) => {
        const start = idx * step;
        const end = (idx + 1) * step;
        const mid = start + step / 2;
        const active = activeSet.has(idx);
        const pepPos = polarToCartesian(cx, cy, innerR * 0.56, mid);
        const pepPos2 = polarToCartesian(cx, cy, innerR * 0.34, mid + step * 0.14);
        const basilPos = polarToCartesian(cx, cy, innerR * 0.62, mid - step * 0.16);

        // Radial pull-out vector for active slices so they feel juicy & appetizing!
        const radMid = ((mid - 90) * Math.PI) / 180;
        const popDist = active && den > 1 ? (interactive ? 7 : 3.5) : 0;
        const tx = Math.cos(radMid) * popDist;
        const ty = Math.sin(radMid) * popDist;

        const sliceOuterPath =
          den === 1 ? '' : createSlicePath(cx, cy, crustR, start, end);
        const sliceInnerPath =
          den === 1 ? '' : createSlicePath(cx, cy, innerR, start, end);

        return (
          <motion.g
            key={idx}
            initial={false}
            animate={{ x: tx, y: ty }}
            whileHover={interactive ? { scale: 1.03 } : undefined}
            whileTap={interactive ? { scale: 0.96 } : undefined}
            transition={{ type: 'spring', stiffness: 420, damping: 22 }}
            onClick={interactive && onTogglePart ? () => onTogglePart(idx) : undefined}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={
              interactive
                ? `Part de pizza ${idx + 1} sur ${den}${active ? ' (sélectionnée)' : ''}`
                : undefined
            }
            aria-pressed={interactive ? active : undefined}
            onKeyDown={
              interactive && onTogglePart
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onTogglePart(idx);
                    }
                  }
                : undefined
            }
            className={
              interactive ? 'cursor-pointer focus:outline-none' : undefined
            }
          >
            {den === 1 ? (
              <>
                <circle
                  cx={cx}
                  cy={cy}
                  r={crustR}
                  fill={active ? '#f59e0b' : undefined}
                  className={!active ? 'fill-[#dfe6fc] dark:fill-[#172152]' : ''}
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={innerR}
                  fill={active ? '#fbbf24' : undefined}
                  className={!active ? 'fill-[#eef2ff] dark:fill-[#141d48]' : ''}
                />
              </>
            ) : (
              <>
                <path
                  d={sliceOuterPath}
                  fill={active ? '#ea8c1b' : undefined}
                  className={
                    !active
                      ? 'fill-[#dce4fc] stroke-[#9fb1e6] dark:fill-[#16204d] dark:stroke-[#30428a]'
                      : 'stroke-[#7c2d12] dark:stroke-[#090d24]'
                  }
                  strokeWidth="2.4"
                />
                <path
                  d={sliceInnerPath}
                  fill={active ? '#facc15' : undefined}
                  className={
                    !active
                      ? 'fill-[#eef2ff] stroke-[#b7c5f0] dark:fill-[#10183d] dark:stroke-[#2b3c82]'
                      : 'stroke-[#d97706]'
                  }
                  strokeWidth="1.2"
                />
              </>
            )}

            {/* Toppings on active slices */}
            {active && (
              <>
                <circle cx={pepPos.x} cy={pepPos.y} r={den >= 10 ? 5.5 : 8} fill="#ef4444" />
                {den <= 8 && (
                  <>
                    <circle cx={pepPos2.x} cy={pepPos2.y} r={5} fill="#dc2626" />
                    <ellipse
                      cx={basilPos.x}
                      cy={basilPos.y}
                      rx="4.2"
                      ry="2.2"
                      transform={`rotate(${mid} ${basilPos.x} ${basilPos.y})`}
                      fill="#16a34a"
                    />
                  </>
                )}
              </>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}

function ChocolateSvg({
  den,
  activeSet,
  size,
  interactive,
  onTogglePart,
}: {
  den: number;
  activeSet: Set<number>;
  size: number;
  interactive: boolean;
  onTogglePart?: (index: number) => void;
}) {
  const rows = den >= 6 && den % 2 === 0 ? 2 : 1;
  const cols = den / rows;
  const barWidth = 240;
  const barHeight = rows === 2 ? 116 : 74;
  const pad = 10;
  const cellW = (barWidth - pad * 2) / cols;
  const cellH = (barHeight - pad * 2) / rows;

  return (
    <svg
      width={Math.round(size * 1.25)}
      height={Math.round((size * 1.25 * barHeight) / barWidth)}
      viewBox={`0 0 ${barWidth} ${barHeight}`}
      className="select-none drop-shadow-[0_6px_14px_rgba(124,63,29,0.28)]"
    >
      {/* Wrapper / Tray */}
      <rect
        x="2"
        y="2"
        width={barWidth - 4}
        height={barHeight - 4}
        rx="12"
        className="fill-[#e6ecff] stroke-[#b0bfed] dark:fill-[#111940] dark:stroke-[#2f418a]"
        strokeWidth="3"
      />

      {Array.from({ length: den }, (_, idx) => {
        const row = Math.floor(idx / cols);
        const col = idx % cols;
        const x = pad + col * cellW;
        const y = pad + row * cellH;
        const active = activeSet.has(idx);

        return (
          <motion.g
            key={idx}
            initial={false}
            animate={{
              scale: active ? 1 : 0.96,
              y: active && interactive ? -2 : 0,
            }}
            whileHover={interactive ? { scale: 1.04 } : undefined}
            whileTap={interactive ? { scale: 0.92 } : undefined}
            transition={{ type: 'spring', stiffness: 450, damping: 22 }}
            style={{ transformOrigin: `${x + cellW / 2}px ${y + cellH / 2}px` }}
            onClick={interactive && onTogglePart ? () => onTogglePart(idx) : undefined}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            aria-label={
              interactive
                ? `Carré de chocolat ${idx + 1} sur ${den}${active ? ' (sélectionné)' : ''}`
                : undefined
            }
            aria-pressed={interactive ? active : undefined}
            onKeyDown={
              interactive && onTogglePart
                ? (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onTogglePart(idx);
                    }
                  }
                : undefined
            }
            className={interactive ? 'cursor-pointer focus:outline-none' : undefined}
          >
            <rect
              x={x + 2}
              y={y + 2}
              width={cellW - 4}
              height={cellH - 4}
              rx="6"
              fill={active ? '#7c3f1d' : undefined}
              className={
                !active
                  ? 'fill-[#f4f7ff] stroke-[#9fb1e6] dark:fill-[#16204f] dark:stroke-[#334796]'
                  : 'stroke-[#451a03] dark:stroke-[#f59e0b]'
              }
              strokeWidth="2"
            />
            {active && (
              <>
                <rect
                  x={x + 6}
                  y={y + 6}
                  width={Math.max(4, cellW - 12)}
                  height={Math.max(4, cellH - 12)}
                  rx="3"
                  fill="#9a5128"
                  stroke="#b86b3a"
                  strokeWidth="1.2"
                />
                {/* Tiny specular highlight */}
                <line
                  x1={x + 9}
                  y1={y + 9}
                  x2={x + Math.max(12, cellW - 14)}
                  y2={y + 9}
                  stroke="#f59e0b"
                  strokeOpacity="0.45"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </>
            )}
          </motion.g>
        );
      })}
    </svg>
  );
}

function PotionFlaskSvg({
  num,
  den,
  size,
}: {
  num: number;
  den: number;
  size: number;
}) {
  const ratio = Math.max(0, Math.min(1, num / den));
  const tubeTop = 26;
  const tubeHeight = 148;
  const fillHeight = Math.round(tubeHeight * ratio);
  const fillY = tubeTop + (tubeHeight - fillHeight);

  return (
    <svg
      width={Math.round(size * 0.72)}
      height={size}
      viewBox="0 0 130 190"
      className="select-none drop-shadow-[0_0_16px_rgba(16,185,129,0.32)]"
    >
      <defs>
        <linearGradient id="potionNeon" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="60%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <clipPath id="flaskClip">
          <rect x="28" y={tubeTop} width="74" height={tubeHeight} rx="14" />
        </clipPath>
      </defs>

      {/* Top rim */}
      <rect
        x="22"
        y="14"
        width="86"
        height="12"
        rx="6"
        className="fill-[#cbd5f7] stroke-[#8094d6] dark:fill-[#1f2c66] dark:stroke-[#4ef2ff]"
        strokeWidth="2"
      />

      {/* Glass body */}
      <rect
        x="28"
        y={tubeTop}
        width="74"
        height={tubeHeight}
        rx="14"
        className="fill-[#eef3ff] stroke-[#8094d6] dark:fill-[#0e163b] dark:stroke-[#38bdf8]"
        strokeWidth="3"
      />

      {/* Smoothly Animated Glowing Liquid + Rising Bubbles */}
      <g clipPath="url(#flaskClip)">
        <motion.rect
          x="28"
          width="74"
          initial={false}
          animate={{ y: fillY, height: fillHeight + 4 }}
          transition={{ type: 'spring', stiffness: 130, damping: 18 }}
          fill="url(#potionNeon)"
        />
        {/* Glowing meniscus top highlight */}
        {fillHeight > 4 && (
          <motion.rect
            x="28"
            width="74"
            height="4"
            initial={false}
            animate={{ y: fillY }}
            transition={{ type: 'spring', stiffness: 130, damping: 18 }}
            fill="#a7f3d0"
            opacity="0.75"
          />
        )}
        {/* Continuously rising magic bubbles */}
        {fillHeight > 16 && (
          <>
            <circle
              cx="46"
              cy={tubeTop + tubeHeight - 10}
              r="4.2"
              fill="#d1fae5"
              className="animate-bubble-1"
            />
            <circle
              cx="68"
              cy={tubeTop + tubeHeight - 14}
              r="3.2"
              fill="#cffafe"
              className="animate-bubble-2"
            />
            <circle
              cx="84"
              cy={tubeTop + tubeHeight - 8}
              r="3.6"
              fill="#fef08a"
              className="animate-bubble-3"
            />
          </>
        )}
      </g>

      {/* Glass shine streak */}
      <line
        x1="92"
        y1="38"
        x2="92"
        y2="156"
        stroke="#ffffff"
        strokeOpacity="0.28"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Graduation marks */}
      {Array.from({ length: den + 1 }, (_, i) => {
        const y = tubeTop + tubeHeight - (tubeHeight * i) / den;
        const isMajor = i === 0 || i === den || i * 2 === den;
        return (
          <line
            key={i}
            x1="28"
            y1={y}
            x2={isMajor ? 58 : 46}
            y2={y}
            className="stroke-[#253166] dark:stroke-[#d9ecff]"
            strokeWidth={isMajor ? '2.2' : '1.3'}
            opacity={isMajor ? '0.9' : '0.65'}
          />
        );
      })}
    </svg>
  );
}

export function FractionVisual({
  shape,
  num,
  den,
  size = 175,
  interactive = false,
  selectedIndices,
  onTogglePart,
  ariaLabel,
}: FractionVisualProps) {
  // Handle fractions > 1 (e.g. 5/4) by rendering a whole unit + remainder unit
  if (!interactive && num > den && shape !== 'fiole') {
    const remainder = num - den;
    const fullSet = new Set(Array.from({ length: den }, (_, i) => i));
    const remSet = new Set(Array.from({ length: remainder }, (_, i) => i));
    const subSize = Math.round(size * 0.72);

    return (
      <div
        className="inline-flex flex-wrap items-center justify-center gap-2 animate-float-gentle"
        role="img"
        aria-label={ariaLabel ?? `Illustration de ${num}/${den}`}
      >
        {shape === 'pizza' ? (
          <>
            <PizzaSvg den={den} activeSet={fullSet} size={subSize} interactive={false} />
            <PizzaSvg den={den} activeSet={remSet} size={subSize} interactive={false} />
          </>
        ) : (
          <>
            <ChocolateSvg den={den} activeSet={fullSet} size={subSize} interactive={false} />
            <ChocolateSvg den={den} activeSet={remSet} size={subSize} interactive={false} />
          </>
        )}
      </div>
    );
  }

  const activeSet =
    interactive && selectedIndices
      ? new Set(selectedIndices)
      : new Set(Array.from({ length: Math.min(num, den) }, (_, i) => i));

  return (
    <div
      className={`inline-flex items-center justify-center ${
        interactive ? '' : 'animate-float-gentle'
      }`}
      role={interactive ? undefined : 'img'}
      aria-label={interactive ? undefined : ariaLabel ?? `Illustration de ${num}/${den}`}
    >
      {shape === 'pizza' && (
        <PizzaSvg
          den={den}
          activeSet={activeSet}
          size={size}
          interactive={interactive}
          onTogglePart={onTogglePart}
        />
      )}
      {shape === 'chocolat' && (
        <ChocolateSvg
          den={den}
          activeSet={activeSet}
          size={size}
          interactive={interactive}
          onTogglePart={onTogglePart}
        />
      )}
      {shape === 'fiole' && <PotionFlaskSvg num={num} den={den} size={size} />}
    </div>
  );
}
