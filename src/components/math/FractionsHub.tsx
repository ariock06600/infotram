import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  FlaskConical,
  Pizza,
  Scale,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { FractionGameType } from '../../utils/fractionGames';
import { NEON_PALETTE } from '../../utils/neonPalette';
import { isSoundEnabled, setSoundEnabled } from '../../utils/retroSound';
import { MiamFractionsGame } from './MiamFractionsGame';
import { DuelFractionsGame } from './DuelFractionsGame';
import { AtelierFractionsGame } from './AtelierFractionsGame';

interface FractionsHubProps {
  game?: FractionGameType;
  onNavigate: (hash: string) => void;
}

const FRACTION_ACTIVITIES: {
  id: FractionGameType;
  numero: string;
  titre: string;
  tag: string;
  ages: string;
  description: string;
  couleur: 'cyan' | 'magenta' | 'violet';
  icon: typeof Pizza;
}[] = [
  {
    id: 'miam',
    numero: 'Activité 1',
    titre: 'Miam les Fractions !',
    tag: 'Découverte visuelle',
    ages: 'CE2 à 6ème',
    description:
      'Lis et prépare des pizzas et des tablettes de chocolat en cliquant sur le bon nombre de parts.',
    couleur: 'cyan',
    icon: Pizza,
  },
  {
    id: 'duel',
    numero: 'Activité 2',
    titre: 'Duel de Fractions',
    tag: 'Comparaison < = >',
    ages: 'CE2 à 6ème',
    description:
      'Compare deux fractions sur 3 niveaux progressifs : Visuel, Mixte puis Chiffres uniquement.',
    couleur: 'magenta',
    icon: Scale,
  },
  {
    id: 'atelier',
    numero: 'Activité 3',
    titre: 'L’Atelier des Fractions',
    tag: 'Calcul & Aventures',
    ages: 'CM1 à 6ème',
    description:
      'Explore 3 mondes progressifs (La Pizzeria, La Chocolaterie, Le Labo Magique) pour additionner et convertir.',
    couleur: 'violet',
    icon: FlaskConical,
  },
];

export function FractionsHub({ game, onNavigate }: FractionsHubProps) {
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {/* Top Bar: Back + 3-Activity Switcher + Retro Sound Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate(
              game ? '#/quand-jai-fini/math/fractions' : '#/quand-jai-fini/math'
            )
          }
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {game ? 'Retour aux 3 activités (Fractions)' : 'Retour aux Mathématiques'}
          </span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          <nav
            aria-label="Choisir une activité sur les fractions"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FRACTION_ACTIVITIES.map((act) => {
              const active = game === act.id;
              return (
                <button
                  key={act.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onNavigate(`#/quand-jai-fini/math/fractions/${act.id}`)
                  }
                  className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                      : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff]'
                  }`}
                >
                  {act.titre}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Couper les sons du jeu' : 'Activer les sons du jeu'}
            title={soundOn ? 'Sons activés' : 'Sons coupés'}
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-[#c3cef2] bg-white px-2.5 text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] cursor-pointer"
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4 text-cyan-600 dark:text-cyan-300" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-[#6d79a6]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* HUB VIEW: 3 ANIMATED FRACTION ACTIVITY CARDS */}
      {!game && (
        <div className="mt-7">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
            className="text-center"
          >
            <p className="text-sm font-bold text-[#4a578a] dark:text-[#9cb0e6]">
              Les Mathématiques · 3 ateliers progressifs
            </p>
            <h1 className="neon-title-glow mt-1 font-display text-4xl sm:text-5xl font-bold tracking-wide text-[#006b87] dark:text-[#2ef0ff]">
              Les Fractions
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              Découvrir, comparer et calculer avec les fractions du CE2 à la 6ème.
            </p>
          </motion.div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {FRACTION_ACTIVITIES.map((act, idx) => {
              const Icon = act.icon;
              const palette = NEON_PALETTE[act.couleur];
              return (
                <motion.a
                  key={act.id}
                  href={`#/quand-jai-fini/math/fractions/${act.id}`}
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: idx * 0.09,
                    type: 'spring',
                    stiffness: 280,
                    damping: 22,
                  }}
                  whileHover={{ y: -7, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/quand-jai-fini/math/fractions/${act.id}`);
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#0c1230] ${palette.columnBorder} ${palette.columnGlow}`}
                >
                  <div className={`h-1.5 w-full ${palette.topBar}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#4e5b8c] dark:text-[#9cb0e6]">
                        {act.numero} · {act.tag}
                      </p>
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#cfd7f5] bg-[#f4f7ff] dark:border-[#2a3b80] dark:bg-[#111942] animate-float-gentle">
                        <Icon
                          className={`h-5 w-5 ${palette.headingText}`}
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                    <h2
                      className={`mt-2 font-display text-2xl font-bold ${palette.headingText}`}
                    >
                      {act.titre}
                    </h2>
                    <p className="mt-1 text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                      Adapté : {act.ages}
                    </p>
                    <p className="mt-2.5 flex-1 text-base text-[#293461] dark:text-[#d5e0ff]">
                      {act.description}
                    </p>
                    <div className="mt-5">
                      <span
                        className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${palette.solidAction}`}
                      >
                        <span>Lancer l’activité</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVE FRACTION GAME */}
      {game && (
        <div className="mt-7">
          {game === 'miam' && <MiamFractionsGame />}
          {game === 'duel' && <DuelFractionsGame />}
          {game === 'atelier' && <AtelierFractionsGame />}
        </div>
      )}
    </div>
  );
}
