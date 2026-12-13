import {
  ACTIVITES_PAR_CLASSE,
  type ActiviteClasse,
  type ActiviteLibre,
  type CategorieQuandJaiFini,
  type CycleScolaire,
  type DefinitionNiveau,
  EMPLOI_DU_TEMPS,
  type FiltreJour,
  JOURS_SEMAINE,
  type JourSemaine,
  NIVEAUX_CONFIG,
} from '../config/emploiDuTemps';
import type { MathGameType, OperationType } from './mathGames';
import type { FractionGameType } from './fractionGames';
import {
  CONJUGAISON_MODULES,
  type ConjugaisonModuleId,
} from './conjugaisonData';
import {
  ALGO_EXERCISES_META,
  type AlgoExerciseId,
} from './algoGames';

const VALID_CONJUGAISON_IDS = new Set<string>(
  CONJUGAISON_MODULES.map((m) => m.id)
);
const VALID_ALGO_IDS = new Set<string>(ALGO_EXERCISES_META.map((a) => a.id));

export interface ClasseComplete {
  id: string;
  nom: string;
  niveauId: string;
  niveauNom: string;
  cycle: CycleScolaire;
  couleur: DefinitionNiveau['couleur'];
  image: string;
  imageAlt: string;
  jours: JourSemaine[];
  activites: ActiviteClasse[];
}

export interface NiveauComplet {
  id: string;
  nom: string;
  cycle: CycleScolaire;
  couleur: DefinitionNiveau['couleur'];
  image: string;
  imageAlt: string;
  classes: ClasseComplete[];
}

export type AppRoute =
  | { page: 'accueil' }
  | { page: 'classe'; classId: string }
  | { page: 'quand-jai-fini'; categorie?: CategorieQuandJaiFini }
  | { page: 'math-operation'; operation: OperationType; game?: MathGameType }
  | { page: 'math-fractions'; game?: FractionGameType }
  | { page: 'math-compte-est-bon' }
  | { page: 'francais-conjugaison'; moduleId?: ConjugaisonModuleId }
  | { page: 'algo-exercise'; exercise: AlgoExerciseId }
  | { page: 'clavier-pendu' }
  | { page: 'defis'; defiId?: number };

const DAY_ORDER: JourSemaine[] = ['lundi', 'mardi', 'jeudi', 'vendredi'];

export function buildLevelsWithSchedule(
  niveaux: DefinitionNiveau[] = NIVEAUX_CONFIG,
  emploiDuTemps: Record<string, JourSemaine[]> = EMPLOI_DU_TEMPS,
  activitesParClasse: Record<string, ActiviteClasse[]> = ACTIVITES_PAR_CLASSE
): NiveauComplet[] {
  return niveaux.map((niveau) => ({
    id: niveau.id,
    nom: niveau.nom,
    cycle: niveau.cycle,
    couleur: niveau.couleur,
    image: niveau.image,
    imageAlt: niveau.imageAlt,
    classes: niveau.classes.map((cls) => {
      const rawDays = emploiDuTemps[cls.id] ?? [];
      const uniqueSortedDays = DAY_ORDER.filter((d) => rawDays.includes(d));
      return {
        id: cls.id,
        nom: cls.nom,
        niveauId: niveau.id,
        niveauNom: niveau.nom,
        cycle: niveau.cycle,
        couleur: niveau.couleur,
        image: niveau.image,
        imageAlt: niveau.imageAlt,
        jours: uniqueSortedDays,
        activites: activitesParClasse[cls.id] ?? [],
      };
    }),
  }));
}

export function filterLevelsByDay(
  levels: NiveauComplet[],
  selectedDay: FiltreJour
): NiveauComplet[] {
  if (selectedDay === 'tous') {
    return levels;
  }

  return levels
    .map((level) => ({
      ...level,
      classes: level.classes.filter((cls) => cls.jours.includes(selectedDay)),
    }))
    .filter((level) => level.classes.length > 0);
}

export function countClassesForDay(
  levels: NiveauComplet[],
  selectedDay: FiltreJour
): number {
  const filtered = filterLevelsByDay(levels, selectedDay);
  return filtered.reduce((total, level) => total + level.classes.length, 0);
}

export function findClassById(
  levels: NiveauComplet[],
  classId: string
): ClasseComplete | undefined {
  const normalized = classId.trim().toLowerCase();
  for (const level of levels) {
    const found = level.classes.find((cls) => cls.id.toLowerCase() === normalized);
    if (found) {
      return found;
    }
  }
  return undefined;
}

