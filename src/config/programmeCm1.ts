/**
 * ============================================================================
 * PROGRAMME DE L'ANNÉE CM1 — 36 COURS (GROUPE 1 & GROUPE 2)
 * ============================================================================
 *
 * Guide rapide pour l'enseignant :
 * - Tous les liens du programme annuel CM1 sont configurés ci-dessous
 *   (toutes les présentations Google Slides s'ouvrent en mode /present).
 * - L'avancement (Groupe 1 et Groupe 2) est sauvegardé séparément pour
 *   chaque classe de CM1 (CM1 1, CM1 2, CM1 3).
 */

import type { CouleurNiveau } from './emploiDuTemps';

export type GroupeCm1 = 'g1' | 'g2';

export type IconeCoursCm1 =
  | 'keyboard'
  | 'cpu'
  | 'compass'
  | 'shapes'
  | 'repeat'
  | 'variable'
  | 'gamepad'
  | 'calculator'
  | 'list'
  | 'blocks'
  | 'file-text'
  | 'image'
  | 'heart'
  | 'table'
  | 'chart'
  | 'presentation'
  | 'award'
  | 'sparkles';

export interface RessourceCm1 {
  label: string;
  lien: string;
}

export interface CoursCm1 {
  id: string;
  numero: number;
  titre: string;
  description: string;
  etapeId: string;
  icone: IconeCoursCm1;
  ressources: RessourceCm1[];
  interne?: string;
}

export interface EtapeProgrammeCm1 {
  id: string;
  titre: string;
  sousTitre: string;
  couleur: CouleurNiveau;
}

export interface SuiviCoursCm1 {
  g1: boolean;
  g2: boolean;
}

export type EtatSuiviCm1 = Record<string, SuiviCoursCm1>;

export const ETAPES_PROGRAMME_CM1: EtapeProgrammeCm1[] = [
  {
    id: 'cm1-etape-1',
    titre: 'Clavier & Pensée informatique',
    sousTitre: 'Cours N° 1 à 3 · Vitesse au clavier, initiation à la logique et premier parcours',
    couleur: 'cyan',
  },
  {
    id: 'cm1-etape-2',
    titre: 'Programmation & Scratch',
    sousTitre: 'Cours N° 4 à 14 · Coordonnées, boucles, variables, listes, blocs et jeux Scratch',
    couleur: 'magenta',
  },
  {
    id: 'cm1-etape-3',
    titre: 'Traitement de texte & Charte contre le harcèlement',
    sousTitre: 'Cours N° 15 à 21 · Mise en forme, alignement, images et création de la charte',
    couleur: 'violet',
  },
  {
    id: 'cm1-etape-4',
    titre: 'Tableur Google Sheets',
    sousTitre: 'Cours N° 22 à 27 · Découverte, couleurs, calculs, graphiques et exercices pratiques',
    couleur: 'green',
  },
  {
    id: 'cm1-etape-5',
    titre: 'Google Slides & Exposé sur le harcèlement scolaire',
    sousTitre: 'Cours N° 28 à 36 · Création du diaporama, présentation orale et séance libre Infotram',
    couleur: 'orange',
  },
];

