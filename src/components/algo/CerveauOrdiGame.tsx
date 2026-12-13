import { useCallback, useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  RotateCcw,
} from 'lucide-react';
import {
  applyDirection4,
  CERVEAU_LEVELS,
  type Direction4,
} from '../../utils/algoGames';
import { NEON_PALETTE } from '../../utils/neonPalette';
import {
  playErrorBuzz,
  playSuccessChime,
  playUnlockFanfare,
} from '../../utils/retroSound';
import { CelebrationBurst } from '../math/CelebrationBurst';
import {
  AlgoLevelSelector,
  loadAlgoProgress,
  markAlgoLevelDone,
  RobotGridView,
} from './AlgoShared';

export function CerveauOrdiGame() {
  const palette = NEON_PALETTE.cyan;
  const [levelNum, setLevelNum] = useState<number>(1);
  const [completedLevels, setCompletedLevels] = useState<number[]>(
    () => loadAlgoProgress()['cerveau-ordi'] ?? []
  );

  const level = CERVEAU_LEVELS[levelNum - 1];

  const [stepIdx, setStepIdx] = useState(0);
  const [pos, setPos] = useState(level.start);
  const [crashed, setCrashed] = useState(false);
  const [won, setWon] = useState(false);
  const [feedback, setFeedback] = useState<string>('');
  const [burstKey, setBurstKey] = useState(0);

  const resetLevel = useCallback((lvlNum: number) => {
    const target = CERVEAU_LEVELS[lvlNum - 1];
    setStepIdx(0);
    setPos(target.start);
    setCrashed(false);
    setWon(false);
    setFeedback('');
  }, []);

  useEffect(() => {
    resetLevel(levelNum);
  }, [levelNum, resetLevel]);

  const handleMove = useCallback(
    (move: Direction4) => {
      if (won) return;
      const expectedStep = level.steps[stepIdx];
      if (!expectedStep) return;

      if (move === expectedStep.expectedMove) {
        const nextPos = applyDirection4(pos, move);
        setPos(nextPos);
        setCrashed(false);
        setFeedback(`Bien joué ! (${expectedStep.explanation})`);

        if (stepIdx + 1 >= level.steps.length) {
          setWon(true);
          setStepIdx(level.steps.length);
          setBurstKey((k) => k + 1);
          const updated = markAlgoLevelDone('cerveau-ordi', level.level);
          setCompletedLevels(updated['cerveau-ordi'] ?? []);
          playUnlockFanfare();
        } else {
          setStepIdx(stepIdx + 1);
          playSuccessChime(stepIdx + 1);
        }
      } else {
        setCrashed(true);
        setStepIdx(0);
        setPos(level.start);
        setFeedback(
          'Erreur ! Retour au début du niveau (Étape 1). Relis bien le programme depuis la ligne 1 !'
        );
        playErrorBuzz();
        window.setTimeout(() => setCrashed(false), 550);
      }
    },
    [won, level, stepIdx, pos]
  );

  // Keyboard arrow controls
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown' ||
        e.key === 'ArrowLeft' ||
        e.key === 'ArrowRight'
      ) {
        e.preventDefault();
        const map: Record<string, Direction4> = {
          ArrowUp: 'UP',
          ArrowDown: 'DOWN',
          ArrowLeft: 'LEFT',
          ArrowRight: 'RIGHT',
        };
        handleMove(map[e.key]);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleMove]);

  const activeLineId = level.steps[stepIdx]?.activeLineId ?? -1;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#090f28] ${palette.columnBorder} ${palette.columnGlow}`}
    >
      <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />
      <CelebrationBurst triggerKey={burstKey} label="EXÉCUTÉ !" />

      {/* Header */}
      <div className="border-b border-[#d5ddf7] bg-[#f7f9ff] p-5 sm:p-6 dark:border-[#1e2c61] dark:bg-[#060a1e]">
        <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#96a9e3]">
          Atelier 02 · Lecture de code · {level.grade}
        </p>
        <h1 className={`mt-1 font-display text-2xl sm:text-3xl font-bold ${palette.headingText}`}>
          Le Cerveau de l’Ordinateur — {level.titre}
        </h1>
        <p className="mt-1 text-base text-[#293461] dark:text-[#d5e0ff]">
          {level.objectif}
        </p>

        <div className="mt-4">
          <AlgoLevelSelector
            levels={CERVEAU_LEVELS}
            activeLevel={levelNum}
            completedLevels={completedLevels}
            couleur="cyan"
            onSelect={(n) => setLevelNum(n)}
          />
        </div>
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7 items-start">
        {/* Left: Grid + Direction Pad */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <RobotGridView
            rows={level.rows}
            cols={level.cols}
            robotPos={pos}
            goal={level.goal}
            walls={level.walls}
            coloredTiles={level.coloredTiles}
            crashed={crashed}
            celebrating={won}
          />

          {/* Interactive Arrow Controls */}
          <div className="mt-5 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={() => handleMove('UP')}
              aria-label="Déplacer en haut"
              className={`inline-flex h-12 w-16 items-center justify-center rounded-xl border-2 font-bold cursor-pointer ${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText}`}
            >
              <ArrowUp className="h-6 w-6" aria-hidden="true" />
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleMove('LEFT')}
                aria-label="Déplacer à gauche"
                className={`inline-flex h-12 w-16 items-center justify-center rounded-xl border-2 font-bold cursor-pointer ${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText}`}
              >
                <ArrowLeft className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleMove('DOWN')}
                aria-label="Déplacer en bas"
                className={`inline-flex h-12 w-16 items-center justify-center rounded-xl border-2 font-bold cursor-pointer ${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText}`}
              >
                <ArrowDown className="h-6 w-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleMove('RIGHT')}
                aria-label="Déplacer à droite"
                className={`inline-flex h-12 w-16 items-center justify-center rounded-xl border-2 font-bold cursor-pointer ${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText}`}
              >
                <ArrowRight className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <p className="text-xs text-[#556396] dark:text-[#96a8db]">
              Utilise les boutons ou les flèches de ton clavier
            </p>
          </div>
        </div>

        {/* Right: Code Viewer + Step Status */}
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
              Programme à exécuter (Étape {Math.min(stepIdx + 1, level.steps.length)} /{' '}
              {level.steps.length})
            </p>
            <button
              type="button"
              onClick={() => resetLevel(levelNum)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#006b87] hover:underline dark:text-[#2ef0ff] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Recommencer</span>
            </button>
          </div>

          <div className="rounded-xl border-2 border-[#c3cef2] bg-[#f7f9ff] p-4 font-mono text-sm sm:text-base dark:border-[#233475] dark:bg-[#05091a]">
            {level.codeLines.map((line) => {
              const isActive = !won && line.id === activeLineId;
              return (
                <div
                  key={line.id}
                  style={{ paddingLeft: `${line.indent * 22 + 12}px` }}
                  className={`flex items-center gap-3 rounded-lg py-2 pr-3 transition-colors ${
                    isActive
                      ? 'bg-[#007a99] text-white font-bold shadow-sm dark:bg-[#00d4f0] dark:text-[#04141c]'
                      : 'text-[#1e2959] dark:text-[#c7d6ff]'
                  }`}
                >
                  <span className="w-5 text-right text-xs opacity-60 tabular-nums">
                    {line.id}
                  </span>
                  <span>{line.text}</span>
                </div>
              );
            })}
          </div>

          {/* Feedback / Next Level */}
          {won ? (
            <div
              role="status"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/60 bg-emerald-100 p-4 text-sm sm:text-base font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
            >
              <span>Bravo ! Tu as exécuté tout le programme sans erreur !</span>
              {levelNum < CERVEAU_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => setLevelNum((n) => n + 1)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-bold cursor-pointer ${palette.solidAction}`}
                >
                  <span>Niveau suivant</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          ) : feedback ? (
            <div
              role="status"
              className={`rounded-xl border p-3.5 text-sm font-bold ${
                crashed
                  ? 'border-rose-500/60 bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                  : 'border-cyan-500/40 bg-cyan-50 text-cyan-950 dark:bg-cyan-950/40 dark:text-cyan-200'
              }`}
            >
              {feedback}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
