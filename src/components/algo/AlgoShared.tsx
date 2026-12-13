import { motion } from 'motion/react';
import { Check, ChevronLeft, ChevronRight, Gem, ShieldAlert, Star } from 'lucide-react';
import {
  posKey,
  type AlgoExerciseId,
  type GridPos,
  type MotifColor,
  type MotifShape,
  type RobotDir,
} from '../../utils/algoGames';
import type { CouleurNiveau } from '../../config/emploiDuTemps';
import { NEON_PALETTE } from '../../utils/neonPalette';

const ALGO_PROGRESS_KEY = 'infotram-algo-progress';

export type AlgoProgressMap = Record<string, number[]>;

export function loadAlgoProgress(): AlgoProgressMap {
  try {
    const raw = localStorage.getItem(ALGO_PROGRESS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as AlgoProgressMap) : {};
  } catch {
    return {};
  }
}

export function markAlgoLevelDone(
  exerciseId: AlgoExerciseId,
  level: number
): AlgoProgressMap {
  const current = loadAlgoProgress();
  const prev = current[exerciseId] ?? [];
  if (!prev.includes(level)) {
    current[exerciseId] = [...prev, level].sort((a, b) => a - b);
    try {
      localStorage.setItem(ALGO_PROGRESS_KEY, JSON.stringify(current));
    } catch {
      // Ignore storage errors
    }
  }
  return current;
}

interface AlgoLevelSelectorProps {
  levels: { level: number; titre: string; grade: string }[];
  activeLevel: number;
  completedLevels: number[];
  couleur: CouleurNiveau;
  onSelect: (level: number) => void;
}

