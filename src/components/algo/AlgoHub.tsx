import { useState } from 'react';
import { ArrowLeft, Volume2, VolumeX } from 'lucide-react';
import {
  ALGO_EXERCISES_META,
  type AlgoExerciseId,
} from '../../utils/algoGames';
import { isSoundEnabled, setSoundEnabled } from '../../utils/retroSound';
import { RobotParcoursGame } from './RobotParcoursGame';
import { CerveauOrdiGame } from './CerveauOrdiGame';
import { SuitesLogiquesGame } from './SuitesLogiquesGame';
import { ConditionsGame } from './ConditionsGame';
import { ChasseBugsGame } from './ChasseBugsGame';

interface AlgoHubProps {
  exercise: AlgoExerciseId;
  onNavigate: (hash: string) => void;
}

export function AlgoHub({ exercise, onNavigate }: AlgoHubProps) {
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {/* Top Bar: Back to Algorithmes + Sound Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('#/quand-jai-fini/algo')}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour aux Algorithmes (5 ateliers)</span>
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
              <Volume2 className="h-4 w-4 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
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

      {/* 5-Exercise Quick Switcher */}
      <nav
        aria-label="Changer d’atelier d’algorithmes"
        className="mt-5 flex flex-wrap items-center gap-2"
      >
        {ALGO_EXERCISES_META.map((item) => {
          const active = item.id === exercise;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={active}
              onClick={() => onNavigate(`#/quand-jai-fini/algo/${item.id}`)}
              className={`min-h-10 rounded-xl px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                  : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff]'
              }`}
            >
              {item.titre}
            </button>
          );
        })}
      </nav>

      {/* Active Algorithm Exercise */}
      <div className="mt-6">
        {exercise === 'robot-parcours' && <RobotParcoursGame />}
        {exercise === 'cerveau-ordi' && <CerveauOrdiGame />}
        {exercise === 'suites-logiques' && <SuitesLogiquesGame />}
        {exercise === 'si-alors' && <ConditionsGame />}
        {exercise === 'chasse-bugs' && <ChasseBugsGame />}
      </div>
    </div>
  );
}
