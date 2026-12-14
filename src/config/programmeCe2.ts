/**
 * ============================================================================
 * PROGRAMME DE L'ANNÉE CE2 — 36 COURS (GROUPE 1 & GROUPE 2)
 * ============================================================================
 *
 * Guide rapide pour l'enseignant :
 * - Tous les liens du programme annuel CE2 sont configurés ci-dessous
 *   (les présentations Google Slides s'ouvrent directement en mode /present).
 * - L'avancement (Groupe 1 et Groupe 2) est sauvegardé séparément pour
 *   chaque classe de CE2 (CE2 1, CE2 2, CE2 3).
 */

import type { CouleurNiveau } from './emploiDuTemps';

export type GroupeCe2 = 'g1' | 'g2';

export type IconeCoursCe2 =
  | 'keyboard'
  | 'calculator'
  | 'shield'
  | 'award'
  | 'file-text'
  | 'code'
  | 'gamepad'
  | 'heart'
  | 'book'
  | 'presentation'
  | 'compass'
  | 'car'
  | 'globe';

export interface RessourceCe2 {
  label: string;
  lien: string;
}

export interface CoursCe2 {
  id: string;
  numero: number;
  titre: string;
  description: string;
  etapeId: string;
  icone: IconeCoursCe2;
  ressources: RessourceCe2[];
}

export interface EtapeProgrammeCe2 {
  id: string;
  titre: string;
  sousTitre: string;
  couleur: CouleurNiveau;
}

export interface SuiviCoursCe2 {
  g1: boolean;
  g2: boolean;
}

export type EtatSuiviCe2 = Record<string, SuiviCoursCe2>;

export const ETAPES_PROGRAMME_CE2: EtapeProgrammeCe2[] = [
  {
    id: 'ce2-etape-1',
    titre: 'Clavier, B2i & Culture numérique',
    sousTitre: 'Cours N° 1 à 6 · Vitesse au clavier, caractères spéciaux, B2i et traitement de texte',
    couleur: 'cyan',
  },
  {
    id: 'ce2-etape-2',
    titre: 'Code Junior, Scratch & Citoyenneté',
    sousTitre: 'Cours N° 7 à 9 · Initiation au code, découverte de Scratch et prévention du harcèlement',
    couleur: 'magenta',
  },
  {
    id: 'ce2-etape-3',
    titre: 'Écriture sur Google Docs & Révisions',
    sousTitre: 'Cours N° 10 à 17 · Rédiger une histoire sur Google Docs, dictée, QLM et mots invariables',
    couleur: 'violet',
  },
  {
    id: 'ce2-etape-4',
    titre: 'Projets Scratch, Algo & APER',
    sousTitre: 'Cours N° 18 à 27 · Déplacements, évènements, apparence, dessin, jeux Scratch et sécurité routière',
    couleur: 'green',
  },
  {
    id: 'ce2-etape-5',
    titre: 'Google Slides & Exposé « Un pays que j’aime »',
    sousTitre: 'Cours N° 28 à 36 · Prise en main de Google Slides, création et présentation des exposés',
    couleur: 'orange',
  },
];