export function formatDaysShort(days: JourSemaine[]): string {
  if (days.length === 0) {
    return 'À DÉFINIR';
  }
  if (days.length === 1) {
    const found = JOURS_SEMAINE.find((d) => d.id === days[0]);
    return found ? found.label.toUpperCase() : days[0].toUpperCase();
  }
  return days
    .map((day) => {
      const found = JOURS_SEMAINE.find((d) => d.id === day);
      return found ? found.court : day.slice(0, 3).toUpperCase();
    })
    .join(' · ');
}

export function formatDaysLong(days: JourSemaine[]): string {
  if (days.length === 0) {
    return 'À définir';
  }
  const labels = days.map((day) => {
    const found = JOURS_SEMAINE.find((d) => d.id === day);
    return found ? found.label : day;
  });
  if (labels.length === 1) {
    return labels[0];
  }
  const last = labels[labels.length - 1];
  const rest = labels.slice(0, -1);
  return `${rest.join(', ')} et ${last}`;
}

export function getDayLabel(day: FiltreJour): string {
  if (day === 'tous') {
    return 'Tous les jours';
  }
  const found = JOURS_SEMAINE.find((d) => d.id === day);
  return found ? found.label : day;
}

export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.split('?')[0].replace(/^#\/?/, '').replace(/\/+$/, '').trim();
  if (!cleaned) {
    return { page: 'accueil' };
  }

  const segments = cleaned.split('/').map((s) => decodeURIComponent(s));
  const head = segments[0]?.toLowerCase();

  if (head === 'classe' && segments[1]) {
    return { page: 'classe', classId: segments[1].toLowerCase() };
  }

  if (head === 'quand-jai-fini') {
    const cat = segments[1]?.toLowerCase();
    if (cat === 'math' && segments[2]) {
      const op = segments[2].toLowerCase();
      if (op === 'compte-est-bon') {
        return { page: 'math-compte-est-bon' };
      }
      if (op === 'fractions') {
        const game = segments[3]?.toLowerCase();
        if (game === 'miam' || game === 'duel' || game === 'atelier') {
          return { page: 'math-fractions', game };
        }
        return { page: 'math-fractions' };
      }
      if (
        op === 'addition' ||
        op === 'soustraction' ||
        op === 'multiplication' ||
        op === 'division'
      ) {
        const game = segments[3]?.toLowerCase();
        if (
          game === 'posee-progression' ||
          game === 'astro' ||
          game === 'posee-libre' ||
          game === 'memory'
        ) {
          return { page: 'math-operation', operation: op, game };
        }
        return { page: 'math-operation', operation: op };
      }
    }
    if (cat === 'francais' && segments[2]?.toLowerCase() === 'conjugaison') {
      const mod = segments[3]?.toLowerCase();
      if (mod && VALID_CONJUGAISON_IDS.has(mod)) {
        return {
          page: 'francais-conjugaison',
          moduleId: mod as ConjugaisonModuleId,
        };
      }
      return { page: 'francais-conjugaison' };
    }
    if (cat === 'algo' && segments[2]) {
      const ex = segments[2].toLowerCase();
      if (VALID_ALGO_IDS.has(ex)) {
        return {
          page: 'algo-exercise',
          exercise: ex as AlgoExerciseId,
        };
      }
    }
    if (cat === 'clavier' && segments[2]?.toLowerCase() === 'pendu') {
      return { page: 'clavier-pendu' };
    }
    if (
      cat === 'math' ||
      cat === 'francais' ||
      cat === 'algo' ||
      cat === 'clavier' ||
      cat === 'souris'
    ) {
      return { page: 'quand-jai-fini', categorie: cat };
    }
    return { page: 'quand-jai-fini' };
  }

  if (head === 'defis') {
    if (segments[1]) {
      const parsed = Number.parseInt(segments[1].replace(/^defi-/i, ''), 10);
      if (Number.isInteger(parsed) && parsed >= 1 && parsed <= 16) {
        return { page: 'defis', defiId: parsed };
      }
    }
    return { page: 'defis' };
  }

  return { page: 'accueil' };
}

export function filterQuickActivities(
  activities: ActiviteLibre[],
  categorie: 'toutes' | CategorieQuandJaiFini,
  cycle: 'tous' | CycleScolaire
): ActiviteLibre[] {
  return activities.filter((item) => {
    const matchesCat = categorie === 'toutes' || item.categorie === categorie;
    const matchesCycle = cycle === 'tous' || item.cycle === 'tous' || item.cycle === cycle;
    return matchesCat && matchesCycle;
  });
}