export function AlgoLevelSelector({
  levels,
  activeLevel,
  completedLevels,
  couleur,
  onSelect,
}: AlgoLevelSelectorProps) {
  const palette = NEON_PALETTE[couleur];
  const current = levels.find((l) => l.level === activeLevel) ?? levels[0];
  const total = levels.length;
  const doneCount = levels.filter((l) => completedLevels.includes(l.level)).length;

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-bold">
        <div className="flex items-center gap-2 text-[#232e5c] dark:text-[#d5e0ff]">
          <span className="tabular-nums">
            Niveau {activeLevel} / {total}
          </span>
          {current && (
            <span className="text-[#4a578a] dark:text-[#96a9e3]">
              · {current.grade}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#4a578a] dark:text-[#96a9e3] tabular-nums">
            {doneCount} / {total} réussis
          </span>
          <div className="inline-flex items-center gap-1">
            <button
              type="button"
              disabled={activeLevel <= 1}
              aria-label="Niveau précédent"
              onClick={() => onSelect(Math.max(1, activeLevel - 1))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#c8d2f2] bg-white text-[#232e5c] hover:bg-[#edf2ff] disabled:opacity-40 dark:border-[#2a3978] dark:bg-[#0d1436] dark:text-[#d5e0ff] dark:hover:bg-[#162052] cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={activeLevel >= total}
              aria-label="Niveau suivant"
              onClick={() => onSelect(Math.min(total, activeLevel + 1))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#c8d2f2] bg-white text-[#232e5c] hover:bg-[#edf2ff] disabled:opacity-40 dark:border-[#2a3978] dark:bg-[#0d1436] dark:text-[#d5e0ff] dark:hover:bg-[#162052] cursor-pointer disabled:cursor-default"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="Choisir le niveau de difficulté"
        className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-15 gap-1.5"
      >
        {levels.map((lvl) => {
          const isActive = lvl.level === activeLevel;
          const isDone = completedLevels.includes(lvl.level);
          return (
            <button
              key={lvl.level}
              type="button"
              aria-pressed={isActive}
              aria-label={`Niveau ${lvl.level} · ${lvl.grade} — ${lvl.titre}`}
              title={`Niveau ${lvl.level} · ${lvl.grade} — ${lvl.titre}`}
              onClick={() => onSelect(lvl.level)}
              className={`relative inline-flex h-10 items-center justify-center gap-0.5 rounded-xl border-2 px-1 text-sm font-bold tabular-nums transition-all cursor-pointer ${
                isActive
                  ? `${palette.solidAction} border-transparent shadow-sm scale-[1.04]`
                  : isDone
                  ? 'border-emerald-500/65 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-400/55 dark:bg-emerald-950/45 dark:text-emerald-200'
                  : 'border-[#c8d2f2] bg-white text-[#232e5c] hover:bg-[#edf2ff] dark:border-[#2a3978] dark:bg-[#0d1436] dark:text-[#d5e0ff] dark:hover:bg-[#162052]'
              }`}
            >
              <span>{lvl.level}</span>
              {isDone && (
                <Check
                  className="h-3 w-3 shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface RobotGridViewProps {
  rows: number;
  cols: number;
  robotPos: GridPos;
  robotDir?: RobotDir; // If omitted, renders non-directional bot (e.g. Cerveau de l'ordi)
  goal: GridPos;
  walls: GridPos[];
  gems?: GridPos[];
  collectedGems?: string[];
  coloredTiles?: { pos: GridPos; color: 'yellow' | 'cyan'; label: string }[];
  crashed?: boolean;
  celebrating?: boolean;
}

const DIR_ROTATION: Record<RobotDir, number> = {
  N: -90,
  E: 0,
  S: 90,
  W: 180,
};

export function RobotGridView({
  rows,
  cols,
  robotPos,
  robotDir,
  goal,
  walls,
  gems = [],
  collectedGems = [],
  coloredTiles = [],
  crashed = false,
  celebrating = false,
}: RobotGridViewProps) {
  const wallSet = new Set(walls.map(posKey));
  const gemSet = new Set(gems.map(posKey));
  const collectedSet = new Set(collectedGems);
  const colorMap = new Map(coloredTiles.map((t) => [posKey(t.pos), t]));

  return (
    <div
      className={`mx-auto w-full max-w-[430px] rounded-2xl border-2 p-3 sm:p-4 transition-colors ${
        crashed
          ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30 animate-shake-wrong'
          : celebrating
          ? 'border-emerald-500 bg-emerald-50/60 dark:bg-emerald-950/30'
          : 'border-[#c5d0f2] bg-[#f4f7ff] dark:border-[#243475] dark:bg-[#060b21]'
      }`}
    >
      <div
        className="grid gap-1.5 sm:gap-2"
        style={{
          gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((__, c) => {
            const key = `${r},${c}`;
            const isWall = wallSet.has(key);
            const isGoal = goal.row === r && goal.col === c;
            const isRobot = robotPos.row === r && robotPos.col === c;
            const hasGem = gemSet.has(key) && !collectedSet.has(key);
            const tileTint = colorMap.get(key);

            let tileClasses =
              'border-[#d5def7] bg-white dark:border-[#1c295c] dark:bg-[#0d1538]';
            if (isWall) {
              tileClasses =
                'border-rose-400 bg-rose-100 dark:border-rose-500/70 dark:bg-rose-950/60';
            } else if (tileTint?.color === 'yellow') {
              tileClasses =
                'border-amber-400 bg-amber-100 dark:border-amber-400/80 dark:bg-amber-900/45';
            } else if (tileTint?.color === 'cyan') {
              tileClasses =
                'border-cyan-400 bg-cyan-100 dark:border-cyan-400/80 dark:bg-cyan-900/45';
            } else if (isGoal) {
              tileClasses =
                'border-amber-400 bg-amber-50 dark:border-amber-400/75 dark:bg-amber-950/40';
            }

            return (
              <div
                key={key}
                className={`relative aspect-square rounded-xl border-2 flex items-center justify-center overflow-hidden ${tileClasses}`}
              >
                {isWall && (
                  <ShieldAlert
                    className="h-5 w-5 sm:h-6 sm:w-6 text-rose-600 dark:text-rose-400 opacity-85"
                    aria-label="Mur laser"
                  />
                )}

                {tileTint && !isRobot && !isGoal && (
                  <span className="font-display text-[10px] font-bold uppercase tracking-wider text-[#2c3663] dark:text-white/90">
                    {tileTint.label}
                  </span>
                )}

                {hasGem && !isRobot && (
                  <motion.div
                    animate={{ y: [0, -3, 0], scale: [1, 1.08, 1] }}
                    transition={{ repeat: Infinity, duration: 1.8 }}
                  >
                    <Gem
                      className="h-6 w-6 sm:h-7 sm:w-7 text-cyan-600 dark:text-[#2ef0ff]"
                      aria-label="Cristal à ramasser"
                    />
                  </motion.div>
                )}

                {isGoal && !isRobot && (
                  <motion.div
                    animate={{ rotate: [0, 8, -8, 0], scale: [1, 1.1, 1] }}
                    transition={{ repeat: Infinity, duration: 2.2 }}
                  >
                    <Star
                      className="h-7 w-7 sm:h-8 sm:w-8 fill-amber-400 text-amber-500 dark:fill-amber-300 dark:text-amber-300"
                      aria-label="Étoile d'arrivée"
                    />
                  </motion.div>
                )}

                {isRobot && (
                  <motion.div
                    layout
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                    className="relative z-10 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl border-2 border-[#087f4f] bg-[#087f4f] text-white shadow-md dark:border-[#00e676] dark:bg-[#00c967] dark:text-[#031c11]"
                    aria-label="Robot"
                  >
                    {robotDir ? (
                      <motion.svg
                        viewBox="0 0 32 32"
                        className="h-7 w-7"
                        animate={{ rotate: DIR_ROTATION[robotDir] }}
                        transition={{ duration: 0.22 }}
                      >
                        <rect
                          x="5"
                          y="6"
                          width="16"
                          height="20"
                          rx="4"
                          fill="currentColor"
                          opacity="0.25"
                        />
                        <path
                          d="M8 9 L25 16 L8 23 L12 16 Z"
                          fill="currentColor"
                        />
                      </motion.svg>
                    ) : (
                      <svg viewBox="0 0 32 32" className="h-7 w-7">
                        <rect
                          x="6"
                          y="8"
                          width="20"
                          height="16"
                          rx="4"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                        />
                        <circle cx="12.5" cy="15.5" r="2.2" fill="currentColor" />
                        <circle cx="19.5" cy="15.5" r="2.2" fill="currentColor" />
                        <line
                          x1="16"
                          y1="8"
                          x2="16"
                          y2="4"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    )}
                  </motion.div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

interface NeonShapeBadgeProps {
  shape: MotifShape;
  color: MotifColor;
  number?: number;
  size?: 'sm' | 'md' | 'lg';
}

const SHAPE_FILL: Record<MotifColor, string> = {
  cyan: '#06b6d4',
  magenta: '#ec4899',
  green: '#10b981',
  orange: '#f97316',
};

export function NeonShapeBadge({
  shape,
  color,
  number,
  size = 'md',
}: NeonShapeBadgeProps) {
  const fill = SHAPE_FILL[color];
  const dim =
    size === 'sm' ? 'h-11 w-11' : size === 'lg' ? 'h-20 w-20' : 'h-14 w-14';

  return (
    <div className={`relative inline-flex items-center justify-center ${dim}`}>
      <svg viewBox="0 0 64 64" className="h-full w-full drop-shadow-sm">
        {shape === 'circle' && (
          <circle
            cx="32"
            cy="32"
            r="24"
            fill={fill}
            fillOpacity="0.22"
            stroke={fill}
            strokeWidth="4"
          />
        )}
        {shape === 'square' && (
          <rect
            x="10"
            y="10"
            width="44"
            height="44"
            rx="8"
            fill={fill}
            fillOpacity="0.22"
            stroke={fill}
            strokeWidth="4"
          />
        )}
        {shape === 'triangle' && (
          <polygon
            points="32,8 56,52 8,52"
            fill={fill}
            fillOpacity="0.22"
            stroke={fill}
            strokeWidth="4"
            strokeLinejoin="round"
          />
        )}
        {shape === 'star' && (
          <polygon
            points="32,6 39,23 57,24 43,36 47,54 32,44 17,54 21,36 7,24 25,23"
            fill={fill}
            fillOpacity="0.24"
            stroke={fill}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
        )}
      </svg>
      {number !== undefined && (
        <span
          className={`absolute font-display font-bold text-[#111633] dark:text-white ${
            size === 'lg' ? 'text-2xl' : 'text-lg'
          } ${shape === 'triangle' ? 'pt-3' : ''}`}
        >
          {number}
        </span>
      )}
    </div>
  );
}
