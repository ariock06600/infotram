/**
 * ============================================================================
 * PROGRAMME DE L'ANNÉE 6ÈME — 17 COURS (5 DOMAINES CRCN / PIX)
 * ============================================================================
 *
 * Guide rapide pour l'enseignant :
 * - Chaque compétence renvoie directement vers sa fiche interactive sur
 *   https://ariock066.github.io/les-competences-6eme-V2/#X.Y
 * - L'avancement (Groupe 1 et Groupe 2) est sauvegardé séparément pour
 *   chaque classe de 6ème (6A, 6B, 6C, 6D, 6E).
 */

import type { CouleurNiveau } from './emploiDuTemps';

export type Groupe6eme = 'g1' | 'g2';

export type IconeCours6eme =
  | 'search'
  | 'database'
  | 'evaluation'
  | 'message'
  | 'share'
  | 'users'
  | 'globe'
  | 'file-text'
  | 'shield'
  | 'lock'
  | 'heart'
  | 'wrench'
  | 'laptop';

export interface Competence6eme {
  code: string;
  titre: string;
  lien: string;
}

export interface Cours6eme {
  id: string;
  numero: number;
  titre: string;
  description: string;
  domaineId: string;
  icone: IconeCours6eme;
  estEvaluation?: boolean;
  competences: Competence6eme[];
}

export interface DomaineProgramme6eme {
  id: string;
  numero: number;
  titre: string;
  sousTitre: string;
  couleur: CouleurNiveau;
}

export interface SuiviCours6eme {
  g1: boolean;
  g2: boolean;
}

export type EtatSuivi6eme = Record<string, SuiviCours6eme>;

const BASE_COMPETENCES_URL = 'https://ariock066.github.io/les-competences-6eme-V2/';

export const DOMAINES_PROGRAMME_6EME: DomaineProgramme6eme[] = [
  {
    id: 'domaine-1',
    numero: 1,
    titre: 'Domaine 1 · Informations et données',
    sousTitre: 'Cours N° 1 à 3 · Recherche, gestion, traitement de données et évaluation',
    couleur: 'cyan',
  },
  {
    id: 'domaine-2',
    numero: 2,
    titre: 'Domaine 2 · Communication et collaboration',
    sousTitre: 'Cours N° 4 à 8 · Interagir, partager, collaborer, citoyenneté numérique et évaluation',
    couleur: 'magenta',
  },
  {
    id: 'domaine-3',
    numero: 3,
    titre: 'Domaine 3 · Création de contenu',
    sousTitre: 'Cours N° 9 à 10 · Documents textuels, multimédia, finalité et évaluation',
    couleur: 'violet',
  },
  {
    id: 'domaine-4',
    numero: 4,
    titre: 'Domaine 4 · Protection et sécurité',
    sousTitre: 'Cours N° 11 à 14 · Sécurité, vie privée, santé, environnement et évaluation',
    couleur: 'green',
  },
  {
    id: 'domaine-5',
    numero: 5,
    titre: 'Domaine 5 · Environnement numérique',
    sousTitre: 'Cours N° 15 à 17 · Résolution de problèmes techniques, outils numériques et évaluation',
    couleur: 'orange',
  },
];

