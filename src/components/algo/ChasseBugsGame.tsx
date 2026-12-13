import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Bug,
  HelpCircle,
  Play,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import {
  BUGS_LEVELS,
  buildBlocksFromBugSelections,
  simulateRobotProgram,
  type RobotDir,
} from '../../utils/algoGames';
import { NEON_PALETTE } from '../../utils/neonPalette';
import {
  playErrorBuzz,
  playSlicePop,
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

export function ChasseBugsGame() {
  const palette = NEON_PALETTE.orange;
  const [levelNum, setLevelNum] = useState<number>(1);
  const [completedLevels, setCompletedLevels] = useState<number[]>(
    () => loadAlgoProgress()['chasse-bugs'] ?? []
  );

  const level = BUGS_LEVELS[levelNum - 1];
  const [selections, setSelections] = useState<number[]>(() =>
    level.lines.map((l) => l.initialOptionIndex)
  );
  const [editingLineIdx, setEditingLineIdx] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [robotPos, setRobotPos] = useState(level.start);
  const [robotDir, setRobotDir] = useState<RobotDir>(level.startDir);
  const [collectedGems, setCollectedGems] = useState<string[]>([]);
  const [runningLineIdx, setRunningLineIdx] = useState(-1);
  const [status, setStatus] = useState<null | { kind: 'win' | 'fail'; message: string }>(
    null
  );
  const [showHint, setShowHint] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    const nextLvl = BUGS_LEVELS[levelNum - 1];
    clearTimers();
    setSelections(nextLvl.lines.map((l) => l.initialOptionIndex));
    setEditingLineIdx(null);
    setIsRunning(false);
    setRobotPos(nextLvl.start);
    setRobotDir(nextLvl.startDir);
    setCollectedGems([]);
    setRunningLineIdx(-1);
    setStatus(null);
    setShowHint(false);
  }, [levelNum, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  function resetRobotOnly() {
    clearTimers();
    setIsRunning(false);
    setRobotPos(level.start);
    setRobotDir(level.startDir);
    setCollectedGems([]);
    setRunningLineIdx(-1);
    setStatus(null);
  }

  function handleSelectOption(lineIdx: number, optIdx: number) {
    if (isRunning) return;
    resetRobotOnly();
    setSelections((prev) => prev.map((v, i) => (i === lineIdx ? optIdx : v)));
    setEditingLineIdx(null);
    playSlicePop(true);
  }

  function handleTestCode() {
    if (isRunning) return;
    clearTimers();
    setEditingLineIdx(null);
    setStatus(null);
    setIsRunning(true);

    const blocks = buildBlocksFromBugSelections(level, selections);
    const sim = simulateRobotProgram(level, blocks);
    const stepDelay = 340;

    sim.trace.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        setRobotPos(step.pos);
        setRobotDir(step.dir);
        setCollectedGems(step.collectedGems);
        setRunningLineIdx(step.blockIndex);

        if (idx === sim.trace.length - 1) {
          if (sim.success) {
            setIsRunning(false);
            setStatus({
              kind: 'win',
              message: `Bug${level.bugCount > 1 ? 's' : ''} réparé${
                level.bugCount > 1 ? 's' : ''
              } ! Le programme fonctionne !`,
            });
            setBurstKey((k) => k + 1);
            const updated = markAlgoLevelDone('chasse-bugs', level.level);
            setCompletedLevels(updated['chasse-bugs'] ?? []);
            playUnlockFanfare();
          } else {
            const msg =
              sim.reason === 'wall'
                ? 'Crash dans le mur laser ! Le niveau recommence depuis le début.'
                : sim.reason === 'bounds'
                ? 'Sortie de grille ! Le niveau recommence depuis le début.'
                : sim.reason === 'missing-gems'
                ? 'Cristal manquant ! Le niveau recommence depuis le début.'
                : 'Étoile non atteinte ! Le niveau recommence depuis le début.';
            setStatus({ kind: 'fail', message: msg });
            playErrorBuzz();
            const resetId = window.setTimeout(() => {
              setRobotPos(level.start);
              setRobotDir(level.startDir);
              setCollectedGems([]);
              setRunningLineIdx(-1);
              setSelections(level.lines.map((l) => l.initialOptionIndex));
              setEditingLineIdx(null);
              setIsRunning(false);
            }, 1100);
            timersRef.current.push(resetId);
          }
        } else if (idx > 0) {
          playSuccessChime(1);
        }
      }, idx * stepDelay);
      timersRef.current.push(id);
    });
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#090f28] ${palette.columnBorder} ${palette.columnGlow}`}
    >
      <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />
      <CelebrationBurst triggerKey={burstKey} label="DÉBOGUÉ !" />

      {/* Header */}
      <div className="border-b border-[#d5ddf7] bg-[#f7f9ff] p-5 sm:p-6 dark:border-[#1e2c61] dark:bg-[#060a1e]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#96a9e3]">
              Atelier 05 · Débogage ({level.bugCount}{' '}
              {level.bugCount > 1 ? 'bugs' : 'bug'}) · {level.grade}
            </p>
            <h1 className={`mt-1 font-display text-2xl sm:text-3xl font-bold ${palette.headingText}`}>
              Chasse aux Bugs — {level.titre}
            </h1>
            <p className="mt-1 text-base text-[#293461] dark:text-[#d5e0ff]">
              {level.objectif}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#c3cef2] bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#d8e3ff] cursor-pointer"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>{showHint ? 'Cacher l’indice' : 'Indice'}</span>
          </button>
        </div>

        <div className="mt-4">
          <AlgoLevelSelector
            levels={BUGS_LEVELS}
            activeLevel={levelNum}
            completedLevels={completedLevels}
            couleur="orange"
            onSelect={(n) => setLevelNum(n)}
          />
        </div>

        {showHint && (
          <p className="mt-3 rounded-xl border border-amber-500/40 bg-amber-50 px-4 py-2.5 text-sm font-bold text-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            Indice : {level.hint}
          </p>
        )}
      </div>

      {/* Two-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7 items-start">
        {/* Left: Grid */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <RobotGridView
            rows={level.rows}
            cols={level.cols}
            robotPos={robotPos}
            robotDir={robotDir}
            goal={level.goal}
            walls={level.walls}
            gems={level.gems}
            collectedGems={collectedGems}
            crashed={status?.kind === 'fail'}
            celebrating={status?.kind === 'win'}
          />

          <div className="mt-4 min-h-[56px] w-full max-w-[430px]">
            {status?.kind === 'win' && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/60 bg-emerald-100 px-4 py-3 text-sm font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                <span>{status.message}</span>
                {levelNum < BUGS_LEVELS.length && (
                  <button
                    type="button"
                    onClick={() => setLevelNum((n) => n + 1)}
                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-bold cursor-pointer ${palette.solidAction}`}
                  >
                    <span>Niveau suivant</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
            {status?.kind === 'fail' && (
              <div
                role="status"
                className="rounded-xl border border-rose-500/60 bg-rose-100 px-4 py-3 text-sm font-bold text-rose-900 dark:bg-rose-950/60 dark:text-rose-200"
              >
                {status.message}
              </div>
            )}
          </div>
        </div>

        {/* Right: Editable Buggy Code */}
        <div className="lg:col-span-6 space-y-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
            Clique sur une ligne de code pour modifier son instruction :
          </p>

          <div className="space-y-2.5 rounded-xl border-2 border-[#c3cef2] bg-[#f7f9ff] p-4 dark:border-[#243475] dark:bg-[#060a1e]">
            {level.lines.map((line, idx) => {
              const chosenIdx = selections[idx] ?? line.initialOptionIndex;
              const chosenOpt = line.options[chosenIdx];
              const isModified = chosenIdx !== line.initialOptionIndex;
              const isExecuting = runningLineIdx === idx;
              const isEditing = editingLineIdx === idx;

              return (
                <div key={line.id} className="space-y-2">
                  <button
                    type="button"
                    disabled={isRunning}
                    onClick={() =>
                      setEditingLineIdx(isEditing ? null : idx)
                    }
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left font-mono text-sm transition-all cursor-pointer disabled:opacity-60 ${
                      isExecuting
                        ? 'border-amber-400 bg-amber-100 text-amber-950 font-bold dark:bg-amber-500 dark:text-[#1c0f02]'
                        : isModified
                        ? 'border-emerald-500/70 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200'
                        : 'border-[#c8d2f2] bg-white text-[#18214a] hover:border-[#c25400] dark:border-[#283878] dark:bg-[#0d1538] dark:text-[#e3ebff] dark:hover:border-[#ff9f1c]'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-xs font-bold opacity-60 tabular-nums">
                        {line.id}.
                      </span>
                      <span className="truncate font-bold">{chosenOpt.label}</span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-bold opacity-80">
                      {isModified ? (
                        <>
                          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Modifié</span>
                        </>
                      ) : (
                        <>
                          <Bug className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Corriger</span>
                        </>
                      )}
                    </span>
                  </button>

                  {isEditing && (
                    <div className="flex flex-wrap gap-2 pl-6 pt-0.5">
                      {line.options.map((opt, optIdx) => {
                        const active = optIdx === chosenIdx;
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() => handleSelectOption(idx, optIdx)}
                            className={`min-h-9 rounded-lg border-2 px-3 py-1.5 font-mono text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                              active
                                ? `${palette.solidAction} border-transparent`
                                : 'border-[#c3cef2] bg-white text-[#18214a] hover:bg-[#fff3e6] dark:border-[#2e3f87] dark:bg-[#111942] dark:text-[#e3ebff]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isRunning}
              onClick={handleTestCode}
              className={`inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-2.5 font-display text-base font-bold transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer ${palette.solidAction}`}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{isRunning ? 'Test en cours…' : 'Tester le code'}</span>
            </button>

            <button
              type="button"
              disabled={isRunning}
              onClick={() => {
                resetRobotOnly();
                setSelections(level.lines.map((l) => l.initialOptionIndex));
                setEditingLineIdx(null);
              }}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2.5 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Réinitialiser le code</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
