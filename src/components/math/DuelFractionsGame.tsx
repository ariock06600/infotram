import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Flame,
  Hash,
  Image as ImageIcon,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  type ComparisonOperator,
  type DuelMode,
  type DuelQuestion,
  generateDuelQuestion,
} from '../../utils/fractionGames';
import { playErrorBuzz, playSuccessChime } from '../../utils/retroSound';
import { FractionNotation, FractionVisual } from './FractionVisual';
import { CelebrationBurst } from './CelebrationBurst';

export function DuelFractionsGame() {
  const [mode, setMode] = useState<DuelMode | null>(null);
  const [question, setQuestion] = useState<DuelQuestion | null>(null);
  const [questionKey, setQuestionKey] = useState(0);
  const [chosen, setChosen] = useState<ComparisonOperator | null>(null);
  const [status, setStatus] = useState<'playing' | 'correct' | 'wrong'>('playing');
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [burstLabel, setBurstLabel] = useState('+10');

  function startMode(selected: DuelMode) {
    setMode(selected);
    setScore(0);
    setStreak(0);
    setBurstKey(0);
    loadNext(selected);
  }

  function loadNext(activeMode: DuelMode) {
    setQuestion(generateDuelQuestion(activeMode));
    setQuestionKey((k) => k + 1);
    setChosen(null);
    setStatus('playing');
  }

  function handleAnswer(op: ComparisonOperator) {
    if (!question || status !== 'playing') return;
    setChosen(op);
    if (op === question.answer) {
      const nextStreak = streak + 1;
      setStatus('correct');
      setScore((s) => s + 10);
      setStreak(nextStreak);
      setBurstLabel(nextStreak >= 3 ? `COMBO ×${nextStreak} !` : '+10');
      setBurstKey((k) => k + 1);
      playSuccessChime(nextStreak);
    } else {
      setStatus('wrong');
      setStreak(0);
      playErrorBuzz();
    }
  }

  // ---------------------------------------------------------------------------
  // MENU SCREEN (Niveau 1 Visuel / 2 Mixte / 3 Chiffres)
  // ---------------------------------------------------------------------------
  if (!mode || !question) {
    const modes: {
      id: DuelMode;
      titre: string;
      sousTitre: string;
      age: string;
      icon: typeof Eye;
      accent: string;
    }[] = [
      {
        id: 'visuel',
        titre: 'Niveau 1 : Visuel',
        sousTitre: 'Uniquement les images',
        age: 'CE2 – CM1',
        icon: Eye,
        accent: 'text-cyan-700 dark:text-cyan-300',
      },
      {
        id: 'mixte',
        titre: 'Niveau 2 : Mixte',
        sousTitre: 'Images + fractions écrites',
        age: 'CM1 – CM2',
        icon: ImageIcon,
        accent: 'text-fuchsia-700 dark:text-fuchsia-300',
      },
      {
        id: 'chiffres',
        titre: 'Niveau 3 : Chiffres',
        sousTitre: 'Uniquement l’écriture mathématique',
        age: 'CM2 – 6ème',
        icon: Hash,
        accent: 'text-emerald-700 dark:text-emerald-300',
      },
    ];

    return (
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="mx-auto max-w-xl rounded-2xl border-2 border-[#c8148c]/40 bg-white p-6 sm:p-8 shadow-sm dark:border-[#ff2bd6]/45 dark:bg-[#0b102b] dark:shadow-[0_0_24px_rgba(255,43,214,0.16)]"
      >
        <div className="text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#b80e7f] dark:text-[#ff59e0]">
            Duel de Fractions
          </h2>
          <p className="mt-1.5 text-base text-[#3b4778] dark:text-[#b9c6f2]">
            Choisis ton mode de jeu et compare les deux fractions avec &lt;, = ou &gt; :
          </p>
        </div>

        <div className="mt-6 space-y-3">
          {modes.map((m, idx) => {
            const Icon = m.icon;
            return (
              <motion.button
                key={m.id}
                type="button"
                initial={{ opacity: 0, x: -16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.08 + idx * 0.07, type: 'spring', stiffness: 320, damping: 24 }}
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => startMode(m.id)}
                className="group flex w-full items-center justify-between gap-4 rounded-xl border-2 border-[#c3cef2] bg-[#f7f9ff] px-5 py-4 text-left transition-colors hover:border-[#c8148c] dark:border-[#2a3b80] dark:bg-[#111942] dark:hover:border-[#ff59e0] cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#cfd7f5] bg-white dark:border-[#30428a] dark:bg-[#0a102b] animate-float-gentle">
                    <Icon className={`h-6 w-6 ${m.accent}`} aria-hidden="true" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-display text-xl font-bold text-[#b80e7f] dark:text-[#ff59e0]">
                        {m.titre}
                      </p>
                      <span className="text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                        · {m.age}
                      </span>
                    </div>
                    <p className="text-sm text-[#4a578a] dark:text-[#a8b6e8]">
                      {m.sousTitre}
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
  // ACTIVE DUEL ARENA
  // ---------------------------------------------------------------------------
  const showVisual = mode !== 'chiffres' || status !== 'playing';
  const showNumbers = mode !== 'visuel' || status !== 'playing';
  const leftWins = status !== 'playing' && question.answer === '>';
  const rightWins = status !== 'playing' && question.answer === '<';
  const isTie = status !== 'playing' && question.answer === '=';

  const operators: { sym: ComparisonOperator; label: string }[] = [
    { sym: '<', label: 'Plus petit que' },
    { sym: '=', label: 'Égal à' },
    { sym: '>', label: 'Plus grand que' },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      {/* Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfd7f5] bg-white px-5 py-3.5 dark:border-[#24326e] dark:bg-[#0c1230]">
        <button
          type="button"
          onClick={() => setMode(null)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f4f7ff] px-3.5 py-1.5 text-sm font-bold text-[#18214a] hover:bg-[#e6eeff] dark:border-[#30428a] dark:bg-[#131c4a] dark:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Modes</span>
        </button>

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
            className={`inline-flex items-center gap-1 ${
              streak >= 3
                ? 'text-orange-600 dark:text-orange-400'
                : 'text-[#b80e7f] dark:text-[#ff59e0]'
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

      {/* Duel Arena Card */}
      <div
        className={`relative overflow-hidden rounded-2xl border-2 border-[#c8148c]/40 bg-white p-6 sm:p-8 text-center dark:border-[#ff2bd6]/45 dark:bg-[#0b102b] dark:shadow-[0_0_24px_rgba(255,43,214,0.14)] ${
          status === 'wrong' ? 'animate-shake-wrong' : ''
        }`}
      >
        <CelebrationBurst triggerKey={burstKey} label={burstLabel} />

        <p className="text-sm font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#9cb0e6]">
          Compare la fraction de gauche à celle de droite
        </p>

        {/* Left vs Operator vs Right */}
        <AnimatePresence mode="wait">
          <motion.div
            key={questionKey}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="mt-6 grid grid-cols-1 md:grid-cols-11 items-stretch gap-4"
          >
            {/* Left Side */}
            <motion.div
              initial={{ x: -24, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                scale: leftWins || isTie ? 1.03 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`md:col-span-5 flex h-full flex-col items-center justify-center gap-3 rounded-2xl border-2 p-5 transition-colors ${
                leftWins
                  ? 'border-emerald-500 bg-emerald-50/70 dark:border-emerald-400 dark:bg-emerald-950/35 shadow-[0_0_20px_rgba(16,185,129,0.22)]'
                  : isTie
                    ? 'border-amber-400 bg-amber-50/60 dark:border-amber-400 dark:bg-amber-950/30'
                    : 'border-[#cfd7f5] bg-[#f7f9ff] dark:border-[#253473] dark:bg-[#0e1538]'
              }`}
            >
              {showVisual && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                >
                  <FractionVisual
                    shape={question.shape}
                    num={question.left.num}
                    den={question.left.den}
                    size={165}
                  />
                </motion.div>
              )}
              {showNumbers && (
                <div className="text-[#111633] dark:text-white">
                  <FractionNotation
                    num={question.left.num}
                    den={question.left.den}
                    size={mode === 'chiffres' && status === 'playing' ? 'xl' : 'lg'}
                  />
                </div>
              )}
            </motion.div>

            {/* Center Duel Slot */}
            <div className="md:col-span-1 flex items-center justify-center">
              <motion.span
                key={status === 'playing' ? 'vs' : question.answer}
                initial={{ scale: 0.5, rotate: -18 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 420, damping: 16 }}
                className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 font-display text-3xl font-bold ${
                  status === 'playing'
                    ? 'border-dashed border-[#c8148c]/60 text-[#b80e7f] dark:border-[#ff59e0]/70 dark:text-[#ff59e0] animate-pulse'
                    : status === 'correct'
                      ? 'border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/70 dark:text-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.4)]'
                      : 'border-rose-500 bg-rose-100 text-rose-800 dark:bg-rose-950/70 dark:text-rose-300'
                }`}
              >
                {status === 'playing' ? '?' : question.answer}
              </motion.span>
            </div>

            {/* Right Side */}
            <motion.div
              initial={{ x: 24, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                scale: rightWins || isTie ? 1.03 : 1,
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className={`md:col-span-5 flex h-full flex-col items-center justify-center gap-3 rounded-2xl border-2 p-5 transition-colors ${
                rightWins
                  ? 'border-emerald-500 bg-emerald-50/70 dark:border-emerald-400 dark:bg-emerald-950/35 shadow-[0_0_20px_rgba(16,185,129,0.22)]'
                  : isTie
                    ? 'border-amber-400 bg-amber-50/60 dark:border-amber-400 dark:bg-amber-950/30'
                    : 'border-[#cfd7f5] bg-[#f7f9ff] dark:border-[#253473] dark:bg-[#0e1538]'
              }`}
            >
              {showVisual && (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                >
                  <FractionVisual
                    shape={question.shape}
                    num={question.right.num}
                    den={question.right.den}
                    size={165}
                  />
                </motion.div>
              )}
              {showNumbers && (
                <div className="text-[#111633] dark:text-white">
                  <FractionNotation
                    num={question.right.num}
                    den={question.right.den}
                    size={mode === 'chiffres' && status === 'playing' ? 'xl' : 'lg'}
                  />
                </div>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Comparison Operator Buttons */}
        <div className="mt-7 grid grid-cols-3 gap-3 sm:gap-4 max-w-md mx-auto">
          {operators.map(({ sym, label }) => {
            const isCorrectBtn = sym === question.answer;
            const isChosenBtn = sym === chosen;

            let btnClass =
              'border-[#c3cef2] bg-[#f7f9ff] text-[#111633] hover:border-[#c8148c] hover:bg-[#fff0fa] dark:border-[#2e3f87] dark:bg-[#111942] dark:text-white dark:hover:border-[#ff59e0]';
            if (status !== 'playing') {
              if (isCorrectBtn) {
                btnClass =
                  'border-emerald-500 bg-emerald-100 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/75 dark:text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.35)]';
              } else if (isChosenBtn) {
                btnClass =
                  'border-rose-500 bg-rose-100 text-rose-900 dark:border-rose-400 dark:bg-rose-950/75 dark:text-rose-200';
              } else {
                btnClass =
                  'border-[#d7def7] bg-[#f7f9ff] text-[#6a76a3] opacity-55 dark:border-[#212e66] dark:bg-[#0e1538] dark:text-[#7c8cc4]';
              }
            }

            return (
              <motion.button
                key={sym}
                type="button"
                disabled={status !== 'playing'}
                aria-label={label}
                whileHover={status === 'playing' ? { scale: 1.06, y: -3 } : undefined}
                whileTap={status === 'playing' ? { scale: 0.92 } : undefined}
                onClick={() => handleAnswer(sym)}
                className={`flex flex-col items-center justify-center rounded-xl border-2 py-3.5 px-2 transition-colors cursor-pointer disabled:cursor-default ${btnClass}`}
              >
                <span className="font-display text-4xl font-bold leading-none">
                  {sym}
                </span>
                <span className="mt-1 text-xs font-bold opacity-80">{label}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Pedagogical Feedback Banner */}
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
                    {status === 'correct' ? 'Bien joué !' : 'Regarde bien la correction :'}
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
                onClick={() => loadNext(mode)}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-[#111633] px-5 py-2 text-sm font-bold text-white hover:bg-[#242e61] dark:bg-white dark:text-[#070a1c] dark:hover:bg-[#dce6ff] cursor-pointer"
              >
                <span>Duel suivant</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
