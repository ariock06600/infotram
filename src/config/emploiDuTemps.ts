/**
 * ============================================================================
 * CONFIGURATION INFOTRAM — MODIFIABLE UNIQUEMENT DANS LE CODE (GITHUB)
 * ============================================================================
 *
 * Guide rapide pour l'enseignant :
 * 1. Pour changer les jours d'une classe, modifie simplement la liste
 *    `EMPLOI_DU_TEMPS` ci-dessous.
 *    Jours possibles : 'lundi' | 'mardi' | 'jeudi' | 'vendredi'
 *    Exemple : 'ce1-1': ['lundi', 'jeudi']
 *
 * 2. Pour ajouter ou modifier les activités du jour d'une classe,
 *    modifie `ACTIVITES_PAR_CLASSE` plus bas dans ce fichier.
 *    Si une classe n'a pas encore d'activités, laisse une liste vide `[]`.
 *
 * Les élèves ne peuvent rien modifier depuis le site.
 */

export type JourSemaine = 'lundi' | 'mardi' | 'jeudi' | 'vendredi';
export type FiltreJour = 'tous' | JourSemaine;
export type CouleurNiveau = 'magenta' | 'cyan' | 'green' | 'violet' | 'orange';
export type CycleScolaire = 'cycle2' | 'cycle3';
export type CategorieQuandJaiFini =
  | 'math'
  | 'francais'
  | 'algo'
  | 'clavier'
  | 'souris';

export interface ActiviteClasse {
  id: string;
  titre: string;
  consigne: string;
  duree: string;
  outil: string;
  lien?: string;
  interne?: string;
}

export interface DefinitionClasse {
  id: string;
  nom: string;
  niveauId: string;
}

export interface DefinitionNiveau {
  id: string;
  nom: string;
  cycle: CycleScolaire;
  couleur: CouleurNiveau;
  image: string;
  imageAlt: string;
  classes: DefinitionClasse[];
}

export interface ActiviteLibre {
  id: string;
  titre: string;
  description: string;
  categorie: CategorieQuandJaiFini;
  cycle: 'tous' | CycleScolaire;
  duree: string;
  lien?: string;
  interne?: string;
  estInteractif?: boolean;
}

export interface DefiTram {
  id: string;
  numero: string;
  titre: string;
  cycle: CycleScolaire;
  niveaux: string;
  objectif: string;
  etapes: string[];
  couleur: CouleurNiveau;
}

export const JOURS_SEMAINE: { id: JourSemaine; label: string; court: string }[] = [
  { id: 'lundi', label: 'Lundi', court: 'LUN' },
  { id: 'mardi', label: 'Mardi', court: 'MAR' },
  { id: 'jeudi', label: 'Jeudi', court: 'JEU' },
  { id: 'vendredi', label: 'Vendredi', court: 'VEN' },
];

/**
 * ----------------------------------------------------------------------------
 * 1. EMPLOI DU TEMPS DES CLASSES (Modifie les jours ici !)
 * ----------------------------------------------------------------------------
 */
export const EMPLOI_DU_TEMPS: Record<string, JourSemaine[]> = {
  // CE1
  'ce1-1': ['lundi'],
  'ce1-2': ['mardi'],
  'ce1-3': ['jeudi'],

  // CE2
  'ce2-1': ['jeudi'],
  'ce2-2': ['vendredi'],
  'ce2-3': ['vendredi'],

  // CM1
  'cm1-1': ['mardi'],
  'cm1-2': ['mardi'],
  'cm1-3': ['lundi', 'mardi'],

  // CM2
  'cm2-1': ['jeudi'],
  'cm2-2': ['lundi'],
  'cm2-3': ['lundi'],

  // 6ème
  '6a': ['vendredi'],
  '6b': ['jeudi'],
  '6c': ['lundi'],
  '6d': ['mardi'],
  '6e': ['vendredi'],
};

/**
 * ----------------------------------------------------------------------------
 * 2. STRUCTURE DES NIVEAUX ET CLASSES
 * ----------------------------------------------------------------------------
 */