export const PROGRAMME_ANNUEL_6EME: Cours6eme[] = [
  // Domaine 1 : Informations et données (Cours 1 à 3)
  {
    id: '6eme-c01',
    numero: 1,
    titre: 'Mener une recherche et une veille d’information',
    description:
      'Formuler des requêtes efficaces sur un moteur de recherche et évaluer la fiabilité d’une source.',
    domaineId: 'domaine-1',
    icone: 'search',
    competences: [
      {
        code: '1.1',
        titre: 'Mener une recherche et une veille d’information',
        lien: `${BASE_COMPETENCES_URL}#1.1`,
      },
    ],
  },
  {
    id: '6eme-c02',
    numero: 2,
    titre: 'Gérer et traiter des données',
    description:
      'Organiser ses fichiers et dossiers (1.2), puis trier, calculer et exploiter des données dans un tableau (1.3).',
    domaineId: 'domaine-1',
    icone: 'database',
    competences: [
      {
        code: '1.2',
        titre: 'Gérer des données',
        lien: `${BASE_COMPETENCES_URL}#1.2`,
      },
      {
        code: '1.3',
        titre: 'Traiter des données',
        lien: `${BASE_COMPETENCES_URL}#1.3`,
      },
    ],
  },
  {
    id: '6eme-c03',
    numero: 3,
    titre: 'Évaluation · Domaine 1',
    description:
      'Bilan des compétences 1.1, 1.2 et 1.3 : recherche d’information, gestion et traitement de données.',
    domaineId: 'domaine-1',
    icone: 'evaluation',
    estEvaluation: true,
    competences: [],
  },

  // Domaine 2 : Communication et collaboration (Cours 4 à 8)
  {
    id: '6eme-c04',
    numero: 4,
    titre: 'Interagir',
    description:
      'Choisir le bon outil de communication numérique et adapter son message à son destinataire.',
    domaineId: 'domaine-2',
    icone: 'message',
    competences: [
      {
        code: '2.1',
        titre: 'Interagir',
        lien: `${BASE_COMPETENCES_URL}#2.1`,
      },
    ],
  },
  {
    id: '6eme-c05',
    numero: 5,
    titre: 'Partager et publier',
    description:
      'Partager des contenus de façon responsable en respectant les droits d’auteur et les règles de publication.',
    domaineId: 'domaine-2',
    icone: 'share',
    competences: [
      {
        code: '2.2',
        titre: 'Partager et publier',
        lien: `${BASE_COMPETENCES_URL}#2.2`,
      },
    ],
  },
  {
    id: '6eme-c06',
    numero: 6,
    titre: 'Collaborer',
    description:
      'Travailler à plusieurs sur un même document ou espace partagé pour mener un projet commun.',
    domaineId: 'domaine-2',
    icone: 'users',
    competences: [
      {
        code: '2.3',
        titre: 'Collaborer',
        lien: `${BASE_COMPETENCES_URL}#2.3`,
      },
    ],
  },
  {
    id: '6eme-c07',
    numero: 7,
    titre: 'S’insérer dans le monde numérique',
    description:
      'Maîtriser son identité numérique, les traces laissées en ligne et les règles de respect sur Internet.',
    domaineId: 'domaine-2',
    icone: 'globe',
    competences: [
      {
        code: '2.4',
        titre: 'S’insérer dans le monde numérique',
        lien: `${BASE_COMPETENCES_URL}#2.4`,
      },
    ],
  },
  {
    id: '6eme-c08',
    numero: 8,
    titre: 'Évaluation · Domaine 2',
    description:
      'Bilan des compétences 2.1 à 2.4 : interaction, partage, collaboration et citoyenneté numérique.',
    domaineId: 'domaine-2',
    icone: 'evaluation',
    estEvaluation: true,
    competences: [],
  },

  // Domaine 3 : Création de contenu (Cours 9 à 10)
  {
    id: '6eme-c09',
    numero: 9,
    titre: 'Créer et adapter des documents',
    description:
      'Produire des documents textuels (3.1) et multimédia (3.2), puis adapter leur mise en forme et leur format à leur finalité (3.3).',
    domaineId: 'domaine-3',
    icone: 'file-text',
    competences: [
      {
        code: '3.1',
        titre: 'Développer des documents textuels',
        lien: `${BASE_COMPETENCES_URL}#3.1`,
      },
      {
        code: '3.2',
        titre: 'Développer des documents multimédia',
        lien: `${BASE_COMPETENCES_URL}#3.2`,
      },
      {
        code: '3.3',
        titre: 'Adapter les documents à leur finalité',
        lien: `${BASE_COMPETENCES_URL}#3.3`,
      },
    ],
  },
  {
    id: '6eme-c10',
    numero: 10,
    titre: 'Évaluation · Domaine 3',
    description:
      'Bilan des compétences 3.1, 3.2 et 3.3 : création de documents textuels, multimédia et adaptation au public.',
    domaineId: 'domaine-3',
    icone: 'evaluation',
    estEvaluation: true,
    competences: [],
  },

  // Domaine 4 : Protection et sécurité (Cours 11 à 14)
  {
    id: '6eme-c11',
    numero: 11,
    titre: 'Sécuriser l’environnement numérique',
    description:
      'Choisir des mots de passe robustes, repérer les tentatives d’hameçonnage et protéger ses appareils.',
    domaineId: 'domaine-4',
    icone: 'shield',
    competences: [
      {
        code: '4.1',
        titre: 'Sécuriser l’environnement numérique',
        lien: `${BASE_COMPETENCES_URL}#4.1`,
      },
    ],
  },
  {
    id: '6eme-c12',
    numero: 12,
    titre: 'Protéger les données personnelles et la vie privée',
    description:
      'Identifier ses données personnelles, régler les paramètres de confidentialité et connaître ses droits.',
    domaineId: 'domaine-4',
    icone: 'lock',
    competences: [
      {
        code: '4.2',
        titre: 'Protéger les données personnelles et la vie privée',
        lien: `${BASE_COMPETENCES_URL}#4.2`,
      },
    ],
  },
  {
    id: '6eme-c13',
    numero: 13,
    titre: 'Protéger la santé, le bien-être et l’environnement',
    description:
      'Adopter une bonne posture, gérer son temps d’écran et limiter l’empreinte écologique du numérique.',
    domaineId: 'domaine-4',
    icone: 'heart',
    competences: [
      {
        code: '4.3',
        titre: 'Protéger la santé, le bien-être et l’environnement',
        lien: `${BASE_COMPETENCES_URL}#4.3`,
      },
    ],
  },
  {
    id: '6eme-c14',
    numero: 14,
    titre: 'Évaluation · Domaine 4',
    description:
      'Bilan des compétences 4.1, 4.2 et 4.3 : sécurité, protection de la vie privée, santé et écologie numérique.',
    domaineId: 'domaine-4',
    icone: 'evaluation',
    estEvaluation: true,
    competences: [],
  },

  // Domaine 5 : Environnement numérique (Cours 15 à 17)
  {
    id: '6eme-c15',
    numero: 15,
    titre: 'Résoudre des problèmes techniques',
    description:
      'Identifier une panne simple, vérifier les branchements, la connexion ou les réglages et trouver une solution.',
    domaineId: 'domaine-5',
    icone: 'wrench',
    competences: [
      {
        code: '5.1',
        titre: 'Résoudre des problèmes techniques',
        lien: `${BASE_COMPETENCES_URL}#5.1`,
      },
    ],
  },
  {
    id: '6eme-c16',
    numero: 16,
    titre: 'Évoluer dans un environnement numérique',
    description:
      'Comprendre le fonctionnement d’un ordinateur, d’un réseau et choisir les bons logiciels selon ses besoins.',
    domaineId: 'domaine-5',
    icone: 'laptop',
    competences: [
      {
        code: '5.2',
        titre: 'Évoluer dans un environnement numérique',
        lien: `${BASE_COMPETENCES_URL}#5.2`,
      },
    ],
  },
  {
    id: '6eme-c17',
    numero: 17,
    titre: 'Évaluation · Domaine 5',
    description:
      'Bilan des compétences 5.1 et 5.2 : dépannage technique et maîtrise de l’environnement numérique.',
    domaineId: 'domaine-5',
    icone: 'evaluation',
    estEvaluation: true,
    competences: [],
  },
];

