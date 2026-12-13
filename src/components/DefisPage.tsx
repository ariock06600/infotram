import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  Check,
  ExternalLink,
  Play,
  RotateCcw,
} from 'lucide-react';
import {
  countDefiCompletedSteps,
  DEFIS_ROBOT_SCRATCH,
  findDefiById,
  getDefiStepKey,
  loadDefisProgress,
  saveDefisProgress,
  type ConsignePart,
  type DefiDifficultyGroup,
  type DefiRobotScratch,
  type DefisCheckedMap,
} from '../config/defisTram';
import { NEON_PALETTE } from '../utils/neonPalette';
import { RetroImage } from './RetroImage';
import { ScratchRadarVisual } from './defis/ScratchRadarVisual';
import {
  ScratchInteractiveSimulator,
  ScratchInteractiveThumbnail,
} from './defis/ScratchInteractiveSimulators';
import { RobotMascotSvg } from './defis/RobotMascotSvg';
import cardDefisTram from '../assets/images/card_defis_tram_1797093158803.jpg';

interface DefisPageProps {
  defiId?: number;
  onNavigate: (hash: string) => void;
}

function renderConsignePart(part: ConsignePart, index: number) {
  if (!part.block) {
    return part.bold ? (
      <strong key={index} className="font-bold text-[#111633] dark:text-white">
        {part.text}
      </strong>
    ) : (
      <span key={index}>{part.text}</span>
    );
  }

  const blockStyles = {
    event:
      'inline-block rounded-md bg-amber-400 px-1.5 py-0.5 text-[13px] font-bold text-[#1f1300] dark:bg-amber-400 dark:text-[#1a1000]',
    control:
      'inline-block rounded-md bg-orange-500 px-1.5 py-0.5 text-[13px] font-bold text-white dark:bg-orange-400 dark:text-[#1b0d00]',
    motion:
      'inline-block rounded-md bg-blue-600 px-1.5 py-0.5 text-[13px] font-bold text-white dark:bg-sky-500 dark:text-[#041426]',
    looks:
      'inline-block rounded-md bg-violet-600 px-1.5 py-0.5 text-[13px] font-bold text-white dark:bg-violet-400 dark:text-[#18072b]',
    sensing:
      'inline-block rounded-md bg-sky-600 px-1.5 py-0.5 text-[13px] font-bold text-white dark:bg-cyan-400 dark:text-[#031c24]',
    operator:
      'inline-block rounded-md bg-green-600 px-1.5 py-0.5 text-[13px] font-bold text-white dark:bg-lime-400 dark:text-[#071f02]',
    variable:
      'inline-block rounded-md bg-rose-600 px-1.5 py-0.5 text-[13px] font-bold text-white dark:bg-orange-500 dark:text-white',
    pen:
      'inline-block rounded-md bg-emerald-600 px-1.5 py-0.5 text-[13px] font-bold text-white dark:bg-emerald-500 dark:text-[#031c11]',
    sprite:
      'inline-block rounded-md border border-cyan-600/40 bg-cyan-50 px-1.5 py-0.5 font-display text-[13px] font-bold text-[#005f78] dark:border-cyan-400/50 dark:bg-cyan-500/15 dark:text-[#4bf2ff]',
    highlight:
      'font-bold text-[#006b87] dark:text-[#3df2ff]',
  }[part.block];

  return (
    <span key={index} className={blockStyles}>
      {part.text}
    </span>
  );
}

interface MissionCardProps {
  defi: DefiRobotScratch;
  doneCount: number;
  onOpen: (id: number) => void;
}