export const PROGRAMME_ANNUEL_CE2: CoursCe2[] = [
  // =========================================================================
  // ÉTAPE 1 : CLAVIER, B2i & CULTURE NUMÉRIQUE (Cours 1 à 6)
  // =========================================================================
  {
    id: 'ce2-c01',
    numero: 1,
    titre: 'Alphabet chrono 1er et Tape les balles',
    description:
      'S’échauffer au clavier en gagnant en rapidité et en précision sur les lettres.',
    etapeId: 'ce2-etape-1',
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
    id: 'ce2-c02',
    numero: 2,
    titre: 'Les dix tables à colorier et Passé, présent ou futur ?',
    description:
      'Réviser les tables de multiplication et repérer les temps des verbes en autonomie.',
    etapeId: 'ce2-etape-1',
    icone: 'calculator',
    ressources: [
      {
        label: 'Les dix tables à colorier',
        lien: 'https://pepit.be/exercices/tablesmultiplication/tabledixcolorier/page.html',
      },
      {
        label: 'Passé, présent ou futur ?',
        lien: 'https://pepit.be/exercices/conjugaison/passepresentfutur/page.html',
      },
    ],
  },
  {
    id: 'ce2-c03',
    numero: 3,
    titre: 'Caractères spéciaux et Attitude responsable',
    description:
      'Apprendre à taper les accents et symboles au clavier, puis découvrir les bons réflexes B2i.',
    etapeId: 'ce2-etape-1',
    icone: 'shield',
    ressources: [
      {
        label: 'Caractères spéciaux',
        lien: 'https://sites.google.com/view/infotram/quand-jai-fini/clavier/les-caract%C3%A8res?authuser=0',
      },
      {
        label: 'Attitude responsable',
        lien: 'https://www.logicieleducatif.fr/jeu/b2i-attitude-responsable',
      },
    ],
  },
  {
    id: 'ce2-c04',
    numero: 4,
    titre: 'B2i — Séance 1',
    description:
      'Première séance d’entraînement aux compétences informatiques du B2i.',
    etapeId: 'ce2-etape-1',
    icone: 'award',
    ressources: [
      {
        label: 'Ouvrir B2i',
        lien: 'https://jerevise.net/jeux/b2i/',
      },
    ],
  },
  {
    id: 'ce2-c05',
    numero: 5,
    titre: 'B2i — Séance 2',
    description:
      'Deuxième séance B2i pour valider ses acquis sur le matériel et l’environnement numérique.',
    etapeId: 'ce2-etape-1',
    icone: 'award',
    ressources: [
      {
        label: 'Ouvrir B2i',
        lien: 'https://jerevise.net/jeux/b2i/',
      },
    ],
  },
  {
    id: 'ce2-c06',
    numero: 6,
    titre: 'Le traitement de texte et Orthoclavier',
    description:
      'Découvrir les bases du traitement de texte puis s’entraîner à écrire sans faute sur Orthoclavier.',
    etapeId: 'ce2-etape-1',
    icone: 'file-text',
    ressources: [
      {
        label: 'Le traitement de texte',
        lien: 'https://www.logicieleducatif.fr/jeu/b2i-le-traitement-de-texte',
      },
      {
        label: 'Orthoclavier',
        lien: 'https://www.logicieleducatif.fr/jeu/orthoclavier',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 2 : CODE JUNIOR, SCRATCH & CITOYENNETÉ (Cours 7 à 9)
  // =========================================================================
  {
    id: 'ce2-c07',
    numero: 7,
    titre: 'Code Junior',
    description:
      'Résoudre ses premiers défis de programmation en enchaînant des instructions logiques.',
    etapeId: 'ce2-etape-2',
    icone: 'code',
    ressources: [
      {
        label: 'Ouvrir Code Junior',
        lien: 'https://www.logicieleducatif.fr/jeu/code-junior',
      },
    ],
  },
  {
    id: 'ce2-c08',
    numero: 8,
    titre: 'SCRATCH — Découverte',
    description:
      'Explorer l’interface Scratch et ses premiers blocs grâce au parcours interactif.',
    etapeId: 'ce2-etape-2',
    icone: 'gamepad',
    ressources: [
      {
        label: 'Ouvrir SCRATCH',
        lien: 'https://view.genially.com/63369a90b3aa92001707e88d',
      },
    ],
  },
  {
    id: 'ce2-c09',
    numero: 9,
    titre: 'Non au harcèlement',
    description:
      'Comprendre les situations de harcèlement et apprendre comment réagir et demander de l’aide.',
    etapeId: 'ce2-etape-2',
    icone: 'heart',
    ressources: [
      {
        label: 'Non au harcèlement',
        lien: 'https://jerevise.net/jeux/harcelement/',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 3 : ÉCRITURE SUR GOOGLE DOCS & RÉVISIONS (Cours 10 à 17)
  // =========================================================================
  {
    id: 'ce2-c10',
    numero: 10,
    titre: 'Google Docs — Découverte',
    description:
      'Ouvrir un document Google Docs, saisir un texte et utiliser les outils simples de mise en forme.',
    etapeId: 'ce2-etape-3',
    icone: 'file-text',
    ressources: [],
  },
  {
    id: 'ce2-c11',
    numero: 11,
    titre: 'Écrire une histoire sur Google Docs · Les scénarios',
    description:
      'Choisir un scénario dans la fiche et commencer la rédaction de son histoire sur Google Docs.',
    etapeId: 'ce2-etape-3',
    icone: 'book',
    ressources: [
      {
        label: 'Les scénarios',
        lien: 'https://docs.google.com/document/d/1NSNnhmylU98lbwevIlHNA7ojFNZ0mNsG4UFwXKuUyNs/edit?usp=sharing',
      },
    ],
  },
  {
    id: 'ce2-c12',
    numero: 12,
    titre: 'Écrire une histoire sur Google Docs — Séance 2',
    description:
      'Poursuivre l’écriture de son histoire en soignant la ponctuation et les paragraphes.',
    etapeId: 'ce2-etape-3',
    icone: 'file-text',
    ressources: [],
  },
  {
    id: 'ce2-c13',
    numero: 13,
    titre: 'Écrire une histoire sur Google Docs — Séance 3',
    description:
      'Enrichir le récit, relire ses phrases et corriger les fautes soulignées.',
    etapeId: 'ce2-etape-3',
    icone: 'file-text',
    ressources: [],
  },
  {
    id: 'ce2-c14',
    numero: 14,
    titre: 'Écrire une histoire sur Google Docs — Séance 4',
    description:
      'Finaliser son histoire, vérifier le titre et soigner la présentation finale du document.',
    etapeId: 'ce2-etape-3',
    icone: 'file-text',
    ressources: [],
  },
  {
    id: 'ce2-c15',
    numero: 15,
    titre: 'Les mots de la dictée et QLM',
    description:
      'S’entraîner sur les mots de la dictée puis réaliser l’activité Questionner le monde.',
    etapeId: 'ce2-etape-3',
    icone: 'book',
    ressources: [
      {
        label: 'Les mots de la dictée',
        lien: 'https://www.infotram.fr/cours/ce2/orthographe/ortho-ce2-10-miriam-makeba/10',
      },
      {
        label: 'QLM',
        lien: 'https://www.infotram.fr/cours/ce2/qlm/02-r%C3%A9gimes-alimentaires',
      },
    ],
  },
  {
    id: 'ce2-c16',
    numero: 16,
    titre: 'Les mots invariables — Séance 1',
    description:
      'Mémoriser et écrire correctement les mots invariables au clavier.',
    etapeId: 'ce2-etape-3',
    icone: 'book',
    ressources: [
      {
        label: 'Les mots invariables',
        lien: 'https://learningapps.org/watch?v=pdi2md7uc24',
      },
    ],
  },
  {
    id: 'ce2-c17',
    numero: 17,
    titre: 'Les mots invariables — Séance 2',
    description:
      'Deuxième séance de consolidation sur l’orthographe des mots invariables.',
    etapeId: 'ce2-etape-3',
    icone: 'book',
    ressources: [
      {
        label: 'Les mots invariables',
        lien: 'https://learningapps.org/watch?v=pdi2md7uc24',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 4 : PROJETS SCRATCH, ALGO & APER (Cours 18 à 27)
  // =========================================================================
  {
    id: 'ce2-c18',
    numero: 18,
    titre: 'Le déplacement avec Scratch',
    description:
      'Découvrir les blocs bleus de mouvement pour faire avancer, tourner et diriger un lutin.',
    etapeId: 'ce2-etape-4',
    icone: 'presentation',
    ressources: [
      {
        label: 'Présentation · Le déplacement',
        lien: 'https://docs.google.com/presentation/d/12i69JZIT3bn2zerU7P_DjOXPEoqdeueNwKQfyzR2bS0/present',
      },
    ],
  },
  {
    id: 'ce2-c19',
    numero: 19,
    titre: 'Les blocs évènements avec Scratch',
    description:
      'Utiliser les blocs jaunes (drapeau vert, touches du clavier, clics) pour déclencher ses scripts.',
    etapeId: 'ce2-etape-4',
    icone: 'presentation',
    ressources: [
      {
        label: 'Présentation · Blocs évènements',
        lien: 'https://docs.google.com/presentation/d/1oLzyLiPDYSgTaVK_rkcjWG8y_ZxoiBpm0r37QS0rxrw/present',
      },
    ],
  },
  {
    id: 'ce2-c20',
    numero: 20,
    titre: 'Les blocs apparence avec Scratch',
    description:
      'Changer les costumes, la taille, les effets visuels et faire parler son lutin avec des bulles.',
    etapeId: 'ce2-etape-4',
    icone: 'presentation',
    ressources: [
      {
        label: 'Présentation · Blocs apparence',
        lien: 'https://docs.google.com/presentation/d/1wJP6J-KLV2kLpWZeYxmSAjAeYQRbqrQM6Qp0bvQEZoE/present',
      },
    ],
  },
  {
    id: 'ce2-c21',
    numero: 21,
    titre: 'Le dessin avec Scratch',
    description:
      'Ouvrir l’éditeur Scratch et créer ses premiers dessins programmés avec le stylo.',
    etapeId: 'ce2-etape-4',
    icone: 'code',
    ressources: [
      {
        label: 'Ouvrir SCRATCH',
        lien: 'https://scratch.mit.edu/projects/editor/?tutorial=getStarted',
      },
    ],
  },
  {
    id: 'ce2-c22',
    numero: 22,
    titre: 'Entraînement Clavier (Passé composé) et Entraînement Algo',
    description:
      'Alterner conjugaison au passé composé au clavier et lecture rapide d’algorithmes.',
    etapeId: 'ce2-etape-4',
    icone: 'keyboard',
    ressources: [
      {
        label: 'Clavier · Le passé composé',
        lien: 'https://www.infotram.fr/quand-jai-fini/fran%C3%A7ais/conjugaison/cyber-pass%C3%A9-compos%C3%A9',
      },
      {
        label: 'Entraînement algo',
        lien: 'https://www.infotram.fr/quand-jai-fini/algo/compute-it-chrono',
      },
    ],
  },
  {
    id: 'ce2-c23',
    numero: 23,
    titre: 'Snake sur Scratch',
    description:
      'Suivre le guide interactif pour programmer le jeu du serpent (Snake) dans Scratch.',
    etapeId: 'ce2-etape-4',
    icone: 'gamepad',
    ressources: [
      {
        label: 'Ouvrir Snake',
        lien: 'https://view.genial.ly/628210caa876a60019b375c6/interactive-content-snake-sur-scratch',
      },
    ],
  },
  {
    id: 'ce2-c24',
    numero: 24,
    titre: 'Le tour du monde en 80 jours',
    description:
      'Relever le parcours de programmation Scratch « Le tour du monde en 80 jours ».',
    etapeId: 'ce2-etape-4',
    icone: 'compass',
    ressources: [
      {
        label: 'Le tour du monde en 80 jours',
        lien: 'https://view.genially.com/627cc59967875a00151934f7/interactive-content-scratch-le-tour-du-monde-en-80-jours',
      },
    ],
  },
  {
    id: 'ce2-c25',
    numero: 25,
    titre: 'Casse-brique',
    description:
      'Programmer un jeu de casse-brique avec rebonds et raquette contrôlée dans Scratch.',
    etapeId: 'ce2-etape-4',
    icone: 'gamepad',
    ressources: [
      {
        label: 'Ouvrir Casse-brique',
        lien: 'https://view.genially.com/64756bb4d6af770018f71421',
      },
    ],
  },
  {
    id: 'ce2-c26',
    numero: 26,
    titre: 'Sous l’océan',
    description:
      'Créer une scène animée sous-marine sur Scratch à l’aide du parcours interactif.',
    etapeId: 'ce2-etape-4',
    icone: 'gamepad',
    ressources: [
      {
        label: 'Ouvrir Sous l’océan',
        lien: 'https://view.genial.ly/645c8d3ac0092400126cfdb0/interactive-content-sous-locean',
      },
    ],
  },
  {
    id: 'ce2-c27',
    numero: 27,
    titre: 'APER — Sécurité routière',
    description:
      'Tester ses connaissances de piéton et de cycliste avec le parcours interactif APER.',
    etapeId: 'ce2-etape-4',
    icone: 'car',
    ressources: [
      {
        label: 'Ouvrir APER',
        lien: 'https://jerevise.net/jeux/aper3/index2.php',
      },
    ],
  },

  // =========================================================================
  // ÉTAPE 5 : GOOGLE SLIDES & EXPOSÉ « UN PAYS QUE J'AIME » (Cours 28 à 36)
  // =========================================================================
  {
    id: 'ce2-c28',
    numero: 28,
    titre: 'Google Slides : présentation',
    description:
      'Découvrir l’interface Google Slides, créer une diapositive, ajouter un titre et un arrière-plan.',
    etapeId: 'ce2-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'ce2-c29',
    numero: 29,
    titre: 'Utilisation libre de Google Slides',
    description:
      'S’entraîner librement à créer plusieurs diapositives avec textes, formes et images.',
    etapeId: 'ce2-etape-5',
    icone: 'presentation',
    ressources: [],
  },
  {
    id: 'ce2-c30',
    numero: 30,
    titre: 'Exposé Google Slides : « Un pays que j’aime » — Séance 1',
    description:
      'Choisir son pays, créer la diapositive de titre et organiser le plan de son exposé.',
    etapeId: 'ce2-etape-5',
    icone: 'globe',
    ressources: [],
  },
  {
    id: 'ce2-c31',
    numero: 31,
    titre: 'Exposé Google Slides : « Un pays que j’aime » — Séance 2',
    description:
      'Rechercher des informations clés (capitale, drapeau, situation géographique) et les mettre en page.',
    etapeId: 'ce2-etape-5',
    icone: 'globe',
    ressources: [],
  },
  {
    id: 'ce2-c32',
    numero: 32,
    titre: 'Exposé Google Slides : « Un pays que j’aime » — Séance 3',
    description:
      'Ajouter des diapositives illustrées sur les monuments, paysages ou traditions du pays.',
    etapeId: 'ce2-etape-5',
    icone: 'globe',
    ressources: [],
  },
  {
    id: 'ce2-c33',
    numero: 33,
    titre: 'Exposé Google Slides : « Un pays que j’aime » — Séance 4',
    description:
      'Compléter les textes avec ses propres mots et vérifier la lisibilité des diapositives.',
    etapeId: 'ce2-etape-5',
    icone: 'globe',
    ressources: [],
  },
  {
    id: 'ce2-c34',
    numero: 34,
    titre: 'Exposé Google Slides : « Un pays que j’aime » — Séance 5',
    description:
      'Ajouter les dernières illustrations, transitions simples et harmoniser les couleurs.',
    etapeId: 'ce2-etape-5',
    icone: 'globe',
    ressources: [],
  },
  {
    id: 'ce2-c35',
    numero: 35,
    titre: 'Exposé Google Slides : « Un pays que j’aime » — Séance 6',
    description:
      'Relire l’orthographe de toutes les diapositives et répéter sa présentation orale.',
    etapeId: 'ce2-etape-5',
    icone: 'globe',
    ressources: [],
  },
  {
    id: 'ce2-c36',
    numero: 36,
    titre: 'Présentation des exposés',
    description:
      'Présenter son diaporama « Un pays que j’aime » devant la classe en mode présentation.',
    etapeId: 'ce2-etape-5',
    icone: 'award',
    ressources: [],
  },
];

export function getCe2StorageKey(classId: string): string {
  return `infotram-ce2-suivi-${classId}`;
}

export function loadCe2Progress(classId: string): EtatSuiviCe2 {
  try {
    const raw = localStorage.getItem(getCe2StorageKey(classId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const cleaned: EtatSuiviCe2 = {};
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

export function saveCe2Progress(classId: string, progress: EtatSuiviCe2): void {
  try {
    localStorage.setItem(getCe2StorageKey(classId), JSON.stringify(progress));
  } catch {
    // Ignore storage failures in private browsing mode
  }
}

export function toggleCe2CourseGroup(
  progress: EtatSuiviCe2,
  courseId: string,
  group: GroupeCe2
): EtatSuiviCe2 {
  const current = progress[courseId] ?? { g1: false, g2: false };
  return {
    ...progress,
    [courseId]: {
      ...current,
      [group]: !current[group],
    },
  };
}

export function countCe2GroupDone(
  progress: EtatSuiviCe2,
  group: GroupeCe2,
  courses: CoursCe2[] = PROGRAMME_ANNUEL_CE2
): number {
  return courses.filter((course) => Boolean(progress[course.id]?.[group])).length;
}

export function getNextCe2CourseForGroup(
  progress: EtatSuiviCe2,
  group: GroupeCe2,
  courses: CoursCe2[] = PROGRAMME_ANNUEL_CE2
): CoursCe2 | undefined {
  return courses.find((course) => !progress[course.id]?.[group]);
}
