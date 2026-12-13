import { useState } from 'react';
import { Award } from 'lucide-react';
import { type CycleScolaire, DEFIS_TRAM } from '../config/emploiDuTemps';
import { NEON_PALETTE } from '../utils/neonPalette';
import { RetroImage } from './RetroImage';
import cardDefisTram from '../assets/images/card_defis_tram_1797093158803.jpg';

export function DefisPage() {
  const [selectedCycle, setSelectedCycle] = useState<'tous' | CycleScolaire>('tous');
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const visibleDefis = DEFIS_TRAM.filter(
    (defi) => selectedCycle === 'tous' || defi.cycle === selectedCycle
  );

  function toggleStep(stepKey: string) {
    setCheckedSteps((prev) => ({
      ...prev,
      [stepKey]: !prev[stepKey],
    }));
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header Banner */}
      <section className="overflow-hidden rounded-2xl border border-[#c25400]/35 bg-white dark:border-[#ff9f1c]/40 dark:bg-[#0b102b]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-8">
            <p className="text-sm font-bold text-[#a84800] dark:text-[#ffb347]">
              Missions informatiques · Cycle 2 & Cycle 3
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-[#111633] dark:text-white">
              Les défis de la tram
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              Suis chaque étape, coche ce que tu as réussi et montre ton travail à ton professeur !
            </p>
          </div>
          <div className="lg:col-span-5 min-h-[210px] bg-[#080d24]">
            <RetroImage
              src={cardDefisTram}
              alt="Illustration rétro-néon du tramway futuriste vers le trophée étoile"
              fallbackTitle="Les défis de la tram"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {[
          { id: 'tous' as const, label: 'Tous les défis' },
          { id: 'cycle2' as const, label: 'CE1 – CE2' },
          { id: 'cycle3' as const, label: 'CM1 – CM2 – 6ème' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            aria-pressed={selectedCycle === tab.id}
            onClick={() => setSelectedCycle(tab.id)}
            className={`min-h-10 rounded-lg px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
              selectedCycle === tab.id
                ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Challenges Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {visibleDefis.map((defi) => {
          const palette = NEON_PALETTE[defi.couleur];
          const doneCount = defi.etapes.filter(
            (_, idx) => checkedSteps[`${defi.id}-${idx}`]
          ).length;
          const allDone = doneCount === defi.etapes.length;

          return (
            <article
              key={defi.id}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-white dark:bg-[#0c1230] ${palette.columnBorder}`}
            >
              <div className={`h-1.5 w-full ${palette.topBar}`} aria-hidden="true" />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#4e5b8c] dark:text-[#9cb0e6]">
                    {defi.numero} · {defi.niveaux}
                  </p>
                  <span className="text-xs font-bold text-[#4e5b8c] dark:text-[#9cb0e6] tabular-nums">
                    {doneCount} / {defi.etapes.length} étapes
                  </span>
                </div>

                <h2 className={`mt-1.5 font-display text-2xl font-bold ${palette.headingText}`}>
                  {defi.titre}
                </h2>
                <p className="mt-2 text-base text-[#293461] dark:text-[#d5e0ff]">
                  {defi.objectif}
                </p>

                <ul className="mt-5 space-y-2.5">
                  {defi.etapes.map((etape, idx) => {
                    const key = `${defi.id}-${idx}`;
                    const checked = Boolean(checkedSteps[key]);
                    return (
                      <li key={key}>
                        <label
                          htmlFor={key}
                          className={`flex items-start gap-3 rounded-xl border p-3 cursor-pointer transition-colors ${
                            checked
                              ? 'border-emerald-500/45 bg-emerald-50/70 dark:border-emerald-400/45 dark:bg-emerald-950/30'
                              : 'border-[#dde4fa] bg-[#f8faff] hover:bg-[#eef3ff] dark:border-[#212e66] dark:bg-[#090e26] dark:hover:bg-[#111942]'
                          }`}
                        >
                          <input
                            id={key}
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleStep(key)}
                            className="mt-1 h-5 w-5 rounded accent-emerald-600 shrink-0 cursor-pointer"
                          />
                          <span
                            className={`text-sm sm:text-base ${
                              checked
                                ? 'line-through text-[#506b5c] dark:text-[#8fd1ae]'
                                : 'text-[#1c254d] dark:text-[#e1e9ff]'
                            }`}
                          >
                            {etape}
                          </span>
                        </label>
                      </li>
                    );
                  })}
                </ul>

                {allDone && (
                  <div className="mt-4 flex items-center gap-2 rounded-xl bg-emerald-600/15 px-4 py-2.5 text-sm font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-200">
                    <Award className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>Défi réussi ! Tu peux montrer ton écran à ton professeur.</span>
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