function DefiHubCard({ defi, doneCount, onOpen }: MissionCardProps) {
  const [hovered, setHovered] = useState(false);
  const palette = NEON_PALETTE[defi.couleur];
  const allDone = doneCount === defi.consignes.length;

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition-transform duration-150 hover:-translate-y-1 dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow}`}
    >
      <div className={`h-1.5 w-full ${palette.topBar}`} aria-hidden="true" />

      <div className="flex flex-1 flex-col p-5">
        {/* Clean unboxed metadata header */}
        <div className="flex items-center justify-between gap-2 text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
          <span>
            {defi.numeroLabel} · {defi.groupeLabel}
          </span>
          <span
            className={`tabular-nums ${
              allDone ? 'text-emerald-700 dark:text-emerald-300' : ''
            }`}
          >
            {allDone ? 'Réussi · 4 / 4' : `${doneCount} / ${defi.consignes.length} étapes`}
          </span>
        </div>

        {/* Interactive Scratch Radar preview */}
        <button
          type="button"
          onClick={() => onOpen(defi.id)}
          aria-label={`Ouvrir ${defi.numeroLabel} : ${defi.titre}`}
          className="mt-4 flex flex-col items-center justify-center rounded-xl border border-[#dce3fa] bg-[#f4f7ff] p-4 transition-colors hover:bg-[#e9efff] dark:border-[#1e2b61] dark:bg-[#070a1c] dark:hover:bg-[#0f163b] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
        >
          {defi.isGeometryRadar ? (
            <ScratchRadarVisual shape={defi.shape} active={hovered || allDone} compact />
          ) : (
            <ScratchInteractiveThumbnail shape={defi.shape} active={hovered || allDone} />
          )}
        </button>

        {/* Title & Summary */}
        <div className="mt-4 flex-1">
          <h2 className={`font-display text-xl font-bold leading-snug ${palette.headingText}`}>
            {defi.titre}
          </h2>
          <p className="mt-0.5 text-sm font-bold text-[#1d2754] dark:text-[#e5ecff]">
            {defi.sousTitre}
          </p>
          <p className="mt-2 text-sm text-[#394575] dark:text-[#bcc9f5]">
            {defi.briquesLibres} · {defi.niveaux}
          </p>
        </div>

        {/* Actions */}
        <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-3 border-t border-[#e5ebfc] dark:border-[#1a2452]">
          <button
            type="button"
            onClick={() => onOpen(defi.id)}
            className={`inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${palette.solidAction}`}
          >
            <span>Ouvrir la mission</span>
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>

          <a
            href={defi.scratchUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Lancer ${defi.numeroLabel} directement sur Scratch`}
            className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#c3cef2] bg-[#f6f8ff] px-3.5 py-2 text-sm font-bold text-[#1d2754] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] dark:hover:bg-[#1a2561] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Scratch</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}

interface MissionDetailViewProps {
  defi: DefiRobotScratch;
  checkedSteps: DefisCheckedMap;
  onToggleStep: (defiId: number, stepNumero: number) => void;
  onNavigate: (hash: string) => void;
}

