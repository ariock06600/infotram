import { useEffect, useState } from 'react';
import {
  Award,
  Check,
  ClipboardCheck,
  Database,
  ExternalLink,
  FileText,
  Globe,
  HeartPulse,
  Laptop,
  Lock,
  MessageSquare,
  RotateCcw,
  Search,
  Share2,
  ShieldCheck,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import {
  count6emeGroupDone,
  DOMAINES_PROGRAMME_6EME,
  type EtatSuivi6eme,
  getNext6emeCourseForGroup,
  type Groupe6eme,
  type IconeCours6eme,
  load6emeProgress,
  PROGRAMME_ANNUEL_6EME,
  save6emeProgress,
  toggle6emeCourseGroup,
} from '../config/programme6eme';
import { NEON_PALETTE } from '../utils/neonPalette';

type FiltreProgramme6eme = 'tous' | 'reste-g1' | 'reste-g2' | 'evaluations' | 'termines';

interface Programme6emeSectionProps {
  classId: string;
  classNom: string;
}

function renderCourseIcon(icone: IconeCours6eme, className: string) {
  switch (icone) {
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'evaluation':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'message':
      return <MessageSquare className={className} aria-hidden="true" />;
    case 'share':
      return <Share2 className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'file-text':
      return <FileText className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'lock':
      return <Lock className={className} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'wrench':
      return <Wrench className={className} aria-hidden="true" />;
    case 'laptop':
      return <Laptop className={className} aria-hidden="true" />;
  }
}

export function Programme6emeSection({
  classId,
  classNom,
}: Programme6emeSectionProps) {
  const [progress, setProgress] = useState<EtatSuivi6eme>(() =>
    load6emeProgress(classId)
  );
  const [filter, setFilter] = useState<FiltreProgramme6eme>('tous');
  const [confirmReset, setConfirmReset] = useState(false);

  // Reload saved progress whenever switching between 6A, 6B, 6C, 6D, 6E
  useEffect(() => {
    setProgress(load6emeProgress(classId));
    setFilter('tous');
    setConfirmReset(false);
  }, [classId]);

  function handleToggle(courseId: string, group: Groupe6eme) {
    setProgress((prev) => {
      const next = toggle6emeCourseGroup(prev, courseId, group);
      save6emeProgress(classId, next);
      return next;
    });
    setConfirmReset(false);
  }

  function handleResetAll() {
    const empty: EtatSuivi6eme = {};
    setProgress(empty);
    save6emeProgress(classId, empty);
    setConfirmReset(false);
  }

  const totalCourses = PROGRAMME_ANNUEL_6EME.length;
  const totalEvaluations = PROGRAMME_ANNUEL_6EME.filter((c) => c.estEvaluation).length;
  const doneG1 = count6emeGroupDone(progress, 'g1');
  const doneG2 = count6emeGroupDone(progress, 'g2');
  const doneBoth = PROGRAMME_ANNUEL_6EME.filter(
    (c) => progress[c.id]?.g1 && progress[c.id]?.g2
  ).length;
  const pctG1 = Math.round((doneG1 / totalCourses) * 100);
  const pctG2 = Math.round((doneG2 / totalCourses) * 100);
  const nextG1 = getNext6emeCourseForGroup(progress, 'g1');
  const nextG2 = getNext6emeCourseForGroup(progress, 'g2');
  const hasAnyChecked = doneG1 > 0 || doneG2 > 0;

  const filterTabs: { id: FiltreProgramme6eme; label: string }[] = [
    { id: 'tous', label: `Tous les cours (${totalCourses})` },
    { id: 'reste-g1', label: `À faire · Groupe 1 (${totalCourses - doneG1})` },
    { id: 'reste-g2', label: `À faire · Groupe 2 (${totalCourses - doneG2})` },
    { id: 'evaluations', label: `Évaluations (${totalEvaluations})` },
    { id: 'termines', label: `Terminés · 2 groupes (${doneBoth})` },
  ];

  function matchesFilter(courseId: string, estEvaluation?: boolean): boolean {
    const state = progress[courseId] ?? { g1: false, g2: false };
    switch (filter) {
      case 'reste-g1':
        return !state.g1;
      case 'reste-g2':
        return !state.g2;
      case 'evaluations':
        return Boolean(estEvaluation);
      case 'termines':
        return state.g1 && state.g2;
      default:
        return true;
    }
  }

  const visibleDomains = DOMAINES_PROGRAMME_6EME.map((domaine) => ({
    domaine,
    cours: PROGRAMME_ANNUEL_6EME.filter(
      (c) => c.domaineId === domaine.id && matchesFilter(c.id, c.estEvaluation)
    ),
  })).filter((item) => item.cours.length > 0);

  return (
    <section aria-labelledby="programme-6eme-titre" className="mt-10">
      {/* Section Heading */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h2
            id="programme-6eme-titre"
            className="font-display text-2xl sm:text-3xl font-bold text-[#111633] dark:text-white"
          >
            Programme de l’année · {classNom}
          </h2>
          <p className="mt-1 text-base text-[#3b4778] dark:text-[#b7c5f0]">
            Les {totalCourses} cours du parcours compétences numériques 6ème (5 domaines, 15 compétences et 5 évaluations).
          </p>
        </div>
      </div>

      {/* Dual Group Progress Overview */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Groupe 1 Card (Cyan) */}
        <div className="overflow-hidden rounded-2xl border border-[#007a99]/35 bg-white shadow-sm dark:border-[#00e5ff]/45 dark:bg-[#0b112e]">
          <div className="h-1.5 w-full bg-[#007a99] dark:bg-[#00e5ff]" aria-hidden="true" />
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#e6f9ff] text-[#007a99] dark:bg-[#00e5ff]/15 dark:text-[#33efff]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-[#006b87] dark:text-[#33efff]">
                  Groupe 1
                </h3>
              </div>
              <span className="font-display text-lg font-bold text-[#111633] dark:text-white tabular-nums">
                {doneG1} / {totalCourses}{' '}
                <span className="text-sm font-normal text-[#4a578a] dark:text-[#9eb0e6]">
                  ({pctG1}%)
                </span>
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Avancement du Groupe 1"
              aria-valuenow={doneG1}
              aria-valuemin={0}
              aria-valuemax={totalCourses}
              className="mt-3.5 h-3 w-full overflow-hidden rounded-full bg-[#e3ecfa] dark:bg-[#172252]"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#007a99] to-[#00b8d4] dark:from-[#00c4e0] dark:to-[#54f5ff] transition-all duration-300"
                style={{ width: `${pctG1}%` }}
              />
            </div>

            <p className="mt-3 text-sm text-[#354173] dark:text-[#c7d4fa] truncate">
              {nextG1 ? (
                <>
                  <span className="font-bold text-[#006b87] dark:text-[#4ef2ff]">
                    Prochain :
                  </span>{' '}
                  Cours N° {nextG1.numero} — {nextG1.titre}
                </>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Programme terminé pour le Groupe 1 !
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Groupe 2 Card (Magenta) */}
        <div className="overflow-hidden rounded-2xl border border-[#c8148c]/35 bg-white shadow-sm dark:border-[#ff2bd6]/45 dark:bg-[#0b112e]">
          <div className="h-1.5 w-full bg-[#c8148c] dark:bg-[#ff2bd6]" aria-hidden="true" />
          <div className="p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff0fa] text-[#c8148c] dark:bg-[#ff2bd6]/15 dark:text-[#ff78e6]">
                  <Users className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="font-display text-xl font-bold text-[#a60e73] dark:text-[#ff78e6]">
                  Groupe 2
                </h3>
              </div>
              <span className="font-display text-lg font-bold text-[#111633] dark:text-white tabular-nums">
                {doneG2} / {totalCourses}{' '}
                <span className="text-sm font-normal text-[#4a578a] dark:text-[#9eb0e6]">
                  ({pctG2}%)
                </span>
              </span>
            </div>

            <div
              role="progressbar"
              aria-label="Avancement du Groupe 2"
              aria-valuenow={doneG2}
              aria-valuemin={0}
              aria-valuemax={totalCourses}
              className="mt-3.5 h-3 w-full overflow-hidden rounded-full bg-[#f5e3f2] dark:bg-[#2a1746]"
            >
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#b81280] to-[#e62ea9] dark:from-[#e61ec2] dark:to-[#ff7ae6] transition-all duration-300"
                style={{ width: `${pctG2}%` }}
              />
            </div>

            <p className="mt-3 text-sm text-[#354173] dark:text-[#c7d4fa] truncate">
              {nextG2 ? (
                <>
                  <span className="font-bold text-[#a60e73] dark:text-[#ff78e6]">
                    Prochain :
                  </span>{' '}
                  Cours N° {nextG2.numero} — {nextG2.titre}
                </>
              ) : (
                <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
                  <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Programme terminé pour le Groupe 2 !
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs + Inline Reset Control */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filtrer les cours 6ème"
          className="flex flex-wrap items-center gap-2"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(tab.id)}
                className={`min-h-10 rounded-lg px-3.5 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${
                  active
                    ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                    : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] dark:hover:bg-[#162052]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {hasAnyChecked && (
          <div className="flex items-center gap-2">
            {confirmReset ? (
              <>
                <button
                  type="button"
                  onClick={handleResetAll}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs sm:text-sm font-bold text-white hover:bg-rose-700 transition-colors cursor-pointer"
                >
                  Confirmer la remise à zéro
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="inline-flex min-h-10 items-center rounded-lg border border-[#c3cef2] bg-white px-3 py-2 text-xs sm:text-sm font-bold text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] cursor-pointer"
                >
                  Annuler
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-[#c3cef2] bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#4a578a] hover:border-rose-400 hover:text-rose-700 dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#9eb0e6] dark:hover:border-rose-400/70 dark:hover:text-rose-300 transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Tout décocher</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Course List Grouped by CRCN Domain */}
      {visibleDomains.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-[#cfd7f5] bg-white p-8 text-center dark:border-[#24326e] dark:bg-[#0c1230]">
          <Sparkles
            className="mx-auto h-10 w-10 text-[#007a99] dark:text-[#00e5ff]"
            aria-hidden="true"
          />
          <p className="mt-3 font-display text-xl font-bold text-[#111633] dark:text-white">
            Aucun cours dans ce filtre
          </p>
          <p className="mt-1 text-sm sm:text-base text-[#465282] dark:text-[#b7c5f0]">
            {filter === 'termines'
              ? 'Aucun cours n’est encore coché pour les deux groupes en même temps.'
              : 'Bravo ! Tous les cours de ce groupe sont déjà cochés.'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('tous')}
            className="mt-5 inline-flex min-h-10 items-center rounded-xl bg-[#007a99] px-4 py-2 text-sm font-bold text-white hover:bg-[#00617a] dark:bg-[#00d4f0] dark:text-[#04141c] cursor-pointer"
          >
            Voir tous les cours
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {visibleDomains.map(({ domaine, cours }) => {
            const palette = NEON_PALETTE[domaine.couleur];
            const allInDomain = PROGRAMME_ANNUEL_6EME.filter(
              (c) => c.domaineId === domaine.id
            );
            const domG1 = allInDomain.filter((c) => progress[c.id]?.g1).length;
            const domG2 = allInDomain.filter((c) => progress[c.id]?.g2).length;

            return (
              <div
                key={domaine.id}
                className={`overflow-hidden rounded-2xl border bg-white dark:bg-[#0b102b] ${palette.columnBorder}`}
              >
                <div className={`h-1.5 w-full ${palette.topBar}`} aria-hidden="true" />

                {/* Domain Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#e4eafb] bg-[#f8faff] px-5 py-4 dark:border-[#1c2759] dark:bg-[#090e26]">
                  <div>
                    <h3
                      className={`font-display text-xl sm:text-2xl font-bold ${palette.headingText}`}
                    >
                      {domaine.titre}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#4a578a] dark:text-[#9eb0e6]">
                      {domaine.sousTitre}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-bold tabular-nums shrink-0">
                    <span className="rounded-md border border-[#007a99]/30 bg-[#e8f9ff] px-2.5 py-1 text-[#006b87] dark:border-[#00e5ff]/35 dark:bg-[#00e5ff]/10 dark:text-[#4ef2ff]">
                      Gr. 1 : {domG1}/{allInDomain.length}
                    </span>
                    <span className="rounded-md border border-[#c8148c]/30 bg-[#fff0fa] px-2.5 py-1 text-[#a60e73] dark:border-[#ff2bd6]/35 dark:bg-[#ff2bd6]/10 dark:text-[#ff78e6]">
                      Gr. 2 : {domG2}/{allInDomain.length}
                    </span>
                  </div>
                </div>

                {/* Lessons inside Domain */}
                <ul className="divide-y divide-[#e6ecfc] dark:divide-[#192352]">
                  {cours.map((course) => {
                    const state = progress[course.id] ?? { g1: false, g2: false };
                    const bothDone = state.g1 && state.g2;
                    const singleComp =
                      course.competences.length === 1 ? course.competences[0] : undefined;
                    const g1InputId = `${classId}-${course.id}-g1`;
                    const g2InputId = `${classId}-${course.id}-g2`;

                    return (
                      <li
                        key={course.id}
                        className={`px-4 sm:px-5 py-4 transition-colors ${
                          bothDone
                            ? 'bg-emerald-50/65 dark:bg-emerald-950/25'
                            : course.estEvaluation
                            ? 'bg-amber-50/55 hover:bg-amber-50/85 dark:bg-amber-950/15 dark:hover:bg-amber-950/25'
                            : 'hover:bg-[#f7f9ff] dark:hover:bg-[#0e1538]/70'
                        }`}
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                          {/* Left: Course Number + Icon + Title & Competence Links */}
                          <div className="flex items-start gap-3.5 min-w-0 flex-1">
                            {/* Lesson Number Tile */}
                            <div
                              className={`retro-chamfer flex h-12 w-16 shrink-0 flex-col items-center justify-center border-2 font-display leading-none ${
                                bothDone
                                  ? 'border-emerald-500 bg-emerald-600 text-white dark:border-emerald-400 dark:bg-emerald-500 dark:text-[#042416]'
                                  : course.estEvaluation
                                  ? 'border-amber-500/70 bg-amber-100 text-amber-900 dark:border-amber-400/70 dark:bg-amber-500/20 dark:text-amber-200'
                                  : `${palette.dayFrame} border-current/40`
                              }`}
                            >
                              <span className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                                Cours
                              </span>
                              <span className="text-lg font-bold tabular-nums">
                                N° {course.numero}
                              </span>
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-2">
                                {renderCourseIcon(
                                  course.icone,
                                  `h-4 w-4 shrink-0 ${
                                    bothDone
                                      ? 'text-emerald-600 dark:text-emerald-400'
                                      : course.estEvaluation
                                      ? 'text-amber-700 dark:text-amber-300'
                                      : palette.headingText
                                  }`
                                )}
                                <h4
                                  className={`font-display text-lg sm:text-xl font-bold leading-snug ${
                                    bothDone
                                      ? 'text-emerald-900 dark:text-emerald-200'
                                      : 'text-[#111633] dark:text-white'
                                  }`}
                                >
                                  {singleComp ? (
                                    <a
                                      href={singleComp.lien}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 hover:underline underline-offset-4 decoration-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 rounded"
                                    >
                                      <span>{course.titre}</span>
                                      <span className="text-sm font-bold opacity-75 tabular-nums">
                                        ({singleComp.code})
                                      </span>
                                      <ExternalLink
                                        className="h-4 w-4 shrink-0 opacity-75"
                                        aria-hidden="true"
                                      />
                                    </a>
                                  ) : (
                                    course.titre
                                  )}
                                </h4>
                                {course.estEvaluation && (
                                  <span className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                                    · Bilan
                                  </span>
                                )}
                                {bothDone && (
                                  <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600/15 px-2 py-0.5 text-xs font-bold text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-300">
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                    2 groupes faits
                                  </span>
                                )}
                              </div>

                              <p className="mt-1 text-sm text-[#3d4978] dark:text-[#b4c3ef]">
                                {course.description}
                              </p>

                              {/* Competence Direct Links (1 button for single, dedicated buttons for multi-competence courses #2 and #9) */}
                              {course.competences.length === 1 && singleComp && (
                                <div className="mt-2.5">
                                  <a
                                    href={singleComp.lien}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap ${palette.solidAction}`}
                                  >
                                    <span>Ouvrir la fiche {singleComp.code}</span>
                                    <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  </a>
                                </div>
                              )}

                              {course.competences.length > 1 && (
                                <div className="mt-3 flex flex-wrap items-center gap-2">
                                  {course.competences.map((comp) => (
                                    <a
                                      key={comp.code}
                                      href={comp.lien}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs sm:text-sm font-bold transition-colors ${palette.solidAction}`}
                                    >
                                      <span className="tabular-nums">{comp.code}</span>
                                      <span aria-hidden="true">·</span>
                                      <span>{comp.titre}</span>
                                      <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Right: Groupe 1 & Groupe 2 Checkboxes */}
                          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0 lg:pl-2">
                            {/* Groupe 1 Checkbox */}
                            <label
                              htmlFor={g1InputId}
                              className={`relative inline-flex min-h-11 flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition-all cursor-pointer select-none whitespace-nowrap ${
                                state.g1
                                  ? 'border-[#007a99] bg-[#007a99] text-white shadow-sm dark:border-[#00e5ff] dark:bg-[#00d4f0] dark:text-[#04141c] dark:shadow-[0_0_16px_rgba(0,229,255,0.35)]'
                                  : 'border-[#b9d8e6] bg-[#f4fbff] text-[#174859] hover:border-[#007a99] hover:bg-[#e5f7ff] dark:border-[#244466] dark:bg-[#0c1a36] dark:text-[#bfefff] dark:hover:border-[#00e5ff] dark:hover:bg-[#11264a]'
                              }`}
                            >
                              <input
                                id={g1InputId}
                                type="checkbox"
                                checked={state.g1}
                                onChange={() => handleToggle(course.id, 'g1')}
                                aria-label={`Cours numéro ${course.numero} (${course.titre}) fait pour le Groupe 1`}
                                className="peer sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan-400 ${
                                  state.g1
                                    ? 'border-white bg-white text-[#007a99] dark:border-[#04141c] dark:bg-[#04141c] dark:text-[#00e5ff]'
                                    : 'border-[#007a99]/60 bg-white dark:border-[#00e5ff]/60 dark:bg-[#071126]'
                                }`}
                              >
                                {state.g1 && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </span>
                              <span>Groupe 1</span>
                            </label>

                            {/* Groupe 2 Checkbox */}
                            <label
                              htmlFor={g2InputId}
                              className={`relative inline-flex min-h-11 flex-1 sm:flex-initial items-center justify-center gap-2.5 rounded-xl border-2 px-3.5 py-2 text-sm font-bold transition-all cursor-pointer select-none whitespace-nowrap ${
                                state.g2
                                  ? 'border-[#b81280] bg-[#c8148c] text-white shadow-sm dark:border-[#ff5be0] dark:bg-[#ff2bd6] dark:text-[#1c0418] dark:shadow-[0_0_16px_rgba(255,43,214,0.38)]'
                                  : 'border-[#e6bde0] bg-[#fff5fc] text-[#6e1252] hover:border-[#c8148c] hover:bg-[#ffe8f7] dark:border-[#4c2459] dark:bg-[#1c0e30] dark:text-[#ffd1f5] dark:hover:border-[#ff2bd6] dark:hover:bg-[#2b1347]'
                              }`}
                            >
                              <input
                                id={g2InputId}
                                type="checkbox"
                                checked={state.g2}
                                onChange={() => handleToggle(course.id, 'g2')}
                                aria-label={`Cours numéro ${course.numero} (${course.titre}) fait pour le Groupe 2`}
                                className="peer sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={`flex h-5 w-5 items-center justify-center rounded border-2 transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-fuchsia-400 ${
                                  state.g2
                                    ? 'border-white bg-white text-[#c8148c] dark:border-[#1c0418] dark:bg-[#1c0418] dark:text-[#ff5be0]'
                                    : 'border-[#c8148c]/60 bg-white dark:border-[#ff2bd6]/60 dark:bg-[#140a24]'
                                }`}
                              >
                                {state.g2 && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                              </span>
                              <span>Groupe 2</span>
                            </label>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
