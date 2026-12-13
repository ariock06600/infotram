import { useCallback, useEffect, useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Heart,
  Lightbulb,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  AZERTY_ROWS,
  evaluatePenduState,
  getWordsForFilter,
  normalizeLetter,
  PENDU_MAX_ERRORS,
  PENDU_NIVEAU_LABELS,
  PENDU_WORDS,
  pickHintLetter,
  pickNextWord,
  type PenduFilter,
  type PenduWord,
} from '../../utils/penduInfoData';
import { NEON_PALETTE } from '../../utils/neonPalette';
import {
  isSoundEnabled,
  playErrorBuzz,
  playSlicePop,
  playSuccessChime,
  playUnlockFanfare,
  setSoundEnabled,
} from '../../utils/retroSound';
import { CelebrationBurst } from '../math/CelebrationBurst';

const PENDU_SOLVED_STORAGE_KEY = 'infotram-pendu-info-solved';

function loadSolvedIds(): string[] {
  try {
    const raw = localStorage.getItem(PENDU_SOLVED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function saveSolvedId(id: string): string[] {
  const current = loadSolvedIds();
  if (!current.includes(id)) {
    const next = [...current, id];
    try {
      localStorage.setItem(PENDU_SOLVED_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }
    return next;
  }
  return current;
}

interface CyberPenduDrawingProps {
  wrongCount: number;
  status: 'playing' | 'won' | 'lost';
}

function CyberPenduDrawing({ wrongCount, status }: CyberPenduDrawingProps) {
  const frameStroke =
    status === 'lost'
      ? '#f43f5e'
      : status === 'won'
      ? '#10b981'
      : 'currentColor';
  const robotStroke =
    status === 'lost'
      ? '#f43f5e'
      : status === 'won'
      ? '#10b981'
      : '#a855f7';

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl border-2 p-4 transition-colors ${
        status === 'lost'
          ? 'border-rose-500/70 bg-rose-50/70 dark:bg-rose-950/30'
          : status === 'won'
          ? 'border-emerald-500/70 bg-emerald-50/70 dark:bg-emerald-950/30'
          : 'border-[#c8d2f2] bg-[#f7f9ff] dark:border-[#2a3875] dark:bg-[#060b21]'
      }`}
    >
      <svg
        viewBox="0 0 220 210"
        className="h-44 w-44 sm:h-52 sm:w-52 text-[#4c1d95] dark:text-[#2ef0ff]"
        role="img"
        aria-label={`Dessin du robot pendu : ${wrongCount} erreur${wrongCount > 1 ? 's' : ''} sur ${PENDU_MAX_ERRORS}`}
      >
        {/* Subtle retro grid floor */}
        <line
          x1="20"
          y1="194"
          x2="200"
          y2="194"
          stroke={frameStroke}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.3"
        />

        {/* Stage 1: Base + Neon Gallows Frame */}
        {wrongCount >= 1 && (
          <motion.g
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 0.25 }}
          >
            <path
              d="M36 194 L104 194 M62 194 L62 24 L148 24 L148 44 M62 52 L90 24"
              fill="none"
              stroke={frameStroke}
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>
        )}

        {/* Stage 2: Robot Monitor Head */}
        {(wrongCount >= 2 || status === 'won') && (
          <motion.g
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 22 }}
            style={{ transformOrigin: '148px 66px' }}
          >
            {/* Antenna */}
            <line
              x1="148"
              y1="44"
              x2="148"
              y2="50"
              stroke={robotStroke}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <rect
              x="128"
              y="50"
              width="40"
              height="32"
              rx="8"
              fill={robotStroke}
              fillOpacity="0.16"
              stroke={robotStroke}
              strokeWidth="4"
            />
            {status === 'lost' ? (
              <g stroke="#f43f5e" strokeWidth="3" strokeLinecap="round">
                <path d="M137 61 L143 67 M143 61 L137 67" />
                <path d="M153 61 L159 67 M159 61 L153 67" />
                <path d="M140 75 Q148 70 156 75" fill="none" />
              </g>
            ) : status === 'won' ? (
              <g stroke="#10b981" strokeWidth="3" strokeLinecap="round" fill="none">
                <path d="M136 64 Q140 59 144 64" />
                <path d="M152 64 Q156 59 160 64" />
                <path d="M139 72 Q148 79 157 72" />
              </g>
            ) : (
              <g fill={robotStroke}>
                <circle cx="140" cy="64" r="3" />
                <circle cx="156" cy="64" r="3" />
                <line
                  x1="141"
                  y1="73"
                  x2="155"
                  y2="73"
                  stroke={robotStroke}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            )}
          </motion.g>
        )}

        {/* Stage 3: CPU Torso */}
        {wrongCount >= 3 && (
          <motion.g
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
          >
            <rect
              x="133"
              y="88"
              width="30"
              height="44"
              rx="6"
              fill={robotStroke}
              fillOpacity="0.14"
              stroke={robotStroke}
              strokeWidth="4"
            />
            <line
              x1="141"
              y1="102"
              x2="155"
              y2="102"
              stroke={robotStroke}
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="148" cy="116" r="3.5" fill={robotStroke} />
          </motion.g>
        )}

        {/* Stage 4: Left Arm */}
        {wrongCount >= 4 && (
          <motion.line
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            x1="133"
            y1="96"
            x2="108"
            y2="118"
            stroke={robotStroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}

        {/* Stage 5: Right Arm */}
        {wrongCount >= 5 && (
          <motion.line
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            x1="163"
            y1="96"
            x2="188"
            y2="118"
            stroke={robotStroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}

        {/* Stage 6: Left Leg */}
        {wrongCount >= 6 && (
          <motion.line
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            x1="141"
            y1="132"
            x2="128"
            y2="170"
            stroke={robotStroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}

        {/* Stage 7: Right Leg */}
        {wrongCount >= 7 && (
          <motion.line
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            x1="155"
            y1="132"
            x2="168"
            y2="170"
            stroke={robotStroke}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}
      </svg>

      {/* Remaining Lives Hearts */}
      <div
        className="mt-3 flex items-center gap-1.5"
        aria-label={`${PENDU_MAX_ERRORS - wrongCount} essais restants sur ${PENDU_MAX_ERRORS}`}
      >
        {Array.from({ length: PENDU_MAX_ERRORS }).map((_, i) => {
          const alive = i < PENDU_MAX_ERRORS - wrongCount;
          return (
            <Heart
              key={i}
              className={`h-5 w-5 transition-all ${
                alive
                  ? 'fill-rose-500 text-rose-500 dark:fill-[#ff4ee0] dark:text-[#ff4ee0]'
                  : 'text-[#cbd3ee] dark:text-[#273366] scale-90'
              }`}
              aria-hidden="true"
            />
          );
        })}
      </div>
      <p className="mt-1.5 text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6] tabular-nums">
        {PENDU_MAX_ERRORS - wrongCount} essai{PENDU_MAX_ERRORS - wrongCount > 1 ? 's' : ''} restant
        {PENDU_MAX_ERRORS - wrongCount > 1 ? 's' : ''}
      </p>
    </div>
  );
}

interface PenduInformatiqueGameProps {
  onNavigate: (hash: string) => void;
}

export function PenduInformatiqueGame({ onNavigate }: PenduInformatiqueGameProps) {
  const palette = NEON_PALETTE.violet;
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);
  const [filter, setFilter] = useState<PenduFilter>('tous');
  const [solvedIds, setSolvedIds] = useState<string[]>(loadSolvedIds);
  const [usedIds, setUsedIds] = useState<string[]>([]);
  const [currentWord, setCurrentWord] = useState<PenduWord>(
    () => pickNextWord('tous', []).word
  );
  const [guessedLetters, setGuessedLetters] = useState<string[]>([]);
  const [hintUsed, setHintUsed] = useState(false);
  const [streak, setStreak] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const round = useMemo(
    () => evaluatePenduState(currentWord.mot, guessedLetters, PENDU_MAX_ERRORS),
    [currentWord.mot, guessedLetters]
  );

  const startNewWord = useCallback(
    (nextFilter: PenduFilter, currentUsed: string[]) => {
      const { word, resetUsed } = pickNextWord(nextFilter, currentUsed);
      setCurrentWord(word);
      setUsedIds(resetUsed ? [word.id] : [...currentUsed, word.id]);
      setGuessedLetters([]);
      setHintUsed(false);
    },
    []
  );

  function handleChangeFilter(nextFilter: PenduFilter) {
    setFilter(nextFilter);
    startNewWord(nextFilter, []);
  }

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  }

  const handleGuessLetter = useCallback(
    (rawLetter: string) => {
      if (round.status !== 'playing') return;
      const letter = normalizeLetter(rawLetter);
      if (!/^[A-Z]$/.test(letter)) return;
      if (guessedLetters.includes(letter)) return;

      const nextGuessed = [...guessedLetters, letter];
      const nextState = evaluatePenduState(
        currentWord.mot,
        nextGuessed,
        PENDU_MAX_ERRORS
      );
      setGuessedLetters(nextGuessed);

      const isHit = nextState.correctLetters.includes(letter);
      if (nextState.status === 'won') {
        setStreak((s) => s + 1);
        setBurstKey((k) => k + 1);
        setSolvedIds(saveSolvedId(currentWord.id));
        playUnlockFanfare();
      } else if (nextState.status === 'lost') {
        setStreak(0);
        playErrorBuzz();
      } else if (isHit) {
        playSuccessChime(nextState.correctLetters.length);
      } else {
        playErrorBuzz();
      }
    },
    [round.status, guessedLetters, currentWord]
  );

  function handleRevealHintLetter() {
    if (round.status !== 'playing' || hintUsed) return;
    const hintLetter = pickHintLetter(currentWord.mot, guessedLetters);
    if (!hintLetter) return;
    setHintUsed(true);
    playSlicePop(true);
    handleGuessLetter(hintLetter);
  }

  // Physical keyboard support (A-Z + French accented letters + Enter for next word)
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'Enter' && round.status !== 'playing') {
        e.preventDefault();
        startNewWord(filter, usedIds.includes(currentWord.id) ? usedIds : [...usedIds, currentWord.id]);
        return;
      }
      if (e.key.length === 1) {
        const norm = normalizeLetter(e.key);
        if (/^[A-Z]$/.test(norm)) {
          e.preventDefault();
          handleGuessLetter(norm);
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [round.status, handleGuessLetter, startNewWord, filter, usedIds, currentWord.id]);

  const filterOptions: { id: PenduFilter; label: string; count: number }[] = [
    { id: 'tous', label: 'Tous', count: PENDU_WORDS.length },
    { id: 'facile', label: 'CE1 – CE2', count: getWordsForFilter('facile').length },
    { id: 'moyen', label: 'CM1 – CM2', count: getWordsForFilter('moyen').length },
    { id: 'expert', label: 'CM2 – 6ème', count: getWordsForFilter('expert').length },
  ];

  const correctSet = new Set(round.correctLetters);
  const wrongSet = new Set(round.wrongLetters);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('#/quand-jai-fini/clavier')}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour au Clavier</span>
        </button>

        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Couper les sons du jeu' : 'Activer les sons du jeu'}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-3.5 text-xs sm:text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] cursor-pointer"
        >
          {soundOn ? (
            <>
              <Volume2 className="h-4 w-4 text-violet-600 dark:text-[#cc78ff]" aria-hidden="true" />
              <span>Sons activés</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 text-[#6d79a6]" aria-hidden="true" />
              <span>Sons coupés</span>
            </>
          )}
        </button>
      </div>

      {/* Main Game Card */}
      <div
        className={`relative mt-5 overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#090f28] ${palette.columnBorder} ${palette.columnGlow}`}
      >
        <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />
        <CelebrationBurst triggerKey={burstKey} label="MOT TROUVÉ !" />

        {/* Header */}
        <div className="border-b border-[#d5ddf7] bg-[#f7f9ff] p-5 sm:p-6 dark:border-[#1e2c61] dark:bg-[#060a1e]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#4a578a] dark:text-[#96a9e3]">
                Le Clavier · Vocabulaire informatique · {PENDU_WORDS.length} mots
              </p>
              <h1
                className={`mt-1 font-display text-2xl sm:text-3xl font-bold ${palette.headingText}`}
              >
                Le Pendu de l’Informatique
              </h1>
              <p className="mt-1 text-sm sm:text-base text-[#293461] dark:text-[#d5e0ff]">
                Lis l’indice définition puis tape les lettres sur ton clavier ou clique sur les touches AZERTY.
              </p>
            </div>

            {/* Discovery Progress & Streak */}
            <div className="flex items-center gap-3">
              <div className="rounded-xl border border-[#cfd7f5] bg-white px-3.5 py-2 text-center dark:border-[#2a3978] dark:bg-[#0d1436]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#556396] dark:text-[#96a9e3]">
                  Découverts
                </p>
                <p className="font-display text-lg font-bold text-[#111633] dark:text-white tabular-nums">
                  {solvedIds.length} / {PENDU_WORDS.length}
                </p>
              </div>
              <div className="rounded-xl border border-[#cfd7f5] bg-white px-3.5 py-2 text-center dark:border-[#2a3978] dark:bg-[#0d1436]">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#556396] dark:text-[#96a9e3]">
                  Série
                </p>
                <p className={`font-display text-lg font-bold tabular-nums ${palette.headingText}`}>
                  {streak}
                </p>
              </div>
            </div>
          </div>

          {/* Difficulty Filter Tabs */}
          <div
            role="group"
            aria-label="Choisir le niveau des mots"
            className="mt-4 flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((opt) => {
              const active = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleChangeFilter(opt.id)}
                  className={`inline-flex min-h-10 items-center gap-1.5 rounded-xl border-2 px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? `${palette.solidAction} border-transparent`
                      : 'border-[#c8d2f2] bg-white text-[#232e5c] hover:bg-[#edf2ff] dark:border-[#2a3978] dark:bg-[#0d1436] dark:text-[#d5e0ff] dark:hover:bg-[#162052]'
                  }`}
                >
                  <span>{opt.label}</span>
                  <span className="opacity-75 tabular-nums">({opt.count})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main 2-Column Game Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-5 sm:p-7 items-start">
          {/* Left: Robot Hangman SVG + Lives */}
          <div className="lg:col-span-4 space-y-3">
            <CyberPenduDrawing
              wrongCount={round.wrongCount}
              status={round.status}
            />

            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={round.status !== 'playing' || hintUsed}
                onClick={handleRevealHintLetter}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-amber-500/50 bg-amber-50 px-3.5 py-2 text-xs sm:text-sm font-bold text-amber-900 hover:bg-amber-100 disabled:opacity-50 disabled:hover:bg-amber-50 dark:border-amber-400/50 dark:bg-amber-950/40 dark:text-amber-200 dark:hover:bg-amber-900/55 dark:disabled:hover:bg-amber-950/40 cursor-pointer disabled:cursor-default"
              >
                <Lightbulb className="h-4 w-4" aria-hidden="true" />
                <span>{hintUsed ? 'Coup de pouce utilisé' : 'Révéler 1 lettre'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  startNewWord(
                    filter,
                    usedIds.includes(currentWord.id)
                      ? usedIds
                      : [...usedIds, currentWord.id]
                  )
                }
                className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#c3cef2] bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Changer de mot</span>
              </button>
            </div>
          </div>

          {/* Right: Definition Clue + Word Slots + AZERTY Keyboard */}
          <div className="lg:col-span-8 space-y-5">
            {/* Definition Clue Card */}
            <div className="rounded-2xl border-2 border-[#6d28d9]/35 bg-[#f8f5ff] p-4 sm:p-5 dark:border-[#b94aff]/45 dark:bg-[#140a29]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#5b21b6] dark:text-[#d899ff]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Indice définition</span>
                </div>
                <span className="text-xs font-bold text-[#4a578a] dark:text-[#b2c2f0]">
                  {currentWord.categorie} · {PENDU_NIVEAU_LABELS[currentWord.niveau]}
                </span>
              </div>
              <p
                data-testid="pendu-definition"
                className="mt-2 text-base sm:text-lg font-bold text-[#111633] dark:text-white leading-relaxed"
              >
                « {currentWord.definition} »
              </p>
            </div>

            {/* Mystery Word Letter Slots */}
            <div
              aria-label="Mot mystère à deviner"
              data-testid="pendu-word-slots"
              className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 py-2"
            >
              {Array.from(currentWord.mot).map((char, idx) => {
                const revealed = round.maskedLetters[idx];
                const showMissed = round.status === 'lost' && revealed === null;
                return (
                  <motion.div
                    key={`${currentWord.id}-${idx}`}
                    initial={false}
                    animate={
                      revealed
                        ? { scale: [1, 1.12, 1] }
                        : { scale: 1 }
                    }
                    transition={{ duration: 0.22 }}
                    className={`flex h-13 w-11 sm:h-15 sm:w-12 items-center justify-center rounded-xl border-b-4 border-2 font-display text-2xl sm:text-3xl font-bold select-none ${
                      revealed
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-400 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : showMissed
                        ? 'border-rose-500 bg-rose-50 text-rose-800 dark:border-rose-400 dark:bg-rose-950/50 dark:text-rose-200'
                        : 'border-[#c3cef2] border-b-[#6d28d9] bg-white text-transparent dark:border-[#2a3978] dark:border-b-[#b94aff] dark:bg-[#0c1333]'
                    }`}
                  >
                    {revealed ?? (showMissed ? char : '·')}
                  </motion.div>
                );
              })}
            </div>

            {/* Win / Loss Banner */}
            {round.status !== 'playing' && (
              <div
                role="status"
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border-2 p-4 ${
                  round.status === 'won'
                    ? 'border-emerald-500/70 bg-emerald-100 text-emerald-950 dark:bg-emerald-950/60 dark:text-emerald-100'
                    : 'border-rose-500/70 bg-rose-100 text-rose-950 dark:bg-rose-950/60 dark:text-rose-100'
                }`}
              >
                <div className="flex items-start gap-2.5">
                  {round.status === 'won' ? (
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-300"
                      aria-hidden="true"
                    />
                  ) : (
                    <XCircle
                      className="mt-0.5 h-6 w-6 shrink-0 text-rose-600 dark:text-rose-300"
                      aria-hidden="true"
                    />
                  )}
                  <div>
                    <p className="font-display text-lg font-bold">
                      {round.status === 'won'
                        ? `Bravo ! Le mot était bien « ${currentWord.mot} » !`
                        : `Dommage ! Le mot à trouver était « ${currentWord.mot} ».`}
                    </p>
                    <p className="text-xs sm:text-sm opacity-90">
                      Appuie sur Entrée ou clique sur « Mot suivant » pour continuer.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    startNewWord(
                      filter,
                      usedIds.includes(currentWord.id)
                        ? usedIds
                        : [...usedIds, currentWord.id]
                    )
                  }
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap cursor-pointer ${palette.solidAction}`}
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Mot suivant</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {/* On-Screen French AZERTY Keyboard */}
            <div
              role="group"
              aria-label="Clavier virtuel AZERTY"
              className="space-y-2 pt-1"
            >
              {AZERTY_ROWS.map((row, rowIdx) => (
                <div
                  key={rowIdx}
                  className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
                >
                  {row.map((letter) => {
                    const isGood = correctSet.has(letter);
                    const isBad = wrongSet.has(letter);
                    const isTested = isGood || isBad;
                    return (
                      <button
                        key={letter}
                        type="button"
                        disabled={isTested || round.status !== 'playing'}
                        aria-label={`Lettre ${letter}`}
                        onClick={() => handleGuessLetter(letter)}
                        className={`flex h-11 w-9 sm:h-12 sm:w-11 items-center justify-center rounded-xl border-2 font-display text-base sm:text-lg font-bold transition-all cursor-pointer disabled:cursor-default ${
                          isGood
                            ? 'border-emerald-500 bg-emerald-500 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-[#031c11]'
                            : isBad
                            ? 'border-rose-400/50 bg-rose-100/70 text-rose-500 line-through opacity-55 dark:border-rose-500/40 dark:bg-rose-950/40 dark:text-rose-400'
                            : `${palette.buttonBorder} ${palette.buttonBg} ${palette.buttonText} hover:-translate-y-0.5 active:translate-y-0`
                        }`}
                      >
                        {letter}
                      </button>
                    );
                  })}
                </div>
              ))}
              <p className="text-center text-xs text-[#556396] dark:text-[#96a8db]">
                Astuce : tu peux aussi taper directement sur ton vrai clavier AZERTY (les accents sont ajoutés tout seuls !).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
