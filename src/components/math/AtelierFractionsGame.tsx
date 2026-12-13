import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cookie,
  FlaskConical,
  Lock,
  Pizza,
  RotateCcw,
  Sparkles,
  Trophy,
  Unlock,
  XCircle,
} from 'lucide-react';
import {
  ATELIER_WORLDS,
  type AtelierQuestion,
  type AtelierWorldId,
  generateAtelierQuestion,
} from '../../utils/fractionGames';
import { NEON_PALETTE } from '../../utils/neonPalette';
import {
  playErrorBuzz,
  playSuccessChime,
  playUnlockFanfare,
} from '../../utils/retroSound';
import { FractionNotation, FractionVisual } from './FractionVisual';
import { CelebrationBurst } from './CelebrationBurst';

interface AtelierProgress {
  unlockedCount: number; // 1 = Pizzeria only, 2 = +Chocolaterie, 3 = +Labo
  wins: Record<AtelierWorldId, number>;
}

const STORAGE_KEY = 'infotram-fractions-atelier';

function loadProgress(): AtelierProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<AtelierProgress>;
      return {
        unlockedCount: Math.max(1, Math.min(3, parsed.unlockedCount ?? 1)),
        wins: {
          pizzeria: parsed.wins?.pizzeria ?? 0,
          chocolaterie: parsed.wins?.chocolaterie ?? 0,
          labo: parsed.wins?.labo ?? 0,
        },
      };
    }
  } catch {
    // Ignore storage errors
  }
  return {
    unlockedCount: 1,
    wins: { pizzeria: 0, chocolaterie: 0, labo: 0 },
  };
}

