import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, CheckCircle2, Inbox, RotateCcw, XCircle } from 'lucide-react';
import {
  CONDITIONS_LEVELS,
  evaluateConditionLevel,
  type BinId,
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

export function ConditionsGame() {
  const palette = NEON_PALETTE.violet;
  const [levelNum, setLevelNum] = useState<number>(1);
  const [completedLevels, setCompletedLevels] = useState<number[]>(
    () => loadAlgoProgress()['si-alors'] ?? []
  );

  const level = CONDITIONS_LEVELS[levelNum - 1];
  const [itemIdx, setItemIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<null | { kind: 'ok' | 'err'; text: string }>(
    null
  );
  const [won, setWon] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    setItemIdx(0);
    setMistakes(0);
    setFeedback(null);
    setWon(false);
  }, [levelNum]);

  const currentItem = level.items[itemIdx];

  function handleRouteToBin(binId: BinId) {
    if (won || !currentItem) return;
    const expected = evaluateConditionLevel(level.level, currentItem);
    if (binId === expected) {
      setFeedback({
        kind: 'ok',
        text: `Exact ! ${currentItem.label} va bien dans le Bac ${expected}.`,
      });
      if (itemIdx + 1 >= level.items.length) {
        setWon(true);
        setBurstKey((k) => k + 1);
        const updated = markAlgoLevelDone('si-alors', level.level);
        setCompletedLevels(updated['si-alors'] ?? []);
        playUnlockFanfare();
      } else {
        setItemIdx((i) => i + 1);
        playSuccessChime(itemIdx + 1);
      }
    } else {
      setMistakes((m) => m + 1);
      setItemIdx(0);
      setFeedback({
        kind: 'err',
        text: `Erreur ! « ${currentItem.label} » n’allait pas dans le Bac ${binId}. Tu recommences le niveau depuis l’Objet 1 !`,
      });
      playErrorBuzz();
    }
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#090f28] ${palette.columnBorder} ${palette.columnGlow}`}
    >
      <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />
      <CelebrationBurst triggerKey={burstKey} label="TRI PARFAIT !" />

      {/* Header */}
      <div className="border-b border-[#d5ddf7] bg-[#f7f9ff] p-5 sm:p-6 dark:border-[#1e2c61] dark:bg-[#060a1e]">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#96a9e3]">
              Atelier 04 · Conditions SI / ALORS / SINON · {level.grade}
            </p>
            <h1 className={`mt-1 font-display text-2xl sm:text-3xl font-bold ${palette.headingText}`}>
              L’Atelier des Conditions — {level.titre}
            </h1>
          </div>
          <p className="text-sm font-bold text-[#4a578a] dark:text-[#a2b3e8] tabular-nums">
            Objet {Math.min(itemIdx + 1, level.items.length)} / {level.items.length}
          </p>
        </div>

        <div className="mt-4">
          <AlgoLevelSelector
            levels={CONDITIONS_LEVELS}
            activeLevel={levelNum}
            completedLevels={completedLevels}
            couleur="violet"
            onSelect={(n) => setLevelNum(n)}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="p-5 sm:p-7 max-w-5xl mx-auto space-y-5">
        {won ? (
          <div className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-50 p-6 text-center dark:bg-emerald-950/40">
            <CheckCircle2
              className="mx-auto h-10 w-10 text-emerald-600 dark:text-emerald-300"
              aria-hidden="true"
            />
            <h2 className="mt-2 font-display text-2xl font-bold text-emerald-900 dark:text-emerald-200">
              Tous les objets ont été triés !
            </h2>
            <p className="mt-1 text-base text-[#293461] dark:text-[#d5e0ff]">
              {mistakes === 0
                ? 'Sans aucune erreur — ton processeur logique tourne à 100% !'
                : `Bien joué ! (${mistakes} essai${mistakes > 1 ? 's' : ''} corrigé${mistakes > 1 ? 's' : ''})`}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setItemIdx(0);
                  setMistakes(0);
                  setFeedback(null);
                  setWon(false);
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Rejouer ce niveau</span>
              </button>
              {levelNum < CONDITIONS_LEVELS.length && (
                <button
                  type="button"
                  onClick={() => setLevelNum((n) => n + 1)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2 text-sm font-bold cursor-pointer ${palette.solidAction}`}
                >
                  <span>Passer au Niveau {levelNum + 1}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        ) : (
          currentItem && (
            <>
              {/* Balanced 2-Column Stage: Rule Code + Current Object */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                <div className="md:col-span-7 flex flex-col justify-center rounded-2xl border-2 border-[#6d28d9]/35 bg-[#f8f5ff] p-4 sm:p-5 font-mono text-sm sm:text-base dark:border-[#b94aff]/45 dark:bg-[#140a29]">
                  <p className="mb-2 font-sans text-xs font-bold uppercase tracking-wider text-[#5b21b6] dark:text-[#d899ff]">
                    Règle du trieur automatique :
                  </p>
                  {level.codeLines.map((line, i) => (
                    <div
                      key={i}
                      className={`py-0.5 ${
                        line.startsWith('SI') || line.startsWith('SINON')
                          ? 'font-bold text-[#5b21b6] dark:text-[#d899ff]'
                          : 'text-[#1c2654] dark:text-[#e2ebff]'
                      }`}
                    >
                      {line}
                    </div>
                  ))}
                </div>

                <div className="md:col-span-5 flex flex-col items-center justify-center rounded-2xl border-2 border-[#cfd7f5] bg-[#f7f9ff] p-5 dark:border-[#243475] dark:bg-[#060b21]">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#96a9e3]">
                    Objet à trier maintenant
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentItem.id}
                      initial={{ opacity: 0, y: -12, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 12, scale: 0.92 }}
                      transition={{ duration: 0.2 }}
                      className="mt-3 flex flex-col items-center"
                    >
                      <NeonShapeBadge
                        shape={currentItem.shape}
                        color={currentItem.color}
                        number={currentItem.number}
                        size="lg"
                      />
                      <p className="mt-2.5 font-display text-xl font-bold text-[#111633] dark:text-white">
                        {currentItem.label}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Sorting Bins */}
              <div
                className={`grid grid-cols-1 gap-4 ${
                  level.bins.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
                }`}
              >
                {level.bins.map((bin) => (
                  <button
                    key={bin.id}
                    type="button"
                    onClick={() => handleRouteToBin(bin.id)}
                    className={`group flex min-h-24 flex-col items-center justify-center rounded-2xl border-2 p-5 text-center transition-all hover:-translate-y-0.5 cursor-pointer ${palette.buttonBorder} ${palette.buttonBg}`}
                  >
                    <div className="flex items-center gap-2">
                      <Inbox className={`h-5 w-5 ${palette.headingText}`} aria-hidden="true" />
                      <span className={`font-display text-2xl font-bold ${palette.buttonText}`}>
                        {bin.label}
                      </span>
                    </div>
                    <span className="mt-1 text-xs sm:text-sm font-bold text-[#4a578a] dark:text-[#b2c2f0]">
                      {bin.description}
                    </span>
                  </button>
                ))}
              </div>

              {/* Live Feedback */}
              <div className="min-h-[48px]">
                {feedback && (
                  <div
                    role="status"
                    className={`flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold ${
                      feedback.kind === 'ok'
                        ? 'border-emerald-500/50 bg-emerald-100 text-emerald-900 dark:bg-emerald-950/60 dark:text-emerald-200'
                        : 'border-rose-500/60 bg-rose-100 text-rose-900 dark:bg-rose-950/60 dark:text-rose-200'
                    }`}
                  >
                    {feedback.kind === 'ok' ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{feedback.text}</span>
                  </div>
                )}
              </div>
            </>
          )
        )}
      </div>
    </div>
  );
}