function DefiDetailView({
  defi,
  checkedSteps,
  onToggleStep,
  onNavigate,
}: MissionDetailViewProps) {
  const [previewActive, setPreviewActive] = useState(false);
  const [radarHovered, setRadarHovered] = useState(false);

  const palette = NEON_PALETTE[defi.couleur];
  const doneCount = countDefiCompletedSteps(defi, checkedSteps);
  const allDone = doneCount === defi.consignes.length;
  const nextDefi = findDefiById(defi.id + 1);
  const prevDefi = findDefiById(defi.id - 1);

  useEffect(() => {
    setPreviewActive(false);
    setRadarHovered(false);
  }, [defi.id]);

  const showBlueTrace = previewActive || radarHovered || allDone;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-10">
      {/* Top Navigation & Mission Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate('#/defis')}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors whitespace-nowrap cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Tous les défis ({DEFIS_ROBOT_SCRATCH.length})</span>
        </button>

        <nav
          aria-label="Choisir un défi"
          className="flex flex-wrap items-center gap-1.5"
        >
          {DEFIS_ROBOT_SCRATCH.map((item) => {
            const isCurrent = item.id === defi.id;
            const itemDone =
              countDefiCompletedSteps(item, checkedSteps) === item.consignes.length;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={isCurrent ? 'page' : undefined}
                onClick={() => onNavigate(`#/defis/${item.id}`)}
                className={`inline-flex min-h-10 min-w-10 items-center justify-center gap-1 rounded-lg px-2.5 text-sm font-bold transition-colors tabular-nums cursor-pointer ${
                  isCurrent
                    ? 'bg-[#111633] text-white dark:bg-[#00e5ff] dark:text-[#04141c]'
                    : itemDone
                    ? 'border border-emerald-500/50 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-400/45 dark:bg-emerald-950/40 dark:text-emerald-200'
                    : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] dark:hover:bg-[#162052]'
                }`}
              >
                <span>#{item.id}</span>
                {itemDone && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Main Mission Panel (2-column split: Objective + Interactive Scratch Radar) */}
      <section
        className={`mt-6 overflow-hidden rounded-2xl border bg-white dark:bg-[#0b102b] ${palette.columnBorder} ${palette.columnGlow}`}
      >
        <div className={`h-2 w-full ${palette.topBar}`} aria-hidden="true" />

        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Mission Brief & Robot Mascot */}
          <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-sm font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                {defi.numeroLabel} · {defi.themeLabel} · {defi.niveaux}
              </p>

              <div className="mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h1
                    className={`font-display text-3xl sm:text-4xl font-bold tracking-wide text-balance ${palette.headingText}`}
                  >
                    Défi Robot-Scratch #{defi.id}
                  </h1>
                  <p className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#111633] dark:text-white">
                    {defi.titre} — {defi.sousTitre}
                  </p>
                </div>
                <RobotMascotSvg shape={defi.shape} size={108} />
              </div>

              {/* Objective Section */}
              <div className="mt-6 rounded-xl border border-[#dce3fa] bg-[#f7f9ff] p-5 dark:border-[#24326e] dark:bg-[#080d24]">
                <h2 className="font-display text-lg font-bold text-[#111633] dark:text-[#ffe600]">
                  Objectif du défi
                </h2>
                <p className="mt-2 text-base leading-relaxed text-[#1f2957] dark:text-[#eef3ff]">
                  {defi.objectifLigne1.map((part, idx) => renderConsignePart(part, idx))}
                </p>
                <p className="mt-2.5 text-base leading-relaxed text-[#1f2957] dark:text-[#d5e0ff]">
                  {defi.objectifLigne2.map((part, idx) => renderConsignePart(part, idx))}
                </p>
              </div>
            </div>

            {/* Primary Scratch Launch CTA */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={defi.scratchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl px-6 py-3 font-display text-base font-bold tracking-wide transition-transform hover:-translate-y-0.5 whitespace-nowrap ${palette.solidAction}`}
              >
                <span>Lancer le Défi #{defi.id} sur Scratch</span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
              <span className="text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                Ouvre scratch.mit.edu dans un nouvel onglet
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Scratch Scene Radar or Live Simulator */}
          <div
            onMouseEnter={() => setRadarHovered(true)}
            onMouseLeave={() => setRadarHovered(false)}
            className="lg:col-span-5 flex flex-col items-center justify-between gap-4 border-t border-[#dce3fa] bg-[#f1f5ff] p-6 dark:border-t-0 lg:border-t-0 lg:border-l dark:border-[#1f2c63] dark:bg-[#070a1c]"
          >
            {defi.isGeometryRadar ? (
              <>
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#394575] dark:text-[#8fdcff]">
                    Scène Scratch
                  </span>
                  <button
                    type="button"
                    onClick={() => setPreviewActive((prev) => !prev)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#c3cef2] bg-white px-3 py-1.5 text-xs font-bold text-[#18214a] hover:bg-[#e7eeff] dark:border-[#2e3f85] dark:bg-[#111942] dark:text-[#e3ebff] dark:hover:bg-[#1a2561] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    {previewActive ? (
                      <>
                        <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Réinitialiser</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{defi.previewLabel}</span>
                      </>
                    )}
                  </button>
                </div>

                <ScratchRadarVisual shape={defi.shape} active={showBlueTrace} />
              </>
            ) : (
              <>
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display text-xs font-bold uppercase tracking-wider text-[#394575] dark:text-[#8fdcff]">
                    Simulateur Scratch
                  </span>
                  <span className="text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
                    Interactif
                  </span>
                </div>

                <ScratchInteractiveSimulator shape={defi.shape} />
              </>
            )}

            <p className="text-center text-xs font-bold text-[#455285] dark:text-[#aebde8]">
              {defi.radarHint}
            </p>
          </div>
        </div>
      </section>

      {/* Consignes Checklist (4 Interactive Steps) */}
      <section className="mt-8">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#111633] dark:text-white">
              Consignes de mission
            </h2>
            <p className="mt-0.5 text-sm text-[#4a578a] dark:text-[#9cb0e6]">
              Coche chaque étape au fur et à mesure dans Scratch. Ta progression est sauvegardée.
            </p>
          </div>
          <p
            className={`text-sm font-bold tabular-nums ${
              allDone
                ? 'text-emerald-700 dark:text-emerald-300'
                : 'text-[#394575] dark:text-[#9cb0e6]'
            }`}
          >
            {allDone
              ? 'Mission terminée · 4 / 4 étapes'
              : `Étapes validées : ${doneCount} / ${defi.consignes.length}`}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {defi.consignes.map((step) => {
            const stepKey = getDefiStepKey(defi.id, step.numero);
            const checked = Boolean(checkedSteps[stepKey]);

            return (
              <label
                key={stepKey}
                htmlFor={stepKey}
                className={`flex items-start gap-3.5 rounded-2xl border p-4 sm:p-5 cursor-pointer transition-colors ${
                  checked
                    ? 'border-emerald-500/55 bg-emerald-50/80 dark:border-emerald-400/55 dark:bg-emerald-950/35'
                    : 'border-[#d3dcf7] bg-white hover:bg-[#f4f7ff] dark:border-[#22306b] dark:bg-[#0b102b] dark:hover:bg-[#111942]'
                }`}
              >
                <input
                  id={stepKey}
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleStep(defi.id, step.numero)}
                  className="mt-1 h-5 w-5 rounded accent-emerald-600 shrink-0 cursor-pointer"
                />
                <div className="text-sm sm:text-[15px] leading-relaxed">
                  <div className="font-display text-base font-bold text-[#111633] dark:text-white">
                    <span className={`mr-1.5 tabular-nums ${palette.headingText}`}>
                      {step.numero}.
                    </span>
                    <span className={checked ? 'line-through opacity-75' : ''}>
                      {step.titre}
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 ${
                      checked
                        ? 'text-[#3a5c49] dark:text-[#9ad4b5]'
                        : 'text-[#293461] dark:text-[#dbe4ff]'
                    }`}
                  >
                    {step.parts.map((part, idx) => renderConsignePart(part, idx))}
                  </p>
                </div>
              </label>
            );
          })}
        </div>

        {allDone && (
          <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-emerald-500/45 bg-emerald-50 p-5 dark:border-emerald-400/45 dark:bg-emerald-950/35">
            <div className="flex items-center gap-3 text-emerald-900 dark:text-emerald-100">
              <Award className="h-6 w-6 shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
              <div>
                <p className="font-display text-lg font-bold">
                  Défi #{defi.id} réussi !
                </p>
                <p className="text-sm">
                  Tu peux montrer ton écran Scratch à ton professeur puis passer à la mission suivante.
                </p>
              </div>
            </div>
            {nextDefi && (
              <button
                type="button"
                onClick={() => onNavigate(`#/defis/${nextDefi.id}`)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-emerald-700 dark:bg-emerald-400 dark:text-[#031c11] dark:hover:bg-emerald-300 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Passer au Défi #{nextDefi.id}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        {/* Bottom Prev / Scratch / Next Bar */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#d8e0f8] pt-6 dark:border-[#1c2654]">
          <div>
            {prevDefi && (
              <button
                type="button"
                onClick={() => onNavigate(`#/defis/${prevDefi.id}`)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Défi #{prevDefi.id} · {prevDefi.titre}</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={defi.scratchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold whitespace-nowrap ${palette.solidAction}`}
            >
              <span>Ouvrir Scratch (#{defi.id})</span>
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
            </a>

            {nextDefi && (
              <button
                type="button"
                onClick={() => onNavigate(`#/defis/${nextDefi.id}`)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c3cef2] bg-white px-4 py-2 text-sm font-bold text-[#18214a] hover:bg-[#edf2ff] dark:border-[#2d3d82] dark:bg-[#0e1538] dark:text-[#e3ebff] dark:hover:bg-[#172257] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Défi #{nextDefi.id} · {nextDefi.titre}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export function DefisPage({ defiId, onNavigate }: DefisPageProps) {
  const [selectedGroup, setSelectedGroup] = useState<'tous' | DefiDifficultyGroup>('tous');
  const [checkedSteps, setCheckedSteps] = useState<DefisCheckedMap>(() =>
    loadDefisProgress()
  );

  function handleToggleStep(id: number, stepNumero: number) {
    const key = getDefiStepKey(id, stepNumero);
    setCheckedSteps((prev) => {
      const next: DefisCheckedMap = { ...prev };
      if (next[key]) {
        delete next[key];
      } else {
        next[key] = true;
      }
      saveDefisProgress(next);
      return next;
    });
  }

  const activeDefi = defiId !== undefined ? findDefiById(defiId) : undefined;

  if (activeDefi) {
    return (
      <DefiDetailView
        defi={activeDefi}
        checkedSteps={checkedSteps}
        onToggleStep={handleToggleStep}
        onNavigate={onNavigate}
      />
    );
  }

  const visibleDefis = DEFIS_ROBOT_SCRATCH.filter(
    (defi) => selectedGroup === 'tous' || defi.groupe === selectedGroup
  );

  const completedDefisCount = DEFIS_ROBOT_SCRATCH.filter(
    (d) => countDefiCompletedSteps(d, checkedSteps) === d.consignes.length
  ).length;
  const totalSteps = DEFIS_ROBOT_SCRATCH.reduce((sum, d) => sum + d.consignes.length, 0);
  const completedStepsTotal = DEFIS_ROBOT_SCRATCH.reduce(
    (sum, d) => sum + countDefiCompletedSteps(d, checkedSteps),
    0
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Header Banner */}
      <section className="overflow-hidden rounded-2xl border border-[#c25400]/35 bg-white dark:border-[#ff9f1c]/40 dark:bg-[#0b102b]">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center p-6 sm:p-8">
            <p className="text-sm font-bold text-[#a84800] dark:text-[#ffb347]">
              16 Missions Robot-Scratch · Géométrie, Action, Clones &amp; Variables
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl font-bold text-[#111633] dark:text-white text-balance">
              Les défis de la tram
            </h1>
            <p className="mt-3 text-base sm:text-lg text-[#2c3663] dark:text-[#d5e0ff]">
              Choisis une mission ci-dessous, teste son aperçu interactif, lis les 4 consignes et ouvre le projet directement dans Scratch.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-bold text-[#394575] dark:text-[#aebde8] tabular-nums">
              <span>{completedDefisCount} / {DEFIS_ROBOT_SCRATCH.length} défis terminés</span>
              <span aria-hidden="true">·</span>
              <span>{completedStepsTotal} / {totalSteps} étapes validées</span>
            </div>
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
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'tous' as const, label: 'Tous les défis (16)' },
            { id: 'geometrie' as const, label: 'Géométrie (#1–#7)' },
            { id: 'mouvement' as const, label: 'Mouvement (#8–#10)' },
            { id: 'logique' as const, label: 'Logique & Clones (#11–#14)' },
            { id: 'variables' as const, label: 'Variables & Jeux (#15–#16)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={selectedGroup === tab.id}
              onClick={() => setSelectedGroup(tab.id)}
              className={`min-h-10 rounded-lg px-4 py-2 text-sm font-bold transition-colors whitespace-nowrap cursor-pointer ${
                selectedGroup === tab.id
                  ? 'bg-[#111633] text-white dark:bg-white dark:text-[#070a1c]'
                  : 'border border-[#c3cef2] bg-white text-[#25305c] hover:bg-[#edf2ff] dark:border-[#2c3b7a] dark:bg-[#0d1436] dark:text-[#d8e3ff] dark:hover:bg-[#172257]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <p className="text-xs font-bold text-[#4a578a] dark:text-[#9cb0e6]">
          Survole une carte pour voir l’aperçu animé
        </p>
      </div>

      {/* 16 Robot-Scratch Challenges Grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleDefis.map((defi) => (
          <DefiHubCard
            key={defi.id}
            defi={defi}
            doneCount={countDefiCompletedSteps(defi, checkedSteps)}
            onOpen={(id) => onNavigate(`#/defis/${id}`)}
          />
        ))}
      </div>
    </div>
  );
}
