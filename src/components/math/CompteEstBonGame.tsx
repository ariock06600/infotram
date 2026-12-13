import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Clock,
  Eye,
  Flame,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trophy,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  COMPTE_DIFFICULTIES,
  COMPTE_DIFFICULTY_ORDER,
  type CompteDifficultyId,
  type CompteOperator,
  type CompteRound,
  type CompteTile,
  applyCompteOperation,
  formatOperatorSymbol,
  generateCompteRound,
  getClosestDistance,
  solveCompteEstBon,
} from '../../utils/compteEstBon';
import { NEON_PALETTE } from '../../utils/neonPalette';
import {
  isSoundEnabled,
  playErrorBuzz,
  playSlicePop,
  playSuccessChime,
  playUnlockFanfare,
  setSoundEnabled,
} from '../../utils/retroSound';
import { CelebrationBurst } from './CelebrationBurst';

interface CompteEstBonGameProps {
  onNavigate: (hash: string) => void;
}

interface Snapshot {
  tiles: CompteTile[];
  logs: string[];
}

interface StoredStats {
  wins: number;
  streak: number;
  bestStreak: number;
}

const STATS_KEY = 'infotram-compte-est-bon-stats';

const ANIMAL_EMOJIS: Record<CompteDifficultyId, string> = {
  chaton: '🐱',
  renard: '🦊',
  loup: '🐺',
  lion: '🦁',
  trex: '🦖',
};

function loadStats(): StoredStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<StoredStats>;
      return {
        wins: parsed.wins ?? 0,
        streak: parsed.streak ?? 0,
        bestStreak: parsed.bestStreak ?? 0,
      };
    }
  } catch {
    // Ignore storage errors
  }
  return { wins: 0, streak: 0, bestStreak: 0 };
}

