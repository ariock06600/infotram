/**
 * ============================================================================
 * PROGRAMME DE L'ANNÉE CE1 — 17 COURS (GROUPE 1 & GROUPE 2)
 * ============================================================================
 *
 * Guide rapide pour l'enseignant :
 * - Tu peux modifier les titres, descriptions ou ajouter un `lien` externe
 *   (ex: lien: 'https://...') ou un lien `interne` (ex: interne: '#/quand-jai-fini/algo')
 *   sur n'importe quel cours ci-dessous.
 * - L'avancement (cases cochées Groupe 1 et Groupe 2) est sauvegardé
 *   séparément pour chaque classe CE1 (CE1 1, CE1 2, CE1 3).
 */

import type { CouleurNiveau } from './emploiDuTemps';

export type GroupeCe1 = 'g1' | 'g2';

export type IconeCoursCe1 =
  | 'shield'
  | 'login'
  | 'globe'
  | 'keyboard'
  | 'compass'
  | 'typing'
  | 'dictation'
  | 'neon'
  | 'palette'
  | 'tables'
  | 'knight'
  | 'algo'
  | 'slides-intro'
  | 'slides-image'
  | 'slides-free';

export interface CoursCe1 {
  id: string;
  numero: number;
  titre: string;
  description: string;
  periodeId: string;
  icone: IconeCoursCe1;
  lien?: string;
  interne?: string;
}

export interface EtapeProgrammeCe1 {
  id: string;
  titre: string;
  sousTitre: string;
  couleur: CouleurNiveau;
}

export interface SuiviCoursCe1 {
  g1: boolean;
  g2: boolean;
}

export type EtatSuiviCe1 = Record<string, SuiviCoursCe1>;

export const ETAPES_PROGRAMME_CE1: EtapeProgrammeCe1[] = [
  {
    id: 'etape-1',
    titre: 'Premiers pas & Connexion',
    sousTitre: 'Cours N° 1 à 3 · Règles, session et découverte du portail',
    couleur: 'cyan',
  },
  {
    id: 'etape-2',
    titre: 'Clavier & Explorations',
    sousTitre: 'Cours N° 4 à 8 · Prise en main du Chromebook et frappe au clavier',
    couleur: 'magenta',
  },
  {
    id: 'etape-3',
    titre: 'Néon Académie & Jeux éducatifs',
    sousTitre: 'Cours N° 9 à 12 · Entraînement ludique, couleurs et calcul',
    couleur: 'violet',
  },
  {
    id: 'etape-4',
    titre: 'Programmation & Algorithmes',
    sousTitre: 'Cours N° 13 à 14 · Logique, déplacements et premières instructions',
    couleur: 'green',
  },
  {
    id: 'etape-5',
    titre: 'Création sur Google Slides',
    sousTitre: 'Cours N° 15 à 17 · Diapositive titre, images et projet libre',
    couleur: 'orange',
  },
];