export const PROGRAMME_ANNUEL_CM1: CoursCm1[] = [
  // =========================================================================
  // ÉTAPE 1 : CLAVIER & PENSÉE INFORMATIQUE (Cours 1 à 3)
  // =========================================================================
  {
    id: 'cm1-c01',
    numero: 1,
    titre: 'Alphabet chrono 1er et Tape les balles',
    description:
      'S’échauffer au clavier pour améliorer sa rapidité et sa précision de frappe.',
    etapeId: 'cm1-etape-1',
    icone: 'keyboard',
    ressources: [
      {
        label: 'Alphabet chrono 1er',
        lien: 'https://sites.google.com/view/infotram/quand-jai-fini/clavier/alphabet-chrono-1er?authuser=0',
      },
      {
        label: 'Tape les balles',
        lien: 'https://sites.google.com/view/infotram/quand-jai-fini/clavier/tape-les-balles?authuser=0',
      },
    ],
  },
  {
    id: 'cm1-c02',
    numero: 2,
    titre: 'Initiation à la pensée informatique',
    description:
      'Découvrir comment décomposer un problème et donner des instructions précises à un ordinateur.',
    etapeId: 'cm1-etape-1',
    icone: 'cpu',
    ressources: [
      {
        label: 'Ouvrir l’activité',
        lien: 'https://view.genially.com/6846d54fdb8895f55fb04ebc',
      },
    ],
  },
  {
    id: 'cm1-c03',
    numero: 3,
    titre: 'Parcours 1',
    description:
      'Première série de défis interactifs pour prendre en main la logique de programmation.',
    etapeId: 'cm1-etape-1',
    icone: 'compass',
    ressources: [
      {
        label: 'Ouvrir Parcours 1',
        lien: 'https://view.genially.com/5f5510484c42ef0d845d42d1',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 2 : PROGRAMMATION & SCRATCH (Cours 4 à 14)
  // =========================================================================
  {
    id: 'cm1-c04',
    numero: 4,
    titre: 'Carré et rectangle',
    description:
      'Programmer le tracé de carrés et de rectangles en utilisant longueurs et angles droits.',
    etapeId: 'cm1-etape-2',
    icone: 'shapes',
    ressources: [
      {
        label: 'Carré et rectangle',
        lien: 'https://view.genially.com/5fe84c134a35bd0d034e7db1',
      },
    ],
  },
  {
    id: 'cm1-c05',
    numero: 5,
    titre: 'Repères et coordonnées',
    description:
      'Se repérer sur la scène Scratch grâce aux axes X et Y pour positionner précisément un lutin.',
    etapeId: 'cm1-etape-2',
    icone: 'compass',
    ressources: [
      {
        label: 'Repères et coordonnées',
        lien: 'https://view.genially.com/60361a9ef3ecc10db20e7b9f',
      },
    ],
  },
  {
    id: 'cm1-c06',
    numero: 6,
    titre: 'Les boucles',
    description:
      'Simplifier ses scripts grâce aux blocs de répétition pour éviter d’écrire plusieurs fois les mêmes ordres.',
    etapeId: 'cm1-etape-2',
    icone: 'repeat',
    ressources: [
      {
        label: 'Les boucles',
        lien: 'https://view.genially.com/603fb5cca7c8140d975b5378',
      },
    ],
  },
  {
    id: 'cm1-c07',
    numero: 7,
    titre: 'Les variables',
    description:
      'Créer et modifier une variable pour mémoriser un score, un compteur ou une valeur qui évolue.',
    etapeId: 'cm1-etape-2',
    icone: 'variable',
    ressources: [
      {
        label: 'Les variables',
        lien: 'https://view.genially.com/60915161fa2b010dc36717f2',
      },
    ],
  },
  {
    id: 'cm1-c08',
    numero: 8,
    titre: 'Pac-Man',
    description:
      'Relever le défi Pac-Man sur Scratch : labyrinthe, déplacements au clavier et collisions.',
    etapeId: 'cm1-etape-2',
    icone: 'gamepad',
    ressources: [
      {
        label: 'Ouvrir Pac-Man',
        lien: 'https://view.genially.com/608d05b99356fa0d08857e49',
      },
    ],
  },
  {
    id: 'cm1-c09',
    numero: 9,
    titre: 'Programmes de calcul',
    description:
      'Traduire un programme de calcul mathématique en blocs d’opérateurs et de variables.',
    etapeId: 'cm1-etape-2',
    icone: 'calculator',
    ressources: [
      {
        label: 'Programmes de calcul',
        lien: 'https://view.genially.com/60f151201b5fd80dd6b7e199',
      },
    ],
  },
  {
    id: 'cm1-c10',
    numero: 10,
    titre: 'Constructions géométriques',
    description:
      'Combiner boucles et rotations pour tracer des figures géométriques complexes avec précision.',
    etapeId: 'cm1-etape-2',
    icone: 'shapes',
    ressources: [
      {
        label: 'Constructions géométriques',
        lien: 'https://view.genially.com/63eba0d926f8c1001a701b9e',
      },
    ],
  },
  {
    id: 'cm1-c11',
    numero: 11,
    titre: 'Boucles et variables',
    description:
      'Associer boucles et variables pour faire évoluer automatiquement la taille ou les répétitions.',
    etapeId: 'cm1-etape-2',
    icone: 'repeat',
    ressources: [
      {
        label: 'Boucles et variables',
        lien: 'https://view.genially.com/63f885e2ad18f20012773b86',
      },
    ],
  },
  {
    id: 'cm1-c12',
    numero: 12,
    titre: 'Les listes',
    description:
      'Découvrir comment stocker, lire et parcourir plusieurs éléments dans une liste Scratch.',
    etapeId: 'cm1-etape-2',
    icone: 'list',
    ressources: [
      {
        label: 'Les listes',
        lien: 'https://view.genially.com/63ef775f1ce6e30018eb4436',
      },
    ],
  },
  {
    id: 'cm1-c13',
    numero: 13,
    titre: 'Les blocs',
    description:
      'Créer ses propres blocs personnalisés pour organiser et réutiliser son code plus facilement.',
    etapeId: 'cm1-etape-2',
    icone: 'blocks',
    ressources: [
      {
        label: 'Les blocs',
        lien: 'https://view.genially.com/6027d6b691cb540d5f56975d',
      },
    ],
  },
  {
    id: 'cm1-c14',
    numero: 14,
    titre: 'Les jeux Scratch',
    description:
      'Mettre en pratique toutes les notions apprises en créant et testant des mini-jeux sur Scratch.',
    etapeId: 'cm1-etape-2',
    icone: 'gamepad',
    ressources: [
      {
        label: 'Les jeux Scratch',
        lien: 'https://view.genially.com/60b88716f031cc0db1efb5a9',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 3 : TRAITEMENT DE TEXTE & CHARTE CONTRE LE HARCÈLEMENT (Cours 15 à 21)
  // =========================================================================
  {
    id: 'cm1-c15',
    numero: 15,
    titre: 'Le traitement de texte',
    description:
      'Maîtriser les règles essentielles de saisie, ponctuation, espaces et sauvegarde d’un texte.',
    etapeId: 'cm1-etape-3',
    icone: 'file-text',
    ressources: [
      {
        label: 'Présentation · Traitement de texte',
        lien: 'https://docs.google.com/presentation/d/1Hpfi5TDWRJRRNt9cL5TnorfC-QVTveCiWESeGdOhZk8/present',
      },
    ],
  },
  {
    id: 'cm1-c16',
    numero: 16,
    titre: 'Mettre en forme',
    description:
      'Choisir une police lisible, régler la taille, les couleurs, le gras et le soulignement.',
    etapeId: 'cm1-etape-3',
    icone: 'file-text',
    ressources: [
      {
        label: 'Présentation · Mettre en forme',
        lien: 'https://docs.google.com/presentation/d/16F3yh9eCFloMeKBDucXh4oepfnhRA4Hh3qmBLIXFOsU/present',
      },
    ],
  },
  {
    id: 'cm1-c17',
    numero: 17,
    titre: 'Structurer et aligner',
    description:
      'Organiser son document avec des titres, des listes à puces et les différents alignements.',
    etapeId: 'cm1-etape-3',
    icone: 'file-text',
    ressources: [
      {
        label: 'Présentation · Structurer et aligner',
        lien: 'https://docs.google.com/presentation/d/1fIxUJsUG7YD35vj-xfLeof7QV2iWphyxqAHKAODYEHA/present',
      },
    ],
  },
  {
    id: 'cm1-c18',
    numero: 18,
    titre: 'Illustrer avec une image',
    description:
      'Insérer, redimensionner et habiller une image proprement au milieu d’un document texte.',
    etapeId: 'cm1-etape-3',
    icone: 'image',
    ressources: [
      {
        label: 'Présentation · Illustrer avec une image',
        lien: 'https://docs.google.com/presentation/d/15d9a48-fs2ly8UEaekYEhpJQXmfuKYNljZbnO84_mTA/present',
      },
    ],
  },
  {
    id: 'cm1-c19',
    numero: 19,
    titre: 'La charte contre le harcèlement — Séance 1',
    description:
      'Réfléchir aux règles de respect à l’école et commencer la rédaction de la charte.',
    etapeId: 'cm1-etape-3',
    icone: 'heart',
    ressources: [
      {
        label: 'Présentation · La charte',
        lien: 'https://docs.google.com/presentation/d/1zwRaNFodhH2hc2qC0YnhUSPWKyqoON_PURBxg1x96lY/present',
      },
    ],
  },
  {
    id: 'cm1-c20',
    numero: 20,
    titre: 'La charte contre le harcèlement — Séance 2',
    description:
      'Mettre en forme les engagements de la charte avec des titres clairs et des puces.',
    etapeId: 'cm1-etape-3',
    icone: 'heart',
    ressources: [
      {
        label: 'Présentation · La charte',
        lien: 'https://docs.google.com/presentation/d/1zwRaNFodhH2hc2qC0YnhUSPWKyqoON_PURBxg1x96lY/present',
      },
    ],
  },
  {
    id: 'cm1-c21',
    numero: 21,
    titre: 'La charte contre le harcèlement — Séance 3',
    description:
      'Illustrer, relire et finaliser la mise en page de sa charte contre le harcèlement.',
    etapeId: 'cm1-etape-3',
    icone: 'heart',
    ressources: [
      {
        label: 'Présentation · La charte',
        lien: 'https://docs.google.com/presentation/d/1zwRaNFodhH2hc2qC0YnhUSPWKyqoON_PURBxg1x96lY/present',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 4 : TABLEUR GOOGLE SHEETS (Cours 22 à 27)
  // =========================================================================
  {
    id: 'cm1-c22',
    numero: 22,
    titre: 'Google Sheets : présentation',
    description:
      'Découvrir le tableur : lignes, colonnes, adresses de cellules et saisie de données.',
    etapeId: 'cm1-etape-4',
    icone: 'table',
    ressources: [
      {
        label: 'Présentation · Google Sheets',
        lien: 'https://docs.google.com/presentation/d/1j85Y9mHUwbGngR_bqs06CsTQchDFCwNKLebbZMmEmb8/present',
      },
    ],
  },
  {
    id: 'cm1-c23',
    numero: 23,
    titre: 'Google Sheets : mise en forme et couleurs',
    description:
      'Rendre un tableau lisible grâce aux bordures, couleurs de remplissage et largeurs de colonnes.',
    etapeId: 'cm1-etape-4',
    icone: 'table',
    ressources: [
      {
        label: 'Présentation · Mise en forme',
        lien: 'https://docs.google.com/presentation/d/1ZKbD2-NOT6lf4M025MenKSVWo4KQeCMaZ6WtjsGbp9k/present',
      },
    ],
  },
  {
    id: 'cm1-c24',
    numero: 24,
    titre: 'Google Sheets : les calculs',
    description:
      'Écrire ses premières formules de calcul (=SOMME, additions, multiplications) dans des cellules.',
    etapeId: 'cm1-etape-4',
    icone: 'calculator',
    ressources: [
      {
        label: 'Présentation · Les calculs',
        lien: 'https://docs.google.com/presentation/d/1PvbboZutqqSpSUcysynjJdTCaS9qNNpD6Q0oSc-eqhc/present',
      },
    ],
  },
  {
    id: 'cm1-c25',
    numero: 25,
    titre: 'Google Sheets : les graphiques',
    description:
      'Transformer les données d’un tableau en graphique (bâtons, secteurs) pour mieux les lire.',
    etapeId: 'cm1-etape-4',
    icone: 'chart',
    ressources: [
      {
        label: 'Présentation · Les graphiques',
        lien: 'https://docs.google.com/presentation/d/1juEXUczczf-kP615auNgIwyTZtOZ9QuHJHXPsNGOVlM/present',
      },
    ],
  },
  {
    id: 'cm1-c26',
    numero: 26,
    titre: 'Google Sheets : exercice — Séance 1',
    description:
      'Première séance d’application pour créer un tableau complet avec calculs et mise en forme.',
    etapeId: 'cm1-etape-4',
    icone: 'table',
    ressources: [
      {
        label: 'Présentation · Exercice Sheets',
        lien: 'https://docs.google.com/presentation/d/1vNqPiQoRUD8ekREae-vypTaIB4We4PkB/present',
      },
    ],
  },
  {
    id: 'cm1-c27',
    numero: 27,
    titre: 'Google Sheets : exercice — Séance 2',
    description:
      'Terminer l’exercice tableur, vérifier ses formules et générer le graphique associé.',
    etapeId: 'cm1-etape-4',
    icone: 'chart',
    ressources: [
      {
        label: 'Présentation · Exercice Sheets',
        lien: 'https://docs.google.com/presentation/d/1vNqPiQoRUD8ekREae-vypTaIB4We4PkB/present',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 5 : GOOGLE SLIDES & EXPOSÉ HARCÈLEMENT SCOLAIRE (Cours 28 à 36)
  // =========================================================================
  {
    id: 'cm1-c28',
    numero: 28,
    titre: 'Google Slides',
    description:
      'Réviser l’utilisation de Google Slides : thèmes, diapositives, textes et insertion d’images.',
    etapeId: 'cm1-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'cm1-c29',
    numero: 29,
    titre: 'Les formes de harcèlement scolaire et choix du sujet',
    description:
      'Découvrir les différentes formes de harcèlement scolaire et choisir le sujet de son exposé.',
    etapeId: 'cm1-etape-5',
    icone: 'heart',
    ressources: [],
  },
  {
    id: 'cm1-c30',
    numero: 30,
    titre: 'Exposé sur le harcèlement scolaire (Google Slides) — Séance 1',
    description:
      'Créer la diapositive de titre et organiser le plan de l’exposé sur le sujet choisi.',
    etapeId: 'cm1-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'cm1-c31',
    numero: 31,
    titre: 'Exposé sur le harcèlement scolaire (Google Slides) — Séance 2',
    description:
      'Expliquer le problème avec des phrases claires et structurer les premières diapositives.',
    etapeId: 'cm1-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'cm1-c32',
    numero: 32,
    titre: 'Exposé sur le harcèlement scolaire (Google Slides) — Séance 3',
    description:
      'Présenter les solutions, les personnes ressources (numéro 3018, adultes) et ajouter des visuels.',
    etapeId: 'cm1-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'cm1-c33',
    numero: 33,
    titre: 'Exposé sur le harcèlement scolaire (Google Slides) — Séance 4',
    description:
      'Soigner la lisibilité, les contrastes, l’alignement et harmoniser l’ensemble du diaporama.',
    etapeId: 'cm1-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'cm1-c34',
    numero: 34,
    titre: 'Exposé sur le harcèlement scolaire (Google Slides) — Séance 5',
    description:
      'Relire l’orthographe de chaque diapositive et préparer sa prise de parole devant la classe.',
    etapeId: 'cm1-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'cm1-c35',
    numero: 35,
    titre: 'Présentation des exposés',
    description:
      'Présenter son exposé sur le harcèlement scolaire devant la classe en mode présentation.',
    etapeId: 'cm1-etape-5',
    icone: 'award',
    ressources: [],
  },
  {
    id: 'cm1-c36',
    numero: 36,
    titre: 'Libre sur Infotram',
    description:
      'Séance libre de fin d’année sur les activités interactives et défis d’Infotram.',
    etapeId: 'cm1-etape-5',
    icone: 'sparkles',
    ressources: [],
    interne: '#/quand-jai-fini',
  },
];

export function getCm1StorageKey(classId: string): string {
  return `infotram-cm1-suivi-${classId}`;
}

export function loadCm1Progress(classId: string): EtatSuiviCm1 {
  try {
    const raw = localStorage.getItem(getCm1StorageKey(classId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const cleaned: EtatSuiviCm1 = {};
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

export function saveCm1Progress(classId: string, progress: EtatSuiviCm1): void {
  try {
    localStorage.setItem(getCm1StorageKey(classId), JSON.stringify(progress));
  } catch {
    // Ignore storage failures in private browsing mode
  }
}

export function toggleCm1CourseGroup(
  progress: EtatSuiviCm1,
  courseId: string,
  group: GroupeCm1
): EtatSuiviCm1 {
  const current = progress[courseId] ?? { g1: false, g2: false };
  return {
    ...progress,
    [courseId]: {
      ...current,
      [group]: !current[group],
    },
  };
}

export function countCm1GroupDone(
  progress: EtatSuiviCm1,
  group: GroupeCm1,
  courses: CoursCm1[] = PROGRAMME_ANNUEL_CM1
): number {
  return courses.filter((course) => Boolean(progress[course.id]?.[group])).length;
}

export function getNextCm1CourseForGroup(
  progress: EtatSuiviCm1,
  group: GroupeCm1,
  courses: CoursCm1[] = PROGRAMME_ANNUEL_CM1
): CoursCm1 | undefined {
  return courses.find((course) => !progress[course.id]?.[group]);
}