export const NIVEAUX_CONFIG: DefinitionNiveau[] = [
  {
    id: 'ce1',
    nom: 'CE1',
    cycle: 'cycle2',
    couleur: 'magenta',
    image: './assets/aistudio/une_image_pour_un_site_eb0d0d0f_5e802d38.jpg',
    imageAlt: 'Illustration rétro-néon de deux élèves découvrant l’informatique en CE1',
    classes: [
      { id: 'ce1-1', nom: 'CE1 1', niveauId: 'ce1' },
      { id: 'ce1-2', nom: 'CE1 2', niveauId: 'ce1' },
      { id: 'ce1-3', nom: 'CE1 3', niveauId: 'ce1' },
    ],
  },
  {
    id: 'ce2',
    nom: 'CE2',
    cycle: 'cycle2',
    couleur: 'cyan',
    image: './assets/aistudio/rajoute_des_filles_1f12bee7_b230f9ab.jpg',
    imageAlt: 'Illustration fantastique des jeunes aventuriers de l’informatique niveau CE2',
    classes: [
      { id: 'ce2-1', nom: 'CE2 1', niveauId: 'ce2' },
      { id: 'ce2-2', nom: 'CE2 2', niveauId: 'ce2' },
      { id: 'ce2-3', nom: 'CE2 3', niveauId: 'ce2' },
    ],
  },
  {
    id: 'cm1',
    nom: 'CM1',
    cycle: 'cycle3',
    couleur: 'green',
    image: './assets/aistudio/image_1475978b_ccb5003a.jpg',
    imageAlt: 'Illustration spatiale de l’Académie informatique CM1 en mission pour apprendre à coder',
    classes: [
      { id: 'cm1-1', nom: 'CM1 1', niveauId: 'cm1' },
      { id: 'cm1-2', nom: 'CM1 2', niveauId: 'cm1' },
      { id: 'cm1-3', nom: 'CM1 3', niveauId: 'cm1' },
    ],
  },
  {
    id: 'cm2',
    nom: 'CM2',
    cycle: 'cycle3',
    couleur: 'violet',
    image: './assets/aistudio/une_image_pour_un_site_31b9c68d_903ed6f3.jpg',
    imageAlt: 'Illustration d’aventure dans un temple ancien pour l’Aventure du Code en CM2',
    classes: [
      { id: 'cm2-1', nom: 'CM2 1', niveauId: 'cm2' },
      { id: 'cm2-2', nom: 'CM2 2', niveauId: 'cm2' },
      { id: 'cm2-3', nom: 'CM2 3', niveauId: 'cm2' },
    ],
  },
  {
    id: '6eme',
    nom: '6ème',
    cycle: 'cycle3',
    couleur: 'orange',
    image: './assets/aistudio/une_image_pour_un_site_277c5178_26997d79.jpg',
    imageAlt: 'Illustration d’une classe de 6ème apprenant les algorithmes et le code',
    classes: [
      { id: '6a', nom: '6A', niveauId: '6eme' },
      { id: '6b', nom: '6B', niveauId: '6eme' },
      { id: '6c', nom: '6C', niveauId: '6eme' },
      { id: '6d', nom: '6D', niveauId: '6eme' },
      { id: '6e', nom: '6E', niveauId: '6eme' },
    ],
  },
];

/**
 * ----------------------------------------------------------------------------
 * 3. ACTIVITÉS DU JOUR PAR CLASSE
 *    Ajoute, modifie ou vide (`[]`) les activités de chaque classe ici.
 *    Si une classe n'est pas listée ci-dessous, elle affichera un écran
 *    d'attente accueillant avec un accès vers « Quand j'ai fini ».
 * ----------------------------------------------------------------------------
 */
