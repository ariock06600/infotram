import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Keyboard,
  RotateCcw,
  Star,
} from 'lucide-react';
import {
  ACTIVITES_QUAND_JAI_FINI,
  CATEGORIES_QUAND_JAI_FINI,
  type CategorieQuandJaiFini,
} from '../config/emploiDuTemps';
import { filterQuickActivities } from '../utils/schedule';
import { NEON_PALETTE } from '../utils/neonPalette';
import { RetroImage } from './RetroImage';
import heroRetroSpace from '../assets/images/hero_retro_space_1797093157216.jpg';
import qjfMath from '../assets/images/qjf_math_1797093900480.jpg';
import qjfFrancais from '../assets/images/qjf_francais_1797093901752.jpg';
import qjfAlgo from '../assets/images/qjf_algo_1797093901461.jpg';
import qjfClavier from '../assets/images/qjf_clavier_1797093901377.jpg';
import qjfSouris from '../assets/images/qjf_souris_1797093903998.jpg';

interface QuandJaiFiniPageProps {
  initialCategory?: CategorieQuandJaiFini;
  onNavigate: (hash: string) => void;
}

const THEME_IMAGES: Record<
  CategorieQuandJaiFini,
  { src: string; alt: string }
> = {
  math: {
    src: qjfMath,
    alt: 'Illustration rétro-néon des mathématiques avec un petit robot calculatrice et des chiffres lumineux',
  },
  francais: {
    src: qjfFrancais,
    alt: 'Illustration rétro-néon du français avec un livre ouvert magique et une plume lumineuse',
  },
  algo: {
    src: qjfAlgo,
    alt: 'Illustration rétro-néon des algorithmes avec un renard à lunettes néon suivant des flèches de code',
  },
  clavier: {
    src: qjfClavier,
    alt: 'Illustration rétro-néon du clavier avec deux enfants tapant sur un clavier lumineux des années 80',
  },
  souris: {
    src: qjfSouris,
    alt: 'Illustration rétro-néon de la souris avec une souris d’ordinateur souriante dans un labyrinthe étoilé',
  },
};

const TYPING_WORDS = [
  'robot',
  'lune',
  'clavier',
  'étoile',
  'tramway',
  'souris',
  'planète',
];

