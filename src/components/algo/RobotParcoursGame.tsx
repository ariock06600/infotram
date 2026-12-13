import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  HelpCircle,
  Play,
  Repeat,
  RotateCcw,
  RotateCw,
  Trash2,
  X,
} from 'lucide-react';
import {
  ROBOT_LEVELS,
  simulateRobotProgram,
  type RobotBlock,
  type RobotDir,
  type SimpleRobotCmd,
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

const CMD_LABELS: Record<SimpleRobotCmd, string> = {
  AVANCER: 'Avancer',
  GAUCHE: 'Gauche ↺',
  DROITE: 'Droite ↻',
};

export function RobotParcoursGame() {
  const palette = NEON_PALETTE.green;
  const [levelNum, setLevelNum] = useState<number>(1);
  const [completedLevels, setCompletedLevels] = useState<number[]>(
    () => loadAlgoProgress()['robot-parcours'] ?? []
  );

  const level = ROBOT_LEVELS[levelNum - 1];

  const [program, setProgram] = useState<RobotBlock[]>([]);
  const [activeLoopIdx, setActiveLoopIdx] = useState<number | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [robotPos, setRobotPos] = useState(level.start);
  const [robotDir, setRobotDir] = useState<RobotDir>(level.startDir);
  const [collectedGems, setCollectedGems] = useState<string[]>([]);
  const [runningBlockIdx, setRunningBlockIdx] = useState<number>(-1);
  const [status, setStatus] = useState<
    null | { kind: 'win' | 'fail'; message: string }
  >(null);
  const [showHint, setShowHint] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const resetPosition = useCallback(
    (targetLevel = level) => {
      clearTimers();
      setIsRunning(false);
      setRobotPos(targetLevel.start);
      setRobotDir(targetLevel.startDir);
      setCollectedGems([]);
      setRunningBlockIdx(-1);
      setStatus(null);
    },
    [clearTimers, level]
  );

  useEffect(() => {
    const nextLvl = ROBOT_LEVELS[levelNum - 1];
    clearTimers();
    setProgram([]);
    setActiveLoopIdx(null);
    setShowHint(false);
    setIsRunning(false);
    setRobotPos(nextLvl.start);
    setRobotDir(nextLvl.startDir);
    setCollectedGems([]);
    setRunningBlockIdx(-1);
    setStatus(null);
  }, [levelNum, clearTimers]);

  useEffect(() => clearTimers, [clearTimers]);

  function addSimpleCmd(cmd: SimpleRobotCmd) {
    if (isRunning) return;
    resetPosition();

    // If a loop is selected, append inside that loop body (max 4 commands per loop)
    if (activeLoopIdx !== null && program[activeLoopIdx]?.type === 'REPETER') {
      const target = program[activeLoopIdx];
      if (target.type === 'REPETER' && target.body.length < 4) {
        setProgram((prev) =>
          prev.map((blk, i) =>
            i === activeLoopIdx && blk.type === 'REPETER'
              ? { ...blk, body: [...blk.body, cmd] }
              : blk
          )
        );
        playSlicePop(true);
      }
      return;
    }

    if (program.length >= level.maxBlocks) return;
    setProgram((prev) => [...prev, { type: cmd }]);
    playSlicePop(true);
  }

  function addLoopBlock(times: 2 | 3 | 4) {
    if (isRunning || !level.allowLoops || program.length >= level.maxBlocks) return;
    resetPosition();
    const newIndex = program.length;
    setProgram((prev) => [...prev, { type: 'REPETER', times, body: [] }]);
    setActiveLoopIdx(newIndex);
    playSlicePop(true);
  }

  function removeBlock(idx: number) {
    if (isRunning) return;
    resetPosition();
    setProgram((prev) => prev.filter((_, i) => i !== idx));
    if (activeLoopIdx === idx) setActiveLoopIdx(null);
    else if (activeLoopIdx !== null && activeLoopIdx > idx) {
      setActiveLoopIdx(activeLoopIdx - 1);
    }
    playSlicePop(false);
  }

  function removeCmdFromLoop(loopIdx: number, subIdx: number) {
    if (isRunning) return;
    resetPosition();
    setProgram((prev) =>
      prev.map((blk, i) =>
        i === loopIdx && blk.type === 'REPETER'
          ? { ...blk, body: blk.body.filter((_, j) => j !== subIdx) }
          : blk
      )
    );
    playSlicePop(false);
  }

  function handleRun() {
    if (isRunning || program.length === 0) return;
    clearTimers();
    setStatus(null);
    setIsRunning(true);
    setActiveLoopIdx(null);

    const sim = simulateRobotProgram(level, program);
    const stepDelay = 340;

    sim.trace.forEach((step, idx) => {
      const id = window.setTimeout(() => {
        setRobotPos(step.pos);
        setRobotDir(step.dir);
        setCollectedGems(step.collectedGems);
        setRunningBlockIdx(step.blockIndex);

        if (idx === sim.trace.length - 1) {
          if (sim.success) {
            setIsRunning(false);
            setStatus({
              kind: 'win',
              message: `Bravo ! Niveau ${level.level} réussi !`,
            });
            setBurstKey((k) => k + 1);
            const updated = markAlgoLevelDone('robot-parcours', level.level);
            setCompletedLevels(updated['robot-parcours'] ?? []);
            playUnlockFanfare();
          } else {
            const msg =
              sim.reason === 'wall'
                ? 'Aïe ! Mur laser touché — le niveau recommence depuis le début !'
                : sim.reason === 'bounds'
                ? 'Oups ! Sortie de grille — le niveau recommence depuis le début !'
                : sim.reason === 'missing-gems'
                ? 'Cristal manquant — le niveau recommence depuis le début !'
                : 'Le robot n’a pas atteint l’étoile — le niveau recommence depuis le début !';
            setStatus({ kind: 'fail', message: msg });
            playErrorBuzz();
            const resetId = window.setTimeout(() => {
              setRobotPos(level.start);
              setRobotDir(level.startDir);
              setCollectedGems([]);
              setRunningBlockIdx(-1);
              setProgram([]);
              setActiveLoopIdx(null);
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
      <CelebrationBurst triggerKey={burstKey} label="RÉUSSI !" />

      {/* Header & Progressive Levels */}
      <div className="border-b border-[#d5ddf7] bg-[#f7f9ff] p-5 sm:p-6 dark:border-[#1e2c61] dark:bg-[#060a1e]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#96a9e3]">
              Atelier 01 · Blocs & Boucles · {level.grade}
            </p>
            <h1 className={`mt-1 font-display text-2xl sm:text-3xl font-bold ${palette.headingText}`}>
              Parcours du Robot — {level.titre}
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
            levels={ROBOT_LEVELS}
            activeLevel={levelNum}
            completedLevels={completedLevels}
            couleur="green"
            onSelect={(n) => setLevelNum(n)}
          />
        </div>

        {showHint && (
          <p className="mt-3 rounded-xl border border-emerald-500/35 bg-emerald-50 px-4 py-2.5 text-sm font-bold text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
            Astuce : {level.hint}
          </p>
        )}
      </div>

      {/* Two-Zone Educational Sandbox: Grid Stage + Block Programming Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7 items-start">
        {/* Left: Interactive Grid Stage */}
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

          {/* Status Banner */}
          <div className="mt-4 min-h-[56px] w-full max-w-[430px]">
            {status?.kind === 'win' && (
              <div
                role="status"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/60 bg-emerald-100 px-4 py-3 text-sm font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200"
              >
                <span>{status.message}</span>
                {levelNum < ROBOT_LEVELS.length && (
                  <button
                    type="button"
                    onClick={() => setLevelNum((n) => n + 1)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-[#031c11] cursor-pointer"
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

        {/* Right: Block Palette + Program Queue */}
        <div className="lg:col-span-6 space-y-5">
          {/* Instruction Buttons */}
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
              1. Choisis tes blocs{' '}
              {activeLoopIdx !== null && (
                <span className="text-emerald-700 dark:text-emerald-300">
                  (Ajout dans la boucle #{activeLoopIdx + 1})
                </span>
              )}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2.5">
              <button
                type="button"
                disabled={isRunning}
                onClick={() => addSimpleCmd('AVANCER')}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 ${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText}`}
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
                <span>Avancer</span>
              </button>

              <button
                type="button"
                disabled={isRunning}
                onClick={() => addSimpleCmd('GAUCHE')}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 ${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText}`}
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Tourner à gauche</span>
              </button>

              <button
                type="button"
                disabled={isRunning}
                onClick={() => addSimpleCmd('DROITE')}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border-2 px-4 py-2 text-sm font-bold transition-colors cursor-pointer disabled:opacity-50 ${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText}`}
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                <span>Tourner à droite</span>
              </button>
            </div>

            {level.allowLoops && (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                  Boucles :
                </span>
                {([2, 3, 4] as const).map((times) => (
                  <button
                    key={times}
                    type="button"
                    disabled={isRunning}
                    onClick={() => addLoopBlock(times)}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border-2 border-[#6d28d9]/60 bg-[#f8f5ff] px-3 py-1.5 text-xs sm:text-sm font-bold text-[#4c1d95] hover:bg-[#efe8ff] dark:border-[#b94aff]/70 dark:bg-[#1a0c33] dark:text-[#d899ff] cursor-pointer disabled:opacity-50"
                  >
                    <Repeat className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Répéter ×{times}</span>
                  </button>
                ))}
                {activeLoopIdx !== null && (
                  <button
                    type="button"
                    onClick={() => setActiveLoopIdx(null)}
                    className="min-h-9 rounded-lg border border-[#c3cef2] bg-white px-2.5 text-xs font-bold text-[#25305c] dark:border-[#2e3f87] dark:bg-[#0e1538] dark:text-[#d5e0ff] cursor-pointer"
                  >
                    Sortir de la boucle
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Program Workspace */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
                2. Ton programme ({program.length} / {level.maxBlocks} blocs)
              </p>
              {program.length > 0 && (
                <button
                  type="button"
                  disabled={isRunning}
                  onClick={() => {
                    resetPosition();
                    setProgram([]);
                    setActiveLoopIdx(null);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 hover:underline dark:text-rose-300 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tout effacer</span>
                </button>
              )}
            </div>

            <div className="mt-2 min-h-[168px] rounded-xl border-2 border-dashed border-[#c3cef2] bg-[#f7f9ff] p-3 dark:border-[#263578] dark:bg-[#060a1e]">
              {program.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#586599] dark:text-[#8ea1db]">
                  Clique sur les boutons ci-dessus pour construire ton algorithme.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {program.map((blk, idx) => {
                    const isExecuting = runningBlockIdx === idx;
                    if (blk.type === 'REPETER') {
                      const isLoopSelected = activeLoopIdx === idx;
                      return (
                        <div
                          key={idx}
                          className={`w-full rounded-xl border-2 p-2.5 transition-all ${
                            isExecuting
                              ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/40'
                              : isLoopSelected
                              ? 'border-[#6d28d9] bg-[#f3ecff] dark:border-[#c066ff] dark:bg-[#221045]'
                              : 'border-[#6d28d9]/50 bg-white dark:border-[#b94aff]/50 dark:bg-[#130a29]'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setActiveLoopIdx(isLoopSelected ? null : idx)
                              }
                              className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[#5b21b6] dark:text-[#d899ff] cursor-pointer"
                            >
                              <Repeat className="h-4 w-4" aria-hidden="true" />
                              <span>Répéter ×{blk.times}</span>
                              <span className="text-xs font-normal opacity-80">
                                ({isLoopSelected ? 'Sélectionnée' : 'Cliquer pour remplir'})
                              </span>
                            </button>
                            <button
                              type="button"
                              aria-label={`Supprimer la boucle ${idx + 1}`}
                              onClick={() => removeBlock(idx)}
                              className="rounded p-1 text-rose-600 hover:bg-rose-100 dark:text-rose-300 dark:hover:bg-rose-950/60 cursor-pointer"
                            >
                              <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                          <div className="mt-2 flex flex-wrap gap-1.5 pl-3">
                            {blk.body.length === 0 ? (
                              <span className="text-xs italic text-[#6370a6] dark:text-[#98a8db]">
                                Clique sur Avancer / Gauche / Droite pour remplir…
                              </span>
                            ) : (
                              blk.body.map((cmd, sIdx) => (
                                <button
                                  key={sIdx}
                                  type="button"
                                  onClick={() => removeCmdFromLoop(idx, sIdx)}
                                  className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/50 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200 cursor-pointer"
                                >
                                  <span>{CMD_LABELS[cmd]}</span>
                                  <X className="h-3 w-3 opacity-70" aria-hidden="true" />
                                </button>
                              ))
                            )}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => removeBlock(idx)}
                        aria-label={`Supprimer ${CMD_LABELS[blk.type]}`}
                        className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          isExecuting
                            ? 'border-amber-400 bg-amber-100 text-amber-950 scale-105 dark:bg-amber-500 dark:text-[#1a0e02]'
                            : 'border-[#087f4f]/50 bg-white text-[#055937] hover:border-rose-400 dark:border-[#00e676]/50 dark:bg-[#082418] dark:text-[#7bf7ba]'
                        }`}
                      >
                        <span className="tabular-nums opacity-65">{idx + 1}.</span>
                        <span>{CMD_LABELS[blk.type]}</span>
                        <X className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Primary Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={isRunning || program.length === 0}
              onClick={handleRun}
              className={`inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-2.5 font-display text-base font-bold transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer ${palette.solidAction}`}
            >
              <Play className="h-4 w-4" aria-hidden="true" />
              <span>{isRunning ? 'Exécution…' : 'Exécuter le programme'}</span>
            </button>

            <button
              type="button"
              disabled={isRunning}
              onClick={() => resetPosition()}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2.5 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Replacer le robot</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
