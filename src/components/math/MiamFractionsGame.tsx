import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cookie,
  Dices,
  Flame,
  Pizza,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  type Fraction,
  MIAM_LEVELS,
  type MiamAgeLevel,
  type MiamQuestion,
  type MiamTheme,
  fractionToFrenchWords,
  generateMiamQuestion,
} from '../../utils/fractionGames';
import {
  playErrorBuzz,
  playSlicePop,
  playSuccessChime,
} from '../../utils/retroSound';
import { FractionNotation, FractionVisual } from './FractionVisual';
import { CelebrationBurst } from './CelebrationBurst';

export function MiamFractionsGame() {
  const [theme, setTheme] = useState<MiamTheme | null>(null);
  const [ageLevel, setAgeLevel] = useState<MiamAgeLevel>('ce2');
  const [question, setQuestion] = useState<MiamQuestion | null>(null);
  const [questionKey, setQuestionKey] = useState(0);

  // Interactive build mode state
  const [selectedParts, setSelectedParts] = useState<number[]>([]);
  // Feedback & celebration state
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [chosenChoice, setChosenChoice] = useState<Fraction | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [burstLabel, setBurstLabel] = useState('+10');

  const currentLevelMeta =
    MIAM_LEVELS.find((l) => l.id === ageLevel) ?? MIAM_LEVELS[0];

  function startWithTheme(picked: MiamTheme) {
    setTheme(picked);
    setScore(0);
    setStreak(0);
    setBurstKey(0);
    loadNext(picked, ageLevel, 'read');
  }

  function loadNext(
    activeTheme: MiamTheme,
    level: MiamAgeLevel,
    forceKind?: 'read' | 'build'
  ) {
    const next = generateMiamQuestion(activeTheme, level, forceKind);
    setQuestion(next);
    setQuestionKey((k) => k + 1);
    setSelectedParts([]);
    setChosenChoice(null);
    setStatus('playing');
  }

  function triggerWin() {
    const nextStreak = streak + 1;
    setStatus('correct');
    setScore((s) => s + 10);
    setStreak(nextStreak);
    setBurstLabel(nextStreak >= 3 ? `SÉRIE ×${nextStreak} !` : '+10');
    setBurstKey((k) => k + 1);
    playSuccessChime(nextStreak);
  }

  function triggerWrong() {
    setStatus('wrong');
    setStreak(0);
    playErrorBuzz();
  }

  function handleSelectChoice(choice: Fraction) {
    if (!question || status !== 'playing') return;
    setChosenChoice(choice);
    const ok =
      choice.num === question.target.num && choice.den === question.target.den;
    if (ok) {
      triggerWin();
    } else {
      triggerWrong();
    }
  }

  function handleTogglePart(index: number) {
    if (status !== 'playing') return;
    setSelectedParts((prev) => {
      const exists = prev.includes(index);
      playSlicePop(!exists);
      return exists ? prev.filter((i) => i !== index) : [...prev, index];
    });
  }

  function handleValidateBuild() {
    if (!question || status !== 'playing') return;
    if (selectedParts.length === question.expectedParts) {
      triggerWin();
    } else {
      triggerWrong();
    }
  }

  // ---------------------------------------------------------------------------
  // MENU SCREEN (4 Grade Levels CE2 -> 6ème + Pizzas / Chocolats / Mélange)
  // ---------------------------------------------------------------------------
  if (!theme || !question) {
    const menuItems: {
      id: MiamTheme;
      titre: string;
      sousTitre: string;
      icon: typeof Pizza;
      accent: string;
    }[] = [
      {
        id: 'pizzas',
        titre: 'Les Pizzas',
        sousTitre: 'Cercles ronds à découper et reconnaître',
        icon: Pizza,
        accent: 'text-amber-600 dark:text-amber-400',
      },
      {
        id: 'chocolats',
        titre: 'Les Chocolats',
        sousTitre: 'Rectangles longs et carrés de tablette',
        icon: Cookie,
        accent: 'text-orange-700 dark:text-orange-400',
      },
      {
        id: 'melange',
        titre: 'Mélange',
        sousTitre: 'Surprise ! Pizzas et chocolats mélangés',
        icon: Dices,
        accent: 'text-cyan-700 dark:text-cyan-300',
      },
    ];

    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="mx-auto max-w-2xl rounded-2xl border-2 border-[#007a99]/40 bg-white p-6 sm:p-8 shadow-sm dark:border-[#00e5ff]/45 dark:bg-[#0b102b] animate-neon-breathe"
      >
        <div className="text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#006b87] dark:text-[#2ef0ff]">
            Miam les Fractions !
          </h2>
          <p className="mt-1.5 text-base text-[#3b4778] dark:text-[#b9c6f2]">
            1. Choisis ton niveau de classe, puis 2. choisis ton thème gourmand :
          </p>
        </div>

        {/* 4-Level Progressive Grade Selector (CE2, CM1, CM2, 6ème) */}
        <div
          role="group"
          aria-label="Choisir la difficulté par niveau de classe"
          className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 rounded-xl border border-[#cfd7f5] bg-[#f5f8ff] p-2 dark:border-[#24326e] dark:bg-[#0e1538]"
        >
          {MIAM_LEVELS.map((lvl) => {
            const active = ageLevel === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                aria-pressed={active}
                onClick={() => setAgeLevel(lvl.id)}
                className={`flex flex-col items-center justify-center rounded-lg px-2.5 py-2.5 text-center transition-all cursor-pointer ${
                  active
                    ? 'bg-[#007a99] text-white shadow-sm dark:bg-[#00d4f0] dark:text-[#04141c]'
                    : 'text-[#2b3561] hover:bg-white dark:text-[#cbd6ff] dark:hover:bg-[#172152]'
                }`}
              >
                <span className="font-display text-base font-bold leading-tight">
                  {lvl.label}
                </span>
                <span
                  className={`mt-0.5 text-[11px] leading-tight ${
                    active
                      ? 'text-white/90 dark:text-[#04141c]/85 font-bold'
                      : 'text-[#556394] dark:text-[#98aae0]'
                  }`}
                >
                  {lvl.sousTitre}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-5 space-y-3">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                type="button"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.08 + idx * 0.07,
                  type: 'spring',
                  stiffness: 320,
                  damping: 24,
                }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => startWithTheme(item.id)}
                className="group flex w-full items-center justify-between gap-4 rounded-xl border-2 border-[#c3cef2] bg-[#f7f9ff] px-5 py-4 text-left transition-colors hover:border-[#007a99] dark:border-[#2a3b80] dark:bg-[#111942] dark:hover:border-[#00e5ff] cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#cfd7f5] bg-white dark:border-[#30428a] dark:bg-[#0a102b] animate-float-gentle">
                    <Icon className={`h-6 w-6 ${item.accent}`} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-[#006b87] dark:text-[#2ef0ff]">
                      {item.titre}
                    </p>
                    <p className="text-sm text-[#4a578a] dark:text-[#a8b6e8]">
                      {item.sousTitre}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-[#4a578a] transition-transform group-hover:translate-x-1.5 dark:text-[#7c94e0]"
                  aria-hidden="true"
                />
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    );
  }

  // ---------------------------------------------------------------------------
  // ACTIVE GAMEPLAY SCREEN (NO chosen-parts counter!)
  // ---------------------------------------------------------------------------
  const frenchReading = fractionToFrenchWords(question.target);
  const equivalenceExplanation = question.isEquivalenceChallenge
    ? ` (${question.target.num}/${question.target.den} = ${question.expectedParts}/${question.visualDen})`
    : '';

  return (
    <div className="mx-auto max-w-2xl space-y-5">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfd7f5] bg-white px-5 py-3.5 dark:border-[#24326e] dark:bg-[#0c1230]">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setTheme(null)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f4f7ff] px-3.5 py-1.5 text-sm font-bold text-[#18214a] hover:bg-[#e6eeff] dark:border-[#30428a] dark:bg-[#131c4a] dark:text-white cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Niveaux & thèmes</span>
          </button>
          <span className="text-xs sm:text-sm font-bold text-[#006b87] dark:text-[#2ef0ff]">
            Niveau {currentLevelMeta.label}
          </span>
        </div>

        <div className="flex items-center gap-5 text-sm sm:text-base font-bold tabular-nums">
          <motion.span
            key={score}
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300"
          >
            <Trophy className="h-4 w-4" aria-hidden="true" />
            Score : {score}
          </motion.span>
          <motion.span
            key={`streak-${streak}`}
            initial={streak > 0 ? { scale: 1.35 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 420, damping: 16 }}
            className={`inline-flex items-center gap-1 ${
              streak >= 3
                ? 'text-orange-600 dark:text-orange-400'
                : 'text-[#006b87] dark:text-[#2ef0ff]'
            }`}
          >
            {streak >= 3 ? (
              <Flame className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            )}
            Série : {streak}
          </motion.span>
        </div>
      </div>

      {/* Main Activity Card */}
      <div
        className={`relative overflow-hidden rounded-2xl border-2 border-[#007a99]/40 bg-white p-6 sm:p-8 text-center dark:border-[#00e5ff]/45 dark:bg-[#0b102b] animate-neon-breathe ${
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
            {question.kind === 'read' ? (
              <>
                <p className="text-sm font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
                  {question.isEquivalenceChallenge
                    ? 'Défi équivalence · Simplifie ou reconnais la fraction'
                    : 'Observation · Lis la fraction'}
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-[#111633] dark:text-white">
                  Quelle fraction {question.shape === 'pizza' ? 'de la pizza' : 'du chocolat'} est servie ?
                </h3>

                <motion.div
                  initial={{ scale: 0.78, rotate: -6, opacity: 0 }}
                  animate={{ scale: 1, rotate: 0, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                  className="my-6 flex justify-center"
                >
                  <FractionVisual
                    shape={question.shape}
                    num={question.expectedParts}
                    den={question.visualDen}
                    size={205}
                  />
                </motion.div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {question.choices.map((choice, idx) => {
                    const isTarget =
                      choice.num === question.target.num && choice.den === question.target.den;
                    const isChosen =
                      chosenChoice?.num === choice.num && chosenChoice?.den === choice.den;

                    let btnStyle =
                      'border-[#c3cef2] bg-[#f7f9ff] text-[#111633] hover:border-[#007a99] hover:bg-[#e8f4ff] dark:border-[#2e3f87] dark:bg-[#111942] dark:text-white dark:hover:border-[#00e5ff]';
                    if (status !== 'playing') {
                      if (isTarget) {
                        btnStyle =
                          'border-emerald-500 bg-emerald-100 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/75 dark:text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.35)]';
                      } else if (isChosen) {
                        btnStyle =
                          'border-rose-500 bg-rose-100 text-rose-900 dark:border-rose-400 dark:bg-rose-950/75 dark:text-rose-200';
                      } else {
                        btnStyle =
                          'border-[#d7def7] bg-[#f7f9ff] text-[#6a76a3] opacity-60 dark:border-[#212e66] dark:bg-[#0e1538] dark:text-[#7c8cc4]';
                      }
                    }

                    return (
                      <motion.button
                        key={`${choice.num}/${choice.den}`}
                        type="button"
                        disabled={status !== 'playing'}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.05 + idx * 0.05,
                          type: 'spring',
                          stiffness: 360,
                          damping: 22,
                        }}
                        whileHover={status === 'playing' ? { scale: 1.05, y: -3 } : undefined}
                        whileTap={status === 'playing' ? { scale: 0.94 } : undefined}
                        onClick={() => handleSelectChoice(choice)}
                        className={`flex min-h-20 items-center justify-center rounded-xl border-2 px-4 py-3 transition-colors cursor-pointer disabled:cursor-default ${btnStyle}`}
                      >
                        <FractionNotation num={choice.num} den={choice.den} size="md" />
                      </motion.button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <p className="text-sm font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
                  {question.isEquivalenceChallenge
                    ? `Défi équivalence (${currentLevelMeta.label}) · Attention au découpage !`
                    : 'Commande interactive · Clique sur les parts !'}
                </p>
                <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111633] dark:text-white">
                    Prépare exactement
                  </h3>
                  <motion.span
                    initial={{ scale: 0.85 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                    className="inline-flex items-center rounded-xl border-2 border-[#007a99] bg-[#e8f8fc] px-3.5 py-1.5 text-[#006b87] dark:border-[#00e5ff] dark:bg-[#092438] dark:text-[#2ef0ff]"
                  >
                    <FractionNotation
                      num={question.target.num}
                      den={question.target.den}
                      size="md"
                    />
                  </motion.span>
                  {currentLevelMeta.showWordHint && (
                    <span className="text-base font-bold text-[#4a578a] dark:text-[#a8b6e8]">
                      ({frenchReading})
                    </span>
                  )}
                </div>

                {/* Interactive SVG Visual — NO chosen-parts counter shown! */}
                <div className="my-7 flex justify-center">
                  <FractionVisual
                    shape={question.shape}
                    num={selectedParts.length}
                    den={question.visualDen}
                    size={215}
                    interactive={status === 'playing'}
                    selectedIndices={selectedParts}
                    onTogglePart={handleTogglePart}
                  />
                </div>

                {status === 'playing' && (
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleValidateBuild}
                    className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#007a99] px-7 py-2.5 font-display text-lg font-bold text-white shadow-md hover:bg-[#00617a] dark:bg-[#00d4f0] dark:text-[#04141c] dark:hover:bg-[#3de9ff] transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                    <span>Servir la commande</span>
                  </motion.button>
                )}
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Instant Pedagogical Feedback */}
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
                    {status === 'correct'
                      ? `Bravo ! C’est bien ${question.target.num}/${question.target.den}${equivalenceExplanation}.`
                      : `Presque ! Il fallait ${question.expectedParts} part${
                          question.expectedParts > 1 ? 's' : ''
                        } sur ${question.visualDen}${equivalenceExplanation}.`}
                  </p>
                </div>
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() =>
                  loadNext(
                    theme,
                    ageLevel,
                    question.kind === 'read' ? 'build' : 'read'
                  )
                }
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#111633] px-5 py-2 text-sm font-bold text-white hover:bg-[#242e61] dark:bg-white dark:text-[#070a1c] dark:hover:bg-[#dce6ff] cursor-pointer"
              >
                <span>Question suivante</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
