import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Sparkles, XCircle } from 'lucide-react';
import {
  SUITES_LEVELS,
  type SequenceToken,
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
  NeonShapeBadge,
} from './AlgoShared';

function TokenVisual({ token }: { token: SequenceToken }) {
  if (token.kind === 'number') {
    return (
      <span className="font-display text-2xl sm:text-3xl font-bold tabular-nums text-[#111633] dark:text-white">
        {token.value}
      </span>
    );
  }
  return <NeonShapeBadge shape={token.shape} color={token.color} size="md" />;
}

export function SuitesLogiquesGame() {
  const palette = NEON_PALETTE.magenta;
  const [levelNum, setLevelNum] = useState<number>(1);
  const [completedLevels, setCompletedLevels] = useState<number[]>(
    () => loadAlgoProgress()['suites-logiques'] ?? []
  );

  const level = SUITES_LEVELS[levelNum - 1];
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [wrongChoice, setWrongChoice] = useState<number | null>(null);
  const [resetMessage, setResetMessage] = useState<string | null>(null);
  const [isResetting, setIsResetting] = useState(false);
  const [solved, setSolved] = useState(false);
  const [levelDone, setLevelDone] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const resetTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (resetTimerRef.current !== null) {
      window.clearTimeout(resetTimerRef.current);
      resetTimerRef.current = null;
    }
    setPuzzleIdx(0);
    setSelectedChoice(null);
    setWrongChoice(null);
    setResetMessage(null);
    setIsResetting(false);
    setSolved(false);
    setLevelDone(false);
  }, [levelNum]);

  useEffect(
    () => () => {
      if (resetTimerRef.current !== null) {
        window.clearTimeout(resetTimerRef.current);
      }
    },
    []
  );

  const puzzle = level.puzzles[puzzleIdx];

  function handlePick(choiceIdx: number) {
    if (solved || isResetting) return;
    if (choiceIdx === puzzle.answerIndex) {
      setSelectedChoice(choiceIdx);
      setWrongChoice(null);
      setResetMessage(null);
      setSolved(true);
      setBurstKey((k) => k + 1);
      if (puzzleIdx === level.puzzles.length - 1) {
        setLevelDone(true);
        const updated = markAlgoLevelDone('suites-logiques', level.level);
        setCompletedLevels(updated['suites-logiques'] ?? []);
        playUnlockFanfare();
      } else {
        playSuccessChime(puzzleIdx + 1);
      }
    } else {
      setWrongChoice(choiceIdx);
      setIsResetting(true);
      setResetMessage(
        'Erreur ! Tu dois recommencer le niveau depuis le Défi 1.'
      );
      playErrorBuzz();
      resetTimerRef.current = window.setTimeout(() => {
        setPuzzleIdx(0);
        setSelectedChoice(null);
        setWrongChoice(null);
        setSolved(false);
        setLevelDone(false);
        setIsResetting(false);
      }, 950);
    }
  }

  function handleNextPuzzle() {
    if (puzzleIdx + 1 < level.puzzles.length) {
      setPuzzleIdx((i) => i + 1);
      setSelectedChoice(null);
      setWrongChoice(null);
      setSolved(false);
    } else if (levelNum < SUITES_LEVELS.length) {
      setLevelNum((n) => n + 1);
    }
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#090f28] ${palette.columnBorder} ${palette.columnGlow}`}
    >
      <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />
      <CelebrationBurst triggerKey={burstKey} label="BIEN VU !" />

      {/* Header */}
      <div className="border-b border-[#d5ddf7] bg-[#f7f9ff] p-5 sm:p-6 dark:border-[#1e2c61] dark:bg-[#060a1e]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#96a9e3]">
              Atelier 03 · Logique & Motifs · {level.grade}
            </p>
            <h1 className={`mt-1 font-display text-2xl sm:text-3xl font-bold ${palette.headingText}`}>
              Suites & Motifs Néon — {level.titre}
            </h1>
          </div>
          <p className="text-sm font-bold text-[#4a578a] dark:text-[#a2b3e8] tabular-nums">
            Défi {puzzleIdx + 1} sur {level.puzzles.length}
          </p>
        </div>

        <div className="mt-4">
          <AlgoLevelSelector
            levels={SUITES_LEVELS}
            activeLevel={levelNum}
            completedLevels={completedLevels}
            couleur="magenta"
            onSelect={(n) => setLevelNum(n)}
          />
        </div>
      </div>

      {/* Puzzle Body */}
      <div className="p-6 sm:p-8 max-w-4xl mx-auto">
        <p className="text-center text-lg sm:text-xl font-bold text-[#111633] dark:text-white">
          {puzzle.prompt}
        </p>

        {/* Sequence Strip */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 rounded-2xl border-2 border-[#d3dcf7] bg-[#f7f9ff] p-5 sm:p-6 dark:border-[#243475] dark:bg-[#060b21]">
          {puzzle.items.map((tok, idx) => {
            if (tok === null) {
              const revealed = solved && selectedChoice !== null ? puzzle.choices[selectedChoice] : null;
              return (
                <motion.div
                  key={`missing-${idx}`}
                  animate={!solved ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                  transition={{ repeat: !solved ? Infinity : 0, duration: 1.6 }}
                  className={`flex h-20 w-20 sm:h-22 sm:w-22 items-center justify-center rounded-2xl border-2 ${
                    solved
                      ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50'
                      : 'border-dashed border-[#c8148c] bg-[#fff5fb] dark:border-[#ff2bd6] dark:bg-[#220a2e]'
                  }`}
                >
                  {revealed ? (
                    <TokenVisual token={revealed} />
                  ) : (
                    <span className="font-display text-3xl font-bold text-[#c8148c] dark:text-[#ff4ee0]">
                      ?
                    </span>
                  )}
                </motion.div>
              );
            }
            return (
              <div
                key={idx}
                className="flex h-20 w-20 sm:h-22 sm:w-22 items-center justify-center rounded-2xl border-2 border-[#cfd7f5] bg-white dark:border-[#233270] dark:bg-[#0e1538]"
              >
                <TokenVisual token={tok} />
              </div>
            );
          })}
        </div>

        {/* 4 Answer Choices */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {puzzle.choices.map((choice, idx) => {
            const isCorrectPick = solved && idx === puzzle.answerIndex;
            const isWrongPick = wrongChoice === idx;
            const ariaName =
              choice.kind === 'number' ? `Choisir ${choice.value}` : `Choisir ${choice.label}`;
            return (
              <button
                key={idx}
                type="button"
                disabled={solved}
                aria-label={ariaName}
                onClick={() => handlePick(idx)}
                className={`flex min-h-24 flex-col items-center justify-center gap-1.5 rounded-2xl border-2 p-4 transition-all cursor-pointer disabled:cursor-default ${
                  isCorrectPick
                    ? 'border-emerald-500 bg-emerald-50 scale-[1.03] dark:bg-emerald-950/50'
                    : isWrongPick
                    ? 'border-rose-500 bg-rose-50 animate-shake-wrong dark:bg-rose-950/40'
                    : `${palette.buttonBorder} ${palette.buttonBg} hover:-translate-y-0.5`
                }`}
              >
                <TokenVisual token={choice} />
                {choice.kind === 'shape' && (
                  <span className="text-xs font-bold text-[#4a578a] dark:text-[#b4c4f2]">
                    {choice.label}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Rule Explanation & Progression */}
        <div className="mt-6 min-h-[72px]">
          {resetMessage && !solved && (
            <div
              role="status"
              className="flex items-center justify-center gap-2 rounded-xl border border-rose-500/60 bg-rose-100 px-4 py-3 text-sm font-bold text-rose-900 dark:bg-rose-950/60 dark:text-rose-200"
            >
              <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
              <span>{resetMessage}</span>
            </div>
          )}

          {solved && (
            <div
              role="status"
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-emerald-500/60 bg-emerald-100 p-4 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100"
            >
              <div className="flex items-start gap-2.5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-300"
                  aria-hidden="true"
                />
                <div className="text-sm sm:text-base">
                  <p className="font-bold">
                    {levelDone
                      ? `Niveau ${level.level} terminé !`
                      : 'Bravo, règle trouvée !'}
                  </p>
                  <p className="mt-0.5 opacity-90">{puzzle.rule}</p>
                </div>
              </div>

              {(puzzleIdx + 1 < level.puzzles.length || levelNum < SUITES_LEVELS.length) && (
                <button
                  type="button"
                  onClick={handleNextPuzzle}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap cursor-pointer ${palette.solidAction}`}
                >
                  {levelDone && <Sparkles className="h-4 w-4" aria-hidden="true" />}
                  <span>
                    {puzzleIdx + 1 < level.puzzles.length
                      ? 'Suite suivante'
                      : `Passer au Niveau ${levelNum + 1}`}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