export function get6emeStorageKey(classId: string): string {
  return `infotram-6eme-suivi-${classId}`;
}

export function load6emeProgress(classId: string): EtatSuivi6eme {
  try {
    const raw = localStorage.getItem(get6emeStorageKey(classId));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return {};
    const cleaned: EtatSuivi6eme = {};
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

export function save6emeProgress(classId: string, progress: EtatSuivi6eme): void {
  try {
    localStorage.setItem(get6emeStorageKey(classId), JSON.stringify(progress));
  } catch {
    // Ignore storage failures in private browsing mode
  }
}

export function toggle6emeCourseGroup(
  progress: EtatSuivi6eme,
  courseId: string,
  group: Groupe6eme
): EtatSuivi6eme {
  const current = progress[courseId] ?? { g1: false, g2: false };
  return {
    ...progress,
    [courseId]: {
      ...current,
      [group]: !current[group],
    },
  };
}

export function count6emeGroupDone(
  progress: EtatSuivi6eme,
  group: Groupe6eme,
  courses: Cours6eme[] = PROGRAMME_ANNUEL_6EME
): number {
  return courses.filter((course) => Boolean(progress[course.id]?.[group])).length;
}

export function getNext6emeCourseForGroup(
  progress: EtatSuivi6eme,
  group: Groupe6eme,
  courses: Cours6eme[] = PROGRAMME_ANNUEL_6EME
): Cours6eme | undefined {
  return courses.find((course) => !progress[course.id]?.[group]);
}
