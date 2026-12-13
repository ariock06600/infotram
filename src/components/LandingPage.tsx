import { ArrowRight, CalendarDays, RotateCcw } from 'lucide-react';
import {
  type FiltreJour,
  JOURS_SEMAINE,
} from '../config/emploiDuTemps';
import {
  countClassesForDay,
  filterLevelsByDay,
  formatDaysShort,
  getDayLabel,
  type NiveauComplet,
} from '../utils/schedule';
import { NEON_PALETTE } from '../utils/neonPalette';
import { RetroImage } from './RetroImage';
import { HeroExplosionTitle } from './HeroExplosionTitle';
import heroRetroSpace from '../assets/images/hero_retro_space_1797093157216.jpg';
import cardQuandJaiFini from '../assets/images/card_quand_jai_fini_1797093158382.jpg';
import cardDefisTram from '../assets/images/card_defis_tram_1797093158803.jpg';

interface LandingPageProps {
  levels: NiveauComplet[];
  selectedDay: FiltreJour;
  onSelectDay: (day: FiltreJour) => void;
  onNavigate: (hash: string) => void;
}

export function LandingPage({
  levels,
  selectedDay,
  onSelectDay,
  onNavigate,
}: LandingPageProps) {
  const visibleLevels = filterLevelsByDay(levels, selectedDay);
  const matchingCount = countClassesForDay(levels, selectedDay);
  const isFiltered = selectedDay !== 'tous';

  const dayTabs: { id: FiltreJour; label: string }[] = [
    { id: 'tous', label: 'TOUS LES JOURS' },
    ...JOURS_SEMAINE.map((d) => ({ id: d.id, label: d.label.toUpperCase() })),
  ];

  // Adapt column grid so when a specific day is chosen, matching grade columns expand & center clearly
  const gridColumnsClass = (() => {
    if (!isFiltered || visibleLevels.length >= 5) {
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-5';
    }
    if (visibleLevels.length === 4) {
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto';
    }
    if (visibleLevels.length === 3) {
      return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto';
    }
    if (visibleLevels.length === 2) {
      return 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto';
    }
    return 'grid-cols-1 max-w-md mx-auto';
  })();

  const quickSpaces = [
    {
      title: "Quand j'ai fini",
      subtitle: 'Maths · Français · Algorithmes · Clavier · Souris',
      description:
        'Tu as terminé ton travail en classe ? Choisis un thème parmi les 5 activités.',
      action: 'Ouvrir les activités',
      href: '#/quand-jai-fini',
      image: cardQuandJaiFini,
      alt: 'Illustration rétro-néon d’un ordinateur souriant entouré de livres et de formes géométriques',
      accent: NEON_PALETTE.cyan,
    },
    {
      title: 'Les défis de la tram',
      subtitle: '16 missions Robot-Scratch · Géométrie, Action & Jeux',
      description:
        'Programme le lutin Scratch à travers 16 missions progressives : tracés, déplacements, clones et variables.',
      action: 'Voir les 16 défis',
      href: '#/defis',
      image: cardDefisTram,
      alt: 'Illustration rétro-néon d’un tramway futuriste filant vers une étoile dorée',
      accent: NEON_PALETTE.orange,
    },
  ];

  return (
    <div className="relative">
      {/* Main Hero & Classes Directory Section */}
      <section className="relative overflow-hidden border-b border-[#cfd7f5] dark:border-[#1c2654]">
        {/* Dark Mode: Cosmic Synthwave 80s Space Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 hidden dark:block"
        >
          <img
            src={heroRetroSpace}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-bottom opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050818]/80 via-[#070b21]/55 to-[#070a1c]/95" />
        </div>

        {/* Light Mode: Clean Bright Retro Daylight Synthwave Horizon */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 block dark:hidden bg-gradient-to-b from-[#e4ebff] via-[#f2f5ff] to-[#f3f6ff]"
        >
          <div className="retro-day-grid absolute inset-0 opacity-85" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#f3f6ff] to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-12 md:pb-16">
          {/* Title & Child-Friendly Guidance */}
          <div className="text-center">
            <HeroExplosionTitle />
            <p className="mx-auto mt-2.5 max-w-2xl text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              Choisis le jour pour voir les classes qui ont cours, puis clique sur ta classe.
            </p>
          </div>

          {/* Day Filter Segmented Bar (Directly matches reference screenshot) */}
          <div
            role="group"
            aria-label="Filtrer les classes par jour de la semaine"
            className="mt-6 flex flex-wrap items-center justify-center gap-2.5"
          >
            {dayTabs.map((tab) => {
              const active = selectedDay === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectDay(tab.id)}
                  className={`retro-chamfer min-h-11 px-4 sm:px-5 py-2.5 font-display text-sm sm:text-[15px] font-bold tracking-wider transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                    active
                      ? 'bg-[#111633] text-white shadow-[0_6px_18px_rgba(17,22,51,0.22)] dark:bg-white dark:text-[#070a1c] dark:shadow-[0_0_22px_rgba(255,255,255,0.5)] scale-[1.02]'
                      : 'border border-[#b9c6f0] bg-white/90 text-[#25305c] hover:border-[#007a99] hover:text-[#005e78] dark:border-[#394b8c] dark:bg-[#0c1230]/85 dark:text-[#dbe5ff] dark:hover:border-[#00e5ff] dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Active Day Confirmation Strip (Super clear for 7-12yo when filtering) */}
          {isFiltered && (
            <div aria-live="polite" className="mt-6 flex items-center justify-center">
              <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#007a99]/40 bg-white/95 px-4 py-2.5 text-sm sm:text-base shadow-sm dark:border-[#00e5ff]/50 dark:bg-[#0a1333]/90">
                <span className="inline-flex items-center gap-2 font-bold text-[#111633] dark:text-white">
                  <CalendarDays
                    className="h-5 w-5 text-[#007a99] dark:text-[#00e5ff]"
                    aria-hidden="true"
                  />
                  <span>
                    Cours du {getDayLabel(selectedDay)} : {matchingCount}{' '}
                    {matchingCount > 1 ? 'classes' : 'classe'}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => onSelectDay('tous')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#c3cef2] bg-[#f3f6ff] px-3 py-1 text-xs sm:text-sm font-bold text-[#1f2a57] hover:bg-[#e4ebff] dark:border-[#34468a] dark:bg-[#141f4f] dark:text-[#d8e3ff] dark:hover:bg-[#1e2d6e] transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Tout afficher</span>
                </button>
              </div>
            </div>
          )}

          {/* 5-Column Neon Grade Directory */}
          {visibleLevels.length === 0 ? (
            <div className="mx-auto mt-8 max-w-lg rounded-2xl border border-[#cfd7f5] bg-white/95 p-8 text-center dark:border-[#2a3875] dark:bg-[#0b102b]/90">
              <p className="font-display text-xl font-bold text-[#111633] dark:text-white">
                Aucune classe prévue le {getDayLabel(selectedDay)}
              </p>
              <p className="mt-2 text-base text-[#465282] dark:text-[#b7c5f0]">
                Choisis un autre jour ou affiche toutes les classes.
              </p>
              <button
                type="button"
                onClick={() => onSelectDay('tous')}
                className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#007a99] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#00617a] dark:bg-[#00d4f0] dark:text-[#04141c] cursor-pointer"
              >
                Voir tous les jours
              </button>
            </div>
          ) : (
            <div
              data-testid="classes-grid"
              className={`${isFiltered ? 'mt-6' : 'mt-8'} grid gap-4 md:gap-5 ${gridColumnsClass}`}
            >
              {visibleLevels.map((level) => {
                const palette = NEON_PALETTE[level.couleur];
                return (
                  <section
                    key={level.id}
                    aria-labelledby={`heading-level-${level.id}`}
                    className={`relative flex flex-col overflow-hidden rounded-xl border bg-white/95 dark:bg-[#090d24]/88 backdrop-blur-sm transition-all duration-150 ${palette.columnBorder} ${palette.columnGlow}`}
                  >
                    {/* Top Neon Bar */}
                    <div className={`h-1.5 w-full ${palette.topBar}`} aria-hidden="true" />

                    {/* Dedicated Level Illustration */}
                    <div className="aspect-square w-full overflow-hidden bg-[#080d24]">
                      <RetroImage
                        src={level.image}
                        alt={level.imageAlt}
                        fallbackTitle={level.nom}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col p-4">
                      {/* Level Header */}
                      <div className="text-center">
                        <h2
                          id={`heading-level-${level.id}`}
                          className={`font-display text-2xl font-bold tracking-wide ${palette.headingText}`}
                        >
                          {level.nom}
                        </h2>
                        <div
                          className={`mx-auto mt-2.5 h-0.5 w-full rounded-full ${palette.divider}`}
                          aria-hidden="true"
                        />
                      </div>

                      {/* Class Buttons */}
                      <div className="mt-4 flex flex-col gap-3">
                        {level.classes.map((cls) => {
                          const dayLabel = formatDaysShort(cls.jours);
                          return (
                            <a
                              key={cls.id}
                              href={`#/classe/${cls.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                onNavigate(`#/classe/${cls.id}`);
                              }}
                              aria-label={`Ouvrir la classe ${cls.nom}, cours ${dayLabel}`}
                              className={`group retro-chamfer flex min-h-14 items-center justify-between gap-2 border-2 px-3.5 py-2.5 transition-all duration-150 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${palette.buttonBorder} ${palette.buttonBg}`}
                            >
                              <span
                                className={`text-lg font-bold tracking-wide whitespace-nowrap ${palette.buttonText}`}
                              >
                                {cls.nom}
                              </span>
                              <span
                                className={`rounded border px-2 py-0.5 font-display text-xs font-bold tracking-wide whitespace-nowrap ${palette.dayFrame}`}
                              >
                                {dayLabel}
                              </span>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Child-Friendly Illustrated Quick Access Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111633] dark:text-white">
              Tes espaces d’activités
            </h2>
            <p className="mt-1 text-base text-[#424f80] dark:text-[#aebce8]">
              Accès rapide aux activités en autonomie et aux défis de la tram.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {quickSpaces.map((space) => (
            <article
              key={space.title}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#cfd7f5] bg-white shadow-sm transition-transform duration-150 hover:-translate-y-1 dark:border-[#233069] dark:bg-[#0c1230]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#0a0f29]">
                <RetroImage
                  src={space.image}
                  alt={space.alt}
                  fallbackTitle={space.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-bold text-[#526091] dark:text-[#98a9de]">
                  {space.subtitle}
                </p>
                <h3 className={`mt-1 font-display text-2xl font-bold ${space.accent.headingText}`}>
                  {space.title}
                </h3>
                <p className="mt-2 flex-1 text-base text-[#2b3561] dark:text-[#d5e0ff]">
                  {space.description}
                </p>
                <div className="mt-5">
                  <a
                    href={space.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(space.href);
                    }}
                    className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap ${space.accent.solidAction}`}
                  >
                    <span>{space.action}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
