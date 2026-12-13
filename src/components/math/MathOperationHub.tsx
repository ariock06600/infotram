import {
  ArrowLeft,
  ArrowRight,
  Calculator,
  Grid2x2,
  Rocket,
  Unlock,
} from 'lucide-react';
import {
  type MathGameType,
  OPERATIONS_META,
  OPERATIONS_ORDER,
  type OperationType,
} from '../../utils/mathGames';
import { NEON_PALETTE } from '../../utils/neonPalette';
import { OperationPoseeGame } from './OperationPoseeGame';
import { AstroMathsGame } from './AstroMathsGame';
import { MemoryMathsGame } from './MemoryMathsGame';

interface MathOperationHubProps {
  operation: OperationType;
  game?: MathGameType;
  theme: 'dark' | 'light';
  onNavigate: (hash: string) => void;
}

export function MathOperationHub({
  operation,
  game,
  theme,
  onNavigate,
}: MathOperationHubProps) {
  const meta = OPERATIONS_META[operation];
  const palette = NEON_PALETTE[meta.couleur];

  const activities: {
    id: MathGameType;
    numero: string;
    titre: string;
    description: string;
    tag: string;
    couleur: 'cyan' | 'green' | 'violet' | 'magenta';
    icon: typeof Calculator;
  }[] = [
    {
      id: 'posee-progression',
      numero: 'Activité 1',
      titre: `${meta.nom} Posée — Progression`,
      description:
        '6 niveaux du débutant à la légende : réussis 5 calculs pour débloquer le niveau suivant !',
      tag: '6 niveaux à débloquer',
      couleur: 'cyan',
      icon: Calculator,
    },
    {
      id: 'astro',
      numero: 'Activité 2',
      titre: `Astro-Maths ${meta.nom}`,
      description:
        'Choisis tes tables, pilote ton vaisseau néon et détruis l’astéroïde avec la bonne réponse !',
      tag: 'Arcade spatiale',
      couleur: 'green',
      icon: Rocket,
    },
    {
      id: 'posee-libre',
      numero: 'Activité 3',
      titre: `${meta.nom} Posée — Accès Libre`,
      description:
        'Les 6 niveaux d’opérations posées sont tous ouverts pour t’entraîner où tu veux.',
      tag: 'Tous niveaux ouverts',
      couleur: 'violet',
      icon: Unlock,
    },
    {
      id: 'memory',
      numero: 'Activité 4',
      titre: `Memory ${meta.nomPluriel}`,
      description:
        'Retourne les cartes pour associer chaque calcul à son résultat, avec Mode Défi et Mode Aide.',
      tag: 'Jeu de paires 3D',
      couleur: 'magenta',
      icon: Grid2x2,
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {/* Top Bar: Back + 4-Operation Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate(
              game ? `#/quand-jai-fini/math/${operation}` : '#/quand-jai-fini/math'
            )
          }
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {game
              ? `Retour aux 4 activités (${meta.nom})`
              : 'Retour aux Mathématiques'}
          </span>
        </button>

        <nav
          aria-label="Choisir une opération mathématique"
          className="flex flex-wrap items-center gap-1.5"
        >
          {OPERATIONS_ORDER.map((op) => {
            const opMeta = OPERATIONS_META[op];
            const active = op === operation;
            return (
              <button
                key={op}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onNavigate(
                    game
                      ? `#/quand-jai-fini/math/${op}/${game}`
                      : `#/quand-jai-fini/math/${op}`
                  )
                }
                className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                    : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff]'
                }`}
              >
                {opMeta.symbole} {opMeta.nom}
              </button>
            );
          })}
        </nav>
      </div>

      {/* HUB VIEW: 4 ACTIVITIES CARDS */}
      {!game && (
        <div className="mt-7">
          <div className="text-center">
            <p className="text-sm font-bold text-[#4a578a] dark:text-[#9cb0e6]">
              Les Mathématiques · 4 ateliers interactifs
            </p>
            <h1
              className={`neon-title-glow mt-1 font-display text-4xl sm:text-5xl font-bold tracking-wide ${palette.headingText}`}
            >
              {meta.nomPluriel} ({meta.symbole})
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              {meta.description}
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {activities.map((act) => {
              const Icon = act.icon;
              const actPalette = NEON_PALETTE[act.couleur];
              return (
                <a
                  key={act.id}
                  href={`#/quand-jai-fini/math/${operation}/${act.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/quand-jai-fini/math/${operation}/${act.id}`);
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white transition-all duration-150 hover:-translate-y-1 dark:bg-[#0c1230] ${actPalette.columnBorder} ${actPalette.columnGlow}`}
                >
                  <div className={`h-1.5 w-full ${actPalette.topBar}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-bold text-[#4e5b8c] dark:text-[#9cb0e6]">
                        {act.numero} · {act.tag}
                      </p>
                      <Icon
                        className={`h-6 w-6 ${actPalette.headingText}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h2
                      className={`mt-2 font-display text-2xl font-bold ${actPalette.headingText}`}
                    >
                      {act.titre}
                    </h2>
                    <p className="mt-2 flex-1 text-base text-[#293461] dark:text-[#d5e0ff]">
                      {act.description}
                    </p>
                    <div className="mt-5">
                      <span
                        className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors ${actPalette.solidAction}`}
                      >
                        <span>Lancer l’activité</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVE GAME VIEW */}
      {game && (
        <div className="mt-7">
          {game === 'posee-progression' && (
            <OperationPoseeGame operation={operation} mode="progression" />
          )}
          {game === 'posee-libre' && (
            <OperationPoseeGame operation={operation} mode="libre" />
          )}
          {game === 'astro' && <AstroMathsGame operation={operation} theme={theme} />}
          {game === 'memory' && <MemoryMathsGame operation={operation} />}
        </div>
      )}
    </div>
  );
}