export const ACTIVITES_PAR_CLASSE: Record<string, ActiviteClasse[]> = {
  'ce1-1': [
    {
      id: 'ce1-1-a1',
      titre: 'Je découvre les touches du clavier',
      consigne:
        'Entraîne-toi à taper les mots simples avec les deux mains sans regarder trop vite.',
      duree: '15 min',
      outil: 'Atelier Clavier',
      interne: '#/quand-jai-fini/clavier',
    },
    {
      id: 'ce1-1-a2',
      titre: 'Mission Souris et Clics précis',
      consigne:
        'Utilise le clic gauche pour déplacer les pièces au bon endroit et terminer ton image.',
      duree: '15 min',
      outil: 'Parcours Souris',
      interne: '#/quand-jai-fini/souris',
    },
  ],
  'ce2-1': [
    {
      id: 'ce2-1-a1',
      titre: 'Écrire une courte phrase avec majuscule et point',
      consigne:
        'Ouvre ton traitement de texte, tape 3 phrases sur ton animal préféré puis relis-toi.',
      duree: '20 min',
      outil: 'Traitement de texte',
      interne: '#/quand-jai-fini/clavier',
    },
  ],
  'cm1-3': [
    {
      id: 'cm1-3-a1',
      titre: 'Mettre en page une fiche documentaire',
      consigne:
        'Choisis un titre lisible, ajoute une image libre de droits et vérifie ton orthographe.',
      duree: '25 min',
      outil: 'LibreOffice Writer',
      interne: '#/defis',
    },
    {
      id: 'cm1-3-a2',
      titre: 'Entraînement Multiplications',
      consigne:
        'Fais une série de calculs rapides pour réviser tes tables de multiplication.',
      duree: '10 min',
      outil: 'Atelier Multiplication',
      interne: '#/quand-jai-fini/math/multiplication',
    },
  ],
  'cm2-1': [
    {
      id: 'cm2-1-a1',
      titre: 'Atelier Programmation par blocs',
      consigne:
        'Crée un petit parcours où ton personnage avance, tourne et dit bonjour à l’arrivée.',
      duree: '25 min',
      outil: 'Blocs & Logique',
      interne: '#/defis',
    },
  ],
  '6a': [
    {
      id: '6a-a1',
      titre: 'Organiser ses dossiers et nommer un fichier',
      consigne:
        'Crée un dossier « Informatique » dans ton espace personnel et enregistre ton travail proprement.',
      duree: '20 min',
      outil: 'Explorateur de fichiers',
      interne: '#/defis',
    },
    {
      id: '6a-a2',
      titre: 'Défi rapidité clavier et accents',
      consigne:
        'Termine une série complète dans l’atelier clavier en respectant tous les accents français.',
      duree: '10 min',
      outil: 'Atelier Clavier',
      interne: '#/quand-jai-fini/clavier',
    },
  ],
};

/**
 * ----------------------------------------------------------------------------
 * 4. ACTIVITÉS « QUAND J'AI FINI » (Les 5 thèmes réels d'Infotram)
 *    Tu peux ajouter, modifier ou remplacer facilement les liens GitHub ici.
 * ----------------------------------------------------------------------------
 */
export const CATEGORIES_QUAND_JAI_FINI: {
  id: CategorieQuandJaiFini;
  label: string;
  description: string;
  couleur: CouleurNiveau;
}[] = [
  {
    id: 'math',
    label: 'Les Mathématiques',
    description: 'Additions, soustractions, multiplications, divisions, fractions et le compte est bon.',
    couleur: 'cyan',
  },
  {
    id: 'francais',
    label: 'Le Français',
    description: 'Conjugaison et entraînement en français.',
    couleur: 'magenta',
  },
  {
    id: 'algo',
    label: 'Algorithmes',
    description: '5 ateliers progressifs du CE1 à la 6ème : robot, code, suites, conditions et bugs.',
    couleur: 'green',
  },
  {
    id: 'clavier',
    label: 'Le Clavier',
    description: 'Apprendre le clavier, pluie des mots, exercices CE1 et pendu de l’informatique.',
    couleur: 'violet',
  },
  {
    id: 'souris',
    label: 'La Souris',
    description: 'Le site des clics et Souris Néon : précision, clics et rapidité à la souris.',
    couleur: 'orange',
  },
];

