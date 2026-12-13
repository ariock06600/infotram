import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Crown,
  Sparkles,
  Terminal,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CONJUGAISON_MODULES,
  type ConjugaisonModuleId,
  type ModuleCardMeta,
} from '../../utils/conjugaisonData';
import { NEON_PALETTE } from '../../utils/neonPalette';
import { isSoundEnabled, setSoundEnabled } from '../../utils/retroSound';
import {
  CyberConjugaisonGame,
  loadConjugaisonRecords,
  type ConjugaisonRecords,
} from './CyberConjugaisonGame';

interface ConjugaisonHubProps {
  moduleId?: ConjugaisonModuleId;
  onNavigate: (hash: string) => void;
}

const HUB_SECTIONS: {
  id: ModuleCardMeta['categorie'];
  titre: string;
  description: string;
}[] = [
  {
    id: 'simples',
    titre: 'Temps simples de l’indicatif',
    description: 'Un seul mot conjugué : Présent, Imparfait, Futur simple et Passé simple.',
  },
  {
    id: 'composes',
    titre: 'Temps composés de l’indicatif',
    description: 'Auxiliaire être ou avoir + participe passé.',
  },
  {
    id: 'imperatif-aux',
    titre: 'Impératif & Masterclass Auxiliaires',
    description: 'Donner un ordre (3 personnes) et maîtriser AVOIR et ÊTRE à tous les temps.',
  },
];

export function ConjugaisonHub({ moduleId, onNavigate }: ConjugaisonHubProps) {
  const [soundOn, setSoundOn] = useState<boolean>(isSoundEnabled);
  const [records, setRecords] = useState<ConjugaisonRecords>(() =>
    loadConjugaisonRecords()
  );

  function toggleSound() {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  }

  function refreshRecords() {
    setRecords(loadConjugaisonRecords());
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {/* Top Bar: Back Button + Retro Sound Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() =>
            onNavigate(
              moduleId
                ? '#/quand-jai-fini/francais/conjugaison'
                : '#/quand-jai-fini/francais'
            )
          }
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>
            {moduleId
              ? 'Retour aux 12 modules (Conjugaison)'
              : 'Retour au Français'}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          aria-label={soundOn ? 'Couper les sons du jeu' : 'Activer les sons du jeu'}
          title={soundOn ? 'Sons activés' : 'Sons coupés'}
          className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-3.5 text-xs sm:text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] cursor-pointer"
        >
          {soundOn ? (
            <>
              <Volume2
                className="h-4 w-4 text-cyan-600 dark:text-cyan-300"
                aria-hidden="true"
              />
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

      {/* HUB VIEW: ALL 12 MODULES ORGANIZED IN 3 ROWS OF 4 */}
      {!moduleId && (
        <div className="mt-7">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="text-center"
          >
            <p className="text-sm font-bold text-[#b50e7d] dark:text-[#ff4ee0]">
              Le Français · 12 terminaux d’entraînement
            </p>
            <h1 className="neon-title-glow mt-1 font-display text-4xl sm:text-5xl font-bold tracking-wide text-[#111633] dark:text-white">
              Cyber-Conjugaison
            </h1>
            <p className="mx-auto mt-2 max-w-2xl text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              Choisis un temps ou une masterclass Avoir / Être pour t’entraîner du CE1 à la 6ème.
            </p>
          </motion.div>

          <div className="mt-8 space-y-10">
            {HUB_SECTIONS.map((section) => {
              const items = CONJUGAISON_MODULES.filter(
                (m) => m.categorie === section.id
              );
              return (
                <section key={section.id} aria-labelledby={`section-${section.id}`}>
                  <div className="mb-4 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 border-b border-[#d4dcf7] pb-2.5 dark:border-[#1e2a5c]">
                    <h2
                      id={`section-${section.id}`}
                      className="font-display text-xl sm:text-2xl font-bold text-[#111633] dark:text-white"
                    >
                      {section.titre}
                    </h2>
                    <p className="text-sm text-[#4a578a] dark:text-[#9cb0e6]">
                      {section.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {items.map((mod, idx) => {
                      const palette = NEON_PALETTE[mod.couleur];
                      const best = records[mod.id] ?? 0;
                      const Icon = mod.isMasterclass ? Crown : Terminal;
                      return (
                        <motion.a
                          key={mod.id}
                          href={`#/quand-jai-fini/francais/conjugaison/${mod.id}`}
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: idx * 0.05,
                            duration: 0.3,
                          }}
                          whileHover={{ y: -5, scale: 1.015 }}
                          whileTap={{ scale: 0.985 }}
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(
                              `#/quand-jai-fini/francais/conjugaison/${mod.id}`
                            );
                          }}
                          className={`group flex flex-col overflow-hidden rounded-2xl border-2 bg-white dark:bg-[#0a102b] ${palette.columnBorder} ${palette.columnGlow}`}
                        >
                          <div
                            className={`h-1.5 w-full ${palette.topBar}`}
                            aria-hidden="true"
                          />

                          {/* Mini Cyber Terminal Preview Header */}
                          <div className="flex items-center justify-between border-b border-[#e4e9fa] bg-[#f7f9ff] px-4 py-2.5 dark:border-[#1a2554] dark:bg-[#060a1e]">
                            <span className="inline-flex items-center gap-1.5 font-display text-[11px] font-bold uppercase tracking-wider text-[#4b588c] dark:text-[#8ea1db]">
                              <Icon
                                className={`h-3.5 w-3.5 ${palette.headingText}`}
                                aria-hidden="true"
                              />
                              {mod.isMasterclass ? 'Masterclass' : 'Terminal'}
                            </span>
                            <span
                              className={`rounded-md border px-2 py-0.5 text-[11px] font-bold ${palette.dayFrame}`}
                            >
                              {mod.niveaux}
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col p-5">
                            <h3
                              className={`font-display text-xl font-bold leading-snug ${palette.headingText}`}
                            >
                              {mod.titre}
                            </h3>
                            <p className="mt-2 flex-1 text-sm leading-relaxed text-[#303c6e] dark:text-[#cdd9ff]">
                              {mod.sousTitre}
                            </p>

                            {best > 0 && (
                              <p className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg border border-amber-400/50 bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                                Record : {best} pts
                              </p>
                            )}

                            <div className="mt-4">
                              <span
                                className={`inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${palette.solidAction}`}
                              >
                                {mod.isMasterclass && (
                                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                                )}
                                <span>Ouvrir le module</span>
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
                </section>
              );
            })}
          </div>
        </div>
      )}

      {/* ACTIVE MODULE VIEW: QUICK SWITCHER + CYBER-CONJUGAISON TERMINAL */}
      {moduleId && (
        <div className="mt-6 space-y-5">
          <nav
            aria-label="Changer de module de conjugaison"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CONJUGAISON_MODULES.map((mod) => {
              const active = mod.id === moduleId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onNavigate(`#/quand-jai-fini/francais/conjugaison/${mod.id}`)
                  }
                  className={`min-h-9 shrink-0 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                      : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff]'
                  }`}
                >
                  {mod.id === 'avoir'
                    ? 'AVOIR'
                    : mod.id === 'etre'
                    ? 'ÊTRE'
                    : mod.titre.replace(' de l’indicatif', '')}
                </button>
              );
            })}
          </nav>

          <CyberConjugaisonGame
            moduleId={moduleId}
            onRecordUpdated={refreshRecords}
          />
        </div>
      )}
    </div>
  );
}
