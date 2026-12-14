/**
 * ============================================================================
 * PROGRAMME DE L'ANNÉE CM2 — 27 COURS (GROUPE 1 & GROUPE 2)
 * ============================================================================
 *
 * Guide rapide pour l'enseignant :
 * - Tous les liens du programme annuel CM2 sont configurés ci-dessous
 *   (toutes les présentations Google Slides s'ouvrent en mode /present).
 * - La numérotation officielle de la progression CM2 (Cours N° 1 à 11,
 *   puis Cours N° 21 à 36) est conservée à l'identique.
 * - L'avancement (Groupe 1 et Groupe 2) est sauvegardé séparément pour
 *   chaque classe de CM2 (CM2 1, CM2 2, CM2 3).
 */

import type { CouleurNiveau } from './emploiDuTemps';

export type GroupeCm2 = 'g1' | 'g2';

export type IconeCoursCm2 =
  | 'keyboard'
  | 'copyright'
  | 'shield'
  | 'globe'
  | 'users'
  | 'database'
  | 'sliders'
  | 'bot'
  | 'file-text'
  | 'heart'
  | 'alert'
  | 'search'
  | 'folder'
  | 'message'
  | 'lock'
  | 'cpu'
  | 'gamepad'
  | 'sparkles'
  | 'presentation'
  | 'book';

export interface RessourceCm2 {
  label: string;
  lien: string;
  estQuiz?: boolean;
}

export interface CoursCm2 {
  id: string;
  numero: number;
  titre: string;
  description: string;
  etapeId: string;
  icone: IconeCoursCm2;
  ressources: RessourceCm2[];
}

export interface EtapeProgrammeCm2 {
  id: string;
  titre: string;
  sousTitre: string;
  couleur: CouleurNiveau;
}

export interface SuiviCoursCm2 {
  g1: boolean;
  g2: boolean;
}

export type EtatSuiviCm2 = Record<string, SuiviCoursCm2>;

export const ETAPES_PROGRAMME_CM2: EtapeProgrammeCm2[] = [
  {
    id: 'cm2-etape-1',
    titre: 'Clavier, Citoyenneté & Données',
    sousTitre: 'Cours N° 1 à 7 · Vitesse au clavier, droit d’auteur, sécurité, collaboration et données',
    couleur: 'cyan',
  },
  {
    id: 'cm2-etape-2',
    titre: 'Traitement de texte, Vigilance & Escape Game',
    sousTitre: 'Cours N° 8 à 11 et N° 21 · Le renard, traitement de texte, cyber-harcèlement, arnaques et robots',
    couleur: 'magenta',
  },
  {
    id: 'cm2-etape-3',
    titre: 'Parcours Pix Junior',
    sousTitre: 'Cours N° 22 à 27 · Compétences 1.1 à 4.3 : information, rangement, communication, texte et protection',
    couleur: 'violet',
  },
  {
    id: 'cm2-etape-4',
    titre: 'Algorithmes & Programmation',
    sousTitre: 'Cours N° 28 à 31 · Compute It, Little Dot Adventure, Silent Teacher et La Grande Ourse',
    couleur: 'green',
  },
  {
    id: 'cm2-etape-5',
    titre: 'Google Slides & Exposé « Un livre qui m’a marqué »',
    sousTitre: 'Cours N° 32 à 36 · Prise en main de Google Slides et réalisation de l’exposé sur un livre',
    couleur: 'orange',
  },
];