export const ACTIVITES_QUAND_JAI_FINI: ActiviteLibre[] = [
  // --- LES MATHÉMATIQUES (6 activités) ---
  {
    id: 'math-addition',
    titre: 'Addition',
    description: '4 activités : Calcul Posé (Progression & Libre), Astro-Maths et Memory.',
    categorie: 'math',
    cycle: 'tous',
    duree: '4 activités',
    interne: '#/quand-jai-fini/math/addition',
    estInteractif: true,
  },
  {
    id: 'math-soustraction',
    titre: 'Soustraction',
    description: '4 activités : Calcul Posé (Progression & Libre), Astro-Maths et Memory.',
    categorie: 'math',
    cycle: 'tous',
    duree: '4 activités',
    interne: '#/quand-jai-fini/math/soustraction',
    estInteractif: true,
  },
  {
    id: 'math-multiplication',
    titre: 'Multiplication',
    description: '4 activités : Calcul Posé (Progression & Libre), Astro-Maths et Memory.',
    categorie: 'math',
    cycle: 'tous',
    duree: '4 activités',
    interne: '#/quand-jai-fini/math/multiplication',
    estInteractif: true,
  },
  {
    id: 'math-division',
    titre: 'Division',
    description: '4 activités : Division Posée (Progression & Libre), Astro-Maths et Memory.',
    categorie: 'math',
    cycle: 'cycle3',
    duree: '4 activités',
    interne: '#/quand-jai-fini/math/division',
    estInteractif: true,
  },
  {
    id: 'math-fractions',
    titre: 'Les fractions',
    description:
      '3 activités : Miam les Fractions (découverte), Duel de Fractions (comparaison) et L’Atelier (calcul).',
    categorie: 'math',
    cycle: 'tous',
    duree: '3 activités',
    interne: '#/quand-jai-fini/math/fractions',
    estInteractif: true,
  },
  {
    id: 'math-compte-est-bon',
    titre: 'Le compte est bon',
    description:
      '5 niveaux du Chaton au T-Rex : combine tes plaques néon pour atteindre exactement le nombre cible !',
    categorie: 'math',
    cycle: 'tous',
    duree: '5 niveaux néon',
    interne: '#/quand-jai-fini/math/compte-est-bon',
    estInteractif: true,
  },

  // --- LE FRANÇAIS (1 activité) ---
  {
    id: 'fr-conjugaison',
    titre: 'Conjugaison',
    description:
      '12 modules Cyber-Conjugaison : temps simples, temps composés, impératif et masterclass AVOIR / ÊTRE.',
    categorie: 'francais',
    cycle: 'tous',
    duree: '12 modules néon',
    interne: '#/quand-jai-fini/francais/conjugaison',
    estInteractif: true,
  },

  // --- ALGORITHMES (5 ateliers interactifs progressifs · 15 niveaux chacun) ---
  {
    id: 'algo-robot-parcours',
    titre: 'Parcours du Robot',
    description:
      'Assemble des blocs de déplacement et des boucles Répéter sur 15 niveaux progressifs (CE1 à 6ème).',
    categorie: 'algo',
    cycle: 'tous',
    duree: '15 niveaux · Blocs & Boucles',
    interne: '#/quand-jai-fini/algo/robot-parcours',
    estInteractif: true,
  },
  {
    id: 'algo-cerveau-ordi',
    titre: 'Le Cerveau de l’Ordinateur',
    description:
      'Lis un programme ligne par ligne (séquences, boucles et conditions SI) et exécute-le aux flèches.',
    categorie: 'algo',
    cycle: 'tous',
    duree: '15 niveaux · Lecture de code',
    interne: '#/quand-jai-fini/algo/cerveau-ordi',
    estInteractif: true,
  },
  {
    id: 'algo-suites-logiques',
    titre: 'Suites & Motifs Néon',
    description:
      'Découvre la règle logique cachée dans 45 suites progressives de formes et de nombres.',
    categorie: 'algo',
    cycle: 'tous',
    duree: '15 niveaux · Motifs',
    interne: '#/quand-jai-fini/algo/suites-logiques',
    estInteractif: true,
  },
  {
    id: 'algo-si-alors',
    titre: 'L’Atelier des Conditions',
    description:
      'Trie chaque objet dans le bon bac avec les règles SI, ALORS, SINON, ET et OU.',
    categorie: 'algo',
    cycle: 'tous',
    duree: '15 niveaux · SI / SINON',
    interne: '#/quand-jai-fini/algo/si-alors',
    estInteractif: true,
  },
  {
    id: 'algo-chasse-bugs',
    titre: 'Chasse aux Bugs',
    description:
      'Teste un programme qui échoue, repère l’instruction fautive et répare les bugs pour réussir !',
    categorie: 'algo',
    cycle: 'cycle3',
    duree: '15 niveaux · Débogage',
    interne: '#/quand-jai-fini/algo/chasse-bugs',
    estInteractif: true,
  },

  // --- LE CLAVIER (4 activités) ---
  {
    id: 'clavier-apprendre',
    titre: 'Apprendre le clavier',
    description: 'Découvre l’emplacement des touches et entraîne-toi à taper.',
    categorie: 'clavier',
    cycle: 'tous',
    duree: 'GitHub Pages',
    lien: 'https://ariock06600.github.io/apprendre-le-clavier/',
  },
  {
    id: 'clavier-pluie-ce1',
    titre: 'La pluie des mots en CE1',
    description: 'Attrape les mots qui tombent en les tapant au clavier.',
    categorie: 'clavier',
    cycle: 'cycle2',
    duree: 'GitHub Pages · CE1',
    lien: 'https://ariock06600.github.io/la-pluie-des-mots-en-CE1/',
  },
  {
    id: 'clavier-ce1-p2',
    titre: 'Clavier CE1 — Période 2',
    description: 'Mots et exercices de clavier pour la période 2 de CE1.',
    categorie: 'clavier',
    cycle: 'cycle2',
    duree: 'GitHub Pages · CE1',
    lien: 'https://ariockchaos.github.io/clavier-CE1-2026-periode-2/',
  },
  {
    id: 'clavier-pendu-info',
    titre: 'Le pendu de l’informatique',
    description:
      'Devine 60 mots du vocabulaire informatique grâce à leur indice définition, au clavier AZERTY !',
    categorie: 'clavier',
    cycle: 'tous',
    duree: '60 mots · Indice définition',
    interne: '#/quand-jai-fini/clavier/pendu',
    estInteractif: true,
  },

  // --- LA SOURIS (2 activités) ---
  {
    id: 'souris-site-clics',
    titre: 'Le site des clics',
    description: 'Série de défis ludiques pour maîtriser tous les clics à la souris.',
    categorie: 'souris',
    cycle: 'tous',
    duree: 'GitHub Pages',
    lien: 'https://ariock06600.github.io/lesitedesclics/',
  },
  {
    id: 'souris-neon-gh',
    titre: 'Souris Néon',
    description: 'Jeu rétro-néon de précision et de rapidité à la souris.',
    categorie: 'souris',
    cycle: 'tous',
    duree: 'GitHub Pages',
    lien: 'https://ariock066.github.io/souris-neon/',
  },
];

