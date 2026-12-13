import { useEffect, useState } from 'react';
import { Lightbulb, RotateCcw, Sparkles, Trophy } from 'lucide-react';
import {
  type MemoryCardData,
  OPERATIONS_META,
  type OperationType,
  generateMemoryDeck,
} from '../../utils/mathGames';
import { NEON_PALETTE } from '../../utils/neonPalette';

interface MemoryMathsGameProps {
  operation: OperationType;
}

export function MemoryMathsGame({ operation }: MemoryMathsGameProps) {
  const meta = OPERATIONS_META[operation];
  const palette = NEON_PALETTE[meta.couleur];

  const [selectedTable, setSelectedTable] = useState<number | null>(2);
  const [isChallenge, setIsChallenge] = useState(false);
  const [helpMode, setHelpMode] = useState(false);
  const [inGame, setInGame] = useState(false);

  const [deck, setDeck] = useState<MemoryCardData[]>([]);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [isChecking, setIsChecking] = useState(false);

  // Reset when changing operation
  useEffect(() => {
    setInGame(false);
    setSelectedTable(2);
    setIsChallenge(false);
    setDeck([]);
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
  }, [operation]);

  function startMemory() {
    if (!selectedTable && !isChallenge) return;
    const nextDeck = generateMemoryDeck(operation, {
      table: selectedTable ?? undefined,
      isChallenge,
    });
    setDeck(nextDeck);
    setFlippedUids([]);
    setMatchedPairIds([]);
    setMoves(0);
    setIsChecking(false);
    setInGame(true);
  }

  function handleCardClick(card: MemoryCardData) {
    if (isChecking) return;
    if (flippedUids.includes(card.uid) || matchedPairIds.includes(card.pairId)) return;

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      setIsChecking(true);
      const first = deck.find((c) => c.uid === nextFlipped[0]);
      const second = card;

      if (first && first.pairId === second.pairId) {
        setMatchedPairIds((prev) => [...prev, second.pairId]);
        setFlippedUids([]);
        setIsChecking(false);
      } else {
        window.setTimeout(() => {
          setFlippedUids([]);
          setIsChecking(false);
        }, 1000);
      }
    }
  }

  const isVictory = inGame && deck.length > 0 && matchedPairIds.length === deck.length / 2;

  // ---------------------------------------------------------------------------
  // SETUP SCREEN
  // ---------------------------------------------------------------------------
  if (!inGame) {
    return (
      <div
        className={`mx-auto max-w-2xl rounded-2xl border-2 bg-white p-6 sm:p-8 text-center dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow}`}
      >
        <h2
          className={`font-display text-3xl sm:text-4xl font-bold ${palette.headingText}`}
        >
          Memory {meta.nomPluriel}
        </h2>
        <p className="mt-2 text-base text-[#2b3561] dark:text-[#d5e0ff]">
          Choisis une table ({meta.prefixeTable}1 à {meta.prefixeTable}10) ou tente le mode Défi :
        </p>

        {/* 10 Table Selector Buttons */}
        <div className="mt-6 grid grid-cols-5 gap-2.5">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((val) => {
            const active = !isChallenge && selectedTable === val;
            return (
              <button
                key={val}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedTable(val);
                  setIsChallenge(false);
                }}
                className={`min-h-12 rounded-xl border-2 text-lg font-bold transition-all tabular-nums cursor-pointer ${
                  active
                    ? `${palette.solidAction} border-transparent scale-105`
                    : 'border-[#c3cef2] bg-[#f6f8ff] text-[#25305c] hover:border-[#007a99] dark:border-[#2e3f87] dark:bg-[#111942] dark:text-[#dce4ff]'
                }`}
              >
                {meta.prefixeTable}
                {val}
              </button>
            );
          })}
        </div>

        {/* Challenge Mode Button */}
        <div className="mt-5">
          <button
            type="button"
            aria-pressed={isChallenge}
            onClick={() => {
              setIsChallenge(true);
              setSelectedTable(null);
            }}
            className={`inline-flex min-h-12 w-full max-w-sm items-center justify-center gap-2 rounded-xl border-2 px-5 py-2.5 text-base font-bold transition-all cursor-pointer ${
              isChallenge
                ? 'border-amber-500 bg-amber-400 text-[#1c1300] shadow-md'
                : 'border-amber-500/70 bg-amber-50 text-amber-900 hover:bg-amber-100 dark:border-amber-400/70 dark:bg-amber-950/35 dark:text-amber-300 dark:hover:bg-amber-950/60'
            }`}
          >
            <Trophy className="h-5 w-5" aria-hidden="true" />
            <span>
              Mode Défi (Mix {meta.prefixeTable}1 à {meta.prefixeTable}10)
            </span>
          </button>
        </div>

        {/* Help Mode Toggle */}
        <div className="mt-5 flex justify-center">
          <label className="inline-flex items-center gap-2.5 rounded-xl border border-[#cfd7f5] bg-[#f7f9ff] px-4 py-2.5 text-sm sm:text-base font-bold text-[#1d2754] dark:border-[#293878] dark:bg-[#0e1538] dark:text-[#dce5ff] cursor-pointer">
            <input
              type="checkbox"
              checked={helpMode}
              onChange={(e) => setHelpMode(e.target.checked)}
              className="h-5 w-5 rounded accent-fuchsia-600 cursor-pointer"
            />
            <Lightbulb className="h-4 w-4 text-amber-500" aria-hidden="true" />
            <span>Mode Aide (Couleurs calcul / résultat)</span>
          </label>
        </div>

        <button
          type="button"
          disabled={!selectedTable && !isChallenge}
          onClick={startMemory}
          className={`mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl px-9 py-3 font-display text-lg font-bold tracking-wider transition-transform hover:scale-105 cursor-pointer disabled:opacity-50 ${palette.solidAction}`}
        >
          <Sparkles className="h-5 w-5" aria-hidden="true" />
          <span>
            {isChallenge
              ? 'JOUER (MODE DÉFI)'
              : `JOUER (TABLE ${meta.prefixeTable}${selectedTable})`}
          </span>
        </button>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // GAME BOARD SCREEN
  // ---------------------------------------------------------------------------
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Stats Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfd7f5] bg-white px-5 py-3.5 dark:border-[#24326e] dark:bg-[#0c1230]">
        <div className="flex items-center gap-5 text-base font-bold tabular-nums">
          <span className="text-[#111633] dark:text-white">
            Essais : <strong className={palette.headingText}>{moves}</strong>
          </span>
          <span className="text-[#4a578a] dark:text-[#a2b3e8]">
            Paires : {matchedPairIds.length} / {deck.length / 2}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setInGame(false)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f4f7ff] px-4 py-2 text-sm font-bold text-[#19234f] hover:bg-[#e6eeff] dark:border-[#30428a] dark:bg-[#131c4a] dark:text-white cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Changer de table</span>
        </button>
      </div>

      {/* Victory Banner */}
      {isVictory && (
        <div className="rounded-2xl border-2 border-emerald-500 bg-emerald-50 p-6 text-center dark:bg-emerald-950/50">
          <h3 className="font-display text-3xl font-bold text-emerald-700 dark:text-emerald-300">
            BRAVO ! Toutes les paires sont trouvées !
          </h3>
          <p className="mt-2 text-lg text-[#1c3d2d] dark:text-emerald-100">
            Tu as réussi en <strong className="tabular-nums">{moves}</strong> essais.
          </p>
          <button
            type="button"
            onClick={startMemory}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-emerald-600 px-6 py-2.5 text-base font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Rejouer</span>
          </button>
        </div>
      )}

      {/* 3D Cards Grid */}
      <div
        data-testid="memory-grid"
        className="grid grid-cols-4 sm:grid-cols-5 gap-3 sm:gap-4"
      >
        {deck.map((card) => {
          const isMatched = matchedPairIds.includes(card.pairId);
          const isFlipped = isMatched || flippedUids.includes(card.uid);

          // Card front (unflipped "?") style — optionally color-coded in Help Mode
          const frontColorClass = helpMode
            ? card.type === 'question'
              ? 'border-amber-400 bg-amber-100 text-amber-800 dark:border-amber-400/75 dark:bg-amber-950/75 dark:text-amber-200'
              : 'border-cyan-500 bg-cyan-100 text-cyan-800 dark:border-cyan-400/75 dark:bg-cyan-950/75 dark:text-cyan-200'
            : 'border-[#9fb0e3] bg-gradient-to-br from-[#e7eeff] to-[#d9e4ff] text-[#1f2e6b] dark:border-[#324694] dark:from-[#131d4a] dark:to-[#0a102b] dark:text-[#4ef2ff]';

          // Card back (revealed) style
          const backColorClass = isMatched
            ? 'border-emerald-500 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-[#042416]'
            : card.type === 'question'
              ? 'border-amber-400 bg-amber-100 text-amber-950 dark:border-amber-300 dark:bg-amber-200 dark:text-amber-950'
              : 'border-cyan-400 bg-cyan-100 text-cyan-950 dark:border-cyan-300 dark:bg-cyan-200 dark:text-cyan-950';

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card)}
              disabled={isMatched}
              aria-label={
                isFlipped
                  ? `Carte retournée : ${card.text}`
                  : 'Retourner cette carte'
              }
              className={`memory-card-perspective h-24 sm:h-28 w-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                isFlipped ? 'memory-card-flipped' : ''
              }`}
            >
              <div className="memory-card-inner relative h-full w-full">
                {/* Unflipped Front (?) */}
                <div
                  className={`memory-card-face absolute inset-0 flex items-center justify-center rounded-xl border-2 font-display text-3xl sm:text-4xl font-bold shadow-sm ${frontColorClass}`}
                >
                  ?
                </div>
                {/* Flipped Back (Equation or Answer) */}
                <div
                  className={`memory-card-face memory-card-back absolute inset-0 flex items-center justify-center rounded-xl border-2 px-1 text-lg sm:text-2xl font-bold tabular-nums shadow-md ${backColorClass}`}
                >
                  {card.text}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