export const PROGRAMME_ANNUEL_CE1: CoursCe1[] = [
  // Étape 1 : Premiers pas & Connexion
  {
    id: 'ce1-c01',
    numero: 1,
    titre: 'Charte informatique',
    description: 'Découvrir les règles d’utilisation et prendre soin du matériel informatique.',
    periodeId: 'etape-1',
    icone: 'shield',
    lien: 'https://docs.google.com/presentation/u/0/d/1DU5wMnMLJVVfVDng5Im8oHa2jShEsA_HHRxz2Hkm7hY/edit',
  },
  {
    id: 'ce1-c02',
    numero: 2,
    titre: 'La connexion',
    description: 'Allumer son poste, saisir ses identifiants et ouvrir sa session.',
    periodeId: 'etape-1',
    icone: 'login',
    lien: 'https://docs.google.com/presentation/d/1bs3pbR_GJcj032L7gbbAp3hkmkwrEqCNh1hL9_q-w9I/present',
  },
  {
    id: 'ce1-c03',
    numero: 3,
    titre: 'Aller sur infotram.fr et sa présentation',
    description: 'Ouvrir le navigateur, accéder au site infotram.fr et repérer son espace de classe.',
    periodeId: 'etape-1',
    icone: 'globe',
    lien: 'https://docs.google.com/presentation/d/1zbDrvX6MYMoAMHiiVf8-vtR4iPOC3DGT_VbWQ6XQD_4/edit?usp=sharing',
  },

  // Étape 2 : Clavier & Explorations
  {
    id: 'ce1-c04',
    numero: 4,
    titre: 'Le clavier sur Chromebook',
    description: 'Repérer les touches principales du clavier Chromebook (majuscules, espace, effacer, entrée).',
    periodeId: 'etape-2',
    icone: 'keyboard',
    lien: 'https://docs.google.com/presentation/d/1b_NWvZ8gWMEzzYWi6Uon7YYTm3lRGwZnyg3Q6z7nKl0/present?slide=id.p',
  },
  {
    id: 'ce1-c05',
    numero: 5,
    titre: "L'odyssée des petits explorateurs",
    description: 'Parcours ludique d’exploration pour gagner en aisance avec la souris et le clavier.',
    periodeId: 'etape-2',
    icone: 'compass',
    lien: 'https://ariock06600.github.io/lesitedesclics/',
  },
  {
    id: 'ce1-c06',
    numero: 6,
    titre: 'ClaviÉcole (2 exercices)',
    description: 'Première séance d’entraînement guidé à la frappe : 2 exercices à réussir.',
    periodeId: 'etape-2',
    icone: 'typing',
    lien: 'https://ariock06600.github.io/apprendre-le-clavier/',
  },
  {
    id: 'ce1-c07',
    numero: 7,
    titre: 'ClaviÉcole (2 exercices)',
    description: 'Deuxième séance de perfectionnement au clavier : 2 nouveaux exercices.',
    periodeId: 'etape-2',
    icone: 'typing',
    lien: 'https://ariock06600.github.io/apprendre-le-clavier/',
  },
  {
    id: 'ce1-c08',
    numero: 8,
    titre: 'Mots de la dictée',
    description: 'Écrire correctement les mots de la dictée au clavier en soignant les accents.',
    periodeId: 'etape-2',
    icone: 'dictation',
    lien: 'https://ariockchaos.github.io/clavier-CE1-2026-periode-2/',
  },

  // Étape 3 : Néon Académie & Jeux éducatifs
  {
    id: 'ce1-c09',
    numero: 9,
    titre: 'NÉON ACADÉMIE',
    description: 'Séance 1 sur Néon Académie : relever les premiers défis numériques.',
    periodeId: 'etape-3',
    icone: 'neon',
    lien: 'https://ariock066.github.io/souris-neon/#jeux',
  },
  {
    id: 'ce1-c10',
    numero: 10,
    titre: 'NÉON ACADÉMIE',
    description: 'Séance 2 sur Néon Académie : poursuivre les missions et améliorer son score.',
    periodeId: 'etape-3',
    icone: 'neon',
    lien: 'https://ariock066.github.io/souris-neon/#jeux',
  },
  {
    id: 'ce1-c11',
    numero: 11,
    titre: 'Coloriage magique',
    description: 'Associer lecture, logique et précision du clic pour révéler le coloriage magique.',
    periodeId: 'etape-3',
    icone: 'palette',
    lien: 'https://pierrot06600.github.io/coloriages-magique/',
  },
  {
    id: 'ce1-c12',
    numero: 12,
    titre: 'La course des tables',
    description: 'S’entraîner en calcul rapide pour remporter la course des tables.',
    periodeId: 'etape-3',
    icone: 'tables',
    lien: 'https://pierrot06600.github.io/coloriages-magique/',
  },

  // Étape 4 : Programmation & Algorithmes
  {
    id: 'ce1-c13',
    numero: 13,
    titre: 'Le chevalier de la programmation',
    description: 'Guider le chevalier étape par étape en construisant une suite d’ordres.',
    periodeId: 'etape-4',
    icone: 'knight',
    lien: 'https://www.logicieleducatif.fr/jeu/le-chevalier-de-la-programmation#',
  },
  {
    id: 'ce1-c14',
    numero: 14,
    titre: 'Algorithme',
    description: 'Découvrir les suites logiques, les blocs de déplacement et les premières règles.',
    periodeId: 'etape-4',
    icone: 'algo',
    lien: 'https://pierrot06600.github.io/Devenez-le-processeur/',
  },

  // Étape 5 : Création sur Google Slides
  {
    id: 'ce1-c15',
    numero: 15,
    titre: 'Google Slides : découverte et faire une diapo titre',
    description: 'Découvrir Google Slides et créer sa première diapositive avec un titre lisible.',
    periodeId: 'etape-5',
    icone: 'slides-intro',
  },
  {
    id: 'ce1-c16',
    numero: 16,
    titre: 'Google Slides : ajouter une image',
    description: 'Rechercher, insérer, déplacer et redimensionner une image sur sa diapositive.',
    periodeId: 'etape-5',
    icone: 'slides-image',
  },
  {
    id: 'ce1-c17',
    numero: 17,
    titre: 'Google Slides : libre',
    description: 'Réinvestir tout ce qui a été appris pour imaginer sa propre présentation libre.',
    periodeId: 'etape-5',
    icone: 'slides-free',
  },
];

export function getCe1StorageKey(classId: string): string {
  return `infotram-ce1-suivi-${classId}`;
}

export function loadCe1Progress(classId: string): EtatSuiviCe1 {
  try {
    const raw = localStorage.getItem(getCe1StorageKey(classId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const cleaned: EtatSuiviCe1 = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (value && typeof value === 'object') {
        const entry = value as Record<string, unknown>;
        cleaned[key] = {
          g1: Boolean(entry.g1),
          g2: Boolean(entry.g2),
        };
      }
    }
    return cleaned;
  } catch {
    return {};
  }
}

export function saveCe1Progress(classId: string, progress: EtatSuiviCe1): void {
  try {
    localStorage.setItem(getCe1StorageKey(classId), JSON.stringify(progress));
  } catch {
    // Ignore storage failures in private browsing mode
  }
}

export function toggleCe1CourseGroup(
  progress: EtatSuiviCe1,
  courseId: string,
  group: GroupeCe1
): EtatSuiviCe1 {
  const current = progress[courseId] ?? { g1: false, g2: false };
  return {
    ...progress,
    [courseId]: {
      ...current,
      [group]: !current[group],
    },
  };
}

export function countCe1GroupDone(
  progress: EtatSuiviCe1,
  group: GroupeCe1,
  courses: CoursCe1[] = PROGRAMME_ANNUEL_CE1
): number {
  return courses.filter((course) => Boolean(progress[course.id]?.[group])).length;
}

export function getNextCe1CourseForGroup(
  progress: EtatSuiviCe1,
  group: GroupeCe1,
  courses: CoursCe1[] = PROGRAMME_ANNUEL_CE1
): CoursCe1 | undefined {
  return courses.find((course) => !progress[course.id]?.[group]);
}