export function AtelierFractionsGame() {
  const [progress, setProgress] = useState<AtelierProgress>(loadProgress);
  const [freeAccess, setFreeAccess] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const [activeWorld, setActiveWorld] = useState<AtelierWorldId | null>(null);
  const [question, setQuestion] = useState<AtelierQuestion | null>(null);
  const [questionKey, setQuestionKey] = useState(0);
  const [chosenNum, setChosenNum] = useState<number | null>(null);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [justUnlockedWorld, setJustUnlockedWorld] = useState<string | null>(null);
  const [burstKey, setBurstKey] = useState(0);
  const [burstLabel, setBurstLabel] = useState('BRAVO !');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  function startWorld(worldId: AtelierWorldId) {
    setActiveWorld(worldId);
    setJustUnlockedWorld(null);
    setBurstKey(0);
    loadNext(worldId);
  }

  function loadNext(worldId: AtelierWorldId) {
    setQuestion(generateAtelierQuestion(worldId));
    setQuestionKey((k) => k + 1);
    setChosenNum(null);
    setStatus('playing');
    setJustUnlockedWorld(null);
  }

  function handleAnswer(num: number) {
    if (!question || !activeWorld || status !== 'playing') return;
    setChosenNum(num);
    if (num === question.expectedNum) {
      setStatus('correct');
      const worldIndex = ATELIER_WORLDS.findIndex((w) => w.id === activeWorld);
      const worldMeta = ATELIER_WORLDS[worldIndex];

      let unlockedNext = false;
      setProgress((prev) => {
        const nextWins = prev.wins[activeWorld] + 1;
        let nextUnlocked = prev.unlockedCount;
        if (
          nextWins >= worldMeta.winsToUnlockNext &&
          prev.unlockedCount <= worldIndex + 1 &&
          worldIndex + 2 <= ATELIER_WORLDS.length
        ) {
          nextUnlocked = worldIndex + 2;
          unlockedNext = true;
          setJustUnlockedWorld(ATELIER_WORLDS[worldIndex + 1].titre);
        }
        return {
          unlockedCount: nextUnlocked,
          wins: {
            ...prev.wins,
            [activeWorld]: nextWins,
          },
        };
      });

      setBurstLabel(unlockedNext ? 'ATELIER DÉBLOQUÉ !' : 'EXCELLENT !');
      setBurstKey((k) => k + 1);
      if (unlockedNext) {
        playUnlockFanfare();
      } else {
        playSuccessChime(2);
      }
    } else {
      setStatus('wrong');
      playErrorBuzz();
    }
  }

  function handleResetProgress() {
    setProgress({
      unlockedCount: 1,
      wins: { pizzeria: 0, chocolaterie: 0, labo: 0 },
    });
    setConfirmReset(false);
  }

  const worldIcons: Record<AtelierWorldId, typeof Pizza> = {
    pizzeria: Pizza,
    chocolaterie: Cookie,
    labo: FlaskConical,
  };

  // ---------------------------------------------------------------------------
  // WORLD SELECTION SCREEN (3 Animated Adventure Cards)
  // ---------------------------------------------------------------------------
  if (!activeWorld || !question) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="mx-auto max-w-5xl rounded-2xl border-2 border-[#6d28d9]/40 bg-white p-6 sm:p-8 shadow-sm dark:border-[#b94aff]/45 dark:bg-[#0b102b] dark:shadow-[0_0_24px_rgba(185,74,255,0.16)]"
      >
        <div className="text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#6d28d9] dark:text-[#d085ff]">
            L’Atelier des Fractions
          </h2>
          <p className="mt-1.5 text-base text-[#3b4778] dark:text-[#b9c6f2]">
            Choisis ton aventure pour commencer ! Réussis 5 calculs pour débloquer l’atelier suivant.
          </p>
        </div>

        {/* 3 World Cards */}
        <div className="mt-7 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ATELIER_WORLDS.map((world, idx) => {
            const isUnlocked = freeAccess || idx < progress.unlockedCount;
            const wins = progress.wins[world.id];
            const palette = NEON_PALETTE[world.couleur];
            const Icon = worldIcons[world.id];
            const isCompleted = wins >= world.winsToUnlockNext;
            const pct = Math.min(100, Math.round((wins / world.winsToUnlockNext) * 100));

            return (
              <motion.div
                key={world.id}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: idx * 0.09, type: 'spring', stiffness: 290, damping: 22 }}
                whileHover={isUnlocked ? { y: -6, scale: 1.02 } : undefined}
                className={`relative flex flex-col items-center rounded-2xl border-2 p-6 text-center transition-colors ${
                  isUnlocked
                    ? `bg-[#f8faff] dark:bg-[#111942] ${palette.columnBorder} ${palette.columnGlow}`
                    : 'border-[#d3dbf5] bg-[#f3f5fc] opacity-75 dark:border-[#1f2a5c] dark:bg-[#0d1330]/80'
                }`}
              >
                {/* Number badge */}
                <span
                  className={`absolute left-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border-2 font-display text-sm font-bold ${
                    isUnlocked
                      ? `${palette.columnBorder} ${palette.headingText} bg-white dark:bg-[#0a102b]`
                      : 'border-[#b9c4e8] text-[#6d79a6] dark:border-[#2a3770] dark:text-[#6e7db3]'
                  }`}
                >
                  {world.numero}
                </span>

                {/* Age label */}
                <span className="absolute right-4 top-4 text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                  {world.niveaux}
                </span>

                {/* Floating Center Emblem */}
                <div
                  className={`mt-6 flex h-16 w-16 items-center justify-center rounded-full border-2 ${
                    isUnlocked
                      ? `${palette.columnBorder} bg-white dark:bg-[#0a102b] animate-float-gentle`
                      : 'border-[#c5cff0] bg-[#e9eeff] dark:border-[#28356e] dark:bg-[#141c45]'
                  }`}
                >
                  {isUnlocked ? (
                    <Icon
                      className={`h-8 w-8 ${palette.headingText}`}
                      aria-hidden="true"
                    />
                  ) : (
                    <Lock
                      className="h-7 w-7 text-[#6d79a6] dark:text-[#6e7db3]"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <h3
                  className={`mt-4 font-display text-2xl font-bold ${
                    isUnlocked
                      ? 'text-[#111633] dark:text-white'
                      : 'text-[#5b6794] dark:text-[#7888bd]'
                  }`}
                >
                  {world.titre}
                </h3>
                <p className="mt-1.5 flex-1 text-sm text-[#4a578a] dark:text-[#a8b6e8]">
                  {world.sousTitre}
                </p>

                {/* Animated Progress Bar */}
                <div className="mt-4 w-full">
                  <div className="flex justify-between text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6] tabular-nums mb-1.5">
                    <span>{isCompleted ? 'Maîtrisé' : 'Progression'}</span>
                    <span>
                      {Math.min(wins, world.winsToUnlockNext)} / {world.winsToUnlockNext}
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#dce4fa] dark:bg-[#1a2454]">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, ease: 'easeOut' }}
                      className={`h-full rounded-full ${palette.topBar}`}
                    />
                  </div>
                </div>

                <motion.button
                  type="button"
                  disabled={!isUnlocked}
                  whileHover={isUnlocked ? { scale: 1.03 } : undefined}
                  whileTap={isUnlocked ? { scale: 0.96 } : undefined}
                  onClick={() => startWorld(world.id)}
                  className={`mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 font-display text-sm font-bold tracking-wider transition-colors ${
                    isUnlocked
                      ? `${palette.solidAction} cursor-pointer`
                      : 'bg-[#d8e0f7] text-[#6d79a6] dark:bg-[#1b2452] dark:text-[#6c7bb0] cursor-not-allowed'
                  }`}
                >
                  {isUnlocked ? (
                    <>
                      <span>COMMENCER</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  ) : (
                    <>
                      <Lock className="h-4 w-4" aria-hidden="true" />
                      <span>VERROUILLÉ</span>
                    </>
                  )}
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Footer controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#dfe5fa] pt-5 dark:border-[#1f2b5e]">
          <button
            type="button"
            aria-pressed={freeAccess}
            onClick={() => setFreeAccess((prev) => !prev)}
            className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#c3cef2] bg-[#f5f8ff] px-4 py-2 text-xs sm:text-sm font-bold text-[#25305c] hover:bg-[#e8efff] dark:border-[#2e3f87] dark:bg-[#111942] dark:text-[#dce4ff] cursor-pointer"
          >
            <Unlock className="h-4 w-4" aria-hidden="true" />
            <span>
              {freeAccess
                ? 'Mode Accès Libre activé (tous les ateliers ouverts)'
                : 'Ouvrir tous les ateliers (Accès CM2 – 6ème)'}
            </span>
          </button>

          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex min-h-10 items-center gap-1.5 text-xs sm:text-sm font-bold text-[#5b6896] hover:text-rose-600 dark:text-[#8ea1de] dark:hover:text-rose-400 cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Réinitialiser la progression</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-rose-700 dark:text-rose-300">
                Remettre à zéro ?
              </span>
              <button
                type="button"
                onClick={handleResetProgress}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                Oui
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#c3cef2] px-3 py-1.5 text-xs font-bold text-[#25305c] dark:border-[#2e3f87] dark:text-white cursor-pointer"
              >
                Non
              </button>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  // ---------------------------------------------------------------------------
  // ACTIVE WORLD EXERCISE SCREEN
  // ---------------------------------------------------------------------------
  const worldMeta =
    ATELIER_WORLDS.find((w) => w.id === activeWorld) ?? ATELIER_WORLDS[0];
  const palette = NEON_PALETTE[worldMeta.couleur];
  const currentWins = progress.wins[activeWorld];

  const visualNum =
    status === 'playing'
      ? question.left.num
      : question.kind === 'complement'
        ? question.targetDen
        : question.expectedNum;
  const visualDen = status === 'playing' ? question.left.den : question.targetDen;

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfd7f5] bg-white px-5 py-3.5 dark:border-[#24326e] dark:bg-[#0c1230]">
        <button
          type="button"
          onClick={() => setActiveWorld(null)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f4f7ff] px-3.5 py-1.5 text-sm font-bold text-[#18214a] hover:bg-[#e6eeff] dark:border-[#30428a] dark:bg-[#131c4a] dark:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Ateliers</span>
        </button>

        <div className="flex items-center gap-4 text-sm sm:text-base font-bold tabular-nums">
          <span className={palette.headingText}>{worldMeta.titre}</span>
          <motion.span
            key={currentWins}
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300"
          >
            <Trophy className="h-4 w-4" aria-hidden="true" />
            Réussites : {currentWins} / {worldMeta.winsToUnlockNext}
          </motion.span>
        </div>
      </div>

      {/* Exercise Card */}
      <div
        className={`relative overflow-hidden rounded-2xl border-2 bg-white p-6 sm:p-8 text-center dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow} ${
          status === 'wrong' ? 'animate-shake-wrong' : ''
        }`}
      >
        <CelebrationBurst triggerKey={burstKey} label={burstLabel} />

        <AnimatePresence mode="wait">
          <motion.div
            key={questionKey}
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 24 }}
          >
            <p className="text-sm font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
              {worldMeta.sousTitre}
            </p>
            <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#111633] dark:text-white">
              {question.prompt}
            </h3>

            {/* Visual Support + Equation */}
            <div className="mt-6 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
              <div className="flex flex-col items-center gap-2">
                <FractionVisual
                  shape={question.shape}
                  num={visualNum}
                  den={visualDen}
                  size={170}
                />
                <span className="text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6] tabular-nums">
                  {status === 'playing'
                    ? `Départ : ${question.left.num}/${question.left.den}`
                    : `Résultat : ${visualNum}/${visualDen}`}
                </span>
              </div>

              {/* Mathematical Equation */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 rounded-2xl border border-[#cfd7f5] bg-[#f7f9ff] px-6 py-5 text-[#111633] dark:border-[#273678] dark:bg-[#0e1538] dark:text-white">
                <FractionNotation
                  num={question.left.num}
                  den={question.left.den}
                  size="lg"
                />

                {question.kind === 'equivalence' && (
                  <>
                    <span className="font-display text-3xl font-bold">=</span>
                    <FractionNotation
                      num={status === 'playing' ? '?' : question.expectedNum}
                      den={question.targetDen}
                      size="lg"
                      highlightNum={status === 'playing'}
                    />
                  </>
                )}

                {(question.kind === 'addition' || question.kind === 'soustraction') &&
                  question.right && (
                    <>
                      <span className={`font-display text-3xl font-bold ${palette.headingText}`}>
                        {question.operator}
                      </span>
                      <FractionNotation
                        num={question.right.num}
                        den={question.right.den}
                        size="lg"
                      />
                      <span className="font-display text-3xl font-bold">=</span>
                      <FractionNotation
                        num={status === 'playing' ? '?' : question.expectedNum}
                        den={question.targetDen}
                        size="lg"
                        highlightNum={status === 'playing'}
                      />
                    </>
                  )}

                {question.kind === 'complement' && (
                  <>
                    <span className={`font-display text-3xl font-bold ${palette.headingText}`}>
                      +
                    </span>
                    <FractionNotation
                      num={status === 'playing' ? '?' : question.expectedNum}
                      den={question.targetDen}
                      size="lg"
                      highlightNum={status === 'playing'}
                    />
                    <span className="font-display text-3xl font-bold">=</span>
                    <span className="font-display text-4xl font-bold">1</span>
                  </>
                )}
              </div>
            </div>

            {/* 4 Choice Buttons */}
            <p className="mt-7 text-sm font-bold text-[#4a578a] dark:text-[#a8b6e8]">
              Choisis la bonne fraction pour remplacer le « ? » :
            </p>
            <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-xl mx-auto">
              {question.choices.map((cand, idx) => {
                const isExpected = cand === question.expectedNum;
                const isChosen = cand === chosenNum;

                let btnStyle =
                  'border-[#c3cef2] bg-[#f7f9ff] text-[#111633] hover:border-[#6d28d9] hover:bg-[#f3ebff] dark:border-[#2e3f87] dark:bg-[#111942] dark:text-white dark:hover:border-[#c066ff]';
                if (status !== 'playing') {
                  if (isExpected) {
                    btnStyle =
                      'border-emerald-500 bg-emerald-100 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/75 dark:text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.35)]';
                  } else if (isChosen) {
                    btnStyle =
                      'border-rose-500 bg-rose-100 text-rose-900 dark:border-rose-400 dark:bg-rose-950/75 dark:text-rose-200';
                  } else {
                    btnStyle =
                      'border-[#d7def7] bg-[#f7f9ff] text-[#6a76a3] opacity-55 dark:border-[#212e66] dark:bg-[#0e1538] dark:text-[#7c8cc4]';
                  }
                }

                return (
                  <motion.button
                    key={cand}
                    type="button"
                    disabled={status !== 'playing'}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + idx * 0.05, type: 'spring', stiffness: 360, damping: 22 }}
                    whileHover={status === 'playing' ? { scale: 1.05, y: -3 } : undefined}
                    whileTap={status === 'playing' ? { scale: 0.94 } : undefined}
                    onClick={() => handleAnswer(cand)}
                    className={`flex min-h-20 items-center justify-center rounded-xl border-2 px-4 py-3 transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <FractionNotation num={cand} den={question.targetDen} size="md" />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Newly Unlocked World Celebration */}
        <AnimatePresence>
          {justUnlockedWorld && (
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 18 }}
              className="mt-5 inline-flex items-center gap-2 rounded-xl border-2 border-amber-400 bg-amber-50 px-5 py-2.5 text-sm sm:text-base font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200 shadow-[0_0_20px_rgba(251,191,36,0.3)]"
            >
              <Sparkles className="h-5 w-5 text-amber-500 animate-spin" aria-hidden="true" />
              <span>Nouvel atelier débloqué : {justUnlockedWorld} !</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Instant Explanation Feedback */}
        <AnimatePresence>
          {status !== 'playing' && (
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ type: 'spring', stiffness: 360, damping: 24 }}
              className={`mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border-2 p-4 text-left ${
                status === 'correct'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/45'
                  : 'border-rose-500 bg-rose-50 dark:bg-rose-950/45'
              }`}
            >
              <div className="flex items-start gap-3">
                {status === 'correct' ? (
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-400"
                    aria-hidden="true"
                  />
                ) : (
                  <XCircle
                    className="mt-0.5 h-6 w-6 shrink-0 text-rose-600 dark:text-rose-400"
                    aria-hidden="true"
                  />
                )}
                <div>
                  <p
                    className={`font-display text-lg font-bold ${
                      status === 'correct'
                        ? 'text-emerald-800 dark:text-emerald-300'
                        : 'text-rose-800 dark:text-rose-300'
                    }`}
                  >
                    {status === 'correct' ? 'Excellent calcul !' : 'Voici comment trouver :'}
                  </p>
                  <p className="text-sm sm:text-base text-[#293461] dark:text-[#dce4ff]">
                    {question.explication}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => loadNext(activeWorld)}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#111633] px-5 py-2 text-sm font-bold text-white hover:bg-[#242e61] dark:bg-white dark:text-[#070a1c] dark:hover:bg-[#dce6ff] cursor-pointer"
              >
                <span>Calcul suivant</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
