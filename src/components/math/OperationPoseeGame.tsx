import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Lock,
  RotateCcw,
  Sparkles,
  Trophy,
} from 'lucide-react';
import {
  OPERATIONS_META,
  type OperationType,
  type PoseeProblem,
  generatePoseeProblem,
  getPoseeLevels,
} from '../../utils/mathGames';
import { NEON_PALETTE } from '../../utils/neonPalette';

interface OperationPoseeGameProps {
  operation: OperationType;
  mode: 'progression' | 'libre';
}

interface ProgressState {
  unlockedLevel: number;
  wins: Record<number, number>;
}

const WINS_TO_COMPLETE = 5;
const MAX_TIME_MS = 300_000;

function emptyProgress(): ProgressState {
  return {
    unlockedLevel: 1,
    wins: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 },
  };
}

export function OperationPoseeGame({ operation, mode }: OperationPoseeGameProps) {
  const meta = OPERATIONS_META[operation];
  const levels = getPoseeLevels(operation);
  const storageKey = `infotram-posee-${operation}-${mode}-v1`;

  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as ProgressState) : emptyProgress();
    } catch {
      return emptyProgress();
    }
  });

  const [activeLevel, setActiveLevel] = useState<1 | 2 | 3 | 4 | 5 | 6 | null>(null);
  const [problem, setProblem] = useState<PoseeProblem | null>(null);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [solvedMap, setSolvedMap] = useState<Record<string, boolean>>({});
  const [score, setScore] = useState(0);
  const [status, setStatus] = useState<'playing' | 'won' | 'timeout'>('playing');
  const [message, setMessage] = useState<{ text: string; kind: 'ok' | 'err' | 'info' } | null>(
    null
  );
  const [elapsedMs, setElapsedMs] = useState(0);
  const [confirmReset, setConfirmReset] = useState(false);

  // Sync progress when switching operation/mode
  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setProgress(saved ? (JSON.parse(saved) as ProgressState) : emptyProgress());
    } catch {
      setProgress(emptyProgress());
    }
    setActiveLevel(null);
    setProblem(null);
    setConfirmReset(false);
  }, [storageKey]);

  // Countdown timer while playing
  useEffect(() => {
    if (!activeLevel || !problem || status !== 'playing') return;
    const started = Date.now();
    const id = window.setInterval(() => {
      const diff = Date.now() - started;
      if (diff >= MAX_TIME_MS) {
        setElapsedMs(MAX_TIME_MS);
        setStatus('timeout');
        revealSolution(problem);
        setMessage({
          text: 'Temps écoulé ! Voici la correction en vert.',
          kind: 'err',
        });
        window.clearInterval(id);
      } else {
        setElapsedMs(diff);
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [activeLevel, problem, status]);

  function saveProgress(next: ProgressState) {
    setProgress(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  function startLevel(lvl: 1 | 2 | 3 | 4 | 5 | 6) {
    if (mode === 'progression' && lvl > progress.unlockedLevel) return;
    setActiveLevel(lvl);
    setScore(0);
    launchProblem(lvl);
  }

  function launchProblem(lvl: 1 | 2 | 3 | 4 | 5 | 6) {
    const next = generatePoseeProblem(operation, lvl);
    setProblem(next);
    setInputs({});
    setErrors({});
    setSolvedMap({});
    setStatus('playing');
    setMessage(null);
    setElapsedMs(0);
  }

  function setCell(key: string, raw: string) {
    const clean = raw.replace(/[^0-9]/g, '').slice(-1);
    setInputs((prev) => ({ ...prev, [key]: clean }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  }

  function setDivisionField(key: string, raw: string) {
    const clean = raw.replace(/[^0-9]/g, '').slice(0, 4);
    setInputs((prev) => ({ ...prev, [key]: clean }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  }

  function revealSolution(prob: PoseeProblem) {
    const filled: Record<string, string> = {};
    const solved: Record<string, boolean> = {};

    if (prob.kind === 'division') {
      filled['div-q'] = String(prob.quotient);
      filled['div-r'] = String(prob.remainder);
      solved['div-q'] = true;
      solved['div-r'] = true;
    } else {
      const resStr = String(prob.result);
      for (let p = 0; p < resStr.length; p++) {
        const digit = Math.floor(prob.result / Math.pow(10, p)) % 10;
        filled[`res-${p}`] = String(digit);
        solved[`res-${p}`] = true;
      }

      if (prob.kind === 'addition' && prob.manualCarries) {
        for (let c = 0; c < prob.cols - 1; c++) {
          const val = prob.carries[c] ?? 0;
          if (val > 0) {
            filled[`rc-${c}`] = String(val);
            solved[`rc-${c}`] = true;
          }
        }
      }

      if (prob.kind === 'soustraction' && prob.manualCarries) {
        for (let c = 0; c < prob.cols - 1; c++) {
          const val = prob.borrows[c] ?? 0;
          if (val > 0) {
            filled[`rc-${c}`] = String(val);
            solved[`rc-${c}`] = true;
          }
        }
      }

      if (prob.kind === 'multiplication') {
        if (prob.manualCarries) {
          for (let c = 0; c < prob.cols - 1; c++) {
            const val = prob.carries[c] ?? 0;
            if (val > 0) {
              filled[`rc-${c}`] = String(val);
              solved[`rc-${c}`] = true;
            }
          }
        }
        if (prob.partials) {
          const [p1, p2] = prob.partials;
          const p1Str = String(p1);
          for (let p = 0; p < p1Str.length; p++) {
            filled[`p1-${p}`] = String(Math.floor(p1 / Math.pow(10, p)) % 10);
            solved[`p1-${p}`] = true;
          }
          const p2Str = String(p2);
          for (let p = 1; p < p2Str.length; p++) {
            filled[`p2-${p}`] = String(Math.floor(p2 / Math.pow(10, p)) % 10);
            solved[`p2-${p}`] = true;
          }
        }
      }
    }

    setInputs(filled);
    setErrors({});
    setSolvedMap(solved);
  }

  function validateCurrent() {
    if (!problem || !activeLevel || status !== 'playing') return;
    const nextErrors: Record<string, boolean> = {};
    let allOk = true;

    const checkDigit = (key: string, expected: number, allowEmptyZero = false) => {
      const raw = (inputs[key] ?? '').trim();
      if (raw === '') {
        if (allowEmptyZero && expected === 0) return;
        nextErrors[key] = true;
        allOk = false;
        return;
      }
      if (parseInt(raw, 10) !== expected) {
        nextErrors[key] = true;
        allOk = false;
      }
    };

    if (problem.kind === 'division') {
      const qRaw = (inputs['div-q'] ?? '').trim();
      const rRaw = (inputs['div-r'] ?? '').trim();
      if (qRaw === '' || parseInt(qRaw, 10) !== problem.quotient) {
        nextErrors['div-q'] = true;
        allOk = false;
      }
      if (rRaw === '' || parseInt(rRaw, 10) !== problem.remainder) {
        nextErrors['div-r'] = true;
        allOk = false;
      }
    } else {
      const resStr = String(problem.result);
      for (let p = 0; p < resStr.length; p++) {
        const expected = Math.floor(problem.result / Math.pow(10, p)) % 10;
        checkDigit(`res-${p}`, expected);
      }

      if (problem.kind === 'addition' && problem.manualCarries) {
        for (let c = 0; c < problem.cols - 1; c++) {
          checkDigit(`rc-${c}`, problem.carries[c] ?? 0, true);
        }
      }

      if (problem.kind === 'soustraction' && problem.manualCarries) {
        for (let c = 0; c < problem.cols - 1; c++) {
          checkDigit(`rc-${c}`, problem.borrows[c] ?? 0, true);
        }
      }

      if (problem.kind === 'multiplication') {
        if (problem.manualCarries) {
          for (let c = 0; c < problem.cols - 1; c++) {
            checkDigit(`rc-${c}`, problem.carries[c] ?? 0, true);
          }
        }
        if (problem.partials) {
          const [p1, p2] = problem.partials;
          const p1Str = String(p1);
          for (let p = 0; p < p1Str.length; p++) {
            checkDigit(`p1-${p}`, Math.floor(p1 / Math.pow(10, p)) % 10);
          }
          const p2Str = String(p2);
          for (let p = 1; p < p2Str.length; p++) {
            checkDigit(`p2-${p}`, Math.floor(p2 / Math.pow(10, p)) % 10);
          }
        }
      }
    }

    setErrors(nextErrors);

    if (allOk) {
      setStatus('won');
      setScore((s) => s + 100);
      const nextWins = {
        ...progress.wins,
        [activeLevel]: (progress.wins[activeLevel] ?? 0) + 1,
      };
      let nextUnlocked = progress.unlockedLevel;
      let unlockedNew = false;
      if (
        mode === 'progression' &&
        nextWins[activeLevel] >= WINS_TO_COMPLETE &&
        activeLevel === progress.unlockedLevel &&
        activeLevel < 6
      ) {
        nextUnlocked = activeLevel + 1;
        unlockedNew = true;
      }
      saveProgress({ unlockedLevel: nextUnlocked, wins: nextWins });
      setMessage({
        text: unlockedNew
          ? 'Bravo ! Tu viens de débloquer le niveau suivant !'
          : 'Bravo ! Excellent travail !',
        kind: 'ok',
      });
    } else {
      setMessage({
        text: 'Il y a des erreurs en rouge. Corrige-les puis clique sur Valider !',
        kind: 'err',
      });
    }
  }

  // ---------------------------------------------------------------------------
  // LEVEL SELECTION HUB (6 Cards)
  // ---------------------------------------------------------------------------
  if (!activeLevel || !problem) {
    const palette = NEON_PALETTE[meta.couleur];
    return (
      <div className="space-y-6">
        <div className="text-center">
          <p className="text-sm font-bold text-[#4a578a] dark:text-[#9cb0e6]">
            {mode === 'progression'
              ? 'Réussis 5 calculs pour débloquer le niveau suivant'
              : 'Tous les niveaux sont débloqués dès le départ'}
          </p>
          <h2
            className={`mt-1 font-display text-3xl sm:text-4xl font-bold ${palette.headingText}`}
          >
            {meta.nom} Posée — {mode === 'progression' ? 'Mode Progression' : 'Mode Libre'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {levels.map((lvl) => {
            const locked = mode === 'progression' && lvl.level > progress.unlockedLevel;
            const wins = progress.wins[lvl.level] ?? 0;
            const completed = wins >= WINS_TO_COMPLETE;
            const cardPalette = NEON_PALETTE[lvl.couleur];

            return (
              <button
                key={lvl.level}
                type="button"
                disabled={locked}
                onClick={() => startLevel(lvl.level)}
                className={`group flex flex-col items-center justify-center rounded-2xl border-2 p-6 text-center transition-all duration-150 ${
                  locked
                    ? 'cursor-not-allowed border-[#c9d2f0] bg-[#eef2ff]/70 opacity-60 dark:border-[#232c52] dark:bg-[#0a0f26]/60'
                    : `cursor-pointer bg-white hover:-translate-y-1 dark:bg-[#0c1230] ${cardPalette.columnBorder} ${cardPalette.columnGlow}`
                }`}
              >
                <span className="text-2xl" aria-hidden="true">
                  {locked ? (
                    <Lock className="h-7 w-7 text-[#6b769e]" />
                  ) : (
                    lvl.etoiles
                  )}
                </span>
                <span
                  className={`mt-2 font-display text-2xl font-bold ${
                    locked
                      ? 'text-[#616d96] dark:text-[#7c88b3]'
                      : cardPalette.headingText
                  }`}
                >
                  {lvl.titre}
                </span>
                <p className="mt-2 text-sm sm:text-base text-[#2d3866] dark:text-[#d5e0ff]">
                  {locked ? 'Termine le niveau précédent pour débloquer' : lvl.description}
                </p>
                {!locked && (
                  <p
                    className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold tabular-nums ${
                      completed
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-[#18214a] dark:text-white'
                    }`}
                  >
                    {completed ? (
                      <>
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                        <span>COMPLÉTÉ ({wins})</span>
                      </>
                    ) : (
                      <span>
                        Progression : {wins} / {WINS_TO_COMPLETE}
                      </span>
                    )}
                  </p>
                )}
              </button>
            );
          })}
        </div>

        {/* Safe Inline Reset Progress (no window.confirm) */}
        <div className="flex justify-center pt-2">
          {confirmReset ? (
            <div className="inline-flex flex-wrap items-center gap-3 rounded-xl border border-rose-500/45 bg-rose-50 px-4 py-2.5 text-sm dark:bg-rose-950/40">
              <span className="font-bold text-rose-800 dark:text-rose-200">
                Effacer toute la progression de ce mode ?
              </span>
              <button
                type="button"
                onClick={() => {
                  saveProgress(emptyProgress());
                  setConfirmReset(false);
                }}
                className="rounded-lg bg-rose-600 px-3 py-1.5 font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                Oui, effacer
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-[#c3cef2] bg-white px-3 py-1.5 font-bold text-[#1d2754] dark:border-[#32438c] dark:bg-[#111942] dark:text-white cursor-pointer"
              >
                Annuler
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#c3cef2] px-3.5 py-2 text-xs font-bold text-[#4e5b8c] hover:text-[#111633] dark:border-[#2a3875] dark:text-[#98a8db] dark:hover:text-white cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Réinitialiser la progression</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // ACTIVE WORKSPACE
  // ---------------------------------------------------------------------------
  const currentLvlMeta = levels.find((l) => l.level === activeLevel)!;
  const palette = NEON_PALETTE[currentLvlMeta.couleur];
  const wins = progress.wins[activeLevel] ?? 0;
  const seconds = Math.floor(elapsedMs / 1000);
  const timerFormatted = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(
    2,
    '0'
  )}`;
  const timerPct = Math.max(0, 100 - (elapsedMs / MAX_TIME_MS) * 100);
  const timerBarColor =
    elapsedMs > MAX_TIME_MS * 0.7
      ? 'bg-rose-500'
      : elapsedMs > MAX_TIME_MS * 0.4
        ? 'bg-amber-400'
        : 'bg-emerald-500';

  const inputClass = (key: string, accentBorder: string) =>
    `h-12 w-12 sm:h-14 sm:w-14 rounded-lg border-2 text-center text-2xl font-bold tabular-nums focus:outline-none transition-colors ${
      solvedMap[key]
        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
        : errors[key]
          ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
          : `${accentBorder} bg-white text-[#111633] focus:border-[#007a99] dark:bg-[#11183d] dark:text-white dark:focus:border-[#00e5ff]`
    }`;

  const renderDigitRow = (val: number, cols: number, opSymbol?: string) => {
    const str = String(val);
    const cells = Array<string>(cols).fill('');
    if (opSymbol) cells[0] = opSymbol;
    for (let i = 0; i < str.length; i++) {
      cells[cols - 1 - i] = str[str.length - 1 - i];
    }
    return cells.map((ch, idx) => (
      <div
        key={idx}
        className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center text-2xl sm:text-3xl font-bold tabular-nums ${
          idx === 0 && opSymbol
            ? palette.headingText
            : 'text-[#111633] dark:text-white'
        }`}
      >
        {ch}
      </div>
    ));
  };

  const renderCarryRow = (
    cols: number,
    carriesMap: Record<number, number>,
    manual: boolean,
    labelPrefix: string
  ) => (
    <>
      {Array.from({ length: cols }).map((_, colIdx) => {
        if (colIdx === cols - 1) {
          return <div key={colIdx} className="h-9 w-12 sm:w-14" />;
        }
        const key = `rc-${colIdx}`;
        if (manual) {
          return (
            <div key={colIdx} className="flex items-center justify-center">
              <input
                type="tel"
                inputMode="numeric"
                maxLength={1}
                aria-label={`${labelPrefix} colonne ${colIdx + 1}`}
                disabled={status !== 'playing'}
                value={inputs[key] ?? ''}
                onChange={(e) => setCell(key, e.target.value)}
                className={`h-9 w-9 rounded-full border-2 text-center text-base font-bold tabular-nums focus:outline-none ${
                  solvedMap[key]
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : errors[key]
                      ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                      : 'border-amber-500/70 bg-amber-50/70 text-amber-800 dark:border-amber-400/75 dark:bg-amber-950/40 dark:text-amber-200'
                }`}
              />
            </div>
          );
        }
        const carryVal = carriesMap[colIdx];
        return (
          <div key={colIdx} className="flex items-center justify-center">
            {carryVal ? (
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-amber-500 bg-amber-100 text-sm font-bold text-amber-900 dark:border-amber-400 dark:bg-amber-950/70 dark:text-amber-200 tabular-nums">
                {carryVal}
              </span>
            ) : (
              <span className="h-8 w-8" />
            )}
          </div>
        );
      })}
    </>
  );

  const renderResultInputRow = (
    cols: number,
    expectedVal: number,
    prefix: string,
    fixedTrailingZero = false
  ) => {
    const len = String(expectedVal).length;
    return Array.from({ length: cols }).map((_, colIdx) => {
      const power = cols - 1 - colIdx;
      if (fixedTrailingZero && power === 0) {
        return (
          <div
            key={colIdx}
            className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-lg border-2 border-dashed border-[#9aa7d6] bg-[#eef2ff] text-2xl font-bold text-[#4a578a] dark:border-[#3b4d94] dark:bg-[#0a102b] dark:text-[#8ea1de]"
          >
            0
          </div>
        );
      }
      if (power >= len) {
        return <div key={colIdx} className="h-12 w-12 sm:h-14 sm:w-14" />;
      }
      const key = `${prefix}-${power}`;
      return (
        <input
          key={colIdx}
          type="tel"
          inputMode="numeric"
          maxLength={1}
          aria-label={`Chiffre ${prefix} position ${power + 1}`}
          disabled={status !== 'playing'}
          value={inputs[key] ?? ''}
          onChange={(e) => setCell(key, e.target.value)}
          className={inputClass(key, 'border-[#8fa0d9] dark:border-[#3d52a3]')}
        />
      );
    });
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* HUD Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfd7f5] bg-white p-4 dark:border-[#24326e] dark:bg-[#0c1230]">
        <button
          type="button"
          onClick={() => {
            setActiveLevel(null);
            setProblem(null);
          }}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f4f7ff] px-3.5 py-2 text-sm font-bold text-[#19234f] hover:bg-[#e6eeff] dark:border-[#30428a] dark:bg-[#131c4a] dark:text-white cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Niveaux</span>
        </button>

        <div className="flex flex-wrap items-center gap-4 text-sm sm:text-base font-bold tabular-nums">
          <span className={palette.headingText}>
            {currentLvlMeta.titre} · {Math.min(wins, WINS_TO_COMPLETE)}/{WINS_TO_COMPLETE}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#111633] dark:text-white">
            <Trophy className="h-4 w-4 text-amber-500" aria-hidden="true" />
            Score : {score}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#3e4b7d] dark:text-[#b7c5f0]">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {timerFormatted}
          </span>
        </div>
      </div>

      {/* Main Column Calculation Stage */}
      <div
        className={`flex flex-col items-center rounded-2xl border-2 bg-white p-6 sm:p-8 dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow}`}
      >
        {problem.kind === 'division' ? (
          <div className="w-full max-w-md">
            <p className="text-center text-sm font-bold text-[#4e5b8c] dark:text-[#9cb0e6] mb-5">
              Calcule le quotient et le reste de la division euclidienne :
            </p>
            <div className="grid grid-cols-2 rounded-xl border-2 border-[#b9c6f0] bg-[#f7f9ff] p-5 dark:border-[#2e3f87] dark:bg-[#090e24]">
              {/* Left side: Dividend & Reste */}
              <div className="flex flex-col justify-between border-r-2 border-[#111633] pr-5 dark:border-[#6ff3ff]">
                <div>
                  <span className="block text-xs font-bold text-[#526091] dark:text-[#98a9de]">
                    Dividende
                  </span>
                  <span className="font-display text-4xl font-bold text-[#111633] dark:text-white tabular-nums">
                    {problem.dividend}
                  </span>
                </div>

                <div className="mt-8">
                  <label
                    htmlFor="div-r"
                    className="block text-xs font-bold text-[#526091] dark:text-[#98a9de]"
                  >
                    Reste (entre 0 et {problem.divisor - 1})
                  </label>
                  <input
                    id="div-r"
                    type="tel"
                    inputMode="numeric"
                    disabled={status !== 'playing'}
                    value={inputs['div-r'] ?? ''}
                    onChange={(e) => setDivisionField('div-r', e.target.value)}
                    placeholder="0"
                    className={`mt-1.5 w-28 rounded-lg border-2 px-3 py-2 text-center text-2xl font-bold tabular-nums focus:outline-none ${
                      solvedMap['div-r']
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : errors['div-r']
                          ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                          : 'border-[#8fa0d9] bg-white text-[#111633] dark:border-[#3d52a3] dark:bg-[#11183d] dark:text-white'
                    }`}
                  />
                </div>
              </div>

              {/* Right side: Divisor & Quotient */}
              <div className="flex flex-col justify-between pl-5">
                <div className="border-b-2 border-[#111633] pb-4 dark:border-[#6ff3ff]">
                  <span className="block text-xs font-bold text-[#526091] dark:text-[#98a9de]">
                    Diviseur
                  </span>
                  <span className={`font-display text-4xl font-bold tabular-nums ${palette.headingText}`}>
                    {problem.divisor}
                  </span>
                </div>

                <div className="pt-4">
                  <label
                    htmlFor="div-q"
                    className="block text-xs font-bold text-[#526091] dark:text-[#98a9de]"
                  >
                    Quotient
                  </label>
                  <input
                    id="div-q"
                    type="tel"
                    inputMode="numeric"
                    disabled={status !== 'playing'}
                    value={inputs['div-q'] ?? ''}
                    onChange={(e) => setDivisionField('div-q', e.target.value)}
                    placeholder="?"
                    className={`mt-1.5 w-28 rounded-lg border-2 px-3 py-2 text-center text-2xl font-bold tabular-nums focus:outline-none ${
                      solvedMap['div-q']
                        ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        : errors['div-q']
                          ? 'border-rose-500 bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                          : 'border-[#8fa0d9] bg-white text-[#111633] dark:border-[#3d52a3] dark:bg-[#11183d] dark:text-white'
                    }`}
                  />
                </div>
              </div>
            </div>
            <p className="mt-3 text-center text-xs font-bold text-[#526091] dark:text-[#98a9de]">
              Astuce : Vérifie que ({problem.divisor} × Quotient) + Reste = {problem.dividend}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto max-w-full py-2">
            <div
              className="inline-grid gap-2 items-center"
              style={{
                gridTemplateColumns: `repeat(${problem.cols}, minmax(3rem, 3.5rem))`,
              }}
            >
              {/* Carry / Borrow Row */}
              {problem.kind === 'addition' &&
                renderCarryRow(
                  problem.cols,
                  problem.carries,
                  problem.manualCarries,
                  'Retenue'
                )}
              {problem.kind === 'soustraction' &&
                renderCarryRow(
                  problem.cols,
                  problem.borrows,
                  problem.manualCarries,
                  'Retenue soustraction'
                )}
              {problem.kind === 'multiplication' &&
                !problem.partials &&
                renderCarryRow(
                  problem.cols,
                  problem.carries,
                  problem.manualCarries,
                  'Retenue multiplication'
                )}

              {/* Operand Rows */}
              {problem.kind === 'addition' &&
                problem.terms.map((term, idx) => (
                  <div key={idx} className="contents">
                    {renderDigitRow(
                      term,
                      problem.cols,
                      idx === problem.terms.length - 1 ? '+' : undefined
                    )}
                  </div>
                ))}

              {problem.kind === 'soustraction' && (
                <>
                  {renderDigitRow(problem.top, problem.cols)}
                  {renderDigitRow(problem.bottom, problem.cols, '−')}
                </>
              )}

              {problem.kind === 'multiplication' && (
                <>
                  {renderDigitRow(problem.top, problem.cols)}
                  {renderDigitRow(problem.bottom, problem.cols, '×')}
                </>
              )}

              {/* Horizontal Rule */}
              <div
                className="h-0.5 bg-[#111633] dark:bg-white my-1"
                style={{ gridColumn: `1 / span ${problem.cols}` }}
              />

              {/* Intermediate rows for 2-digit multiplication */}
              {problem.kind === 'multiplication' && problem.partials && (
                <>
                  {renderResultInputRow(problem.cols, problem.partials[0], 'p1', false)}
                  {renderResultInputRow(problem.cols, problem.partials[1], 'p2', true)}
                  <div
                    className="h-0.5 bg-[#111633] dark:bg-white my-1"
                    style={{ gridColumn: `1 / span ${problem.cols}` }}
                  />
                </>
              )}

              {/* Final Result Inputs */}
              {renderResultInputRow(problem.cols, problem.result, 'res', false)}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {status === 'playing' ? (
            <button
              type="button"
              onClick={validateCurrent}
              className={`inline-flex min-h-12 items-center gap-2 rounded-xl px-7 py-2.5 text-base font-bold transition-colors cursor-pointer ${palette.solidAction}`}
            >
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              <span>Valider</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => launchProblem(activeLevel)}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-emerald-600 px-7 py-2.5 text-base font-bold text-white hover:bg-emerald-700 dark:bg-emerald-500 dark:text-[#042416] cursor-pointer"
            >
              <Sparkles className="h-5 w-5" aria-hidden="true" />
              <span>Calcul suivant</span>
            </button>
          )}
        </div>

        {/* Feedback Message */}
        <div aria-live="polite" className="mt-4 min-h-7 text-center">
          {message && (
            <p
              className={`text-base font-bold ${
                message.kind === 'ok'
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-rose-700 dark:text-rose-400'
              }`}
            >
              {message.text}
            </p>
          )}
        </div>

        {/* Visual Timer Progress Bar */}
        <div className="mt-4 h-2.5 w-full max-w-md overflow-hidden rounded-full bg-[#e2e8fa] dark:bg-[#1a244f]">
          <div
            className={`h-full transition-all duration-200 ${timerBarColor}`}
            style={{ width: `${timerPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
