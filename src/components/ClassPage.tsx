import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Circle,
  ExternalLink,
  Rocket,
} from 'lucide-react';
import {
  type ClasseComplete,
  formatDaysLong,
} from '../utils/schedule';
import { NEON_PALETTE } from '../utils/neonPalette';
import { RetroImage } from './RetroImage';
import { ProgrammeCe1Section } from './ProgrammeCe1Section';
import { ProgrammeCe2Section } from './ProgrammeCe2Section';
import { ProgrammeCm1Section } from './ProgrammeCm1Section';
import { ProgrammeCm2Section } from './ProgrammeCm2Section';
import { Programme6emeSection } from './Programme6emeSection';

interface ClassPageProps {
  classData: ClasseComplete;
  onNavigate: (hash: string) => void;
}

export function ClassPage({ classData, onNavigate }: ClassPageProps) {
  const palette = NEON_PALETTE[classData.couleur];

  const storageKey = `infotram-done-${classData.id}`;
  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      setCompletedIds(saved ? (JSON.parse(saved) as string[]) : []);
    } catch {
      setCompletedIds([]);
    }
  }, [storageKey]);

  function toggleActivityDone(activityId: string) {
    setCompletedIds((prev) => {
      const next = prev.includes(activityId)
        ? prev.filter((id) => id !== activityId)
        : [...prev, activityId];
      try {
        localStorage.setItem(storageKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors in private mode
      }
      return next;
    });
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Back Button */}
      <button
        type="button"
        onClick={() => onNavigate('#/')}
        className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Retour aux classes</span>
      </button>

      {/* Class Banner with Adapted Illustration */}
      <section
        className={`mt-6 overflow-hidden rounded-2xl border bg-white dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow}`}
      >
        <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-8">
            <p className="text-sm font-bold text-[#4a578a] dark:text-[#a2b3e8]">
              Niveau {classData.niveauNom}
            </p>
            <h1
              className={`mt-1 font-display text-4xl sm:text-5xl font-bold tracking-wide ${palette.headingText}`}
            >
              Classe {classData.nom}
            </h1>
            <p className="mt-3 text-lg text-[#242e59] dark:text-[#dce5ff]">
              Bienvenue sur l’espace de ta classe ! Voici les activités préparées pour ta séance d’informatique.
            </p>
            <div className="mt-5 inline-flex items-center gap-2.5 text-base font-bold text-[#111633] dark:text-white">
              <CalendarDays
                className={`h-5 w-5 ${palette.headingText}`}
                aria-hidden="true"
              />
              <span>
                {classData.jours.length > 1 ? 'Jours de cours' : 'Jour de cours'} :{' '}
                {formatDaysLong(classData.jours)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 aspect-square lg:aspect-auto lg:min-h-[280px] bg-[#080d24]">
            <RetroImage
              src={classData.image}
              alt={classData.imageAlt}
              fallbackTitle={`Classe ${classData.nom}`}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* CE1 / CE2 / CM1 / CM2 / 6ème Yearly Programs (Groupe 1 & Groupe 2 tracking) or Standard Daily Activities */}
      {classData.niveauId === 'ce1' ? (
        <ProgrammeCe1Section
          classId={classData.id}
          classNom={classData.nom}
          onNavigate={onNavigate}
        />
      ) : classData.niveauId === 'ce2' ? (
        <ProgrammeCe2Section
          classId={classData.id}
          classNom={classData.nom}
        />
      ) : classData.niveauId === 'cm1' ? (
        <ProgrammeCm1Section
          classId={classData.id}
          classNom={classData.nom}
          onNavigate={onNavigate}
        />
      ) : classData.niveauId === 'cm2' ? (
        <ProgrammeCm2Section
          classId={classData.id}
          classNom={classData.nom}
        />
      ) : classData.niveauId === '6eme' ? (
        <Programme6emeSection
          classId={classData.id}
          classNom={classData.nom}
        />
      ) : (
      <section aria-labelledby="activites-du-jour-titre" className="mt-10">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2
            id="activites-du-jour-titre"
            className="font-display text-2xl sm:text-3xl font-bold text-[#111633] dark:text-white"
          >
            Activités du jour
          </h2>
          {classData.activites.length > 0 && (
            <p className="text-sm font-bold text-[#4a578a] dark:text-[#a2b3e8] tabular-nums">
              {completedIds.length} / {classData.activites.length} terminée
              {completedIds.length > 1 ? 's' : ''}
            </p>
          )}
        </div>

        {classData.activites.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-[#cfd7f5] bg-white p-8 sm:p-10 text-center dark:border-[#24326e] dark:bg-[#0c1230]">
            <Rocket
              className={`mx-auto h-11 w-11 ${palette.headingText}`}
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-2xl font-bold text-[#111633] dark:text-white">
              Les activités du jour arrivent bientôt !
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-base sm:text-lg text-[#354173] dark:text-[#c7d4fa]">
              Ton professeur n’a pas encore ajouté la mission d’aujourd’hui pour la classe{' '}
              <strong>{classData.nom}</strong>. En attendant, tu peux t’entraîner dans l’espace{' '}
              « Quand j’ai fini ».
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('#/quand-jai-fini')}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 py-2.5 text-base font-bold transition-colors cursor-pointer ${palette.solidAction}`}
              >
                <span>Aller dans « Quand j'ai fini »</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {classData.activites.map((activity, index) => {
              const isDone = completedIds.includes(activity.id);
              return (
                <article
                  key={activity.id}
                  className={`rounded-2xl border p-5 sm:p-6 transition-colors ${
                    isDone
                      ? 'border-emerald-500/50 bg-emerald-50/70 dark:border-emerald-400/50 dark:bg-emerald-950/30'
                      : 'border-[#cfd7f5] bg-white dark:border-[#24326e] dark:bg-[#0c1230]'
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <p className="text-sm font-bold text-[#4e5b8c] dark:text-[#9eb0e6]">
                        Étape {index + 1} · {activity.outil} · {activity.duree}
                      </p>
                      <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#111633] dark:text-white">
                        {activity.titre}
                      </h3>
                      <p className="mt-2 text-base sm:text-lg text-[#28325e] dark:text-[#d5e0ff]">
                        {activity.consigne}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      {activity.lien && (
                        <a
                          href={activity.lien}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap ${palette.solidAction}`}
                        >
                          <span>Ouvrir l’activité</span>
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                      {activity.interne && !activity.lien && (
                        <button
                          type="button"
                          onClick={() => onNavigate(activity.interne!)}
                          className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${palette.solidAction}`}
                        >
                          <span>Ouvrir l’atelier</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => toggleActivityDone(activity.id)}
                        aria-pressed={isDone}
                        className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                          isDone
                            ? 'border-emerald-600 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-[#042416]'
                            : 'border-[#c3cef2] bg-[#f4f7ff] text-[#1d2754] hover:bg-[#e5ecff] dark:border-[#32438c] dark:bg-[#131d4d] dark:text-[#e3ebff] dark:hover:bg-[#1b2969]'
                        }`}
                      >
                        {isDone ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                            <span>Terminé !</span>
                          </>
                        ) : (
                          <>
                            <Circle className="h-4 w-4" aria-hidden="true" />
                            <span>J’ai fini</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>
      )}

      {/* Shortcut to "Quand j'ai fini" */}
      <section className="mt-10 rounded-2xl border border-[#007a99]/35 bg-[#f2fcff] p-6 sm:p-7 dark:border-[#00e5ff]/35 dark:bg-[#071c29]/85">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#005e78] dark:text-[#4ef2ff]">
              Tu as terminé tout ton travail ?
            </h2>
            <p className="mt-1 text-base text-[#1c3d4f] dark:text-[#cbefff]">
              Lève la main si ton professeur le demande, puis choisis une activité autonome.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('#/quand-jai-fini')}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#007a99] px-5 py-2.5 text-base font-bold text-white hover:bg-[#00617a] dark:bg-[#00d4f0] dark:hover:bg-[#33e4ff] dark:text-[#04161f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Quand j’ai fini</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
