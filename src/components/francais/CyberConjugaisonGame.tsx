import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  HelpCircle,
  Play,
  RotateCcw,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  buildMasterclassDeck,
  buildTenseDeck,
  CONJUGAISON_MODULES,
  isConjugationCorrect,
  TENSE_ORDER,
  TENSES_META,
  VERBS_DATABASE,
  type ConjugaisonModuleId,
  type ConjugaisonQuestion,
  type TenseId,
} from '../../utils/conjugaisonData';
import { NEON_PALETTE } from '../../utils/neonPalette';
import {
  playErrorBuzz,
  playSlicePop,
  playSuccessChime,
  playUnlockFanfare,
} from '../../utils/retroSound';
import { CelebrationBurst } from '../math/CelebrationBurst';

const RECORDS_STORAGE_KEY = 'infotram-conjugaison-records';
const MAX_HP = 5;
const ACCENT_KEYS = ['é', 'è', 'ê', 'â', 'î', 'ô', 'û', 'ç'] as const;

export type ConjugaisonRecords = Record<string, number>;

export function loadConjugaisonRecords(): ConjugaisonRecords {
  try {
    const raw = localStorage.getItem(RECORDS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ConjugaisonRecords) : {};
  } catch {
    return {};
  }
}

function saveModuleRecord(moduleId: ConjugaisonModuleId, score: number): boolean {
  try {
    const records = loadConjugaisonRecords();
    const previous = records[moduleId] ?? 0;
    if (score > previous) {
      records[moduleId] = score;
      localStorage.setItem(RECORDS_STORAGE_KEY, JSON.stringify(records));
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface MistakeEntry {
  tenseLabel: string;
  pronoun: string;
  verbInf: string;
  given: string;
  expected: string;
}

type GameScreen = 'menu' | 'playing' | 'ended';
type FeedbackState =
  | null
  | { type: 'correct'; expected: string }
  | { type: 'wrong'; expected: string; given: string };

interface ActiveMode {
  label: string;
  starter: () => ConjugaisonQuestion[];
}

interface CyberConjugaisonGameProps {
  moduleId: ConjugaisonModuleId;
  onRecordUpdated?: () => void;
}

export function CyberConjugaisonGame({
  moduleId,
  onRecordUpdated,
}: CyberConjugaisonGameProps) {
  const moduleMeta = useMemo(
    () =>
      CONJUGAISON_MODULES.find((m) => m.id === moduleId) ?? CONJUGAISON_MODULES[0],
    [moduleId]
  );

  const isMasterclass = moduleId === 'avoir' || moduleId === 'etre';
  const tenseMeta = !isMasterclass ? TENSES_META[moduleId] : null;
  const palette = NEON_PALETTE[moduleMeta.couleur];

  const [screen, setScreen] = useState<GameScreen>('menu');
  const [deck, setDeck] = useState<ConjugaisonQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [activeMode, setActiveMode] = useState<ActiveMode | null>(null);
  const [answer, setAnswer] = useState('');
  const [score, setScore] = useState(0);
  const [hp, setHp] = useState(MAX_HP);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackState>(null);
  const [showMemo, setShowMemo] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [burstKey, setBurstKey] = useState(0);
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [bestRecord, setBestRecord] = useState<number>(
    () => loadConjugaisonRecords()[moduleId] ?? 0
  );

  const inputRef = useRef<HTMLInputElement>(null);
  const advanceTimerRef = useRef<number | null>(null);

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  // Reset cleanly whenever moduleId changes
  useEffect(() => {
    clearAdvanceTimer();
    setScreen('menu');
    setDeck([]);
    setCurrentIdx(0);
    setActiveMode(null);
    setAnswer('');
    setScore(0);
    setHp(MAX_HP);
    setStreak(0);
    setBestStreak(0);
    setCorrectCount(0);
    setElapsedSec(0);
    setFeedback(null);
    setShowMemo(false);
    setMistakes([]);
    setIsNewRecord(false);
    setBestRecord(loadConjugaisonRecords()[moduleId] ?? 0);
  }, [moduleId, clearAdvanceTimer]);

  // Cleanup timer on unmount
  useEffect(() => clearAdvanceTimer, [clearAdvanceTimer]);

  // Live timer during playing screen
  useEffect(() => {
    if (screen !== 'playing') return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [screen]);

  // Auto-focus input when moving to next question
  useEffect(() => {
    if (screen === 'playing' && feedback === null) {
      inputRef.current?.focus();
    }
  }, [screen, currentIdx, feedback]);

  const startSession = useCallback(
    (label: string, starter: () => ConjugaisonQuestion[]) => {
      clearAdvanceTimer();
      const newDeck = starter();
      setActiveMode({ label, starter });
      setDeck(newDeck);
      setCurrentIdx(0);
      setAnswer('');
      setScore(0);
      setHp(MAX_HP);
      setStreak(0);
      setBestStreak(0);
      setCorrectCount(0);
      setElapsedSec(0);
      setFeedback(null);
      setMistakes([]);
      setIsNewRecord(false);
      setScreen('playing');
      playSlicePop(true);
    },
    [clearAdvanceTimer]
  );

  // Support ?autostart=1 for quick testing
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1' && screen === 'menu') {
      if (isMasterclass) {
        const verbKey = moduleId as 'avoir' | 'etre';
        startSession('Ultra Mélange (54 Q)', () =>
          buildMasterclassDeck(verbKey, 'ultra')
        );
      } else {
        const tId = moduleId as TenseId;
        startSession('Groupe 1', () => buildTenseDeck(tId, 1));
      }
    }
  }, [isMasterclass, moduleId, screen, startSession]);

  const finishGame = useCallback(
    (finalScore: number, victory: boolean) => {
      clearAdvanceTimer();
      setFeedback(null);
      setScreen('ended');
      const beat = saveModuleRecord(moduleId, finalScore);
      setIsNewRecord(beat);
      if (beat) {
        setBestRecord(finalScore);
        onRecordUpdated?.();
      }
      if (victory) {
        setBurstKey((k) => k + 1);
        playUnlockFanfare();
      }
    },
    [clearAdvanceTimer, moduleId, onRecordUpdated]
  );

  const advanceToNext = useCallback(
    (nextHp: number, nextScore: number) => {
      clearAdvanceTimer();
      if (nextHp <= 0) {
        finishGame(nextScore, false);
        return;
      }
      if (currentIdx + 1 >= deck.length) {
        finishGame(nextScore, true);
        return;
      }
      setCurrentIdx((idx) => idx + 1);
      setAnswer('');
      setFeedback(null);
    },
    [clearAdvanceTimer, currentIdx, deck.length, finishGame]
  );

  const currentQuestion = deck[currentIdx];

  const handleSubmit = useCallback(() => {
    if (screen !== 'playing' || !currentQuestion) return;

    // If feedback is currently displayed, pressing Enter / Valider advances immediately
    if (feedback !== null) {
      advanceToNext(hp, score);
      return;
    }

    const trimmed = answer.trim();
    if (!trimmed) {
      inputRef.current?.focus();
      return;
    }

    const ok = isConjugationCorrect(trimmed, currentQuestion);
    if (ok) {
      const nextScore = score + 20;
      const nextStreak = streak + 1;
      setScore(nextScore);
      setStreak(nextStreak);
      setBestStreak((prev) => Math.max(prev, nextStreak));
      setCorrectCount((c) => c + 1);
      setFeedback({ type: 'correct', expected: currentQuestion.expected });
      setBurstKey((k) => k + 1);
      playSuccessChime(nextStreak);

      advanceTimerRef.current = window.setTimeout(() => {
        advanceToNext(hp, nextScore);
      }, 950);
    } else {
      const nextHp = Math.max(0, hp - 1);
      setHp(nextHp);
      setStreak(0);
      setShakeKey((k) => k + 1);
      setFeedback({
        type: 'wrong',
        expected: currentQuestion.expected,
        given: trimmed,
      });
      setMistakes((prev) => [
        ...prev,
        {
          tenseLabel: currentQuestion.tenseLabel,
          pronoun: currentQuestion.pronounDisplay,
          verbInf: currentQuestion.verbInf,
          given: trimmed,
          expected: currentQuestion.expected,
        },
      ]);
      playErrorBuzz();

      advanceTimerRef.current = window.setTimeout(() => {
        advanceToNext(nextHp, score);
      }, nextHp === 0 ? 1800 : 2800);
    }
  }, [
    screen,
    currentQuestion,
    feedback,
    answer,
    hp,
    score,
    streak,
    advanceToNext,
  ]);

  function handleInsertAccent(char: string) {
    if (feedback !== null) return;
    const input = inputRef.current;
    if (!input) {
      setAnswer((prev) => prev + char);
      return;
    }
    const start = input.selectionStart ?? answer.length;
    const end = input.selectionEnd ?? answer.length;
    const updated = answer.slice(0, start) + char + answer.slice(end);
    setAnswer(updated);
    window.requestAnimationFrame(() => {
      input.focus();
      input.setSelectionRange(start + char.length, start + char.length);
    });
  }

  const groupVerbPreview = useMemo(
    () => ({
      1: VERBS_DATABASE.filter((v) => v.group === 1)
        .map((v) => v.inf)
        .join(', '),
      2: VERBS_DATABASE.filter((v) => v.group === 2)
        .map((v) => v.inf)
        .join(', '),
      3: VERBS_DATABASE.filter((v) => v.group === 3)
        .map((v) => v.inf)
        .join(', '),
    }),
    []
  );

  const progressPct =
    deck.length > 0 ? Math.min(100, Math.round((currentIdx / deck.length) * 100)) : 0;

  const currentTenseMeta = currentQuestion
    ? TENSES_META[currentQuestion.tenseId]
    : tenseMeta;

  const groupQuestionCount = tenseMeta?.isImperatif ? 15 : 30;
  const totalMixCount = tenseMeta?.isImperatif ? 45 : 90;

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#090e26] ${palette.columnBorder} ${palette.columnGlow}`}
    >
      {/* Top Neon Accent Bar */}
      <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />

      {/* Subtle Retro Scanlines Overlay in Dark Mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden dark:block opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, transparent 0px, transparent 3px, rgba(0,0,0,0.45) 3px, rgba(0,0,0,0.45) 4px)',
        }}
      />

      {/* Confetti Celebration Layer */}
      <CelebrationBurst triggerKey={burstKey} label="+20" />

      {/* TERMINAL HUD HEADER */}
      <div className="relative z-10 border-b border-[#d5ddf7] bg-[#f7f9ff] px-5 py-4 dark:border-[#1f2c63] dark:bg-[#060a1c]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-display text-xs font-bold uppercase tracking-widest text-[#4c5a8f] dark:text-[#8ea1db]">
              Cyber-Conjugaison · {moduleMeta.niveaux}
            </p>
            <h1
              className={`font-display text-2xl sm:text-3xl font-bold tracking-wide ${palette.headingText}`}
            >
              {moduleMeta.titre}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Score */}
            <div className="flex items-center gap-2 rounded-xl border border-[#cfd7f5] bg-white px-3 py-1.5 dark:border-[#273678] dark:bg-[#0d1436]">
              <Trophy className="h-4 w-4 text-amber-500 dark:text-amber-400" aria-hidden="true" />
              <span className="font-display text-sm sm:text-base font-bold text-[#111633] dark:text-white">
                {String(score).padStart(4, '0')}
              </span>
            </div>

            {/* Vies / HP */}
            <div
              aria-label={`Vies restantes : ${hp} sur ${MAX_HP}`}
              className={`flex items-center gap-1 rounded-xl border px-3 py-1.5 ${
                hp <= 1 && screen === 'playing'
                  ? 'border-rose-500 bg-rose-50 dark:bg-rose-950/50 animate-pulse'
                  : 'border-[#cfd7f5] bg-white dark:border-[#273678] dark:bg-[#0d1436]'
              }`}
            >
              {Array.from({ length: MAX_HP }).map((_, i) => (
                <Heart
                  key={i}
                  className={`h-4 w-4 transition-all ${
                    i < hp
                      ? 'fill-rose-500 text-rose-500 dark:fill-[#ff2bd6] dark:text-[#ff2bd6]'
                      : 'text-[#cbd3ee] dark:text-[#2a366b]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>

            {/* Chrono */}
            <div className="flex items-center gap-1.5 rounded-xl border border-[#cfd7f5] bg-white px-3 py-1.5 dark:border-[#273678] dark:bg-[#0d1436]">
              <Clock className="h-4 w-4 text-[#007a99] dark:text-[#2ef0ff]" aria-hidden="true" />
              <span className="font-display text-sm sm:text-base font-bold tabular-nums text-[#111633] dark:text-white">
                {formatTimer(elapsedSec)}
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar when Playing */}
        {screen === 'playing' && deck.length > 0 && (
          <div className="mt-3.5">
            <div className="mb-1.5 flex items-center justify-between text-xs font-bold text-[#4a578a] dark:text-[#a8b6e8]">
              <span>
                {activeMode?.label} · Question {Math.min(currentIdx + 1, deck.length)} sur{' '}
                {deck.length}
              </span>
              <div className="flex items-center gap-3">
                {streak >= 2 && (
                  <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-300">
                    <Flame className="h-3.5 w-3.5" aria-hidden="true" />
                    Série ×{streak}
                  </span>
                )}
                <span>{progressPct}%</span>
              </div>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#dce3fb] dark:bg-[#161f4a]">
              <motion.div
                className={`h-full rounded-full ${palette.topBar}`}
                initial={false}
                animate={{ width: `${progressPct}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>
        )}
      </div>

      {/* BODY CONTENT */}
      <div className="relative z-10 p-5 sm:p-8">
        <AnimatePresence mode="wait">
          {/* ================= MENU SCREEN ================= */}
          {screen === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
            >
              <div className="text-center">
                <p className="font-display text-xs font-bold uppercase tracking-widest text-[#4c5a8f] dark:text-[#96a9e3]">
                  Sélection du module d’entraînement
                </p>
                <p className="mt-1.5 text-base sm:text-lg font-bold text-[#1a234d] dark:text-[#e6edff]">
                  {isMasterclass
                    ? `Maîtrise le verbe ${moduleId === 'avoir' ? 'AVOIR' : 'ÊTRE'} à tous les temps !`
                    : tenseMeta?.mission}
                </p>
                {bestRecord > 0 && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                    <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                    Ton meilleur score : {bestRecord} pts
                  </p>
                )}
              </div>

              {/* MASTERCLASS MODE SELECTOR (AVOIR / ÊTRE — 10 TENSES + ULTRA MÉLANGE) */}
              {isMasterclass ? (
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {TENSE_ORDER.map((tId) => {
                      const t = TENSES_META[tId];
                      const qCount = t.isImperatif ? 3 : 6;
                      return (
                        <button
                          key={tId}
                          type="button"
                          onClick={() =>
                            startSession(`${t.nomCourt} (${qCount} Q)`, () =>
                              buildMasterclassDeck(moduleId as 'avoir' | 'etre', tId)
                            )
                          }
                          className={`group flex min-h-14 items-center justify-between gap-3 rounded-xl border-2 px-4 py-3 text-left transition-all cursor-pointer ${palette.buttonBorder} ${palette.buttonBg}`}
                        >
                          <div>
                            <span
                              className={`block font-display text-base font-bold ${palette.buttonText}`}
                            >
                              {t.nomCourt}
                            </span>
                            <span className="block text-xs text-[#4a578a] dark:text-[#9cb0e6]">
                              {t.niveaux}
                            </span>
                          </div>
                          <span
                            className={`shrink-0 rounded-lg border px-2.5 py-1 font-display text-xs font-bold ${palette.dayFrame}`}
                          >
                            {qCount} Q
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      startSession('Ultra Mélange · Tous les temps (54 Q)', () =>
                        buildMasterclassDeck(moduleId as 'avoir' | 'etre', 'ultra')
                      )
                    }
                    className={`flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 font-display text-base sm:text-lg font-bold tracking-wide shadow-md transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer ${palette.solidAction}`}
                  >
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                    <span>ULTRA MÉLANGE — TOUS LES TEMPS (54 Q)</span>
                  </button>
                </div>
              ) : (
                /* STANDARD TENSE MODE SELECTOR (GROUPE 1, 2, 3 + MÉLANGE TOTAL) */
                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                    {([1, 2, 3] as const).map((groupNum) => (
                      <button
                        key={groupNum}
                        type="button"
                        onClick={() =>
                          startSession(
                            `Groupe ${groupNum} (${groupQuestionCount} Q)`,
                            () => buildTenseDeck(moduleId as TenseId, groupNum)
                          )
                        }
                        className={`group flex flex-col justify-between rounded-xl border-2 p-4 text-left transition-all cursor-pointer ${palette.buttonBorder} ${palette.buttonBg}`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-display text-lg font-bold ${palette.buttonText}`}
                          >
                            Groupe {groupNum}
                          </span>
                          <span
                            className={`rounded-lg border px-2 py-0.5 font-display text-xs font-bold ${palette.dayFrame}`}
                          >
                            {groupQuestionCount} Q
                          </span>
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#435080] dark:text-[#b2c2f0]">
                          {groupVerbPreview[groupNum]}
                        </p>
                        <span
                          className={`mt-3 inline-flex items-center gap-1.5 text-xs font-bold ${palette.headingText}`}
                        >
                          <Play className="h-3.5 w-3.5" aria-hidden="true" />
                          Commencer
                        </span>
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      startSession(`Mélange total (${totalMixCount} Q)`, () =>
                        buildTenseDeck(moduleId as TenseId, 'mix')
                      )
                    }
                    className={`flex min-h-14 w-full items-center justify-center gap-2.5 rounded-xl px-5 py-3.5 font-display text-base sm:text-lg font-bold tracking-wide shadow-md transition-transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer ${palette.solidAction}`}
                  >
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                    <span>MÉLANGE TOTAL — TOUS LES GROUPES ({totalMixCount} Q)</span>
                  </button>

                  {tenseMeta && (
                    <div
                      className={`mt-4 rounded-xl border p-4 text-sm ${palette.softPanel}`}
                    >
                      <p className="font-bold text-[#18214a] dark:text-white">
                        Protocole : {tenseMeta.protocole}
                      </p>
                      <p className="mt-1 text-[#3a4678] dark:text-[#c7d5ff]">
                        Mémo : {tenseMeta.memo}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* ================= PLAYING SCREEN ================= */}
          {screen === 'playing' && currentQuestion && (
            <motion.div
              key="playing"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="mx-auto max-w-2xl"
            >
              {/* Active Tense & Memo Toggle */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-lg border px-3 py-1 font-display text-xs sm:text-sm font-bold ${palette.dayFrame}`}
                  >
                    Temps : {currentQuestion.tenseLabel}
                  </span>
                  <span className="rounded-lg border border-[#cfd7f5] bg-[#f4f7ff] px-2.5 py-1 text-xs font-bold text-[#3f4d80] dark:border-[#2a3b80] dark:bg-[#111942] dark:text-[#b7c7f5]">
                    {currentQuestion.group === 1
                      ? '1er groupe'
                      : currentQuestion.group === 2
                      ? '2e groupe'
                      : '3e groupe'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowMemo((prev) => !prev)}
                  aria-expanded={showMemo}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#cfd7f5] bg-[#f4f7ff] px-3 py-1.5 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2d3d82] dark:bg-[#111942] dark:text-[#d8e3ff] dark:hover:bg-[#1b2761] cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{showMemo ? 'Cacher le mémo' : 'Aide / Mémo'}</span>
                </button>
              </div>

              {/* Collapsible Grammar Memo */}
              <AnimatePresence>
                {showMemo && currentTenseMeta && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`mt-3 flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${palette.softPanel}`}
                    >
                      <BookOpen
                        className={`mt-0.5 h-4 w-4 shrink-0 ${palette.headingText}`}
                        aria-hidden="true"
                      />
                      <p className="text-[#1f2957] dark:text-[#dbe5ff]">
                        <strong className="font-bold">Mémo ({currentTenseMeta.nomCourt}) :</strong>{' '}
                        {currentTenseMeta.memo}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Verb Display Card */}
              <motion.div
                key={`${currentIdx}-${shakeKey}`}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className={`mt-5 rounded-2xl border-2 p-6 text-center ${
                  feedback?.type === 'wrong'
                    ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30 animate-shake-wrong'
                    : feedback?.type === 'correct'
                    ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30'
                    : `${palette.softPanel}`
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-widest text-[#4c5a8f] dark:text-[#9cb0e6]">
                  Verbe à conjuguer
                </p>
                <p
                  className={`mt-1 font-display text-4xl sm:text-5xl font-bold tracking-wider ${palette.headingText}`}
                >
                  {currentQuestion.verbInf.toUpperCase()}
                </p>

                {/* Pronoun + Answer Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSubmit();
                  }}
                  className="mt-6"
                >
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <label
                      htmlFor="conjugaison-input"
                      className="font-display text-xl sm:text-2xl font-bold text-[#111633] dark:text-white whitespace-nowrap"
                    >
                      {currentQuestion.pronounDisplay}
                    </label>
                    <input
                      id="conjugaison-input"
                      ref={inputRef}
                      type="text"
                      value={answer}
                      onChange={(e) => {
                        if (feedback === null) setAnswer(e.target.value);
                      }}
                      readOnly={feedback !== null}
                      autoComplete="off"
                      autoCorrect="off"
                      autoCapitalize="off"
                      spellCheck={false}
                      placeholder={
                        currentTenseMeta?.isImperatif
                          ? 'Tape le verbe sans pronom…'
                          : 'Tape ta réponse…'
                      }
                      className="w-full sm:w-72 min-h-13 rounded-xl border-2 border-[#b7c4f0] bg-white px-4 py-2.5 text-center text-xl font-bold text-[#111633] placeholder:text-[#8693bf] focus:border-[#007a99] focus:outline-none dark:border-[#344696] dark:bg-[#05091a] dark:text-white dark:placeholder:text-[#5b6ca6] dark:focus:border-[#00e5ff]"
                    />
                  </div>

                  {/* Child-Friendly French Accents Bar */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5">
                    <span className="mr-1 text-xs font-bold text-[#4e5b8c] dark:text-[#9cb0e6]">
                      Accents :
                    </span>
                    {ACCENT_KEYS.map((char) => (
                      <button
                        key={char}
                        type="button"
                        disabled={feedback !== null}
                        onClick={() => handleInsertAccent(char)}
                        aria-label={`Insérer la lettre ${char}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#c3cef2] bg-white font-bold text-base text-[#111633] hover:bg-[#e8eeff] disabled:opacity-45 dark:border-[#2e3f87] dark:bg-[#101840] dark:text-[#eef3ff] dark:hover:bg-[#1c2966] transition-colors cursor-pointer"
                      >
                        {char}
                      </button>
                    ))}
                  </div>

                  {/* Live Feedback Banner */}
                  <div className="mt-5 min-h-[58px] flex items-center justify-center">
                    {feedback?.type === 'correct' && (
                      <div
                        role="status"
                        className="inline-flex items-center gap-2 rounded-xl border border-emerald-500/60 bg-emerald-100 px-4 py-2.5 text-sm sm:text-base font-bold text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-300"
                      >
                        <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>
                          Bravo ! Concordance établie : <strong>{feedback.expected}</strong> (+20 pts)
                        </span>
                      </div>
                    )}

                    {feedback?.type === 'wrong' && (
                      <div
                        role="status"
                        className="inline-flex flex-wrap items-center justify-center gap-2 rounded-xl border border-rose-500/60 bg-rose-100 px-4 py-2.5 text-sm sm:text-base font-bold text-rose-900 dark:bg-rose-950/70 dark:text-rose-200"
                      >
                        <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                        <span>
                          Réponse attendue :{' '}
                          <strong className="underline decoration-2 underline-offset-4">
                            {feedback.expected}
                          </strong>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        clearAdvanceTimer();
                        setScreen('menu');
                      }}
                      className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2.5 text-sm font-bold text-[#2b3663] hover:bg-[#edf2ff] dark:border-[#2e3f87] dark:bg-[#0e1538] dark:text-[#d5e0ff] dark:hover:bg-[#182359] cursor-pointer"
                    >
                      Abandonner
                    </button>

                    <button
                      type="submit"
                      className={`inline-flex min-h-12 min-w-44 items-center justify-center gap-2 rounded-xl px-6 py-2.5 font-display text-base font-bold transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${palette.solidAction}`}
                    >
                      <span>
                        {feedback !== null ? 'Question suivante [Entrée]' : 'Valider [Entrée]'}
                      </span>
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}

          {/* ================= END SCREEN ================= */}
          {screen === 'ended' && (
            <motion.div
              key="ended"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="mx-auto max-w-xl text-center"
            >
              <div
                className={`mx-auto inline-flex h-16 w-16 items-center justify-center rounded-2xl border-2 ${
                  hp > 0
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-amber-500 bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-300'
                }`}
              >
                <Trophy className="h-8 w-8" aria-hidden="true" />
              </div>

              <h2
                className={`mt-4 font-display text-3xl sm:text-4xl font-bold ${
                  hp > 0
                    ? 'text-emerald-700 dark:text-emerald-300'
                    : 'text-amber-700 dark:text-amber-300'
                }`}
              >
                {hp > 0 ? 'MISSION RÉUSSIE !' : 'PARTIE TERMINÉE'}
              </h2>

              <p className="mt-2 text-base text-[#344070] dark:text-[#c7d5ff]">
                {hp > 0
                  ? 'Bravo, tu as terminé toute la série de conjugaison !'
                  : 'Tu as bien progressé ! Observe les corrections ci-dessous puis retente ta chance.'}
              </p>

              {isNewRecord && score > 0 && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400 bg-amber-100 px-3.5 py-1.5 text-sm font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-200">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Nouveau record sur ce module !
                </p>
              )}

              {/* Result Stats Grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="rounded-xl border border-[#cfd7f5] bg-[#f7f9ff] p-3.5 dark:border-[#24326e] dark:bg-[#0d1436]">
                  <p className="text-xs font-bold text-[#4c5a8f] dark:text-[#9cb0e6]">Score</p>
                  <p className={`mt-1 font-display text-2xl font-bold ${palette.headingText}`}>
                    {score}
                  </p>
                </div>
                <div className="rounded-xl border border-[#cfd7f5] bg-[#f7f9ff] p-3.5 dark:border-[#24326e] dark:bg-[#0d1436]">
                  <p className="text-xs font-bold text-[#4c5a8f] dark:text-[#9cb0e6]">Réussies</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#111633] dark:text-white">
                    {correctCount}/{deck.length}
                  </p>
                </div>
                <div className="rounded-xl border border-[#cfd7f5] bg-[#f7f9ff] p-3.5 dark:border-[#24326e] dark:bg-[#0d1436]">
                  <p className="text-xs font-bold text-[#4c5a8f] dark:text-[#9cb0e6]">Temps</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#111633] dark:text-white">
                    {formatTimer(elapsedSec)}
                  </p>
                </div>
                <div className="rounded-xl border border-[#cfd7f5] bg-[#f7f9ff] p-3.5 dark:border-[#24326e] dark:bg-[#0d1436]">
                  <p className="text-xs font-bold text-[#4c5a8f] dark:text-[#9cb0e6]">Série max</p>
                  <p className="mt-1 font-display text-2xl font-bold text-[#111633] dark:text-white">
                    {bestStreak}
                  </p>
                </div>
              </div>

              {/* Educational Mistakes Recap */}
              {mistakes.length > 0 && (
                <div className="mt-6 rounded-xl border border-rose-300 bg-rose-50/70 p-4 text-left dark:border-rose-800/60 dark:bg-rose-950/25">
                  <p className="font-display text-sm font-bold text-rose-800 dark:text-rose-200">
                    Points à réviser :
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#232d57] dark:text-[#dce5ff]">
                    {mistakes.slice(0, 6).map((m, idx) => (
                      <li key={idx} className="flex flex-wrap items-center gap-1.5">
                        <span className="font-bold text-rose-700 dark:text-rose-300">
                          {m.verbInf} ({m.tenseLabel})
                        </span>
                        <span>· {m.pronoun} →</span>
                        <strong className="text-emerald-700 dark:text-emerald-300">
                          {m.expected}
                        </strong>
                        <span className="text-xs text-[#64709e] dark:text-[#8d9cd4]">
                          (tu avais écrit « {m.given} »)
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                {activeMode && (
                  <button
                    type="button"
                    onClick={() => startSession(activeMode.label, activeMode.starter)}
                    className={`inline-flex min-h-12 items-center gap-2 rounded-xl px-6 py-2.5 font-display text-base font-bold cursor-pointer ${palette.solidAction}`}
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Rejouer ce mode</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setScreen('menu')}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-5 py-2.5 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2e3f87] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#182359] cursor-pointer"
                >
                  Changer de mode
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