export function CompteEstBonGame({ onNavigate }: CompteEstBonGameProps) {
  const [difficulty, setDifficulty] = useState<CompteDifficultyId>('loup');
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [timerDuration, setTimerDuration] = useState(60);
  const [timeLeft, setTimeLeft] = useState(60);
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);
  const [stats, setStats] = useState<StoredStats>(loadStats);

  const [round, setRound] = useState<CompteRound>(() => generateCompteRound('loup'));
  const [displayTarget, setDisplayTarget] = useState<number>(round.target);
  const [isShuffling, setIsShuffling] = useState(false);
  const [roundKey, setRoundKey] = useState(1);

  const [tiles, setTiles] = useState<CompteTile[]>(round.tiles);
  const [logs, setLogs] = useState<string[]>([]);
  const [history, setHistory] = useState<Snapshot[]>([{ tiles: round.tiles, logs: [] }]);

  const [selectedTileId, setSelectedTileId] = useState<number | null>(null);
  const [selectedOp, setSelectedOp] = useState<CompteOperator | null>(null);
  const [gameStatus, setGameStatus] = useState<'playing' | 'won' | 'timeout' | 'revealed'>('playing');

  const [hintCount, setHintCount] = useState(0);
  const [solutionSteps, setSolutionSteps] = useState<string[] | null>(null);
  const [errorToast, setErrorToast] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [burstLabel, setBurstLabel] = useState('LE COMPTE EST BON !');

  const nextTileIdRef = useRef(100);
  const shuffleTimerRef = useRef<number | null>(null);

  const config = COMPTE_DIFFICULTIES[difficulty];
  const palette = NEON_PALETTE[config.couleur];

  // Persist stats
  useEffect(() => {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage errors
    }
  }, [stats]);

  const startNewRound = useCallback(
    (targetDiff: CompteDifficultyId, customDuration?: number) => {
      if (shuffleTimerRef.current) {
        window.clearInterval(shuffleTimerRef.current);
      }

      const fresh = generateCompteRound(targetDiff);
      const dur = customDuration ?? timerDuration;

      setRound(fresh);
      setTiles(fresh.tiles);
      setLogs([]);
      setHistory([{ tiles: fresh.tiles, logs: [] }]);
      setSelectedTileId(null);
      setSelectedOp(null);
      setGameStatus('playing');
      setHintCount(0);
      setSolutionSteps(null);
      setErrorToast(null);
      setTimeLeft(dur);
      setRoundKey((k) => k + 1);
      nextTileIdRef.current = 100;

      // Retro 80s slot-machine target reveal animation
      setIsShuffling(true);
      let ticks = 0;
      const diffMeta = COMPTE_DIFFICULTIES[targetDiff];
      shuffleTimerRef.current = window.setInterval(() => {
        ticks++;
        if (ticks >= 12) {
          if (shuffleTimerRef.current) window.clearInterval(shuffleTimerRef.current);
          setDisplayTarget(fresh.target);
          setIsShuffling(false);
          playSlicePop(true);
        } else {
          const fake =
            Math.floor(Math.random() * (diffMeta.maxT - diffMeta.minT + 1)) +
            diffMeta.minT;
          setDisplayTarget(fake);
        }
      }, 55);
    },
    [timerDuration]
  );

  useEffect(() => {
    return () => {
      if (shuffleTimerRef.current) window.clearInterval(shuffleTimerRef.current);
    };
  }, []);

  // Countdown timer
  useEffect(() => {
    if (!timerEnabled || gameStatus !== 'playing' || isShuffling) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setGameStatus('timeout');
          setStats((s) => ({ ...s, streak: 0 }));
          playErrorBuzz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerEnabled, gameStatus, isShuffling, roundKey]);

  const handleUndo = useCallback(() => {
    if (history.length <= 1 || gameStatus === 'won') return;
    playSlicePop(false);
    const nextHistory = history.slice(0, -1);
    const prevSnap = nextHistory[nextHistory.length - 1];
    setHistory(nextHistory);
    setTiles(prevSnap.tiles);
    setLogs(prevSnap.logs);
    setSelectedTileId(null);
    setSelectedOp(null);
    setErrorToast(null);
    if (gameStatus !== 'playing') setGameStatus('playing');
  }, [history, gameStatus]);

  // Keyboard shortcuts (+, -, *, /, Backspace, Escape)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement) return;
      if (gameStatus !== 'playing') return;

      if (e.key === 'Escape') {
        setSelectedTileId(null);
        setSelectedOp(null);
      } else if (e.key === 'Backspace' || (e.key.toLowerCase() === 'z' && (e.ctrlKey || e.metaKey))) {
        handleUndo();
      } else if (selectedTileId !== null) {
        const keyMap: Record<string, CompteOperator> = {
          '+': '+',
          '-': '-',
          '*': '*',
          x: '*',
          '/': '/',
        };
        const mapped = keyMap[e.key.toLowerCase()];
        if (mapped && config.ops.includes(mapped)) {
          e.preventDefault();
          playSlicePop(true);
          setSelectedOp(mapped);
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameStatus, selectedTileId, config.ops, handleUndo]);

  function handleSelectDifficulty(nextDiff: CompteDifficultyId) {
    setDifficulty(nextDiff);
    startNewRound(nextDiff);
  }

  function handleToggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  }

  function handleTileClick(tile: CompteTile) {
    if (gameStatus !== 'playing' || tile.used || isShuffling) return;
    setErrorToast(null);

    // Clicking the already selected tile deselects it
    if (selectedTileId === tile.id) {
      playSlicePop(false);
      setSelectedTileId(null);
      setSelectedOp(null);
      return;
    }

    // If no operator yet, pick/switch the first tile
    if (selectedTileId === null || selectedOp === null) {
      playSlicePop(true);
      setSelectedTileId(tile.id);
      return;
    }

    // Perform calculation with selectedTileId + selectedOp + tile.id
    const firstTile = tiles.find((t) => t.id === selectedTileId);
    if (!firstTile) return;

    const step = applyCompteOperation(firstTile.val, tile.val, selectedOp);
    if (!step) {
      playErrorBuzz();
      setErrorToast(
        'Division impossible : le résultat doit être un nombre entier sans reste !'
      );
      setSelectedOp(null);
      return;
    }

    const newTileId = nextTileIdRef.current++;
    const nextTiles: CompteTile[] = [
      ...tiles.map((t) =>
        t.id === firstTile.id || t.id === tile.id ? { ...t, used: true } : t
      ),
      { id: newTileId, val: step.result, used: false, isDerived: true },
    ];
    const nextLogs = [...logs, step.text];

    setTiles(nextTiles);
    setLogs(nextLogs);
    setHistory((prev) => [...prev, { tiles: nextTiles, logs: nextLogs }]);
    setSelectedTileId(null);
    setSelectedOp(null);

    if (step.result === round.target) {
      setGameStatus('won');
      setStats((prev) => {
        const nextStreak = prev.streak + 1;
        return {
          wins: prev.wins + 1,
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
      });
      setBurstLabel('LE COMPTE EST BON !');
      setBurstKey((k) => k + 1);
      playUnlockFanfare();
    } else {
      playSuccessChime(1);
    }
  }

  function handleSelectOperator(op: CompteOperator) {
    if (gameStatus !== 'playing' || selectedTileId === null) return;
    playSlicePop(true);
    setErrorToast(null);
    setSelectedOp((prev) => (prev === op ? null : op));
  }

  function handleResetRound() {
    playSlicePop(false);
    const firstSnap = history[0];
    setTiles(firstSnap.tiles);
    setLogs([]);
    setHistory([firstSnap]);
    setSelectedTileId(null);
    setSelectedOp(null);
    setErrorToast(null);
    if (gameStatus !== 'won') {
      setGameStatus('playing');
    }
  }

  function handleHint() {
    if (gameStatus !== 'playing') return;
    playSlicePop(true);
    const nextCount = Math.min(hintCount + 1, round.guaranteedSolution.length);
    setHintCount(nextCount);
  }

  function handleShowSolution() {
    playSlicePop(false);
    const solved =
      round.guaranteedSolution.length > 0
        ? round.guaranteedSolution
        : solveCompteEstBon(
            round.tiles.map((t) => t.val),
            round.target,
            config.ops
          ) ?? [];
    setSolutionSteps(solved);
    setGameStatus('revealed');
    setStats((s) => ({ ...s, streak: 0 }));
  }

  const selectedTile = tiles.find((t) => t.id === selectedTileId) ?? null;
  const activeTiles = tiles.filter((t) => !t.used);
  const proximity = getClosestDistance(tiles, round.target);
  const timerPct = timerEnabled
    ? Math.max(0, Math.min(100, (timeLeft / Math.max(1, timerDuration)) * 100))
    : 100;

  let proximityText = `Plus proche : ${proximity.closestValue} (écart ${proximity.distance})`;
  let proximityColor = 'text-[#4a578a] dark:text-[#9cb0e6]';
  if (proximity.distance === 0) {
    proximityText = 'Cible atteinte exactement !';
    proximityColor = 'text-emerald-700 dark:text-emerald-300';
  } else if (proximity.distance <= 5) {
    proximityText = `Tu brûles ! Plus proche : ${proximity.closestValue} (écart ${proximity.distance})`;
    proximityColor = 'text-orange-600 dark:text-orange-400';
  } else if (proximity.distance <= 15) {
    proximityText = `Tu chauffes ! Plus proche : ${proximity.closestValue} (écart ${proximity.distance})`;
    proximityColor = 'text-cyan-700 dark:text-cyan-300';
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 md:py-8">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('#/quand-jai-fini/math')}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour aux Mathématiques</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-4 rounded-xl border border-[#cfd7f5] bg-white px-4 py-2 text-sm font-bold tabular-nums dark:border-[#263475] dark:bg-[#0c1230]">
            <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300">
              <Trophy className="h-4 w-4" aria-hidden="true" />
              Victoires : {stats.wins}
            </span>
            <span className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400">
              <Flame className="h-4 w-4" aria-hidden="true" />
              Série : {stats.streak}
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Couper les sons' : 'Activer les sons'}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-xl border border-[#c3cef2] bg-white px-2.5 text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] cursor-pointer"
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#6d79a6]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Main 3-Column Retro Arcade Cockpit */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* COLUMN 1 (LEFT): 5 Animal Difficulties + Timer */}
        <aside className="lg:col-span-3 space-y-4 rounded-2xl border-2 border-[#cfd7f5] bg-white p-4 sm:p-5 dark:border-[#24326e] dark:bg-[#0b102b]">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-widest text-[#006b87] dark:text-[#2ef0ff]">
              Difficulté · 5 niveaux
            </p>
            <div className="mt-2.5 space-y-2">
              {COMPTE_DIFFICULTY_ORDER.map((diffId) => {
                const meta = COMPTE_DIFFICULTIES[diffId];
                const active = diffId === difficulty;
                const p = NEON_PALETTE[meta.couleur];
                return (
                  <button
                    key={diffId}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleSelectDifficulty(diffId)}
                    className={`w-full rounded-xl border-2 px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                      active
                        ? `${p.columnBorder} ${p.columnGlow} bg-[#eef7ff] dark:bg-[#131d4a]`
                        : 'border-[#d6def7] bg-[#f8faff] hover:border-[#9eb0e6] dark:border-[#202d63] dark:bg-[#0e1538] dark:hover:border-[#364ba1]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-display text-base font-bold ${
                          active ? p.headingText : 'text-[#111633] dark:text-white'
                        }`}
                      >
                        <span className="mr-1.5" aria-hidden="true">
                          {ANIMAL_EMOJIS[diffId]}
                        </span>
                        {meta.nom}
                      </span>
                      <span className="text-[11px] font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                        {meta.classes}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[#4a578a] dark:text-[#a8b6e8]">
                      {meta.regles}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Timer Controls */}
          <div className="border-t border-[#e2e7fa] pt-4 dark:border-[#1f2b5e]">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-widest text-[#006b87] dark:text-[#2ef0ff]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                Minuteur
              </span>
              <label className="inline-flex items-center gap-2 text-xs font-bold text-[#2b3561] dark:text-[#cbd6ff] cursor-pointer">
                <input
                  type="checkbox"
                  checked={timerEnabled}
                  onChange={(e) => setTimerEnabled(e.target.checked)}
                  className="h-4 w-4 accent-cyan-600 cursor-pointer"
                />
                <span>{timerEnabled ? 'Activé' : 'Libre'}</span>
              </label>
            </div>

            {timerEnabled && (
              <div className="mt-2.5 grid grid-cols-4 gap-1.5">
                {[45, 60, 90, 120].map((sec) => (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => {
                      setTimerDuration(sec);
                      startNewRound(difficulty, sec);
                    }}
                    className={`rounded-lg border py-1.5 text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                      timerDuration === sec
                        ? 'border-[#007a99] bg-[#007a99] text-white dark:border-[#00e5ff] dark:bg-[#00d4f0] dark:text-[#04141c]'
                        : 'border-[#c3cef2] bg-[#f7f9ff] text-[#25305c] hover:bg-[#e8efff] dark:border-[#2a3b80] dark:bg-[#111942] dark:text-[#dce4ff]'
                    }`}
                  >
                    {sec}s
                  </button>
                ))}
              </div>
            )}
          </div>

          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => startNewRound(difficulty)}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#c8148c] px-4 py-2.5 font-display text-sm font-bold tracking-wider text-white shadow-md hover:bg-[#a60e73] dark:bg-[#ff2bd6] dark:text-[#160212] dark:hover:bg-[#ff5ce0] transition-colors cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            <span>NOUVEAU TIRAGE</span>
          </motion.button>
        </aside>

        {/* COLUMN 2 (CENTER): GIANT NEON TARGET + EQUATION DOCK + PLAQUES + OPERATORS */}
        <section
          aria-label="Zone de jeu Le Compte est Bon"
          className={`lg:col-span-6 relative overflow-hidden rounded-2xl border-2 bg-white p-5 sm:p-7 text-center dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow}`}
        >
          <CelebrationBurst triggerKey={burstKey} label={burstLabel} />

          {/* Header & Countdown */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-left">
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#111633] dark:text-white">
                Le Compte est Bon{' '}
                <span className={palette.headingText}>NEON</span>
              </h1>
              <p className="text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                {ANIMAL_EMOJIS[difficulty]} Niveau {config.nom} ({config.classes})
              </p>
            </div>

            {timerEnabled && (
              <div
                aria-label={`Temps restant : ${timeLeft} secondes`}
                className={`inline-flex items-center gap-2 rounded-xl border-2 px-3.5 py-1.5 font-display text-xl font-bold tabular-nums ${
                  timeLeft <= 10
                    ? 'border-rose-500 bg-rose-100 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 animate-pulse'
                    : 'border-amber-400/70 bg-amber-50 text-amber-800 dark:border-amber-400/60 dark:bg-amber-950/35 dark:text-amber-300'
                }`}
              >
                <Clock className="h-5 w-5" aria-hidden="true" />
                <span>{timeLeft}s</span>
              </div>
            )}
          </div>

          {/* Smooth Countdown Progress Bar */}
          {timerEnabled && (
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-[#e2e7fa] dark:bg-[#172152]">
              <div
                style={{ width: `${timerPct}%` }}
                className={`h-full rounded-full transition-all duration-1000 linear ${
                  timeLeft <= 10
                    ? 'bg-rose-500'
                    : timeLeft <= 20
                      ? 'bg-amber-400'
                      : 'bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-emerald-400'
                }`}
              />
            </div>
          )}

          {/* GIANT TARGET DISPLAY */}
          <div className="mt-5">
            <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-[#4a578a] dark:text-[#9cb0e6]">
              NOMBRE CIBLE À ATTEINDRE
            </p>
            <motion.div
              key={`${roundKey}-${isShuffling ? 'spin' : 'locked'}`}
              initial={!isShuffling ? { scale: 1.18 } : false}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 360, damping: 18 }}
              data-testid="compte-target"
              className="neon-title-glow mt-1 font-display text-6xl sm:text-7xl font-bold tracking-wider text-[#111633] dark:text-white tabular-nums"
            >
              {displayTarget}
            </motion.div>
            <p className={`mt-1 text-sm font-bold tabular-nums ${proximityColor}`}>
              {proximityText}
            </p>
          </div>

          {/* LIVE EQUATION BUILDER DOCK */}
          <div className="mt-5 flex items-center justify-center gap-2.5 sm:gap-3 rounded-xl border border-[#cfd7f5] bg-[#f5f8ff] px-4 py-3 dark:border-[#263578] dark:bg-[#0e1538]">
            <span
              className={`inline-flex min-w-14 items-center justify-center rounded-lg border-2 px-3 py-1 font-display text-xl font-bold tabular-nums ${
                selectedTile
                  ? 'border-[#007a99] bg-[#e6f8fc] text-[#006b87] dark:border-[#00e5ff] dark:bg-[#0a263b] dark:text-[#2ef0ff]'
                  : 'border-dashed border-[#b4c2ed] text-[#7886b5] dark:border-[#2e3f87] dark:text-[#6677b0]'
              }`}
            >
              {selectedTile ? selectedTile.val : '?'}
            </span>
            <span
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 font-display text-xl font-bold ${
                selectedOp
                  ? 'border-[#c8148c] bg-[#ffe8f7] text-[#b80e7f] dark:border-[#ff59e0] dark:bg-[#33092b] dark:text-[#ff59e0]'
                  : 'border-dashed border-[#b4c2ed] text-[#7886b5] dark:border-[#2e3f87] dark:text-[#6677b0]'
              }`}
            >
              {selectedOp ? formatOperatorSymbol(selectedOp) : '◦'}
            </span>
            <span className="inline-flex min-w-14 items-center justify-center rounded-lg border-2 border-dashed border-[#b4c2ed] px-3 py-1 font-display text-xl font-bold text-[#7886b5] dark:border-[#2e3f87] dark:text-[#6677b0]">
              ?
            </span>
            <span className="font-display text-lg font-bold text-[#4a578a] dark:text-[#8ea1de]">
              =
            </span>
            <span className="text-xs sm:text-sm font-bold text-[#4a578a] dark:text-[#9cb0e6]">
              {!selectedTile
                ? '1. Choisis un nombre'
                : !selectedOp
                  ? '2. Choisis un signe'
                  : '3. Choisis le 2e nombre'}
            </span>
          </div>

          {/* NUMBER PLAQUES */}
          <div
            data-testid="compte-tiles"
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <AnimatePresence mode="popLayout">
              {activeTiles.map((tile, idx) => {
                const isSelected = tile.id === selectedTileId;
                return (
                  <motion.button
                    key={tile.id}
                    layout
                    type="button"
                    disabled={gameStatus !== 'playing' || isShuffling}
                    initial={{ opacity: 0, scale: 0.65, y: 14 }}
                    animate={{
                      opacity: 1,
                      scale: isSelected ? 1.09 : 1,
                      y: isSelected ? -4 : 0,
                    }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{
                      delay: tile.isDerived ? 0 : idx * 0.04,
                      type: 'spring',
                      stiffness: 380,
                      damping: 22,
                    }}
                    whileHover={gameStatus === 'playing' ? { scale: 1.08, y: -3 } : undefined}
                    whileTap={gameStatus === 'playing' ? { scale: 0.93 } : undefined}
                    onClick={() => handleTileClick(tile)}
                    className={`min-h-[68px] min-w-[74px] sm:min-h-[76px] sm:min-w-[86px] rounded-xl border-2 px-3 font-display text-2xl sm:text-3xl font-bold tabular-nums transition-colors cursor-pointer disabled:cursor-default ${
                      isSelected
                        ? 'border-[#007a99] bg-[#007a99] text-white shadow-[0_0_24px_rgba(0,229,255,0.55)] dark:border-[#00e5ff] dark:bg-[#00e5ff] dark:text-[#04141c]'
                        : tile.isDerived
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-400 dark:bg-emerald-950/60 dark:text-emerald-300 dark:shadow-[0_0_14px_rgba(16,185,129,0.28)]'
                          : 'border-[#007a99]/60 bg-[#f0f9ff] text-[#005f78] hover:border-[#007a99] dark:border-[#00e5ff]/60 dark:bg-[#0d1c3d] dark:text-[#4ef2ff] dark:shadow-[0_0_12px_rgba(0,229,255,0.18)]'
                    }`}
                  >
                    {tile.val}
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>

          {/* OPERATOR BUTTONS */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3.5">
            {config.ops.map((op) => {
              const active = selectedOp === op;
              const disabled = gameStatus !== 'playing' || selectedTileId === null;
              return (
                <motion.button
                  key={op}
                  type="button"
                  disabled={disabled}
                  whileHover={!disabled ? { scale: 1.1 } : undefined}
                  whileTap={!disabled ? { scale: 0.92 } : undefined}
                  onClick={() => handleSelectOperator(op)}
                  aria-label={`Opérateur ${formatOperatorSymbol(op)}`}
                  aria-pressed={active}
                  className={`flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border-2 font-display text-3xl font-bold transition-all ${
                    active
                      ? 'border-[#c8148c] bg-[#c8148c] text-white shadow-[0_0_22px_rgba(255,43,214,0.6)] dark:border-[#ff2bd6] dark:bg-[#ff2bd6] dark:text-[#160212]'
                      : disabled
                        ? 'border-[#d4dcf5] bg-[#f4f6fc] text-[#9aa6cf] dark:border-[#202d63] dark:bg-[#0e1538] dark:text-[#4d5e99] cursor-not-allowed'
                        : 'border-[#c8148c]/70 bg-[#fff2fa] text-[#b80e7f] hover:bg-[#c8148c] hover:text-white dark:border-[#ff59e0]/75 dark:bg-[#230b2e] dark:text-[#ff59e0] dark:hover:bg-[#ff2bd6] dark:hover:text-[#160212] cursor-pointer'
                  }`}
                >
                  {formatOperatorSymbol(op)}
                </motion.button>
              );
            })}
          </div>

          {/* Inline Error / Division Tip */}
          <AnimatePresence>
            {errorToast && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                role="alert"
                className="mt-4 rounded-xl border border-rose-400 bg-rose-50 px-4 py-2 text-sm font-bold text-rose-800 dark:border-rose-500/70 dark:bg-rose-950/60 dark:text-rose-200"
              >
                {errorToast}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Progressive Hint Banner */}
          <AnimatePresence>
            {hintCount > 0 && gameStatus === 'playing' && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 rounded-xl border border-amber-400/70 bg-amber-50 px-4 py-2.5 text-left text-sm dark:bg-amber-950/45"
              >
                <p className="inline-flex items-center gap-1.5 font-bold text-amber-900 dark:text-amber-300">
                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                  <span>
                    Indice ({hintCount} / {round.guaranteedSolution.length}) :
                  </span>
                </p>
                <ul className="mt-1 space-y-0.5 font-mono text-sm font-bold text-amber-950 dark:text-amber-100">
                  {round.guaranteedSolution.slice(0, hintCount).map((step, i) => (
                    <li key={i}>
                      Étape {i + 1} : {step}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Victory / Timeout Banner */}
          <AnimatePresence>
            {(gameStatus === 'won' || gameStatus === 'timeout') && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 340, damping: 22 }}
                className={`mt-6 rounded-2xl border-2 p-5 ${
                  gameStatus === 'won'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60'
                    : 'border-rose-500 bg-rose-50 dark:bg-rose-950/60'
                }`}
              >
                <h2
                  className={`font-display text-2xl sm:text-3xl font-bold ${
                    gameStatus === 'won'
                      ? 'text-emerald-700 dark:text-emerald-300'
                      : 'text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {gameStatus === 'won'
                    ? 'LE COMPTE EST BON !'
                    : 'TEMPS ÉCOULÉ !'}
                </h2>
                <p className="mt-1 text-base text-[#293461] dark:text-[#dce4ff]">
                  {gameStatus === 'won'
                    ? `Bravo ! Tu as trouvé ${round.target} en ${logs.length} calcul${logs.length > 1 ? 's' : ''}.`
                    : `Ton meilleur résultat était ${proximity.closestValue} (à ${proximity.distance} de ${round.target}).`}
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => startNewRound(difficulty)}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#111633] px-6 py-2 text-sm font-bold text-white hover:bg-[#242e61] dark:bg-white dark:text-[#070a1c] cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    <span>Tirage suivant</span>
                  </motion.button>
                  {gameStatus === 'timeout' && (
                    <button
                      type="button"
                      onClick={handleShowSolution}
                      className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-amber-500 bg-amber-100 px-5 py-2 text-sm font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 cursor-pointer"
                    >
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>Voir la solution</span>
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* COLUMN 3 (RIGHT): HISTORY + UNDO / RESET / HINT / SOLUTION */}
        <aside className="lg:col-span-3 flex flex-col gap-3 rounded-2xl border-2 border-[#cfd7f5] bg-white p-4 sm:p-5 dark:border-[#24326e] dark:bg-[#0b102b]">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-[#006b87] dark:text-[#2ef0ff]">
            Historique des calculs
          </p>

          <div className="min-h-[200px] max-h-[320px] overflow-y-auto rounded-xl border border-[#cfd7f5] bg-[#f7f9ff] p-3 dark:border-[#23316b] dark:bg-[#080d24]">
            {logs.length === 0 && !solutionSteps ? (
              <p className="py-8 text-center text-sm text-[#6b78a6] dark:text-[#7888bd]">
                Tes calculs apparaîtront ici étape par étape.
              </p>
            ) : (
              <div className="space-y-2">
                {logs.map((entry, idx) => (
                  <motion.div
                    key={`${idx}-${entry}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="rounded-lg border border-[#dce4fa] bg-white px-3 py-1.5 font-mono text-sm font-bold text-[#111633] dark:border-[#1f2c61] dark:bg-[#10183d] dark:text-[#e6eeff]"
                  >
                    <span className="mr-2 text-xs text-[#6b78a6]">{idx + 1}.</span>
                    {entry}
                  </motion.div>
                ))}

                {solutionSteps && (
                  <div className="mt-3 rounded-xl border-2 border-amber-400/70 bg-amber-50 p-3 dark:bg-amber-950/45">
                    <p className="font-display text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      Solution exacte :
                    </p>
                    <ul className="mt-1.5 space-y-1 font-mono text-sm font-bold text-amber-950 dark:text-amber-100">
                      {solutionSteps.map((step, i) => (
                        <li key={i}>{step}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={history.length <= 1 || gameStatus === 'won'}
              onClick={handleUndo}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f4f7ff] px-3 py-2 text-xs font-bold text-[#18214a] hover:bg-[#e6eeff] disabled:opacity-45 dark:border-[#30428a] dark:bg-[#131c4a] dark:text-white cursor-pointer disabled:cursor-not-allowed"
            >
              <Undo2 className="h-4 w-4" aria-hidden="true" />
              <span>Annuler</span>
            </button>

            <button
              type="button"
              disabled={history.length <= 1 || gameStatus === 'won'}
              onClick={handleResetRound}
              className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f4f7ff] px-3 py-2 text-xs font-bold text-[#18214a] hover:bg-[#e6eeff] disabled:opacity-45 dark:border-[#30428a] dark:bg-[#131c4a] dark:text-white cursor-pointer disabled:cursor-not-allowed"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <button
            type="button"
            disabled={
              gameStatus !== 'playing' ||
              hintCount >= round.guaranteedSolution.length
            }
            onClick={handleHint}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-cyan-500/60 bg-cyan-50 px-4 py-2 text-xs sm:text-sm font-bold text-cyan-900 hover:bg-cyan-100 disabled:opacity-45 dark:border-cyan-400/60 dark:bg-cyan-950/40 dark:text-cyan-200 dark:hover:bg-cyan-950/70 cursor-pointer disabled:cursor-not-allowed"
          >
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            <span>Indice (1 étape)</span>
          </button>

          <button
            type="button"
            disabled={gameStatus === 'won' || Boolean(solutionSteps)}
            onClick={handleShowSolution}
            className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border-2 border-amber-500/70 bg-amber-50 px-4 py-2 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-45 dark:border-amber-400/70 dark:bg-amber-950/40 dark:text-amber-300 dark:hover:bg-amber-950/70 cursor-pointer disabled:cursor-not-allowed"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            <span>Voir la solution</span>
          </button>
        </aside>
      </div>
    </div>
  );
}