export function QuandJaiFiniPage({
  initialCategory,
  onNavigate,
}: QuandJaiFiniPageProps) {
  // Interactive offline keyboard bonus workshop inside "Le Clavier"
  const [wordIndex, setWordIndex] = useState(0);
  const [typedValue, setTypedValue] = useState('');
  const [starsEarned, setStarsEarned] = useState(0);

  const currentWord = TYPING_WORDS[wordIndex % TYPING_WORDS.length];
  const isFinishedSeries = starsEarned >= 5;

  function handleTypingChange(value: string) {
    setTypedValue(value);
    if (value.trim().toLowerCase() === currentWord.toLowerCase()) {
      setStarsEarned((s) => s + 1);
      setWordIndex((i) => i + 1);
      setTypedValue('');
    }
  }

  function resetTypingGame() {
    setStarsEarned(0);
    setWordIndex(0);
    setTypedValue('');
  }

  // ---------------------------------------------------------------------------
  // VIEW 1: HUB « QUAND J'AI FINI » — 5 Big Illustrated Cards (3 top + 2 bottom)
  // Faithfully matches https://sites.google.com/view/infotram/quand-jai-fini
  // ---------------------------------------------------------------------------
  if (!initialCategory) {
    const topRow = CATEGORIES_QUAND_JAI_FINI.slice(0, 3);
    const bottomRow = CATEGORIES_QUAND_JAI_FINI.slice(3, 5);

    const renderCategoryCard = (
      cat: (typeof CATEGORIES_QUAND_JAI_FINI)[number]
    ) => {
      const palette = NEON_PALETTE[cat.couleur];
      const art = THEME_IMAGES[cat.id];
      const activityCount = filterQuickActivities(
        ACTIVITES_QUAND_JAI_FINI,
        cat.id,
        'tous'
      ).length;

      return (
        <a
          key={cat.id}
          href={`#/quand-jai-fini/${cat.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`#/quand-jai-fini/${cat.id}`);
          }}
          className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#0b102b]/95 transition-all duration-150 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 ${palette.columnBorder} ${palette.columnGlow}`}
        >
          <div className={`h-1.5 w-full ${palette.topBar}`} aria-hidden="true" />
          <div className="aspect-[4/3] w-full overflow-hidden bg-[#080d24]">
            <RetroImage
              src={art.src}
              alt={art.alt}
              fallbackTitle={cat.label}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex flex-1 flex-col items-center p-5 text-center">
            <h2
              className={`font-display text-2xl sm:text-[26px] font-bold tracking-wide ${palette.headingText}`}
            >
              {cat.label}
            </h2>
            <p className="mt-2 flex-1 text-sm sm:text-base text-[#2b3561] dark:text-[#d5e0ff]">
              {cat.description}
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm font-bold text-[#111633] dark:text-white">
              <span>
                {activityCount}{' '}
                {activityCount > 1 ? 'activités' : 'activité'}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={`inline-flex items-center gap-1 ${palette.headingText}`}
              >
                Ouvrir
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </div>
        </a>
      );
    };

    return (
      <div className="relative">
        {/* Retro Neon Hero Banner matching the real site header */}
        <section className="relative overflow-hidden border-b border-[#cfd7f5] dark:border-[#1c2654]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden dark:block"
          >
            <img
              src={heroRetroSpace}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#06091c]/80 via-[#070b21]/65 to-[#070a1c]" />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 block dark:hidden bg-gradient-to-b from-[#e4ebff] via-[#f2f5ff] to-[#f3f6ff]"
          >
            <div className="retro-day-grid absolute inset-0 opacity-85" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 md:py-12 text-center">
            <h1 className="neon-title-glow font-display text-4xl sm:text-5xl font-bold tracking-wider text-[#111633] dark:text-white">
              Quand j’ai fini
            </h1>
            <p className="mx-auto mt-2.5 max-w-2xl text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              Choisis un thème ci-dessous pour découvrir toutes les activités en autonomie.
            </p>
          </div>
        </section>

        {/* 5 Illustrated Category Cards: 3 on Top Row, 2 Centered on Bottom Row */}
        <section
          aria-label="Les 5 thèmes Quand j'ai fini"
          className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 md:py-14"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {topRow.map(renderCategoryCard)}
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 md:max-w-4xl md:mx-auto">
            {bottomRow.map(renderCategoryCard)}
          </div>
        </section>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // VIEW 2: DEDICATED THEME PAGE (Math, Français, Algorithmes, Clavier, Souris)
  // ---------------------------------------------------------------------------
  const currentCategory =
    CATEGORIES_QUAND_JAI_FINI.find((c) => c.id === initialCategory) ??
    CATEGORIES_QUAND_JAI_FINI[0];
  const palette = NEON_PALETTE[currentCategory.couleur];
  const art = THEME_IMAGES[currentCategory.id];
  const activities = filterQuickActivities(
    ACTIVITES_QUAND_JAI_FINI,
    currentCategory.id,
    'tous'
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Back Button + Quick Theme Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('#/quand-jai-fini')}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Retour à « Quand j’ai fini »</span>
        </button>

        <div
          role="navigation"
          aria-label="Changer de thème Quand j'ai fini"
          className="flex flex-wrap items-center gap-1.5"
        >
          {CATEGORIES_QUAND_JAI_FINI.map((cat) => {
            const active = cat.id === currentCategory.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => onNavigate(`#/quand-jai-fini/${cat.id}`)}
                className={`min-h-10 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                    : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Theme Banner */}
      <section
        className={`mt-6 overflow-hidden rounded-2xl border bg-white dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow}`}
      >
        <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-8">
            <p className="text-sm font-bold text-[#4a578a] dark:text-[#a2b3e8]">
              Quand j’ai fini · {activities.length}{' '}
              {activities.length > 1 ? 'activités disponibles' : 'activité disponible'}
            </p>
            <h1
              className={`mt-1 font-display text-3xl sm:text-5xl font-bold ${palette.headingText}`}
            >
              {currentCategory.label}
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              {currentCategory.description}
            </p>
          </div>
          <div className="lg:col-span-5 min-h-[210px] bg-[#080d24]">
            <RetroImage
              src={art.src}
              alt={art.alt}
              fallbackTitle={currentCategory.label}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Activities List for Selected Theme */}
      <section aria-labelledby="liste-activites-theme" className="mt-8">
        <h2
          id="liste-activites-theme"
          className="font-display text-2xl font-bold text-[#111633] dark:text-white"
        >
          Choisis ton activité
        </h2>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activities.map((item, idx) => (
            <article
              key={item.id}
              className={`flex flex-col justify-between rounded-2xl border-2 bg-white p-5 sm:p-6 transition-transform duration-150 hover:-translate-y-0.5 dark:bg-[#0c1230] ${palette.columnBorder}`}
            >
              <div>
                <p className="text-xs font-bold text-[#4e5b8c] dark:text-[#9cb0e6] tabular-nums">
                  {String(idx + 1).padStart(2, '0')} · {item.duree}
                </p>
                <h3
                  className={`mt-1.5 font-display text-xl font-bold ${palette.headingText}`}
                >
                  {item.titre}
                </h3>
                <p className="mt-2 text-base text-[#293461] dark:text-[#d5e0ff]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5">
                {item.lien ? (
                  <a
                    href={item.lien}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap ${palette.solidAction}`}
                  >
                    <span>Ouvrir l’activité</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => onNavigate(item.interne ?? '#/quand-jai-fini')}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${palette.solidAction}`}
                  >
                    <span>Commencer</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Bonus Interactive Offline Typing Practice on the Clavier page */}
      {currentCategory.id === 'clavier' && (
        <section
          aria-labelledby="atelier-clavier-titre"
          className="mt-10 rounded-2xl border border-[#6d28d9]/35 bg-[#f8f5ff] p-6 sm:p-7 dark:border-[#b94aff]/40 dark:bg-[#160a2b]/90"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Keyboard
                className="h-6 w-6 text-[#5b21b6] dark:text-[#cc78ff]"
                aria-hidden="true"
              />
              <h2
                id="atelier-clavier-titre"
                className="font-display text-xl sm:text-2xl font-bold text-[#111633] dark:text-white"
              >
                Bonus intégré : Défi Clavier Néon
              </h2>
            </div>
            <div
              aria-label={`Étoiles gagnées : ${starsEarned} sur 5`}
              className="flex items-center gap-1.5"
            >
              {[0, 1, 2, 3, 4].map((slot) => (
                <Star
                  key={slot}
                  className={`h-6 w-6 transition-colors ${
                    slot < starsEarned
                      ? 'fill-amber-400 text-amber-500 dark:fill-amber-300 dark:text-amber-300'
                      : 'text-[#c3b8db] dark:text-[#422f66]'
                  }`}
                  aria-hidden="true"
                />
              ))}
            </div>
          </div>

          {isFinishedSeries ? (
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-emerald-500/40 bg-white p-5 dark:bg-[#0d192b]">
              <div>
                <p className="font-display text-xl font-bold text-emerald-700 dark:text-emerald-300">
                  Bravo ! Tu as gagné les 5 étoiles du clavier !
                </p>
                <p className="mt-1 text-base text-[#2b3561] dark:text-[#d5e0ff]">
                  Tu peux rejouer une nouvelle série ou essayer une autre activité ci-dessus.
                </p>
              </div>
              <button
                type="button"
                onClick={resetTypingGame}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#6d28d9] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#5b21b6] dark:bg-[#a636f5] dark:hover:bg-[#bd5eff] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Rejouer</span>
              </button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
              <div className="md:col-span-5 rounded-xl border border-[#6d28d9]/35 bg-white px-5 py-4 text-center dark:border-[#b94aff]/45 dark:bg-[#0d061c]">
                <p className="text-xs font-bold text-[#524075] dark:text-[#cdb8f2]">
                  Recopie ce mot :
                </p>
                <p
                  data-testid="typing-target-word"
                  className="mt-1 text-3xl sm:text-4xl font-bold tracking-wider text-[#4c1d95] dark:text-[#d899ff]"
                >
                  {currentWord}
                </p>
              </div>

              <div className="md:col-span-7">
                <label
                  htmlFor="typing-input"
                  className="block text-sm font-bold text-[#2b3561] dark:text-[#dce4ff]"
                >
                  Tape le mot ici avec ton clavier :
                </label>
                <input
                  id="typing-input"
                  type="text"
                  value={typedValue}
                  onChange={(e) => handleTypingChange(e.target.value)}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={`Écris « ${currentWord} »...`}
                  className="mt-2 w-full min-h-12 rounded-xl border-2 border-[#6d28d9]/45 bg-white px-4 py-2.5 text-xl font-bold text-[#111633] placeholder:text-[#7e89b3] focus:border-[#007a99] focus:outline-none dark:border-[#b94aff]/55 dark:bg-[#090d24] dark:text-white dark:placeholder:text-[#7685b8] dark:focus:border-[#00e5ff]"
                />
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