/**
 * ----------------------------------------------------------------------------
 * 5. LES DÉFIS DE LA TRAM
 * ----------------------------------------------------------------------------
 */
export const DEFIS_TRAM: DefiTram[] = [
  {
    id: 'defi-c2-clavier',
    numero: 'Défi 01',
    titre: 'Pilote du clavier',
    cycle: 'cycle2',
    niveaux: 'CE1 – CE2',
    objectif: 'Écrire son prénom, sa classe et trois mots du thème de l’espace sans erreur.',
    etapes: [
      'Ouvrir la zone d’entraînement ou le traitement de texte.',
      'Mettre une grande lettre (Majuscule) au début de son prénom.',
      'Laisser un seul espace entre chaque mot.',
      'Relire doucement chaque mot avant d’appeler le professeur.',
    ],
    couleur: 'magenta',
  },
  {
    id: 'defi-c2-souris',
    numero: 'Défi 02',
    titre: 'Explorateur de la souris',
    cycle: 'cycle2',
    niveaux: 'CE1 – CE2',
    objectif: 'Réussir un parcours complet avec le clic gauche et le glisser-déposer.',
    etapes: [
      'Bien poser son index sur le bouton gauche de la souris.',
      'Déplacer le pointeur sans sortir du tapis de souris.',
      'Compléter une série de 5 étoiles dans l’atelier.',
    ],
    couleur: 'cyan',
  },
  {
    id: 'defi-c3-affiche',
    numero: 'Défi 03',
    titre: 'Créateur d’affiche rétro-espace',
    cycle: 'cycle3',
    niveaux: 'CM1 – CM2 – 6ème',
    objectif: 'Créer une courte fiche illustrée avec un titre, trois faits vérifiés et un nom de fichier clair.',
    etapes: [
      'Choisir une planète ou une invention des années 80.',
      'Rédiger 3 phrases simples avec ses propres mots.',
      'Enregistrer le document sous le nom « Prenom_Classe_Defi3 ».',
      'Vérifier la lisibilité du titre et des couleurs.',
    ],
    couleur: 'green',
  },
  {
    id: 'defi-c3-algo',
    numero: 'Défi 04',
    titre: 'Conducteur de la Tram du Futur',
    cycle: 'cycle3',
    niveaux: 'CM1 – CM2 – 6ème',
    objectif: 'Imaginer un algorithme en 5 étapes pour guider la tramway sans obstacle.',
    etapes: [
      'Repérer le point de départ et l’étoile d’arrivée.',
      'Utiliser une boucle « Répéter » quand le même mouvement revient.',
      'Tester ton parcours et corriger la moindre erreur (déboguer).',
    ],
    couleur: 'orange',
  },
];