export const PROGRAMME_ANNUEL_CM2: CoursCm2[] = [
  // =========================================================================
  // ÉTAPE 1 : CLAVIER, CITOYENNETÉ & DONNÉES (Cours 1 à 7)
  // =========================================================================
  {
    id: 'cm2-c01',
    numero: 1,
    titre: 'Alphabet chrono 1er et Tape les balles',
    description:
      'S’échauffer au clavier pour gagner en vitesse, en précision et en aisance dès la rentrée.',
    etapeId: 'cm2-etape-1',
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
    id: 'cm2-c02',
    numero: 2,
    titre: 'Le droit d’auteur',
    description:
      'Comprendre ce qu’est le droit d’auteur, respecter les créations et savoir citer ses sources.',
    etapeId: 'cm2-etape-1',
    icone: 'copyright',
    ressources: [
      {
        label: 'Présentation · Droit d’auteur',
        lien: 'https://docs.google.com/presentation/d/1Fwvkyjlfajpm0WnGrBCkQQAqOyfwouVl7mRSgW0_nhk/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/d/10YBfaOLCFwGVco40XZzo5BdACg_jveDM/p/1X1Mr42uwYecxknV6yb4PB4N33VewT-AH/edit',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c03',
    numero: 3,
    titre: 'La sécurité sur Internet',
    description:
      'Adopter les bons réflexes pour naviguer en sécurité : mots de passe, sites fiables et prudence.',
    etapeId: 'cm2-etape-1',
    icone: 'shield',
    ressources: [
      {
        label: 'Présentation · Sécurité',
        lien: 'https://docs.google.com/presentation/d/1CDOyg_HSntYecJs2IPBUlvkMXFB9AthbdtRJQK7a638/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/view/l-annee/cm2/02-cm2-s%C3%A9curit%C3%A9-sur-internet',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c04',
    numero: 4,
    titre: 'S’insérer dans le monde numérique',
    description:
      'Identifier son identité numérique, ses traces en ligne et les règles d’un comportement responsable.',
    etapeId: 'cm2-etape-1',
    icone: 'globe',
    ressources: [
      {
        label: 'Présentation · Monde numérique',
        lien: 'https://docs.google.com/presentation/d/1mX_xUGK2GxyRdcHXO4QavXBgSpISDr-dBTgsUd2cPus/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/view/l-annee/cm2/03-cm2-sins%C3%A9rer-dans-le-monde-num%C3%A9rique',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c05',
    numero: 5,
    titre: 'Collaboration numérique avec les outils Google',
    description:
      'Apprendre à partager un document, travailler à plusieurs et commenter de façon constructive.',
    etapeId: 'cm2-etape-1',
    icone: 'users',
    ressources: [
      {
        label: 'Présentation · Collaboration Google',
        lien: 'https://docs.google.com/presentation/d/1A2dY9cdoGHhscnwkYOz0x90T0QLi1KTvxEbbDPvwDOI/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/d/10YBfaOLCFwGVco40XZzo5BdACg_jveDM/p/15baZW3aLOLZfCBeMa1jkBs4O4vYs2kx4/edit',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c06',
    numero: 6,
    titre: 'Gérer des données',
    description:
      'Organiser, nommer et ranger efficacement ses fichiers et dossiers dans son espace numérique.',
    etapeId: 'cm2-etape-1',
    icone: 'database',
    ressources: [
      {
        label: 'Présentation · Gérer des données',
        lien: 'https://docs.google.com/presentation/d/1Z-fUflgd0xjnBBleMHdseKrHN_YBR-Fp9urzUnNvKzg/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/view/l-annee/cm2/05-cm2-g%C3%A9rer-des-donn%C3%A9es',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c07',
    numero: 7,
    titre: 'Traiter des données',
    description:
      'Trier, filtrer et exploiter des informations dans un tableau pour répondre à une question précise.',
    etapeId: 'cm2-etape-1',
    icone: 'sliders',
    ressources: [
      {
        label: 'Présentation · Traiter des données',
        lien: 'https://docs.google.com/presentation/d/1o4Y13dSknEZfqlzJ8WQKO83lBiC9GSEHgtJn5V1e6E4/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/view/l-annee/cm2/06-cm2-traiter-des-donn%C3%A9es',
        estQuiz: true,
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 2 : TRAITEMENT DE TEXTE, VIGILANCE & ESCAPE GAME (Cours 8 à 11 & 21)
  // =========================================================================
  {
    id: 'cm2-c08',
    numero: 8,
    titre: 'Cours le renard',
    description:
      'Activité interactive guidée pour s’entraîner et valider ses acquis informatiques.',
    etapeId: 'cm2-etape-2',
    icone: 'sparkles',
    ressources: [
      {
        label: 'Ouvrir Cours le renard',
        lien: 'https://ai.studio/apps/0f3c52e0-1136-48b0-b7ae-4ca7143383b5?fullscreenApplet=true',
      },
    ],
  },
  {
    id: 'cm2-c09',
    numero: 9,
    titre: 'Le traitement de texte',
    description:
      'Maîtriser la mise en forme, les règles de typographie et la structuration d’un document texte.',
    etapeId: 'cm2-etape-2',
    icone: 'file-text',
    ressources: [
      {
        label: 'Présentation · Traitement de texte',
        lien: 'https://docs.google.com/presentation/d/1RbLI_Gwsonpe-t3syUMWODCcpMtx41FP/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/d/10YBfaOLCFwGVco40XZzo5BdACg_jveDM/p/1FNOVJFe8sqA93fq-pPCY2B38lxs8KVlS/edit',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c10',
    numero: 10,
    titre: 'Le cyber-harcèlement',
    description:
      'Reconnaître une situation de cyber-harcèlement, protéger les victimes et savoir à qui en parler.',
    etapeId: 'cm2-etape-2',
    icone: 'heart',
    ressources: [
      {
        label: 'Présentation · Cyber-harcèlement',
        lien: 'https://docs.google.com/presentation/d/1tlI95ObahTUXBK7GJaXwdT5172XyM6J4Sqyi-ydIEqA/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/view/l-annee/cm2/08-cm2-cyberharc%C3%A8lement',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c11',
    numero: 11,
    titre: 'Les arnaques',
    description:
      'Repérer les pièges en ligne (hameçonnage, faux cadeaux, liens suspects) et réagir avec prudence.',
    etapeId: 'cm2-etape-2',
    icone: 'alert',
    ressources: [
      {
        label: 'Présentation · Les arnaques',
        lien: 'https://docs.google.com/presentation/d/12K342sIpLen8TZfalKiw7hvpQQtfyYQz2v6VIUEIz-A/present',
      },
      {
        label: 'Le quiz',
        lien: 'https://sites.google.com/d/10YBfaOLCFwGVco40XZzo5BdACg_jveDM/p/1658v1fel0EdVlCITQ9pVLC0u18rtMPsb/edit',
        estQuiz: true,
      },
    ],
  },
  {
    id: 'cm2-c21',
    numero: 21,
    titre: 'Escape game : les robots',
    description:
      'Résoudre les énigmes de l’escape game Eddy sur les robots et la logique numérique.',
    etapeId: 'cm2-etape-2',
    icone: 'bot',
    ressources: [
      {
        label: 'Ouvrir l’escape game',
        lien: 'https://eddy.espace-des-inventions.ch/',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 3 : PARCOURS PIX JUNIOR (Cours 22 à 27)
  // =========================================================================
  {
    id: 'cm2-c22',
    numero: 22,
    titre: 'PIX jr 1.1 · Vérifier les informations en ligne',
    description:
      'Développer son esprit critique pour vérifier la fiabilité d’une source ou d’une information sur le web.',
    etapeId: 'cm2-etape-3',
    icone: 'search',
    ressources: [
      {
        label: 'Présentation · PIX jr 1.1',
        lien: 'https://docs.google.com/presentation/d/1KAigUTWqpmxypFFAycd_6QqJT_hYcZIuyb7CEJSBxCE/present',
      },
    ],
  },
  {
    id: 'cm2-c23',
    numero: 23,
    titre: 'PIX jr 1.2 · Le rangement numérique',
    description:
      'Classer ses documents par dossiers, reconnaître les extensions de fichiers et retrouver ses travaux.',
    etapeId: 'cm2-etape-3',
    icone: 'folder',
    ressources: [
      {
        label: 'Présentation · PIX jr 1.2',
        lien: 'https://docs.google.com/presentation/d/14zcefQwzklWGh_tjGkgu4T7GHEnI8l8S3Fd5OMfrxug/present',
      },
    ],
  },
  {
    id: 'cm2-c24',
    numero: 24,
    titre: 'PIX jr 2.1 · Communiquer en ligne avec respect',
    description:
      'Choisir le bon ton et les bons outils pour échanger poliment et sereinement sur Internet.',
    etapeId: 'cm2-etape-3',
    icone: 'message',
    ressources: [
      {
        label: 'Présentation · PIX jr 2.1',
        lien: 'https://docs.google.com/presentation/d/1DFqUqJIDWJZXifxl6uFvCK-5QYrNRlFbMIIApKi7sjM/present',
      },
    ],
  },
  {
    id: 'cm2-c25',
    numero: 25,
    titre: 'PIX jr 3.1 · Le traitement de texte',
    description:
      'Consolider ses compétences de rédaction, de mise en page et de correction sur traitement de texte.',
    etapeId: 'cm2-etape-3',
    icone: 'file-text',
    ressources: [
      {
        label: 'Présentation · PIX jr 3.1',
        lien: 'https://docs.google.com/presentation/d/10WPOSMD5TPCdUIDatPL7ACNsvMOhWbAnzUQaK3JYicw/present',
      },
    ],
  },
  {
    id: 'cm2-c26',
    numero: 26,
    titre: 'PIX jr 4.2 · Protéger mes données personnelles',
    description:
      'Comprendre quelles informations personnelles ne pas partager et comment préserver sa vie privée.',
    etapeId: 'cm2-etape-3',
    icone: 'lock',
    ressources: [
      {
        label: 'Présentation · PIX jr 4.2',
        lien: 'https://docs.google.com/presentation/d/1O98v6Sgoxdsf_IJX18zRzJy-XHp5ZioC7TDUd6kjlII/present',
      },
    ],
  },
  {
    id: 'cm2-c27',
    numero: 27,
    titre: 'PIX jr 4.3 · Cyber-harcèlement',
    description:
      'Identifier les comportements à risque, adopter les bons réflexes et connaître les aides disponibles.',
    etapeId: 'cm2-etape-3',
    icone: 'heart',
    ressources: [
      {
        label: 'Présentation · PIX jr 4.3',
        lien: 'https://docs.google.com/presentation/d/1YqyeYblaFL_DVIFxdso_WV_WUUj6TVzLxaZ7YMoA51I/present',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 4 : ALGORITHMES & PROGRAMMATION (Cours 28 à 31)
  // =========================================================================
  {
    id: 'cm2-c28',
    numero: 28,
    titre: 'Compute It',
    description:
      'Lire et exécuter mentalement un programme (boucles et conditions) en guidant le point avec les flèches.',
    etapeId: 'cm2-etape-4',
    icone: 'cpu',
    ressources: [
      {
        label: 'Ouvrir Compute It',
        lien: 'https://compute-it.toxicode.fr/',
      },
    ],
  },
  {
    id: 'cm2-c29',
    numero: 29,
    titre: 'Little Dot Adventure',
    description:
      'Résoudre une aventure algorithmique progressive pour maîtriser instructions et déplacements.',
    etapeId: 'cm2-etape-4',
    icone: 'gamepad',
    ressources: [
      {
        label: 'Ouvrir Little Dot Adventure',
        lien: 'https://little-dot.toxicode.fr/',
      },
    ],
  },
  {
    id: 'cm2-c30',
    numero: 30,
    titre: 'Silent Teacher',
    description:
      'Deviner le résultat de petits programmes sans explications pour comprendre les variables et fonctions.',
    etapeId: 'cm2-etape-4',
    icone: 'cpu',
    ressources: [
      {
        label: 'Ouvrir Silent Teacher',
        lien: 'https://silentteacher.toxicode.fr/',
      },
    ],
  },
  {
    id: 'cm2-c31',
    numero: 31,
    titre: 'La Grande Ourse',
    description:
      'Relever les défis interactifs de logique et de programmation autour de la constellation de la Grande Ourse.',
    etapeId: 'cm2-etape-4',
    icone: 'sparkles',
    ressources: [
      {
        label: 'Ouvrir La Grande Ourse',
        lien: 'https://view.genially.com/6401a328e0f8970014c948dd',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 5 : GOOGLE SLIDES & EXPOSÉ « UN LIVRE QUI M'A MARQUÉ » (Cours 32 à 36)
  // =========================================================================
  {
    id: 'cm2-c32',
    numero: 32,
    titre: 'Google Slides',
    description:
      'Réviser l’interface de Google Slides : thèmes, mise en page, zones de texte et insertion d’images.',
    etapeId: 'cm2-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'cm2-c33',
    numero: 33,
    titre: 'Exposé sur Google Slides : « Un livre qui m’a marqué » — Séance 1',
    description:
      'Choisir son livre, créer la diapositive de titre (auteur, couverture) et préparer le plan de l’exposé.',
    etapeId: 'cm2-etape-5',
    icone: 'book',
    ressources: [],
  },
  {
    id: 'cm2-c34',
    numero: 34,
    titre: 'Exposé sur Google Slides : « Un livre qui m’a marqué » — Séance 2',
    description:
      'Présenter les personnages principaux et rédiger un résumé clair sans dévoiler la fin.',
    etapeId: 'cm2-etape-5',
    icone: 'book',
    ressources: [],
  },
  {
    id: 'cm2-c35',
    numero: 35,
    titre: 'Exposé sur Google Slides : « Un livre qui m’a marqué » — Séance 3',
    description:
      'Expliquer pourquoi ce livre t’a marqué, ajouter des illustrations libres de droits et soigner le style.',
    etapeId: 'cm2-etape-5',
    icone: 'book',
    ressources: [],
  },
  {
    id: 'cm2-c36',
    numero: 36,
    titre: 'Exposé sur Google Slides : « Un livre qui m’a marqué » — Séance 4',
    description:
      'Relire l’orthographe, vérifier la lisibilité des diapositives et finaliser sa présentation pour la classe.',
    etapeId: 'cm2-etape-5',
    icone: 'presentation',
    ressources: [],
  },
];

export function getCm2StorageKey(classId: string): string {
  return `infotram-cm2-suivi-${classId}`;
}

export function loadCm2Progress(classId: string): EtatSuiviCm2 {
  try {
    const raw = localStorage.getItem(getCm2StorageKey(classId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const cleaned: EtatSuiviCm2 = {};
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

export function saveCm2Progress(classId: string, progress: EtatSuiviCm2): void {
  try {
    localStorage.setItem(getCm2StorageKey(classId), JSON.stringify(progress));
  } catch {
    // Ignore storage failures in private browsing mode
  }
}

export function toggleCm2CourseGroup(
  progress: EtatSuiviCm2,
  courseId: string,
  group: GroupeCm2
): EtatSuiviCm2 {
  const current = progress[courseId] ?? { g1: false, g2: false };
  return {
    ...progress,
    [courseId]: {
      ...current,
      [group]: !current[group],
    },
  };
}

export function countCm2GroupDone(
  progress: EtatSuiviCm2,
  group: GroupeCm2,
  courses: CoursCm2[] = PROGRAMME_ANNUEL_CM2
): number {
  return courses.filter((course) => Boolean(progress[course.id]?.[group])).length;
}

export function getNextCm2CourseForGroup(
  progress: EtatSuiviCm2,
  group: GroupeCm2,
  courses: CoursCm2[] = PROGRAMME_ANNUEL_CM2
): CoursCm2 | undefined {
  return courses.find((course) => !progress[course.id]?.[group]);
}
