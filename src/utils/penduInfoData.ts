export type PenduNiveau = 'facile' | 'moyen' | 'expert';
export type PenduFilter = 'tous' | PenduNiveau;

export type PenduCategorie =
  | 'Matériel'
  | 'Bureau & Fichiers'
  | 'Internet & Réseau'
  | 'Programmation'
  | 'Sécurité & Culture';

export interface PenduWord {
  id: string;
  mot: string;
  definition: string;
  categorie: PenduCategorie;
  niveau: PenduNiveau;
}

export const PENDU_MAX_ERRORS = 7;

export const PENDU_NIVEAU_LABELS: Record<PenduFilter, string> = {
  tous: 'Tous les niveaux',
  facile: 'CE1 – CE2',
  moyen: 'CM1 – CM2',
  expert: 'CM2 – 6ème',
};

export const AZERTY_ROWS: string[][] = [
  ['A', 'Z', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
  ['Q', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'M'],
  ['W', 'X', 'C', 'V', 'B', 'N'],
];

/**
 * Normalizes a single French character (strips accents and uppercases).
 * Example: 'é' -> 'E', 'ç' -> 'C', 'ê' -> 'E'.
 */
export function normalizeLetter(ch: string): string {
  return ch
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase();
}

export function normalizeWord(word: string): string {
  return normalizeLetter(word).replace(/[^A-Z]/g, '');
}

export const PENDU_WORDS: PenduWord[] = [
  // ==========================================================================
  // CE1 – CE2 (20 mots) : Matériel courant et bases de l'informatique
  // ==========================================================================
  {
    id: 'ecran',
    mot: 'ÉCRAN',
    definition: 'Surface lumineuse qui affiche les images, les textes et les jeux.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'souris',
    mot: 'SOURIS',
    definition: 'Petit appareil qu’on déplace avec la main pour bouger la flèche et cliquer.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'clavier',
    mot: 'CLAVIER',
    definition: 'Ensemble de touches avec des lettres et des chiffres pour écrire.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'touche',
    mot: 'TOUCHE',
    definition: 'Petit bouton sur lequel on appuie pour taper une lettre ou un symbole.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'robot',
    mot: 'ROBOT',
    definition: 'Machine automatique capable d’obéir à des instructions.',
    categorie: 'Programmation',
    niveau: 'facile',
  },
  {
    id: 'image',
    mot: 'IMAGE',
    definition: 'Dessin ou illustration que l’on peut voir et enregistrer sur l’ordinateur.',
    categorie: 'Bureau & Fichiers',
    niveau: 'facile',
  },
  {
    id: 'video',
    mot: 'VIDÉO',
    definition: 'Film animé que l’on peut regarder sur un ordinateur ou une tablette.',
    categorie: 'Bureau & Fichiers',
    niveau: 'facile',
  },
  {
    id: 'audio',
    mot: 'AUDIO',
    definition: 'Tout ce qui concerne le son, la voix ou la musique sur une machine.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'cable',
    mot: 'CÂBLE',
    definition: 'Fil protégé qui relie deux appareils ou apporte l’électricité.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'prise',
    mot: 'PRISE',
    definition: 'Endroit dans le mur ou sur l’ordinateur où l’on branche un fil.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'icone',
    mot: 'ICÔNE',
    definition: 'Petite image sur laquelle on clique pour lancer un jeu ou un outil.',
    categorie: 'Bureau & Fichiers',
    niveau: 'facile',
  },
  {
    id: 'photo',
    mot: 'PHOTO',
    definition: 'Cliché pris avec un appareil ou une tablette pour garder un souvenir.',
    categorie: 'Bureau & Fichiers',
    niveau: 'facile',
  },
  {
    id: 'texte',
    mot: 'TEXTE',
    definition: 'Suite de mots et de phrases que l’on tape dans un document.',
    categorie: 'Bureau & Fichiers',
    niveau: 'facile',
  },
  {
    id: 'espace',
    mot: 'ESPACE',
    definition: 'La plus longue barre tout en bas du clavier, qui sépare deux mots.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'entree',
    mot: 'ENTRÉE',
    definition: 'Grosse touche qui sert à valider ou à aller à la ligne suivante.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'clic',
    mot: 'CLIC',
    definition: 'Action rapide d’appuyer sur un bouton de la souris pour choisir.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'casque',
    mot: 'CASQUE',
    definition: 'Objet que l’on pose sur les oreilles pour écouter sans déranger la classe.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'micro',
    mot: 'MICRO',
    definition: 'Accessoire qui capte ta voix pour l’enregistrer ou parler en ligne.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'fleche',
    mot: 'FLÈCHE',
    definition: 'Petit pointeur qui bouge à l’écran ou touches de direction en bas à droite.',
    categorie: 'Matériel',
    niveau: 'facile',
  },
  {
    id: 'code',
    mot: 'CODE',
    definition: 'Suite d’ordres écrits dans un langage spécial pour faire agir une machine.',
    categorie: 'Programmation',
    niveau: 'facile',
  },

  // ==========================================================================
  // CM1 – CM2 (20 mots) : Bureau, fichiers, périphériques et internet
  // ==========================================================================
  {
    id: 'ordinateur',
    mot: 'ORDINATEUR',
    definition: 'Machine électronique capable de calculer, afficher et traiter des informations.',
    categorie: 'Matériel',
    niveau: 'moyen',
  },
  {
    id: 'imprimante',
    mot: 'IMPRIMANTE',
    definition: 'Appareil qui transfère sur une feuille de papier ce qui est à l’écran.',
    categorie: 'Matériel',
    niveau: 'moyen',
  },
  {
    id: 'tablette',
    mot: 'TABLETTE',
    definition: 'Appareil plat avec un écran tactile que l’on utilise directement avec les doigts.',
    categorie: 'Matériel',
    niveau: 'moyen',
  },
  {
    id: 'portable',
    mot: 'PORTABLE',
    definition: 'Ordinateur pliable équipé d’une batterie que l’on peut transporter partout.',
    categorie: 'Matériel',
    niveau: 'moyen',
  },
  {
    id: 'dossier',
    mot: 'DOSSIER',
    definition: 'Boîte virtuelle jaune dans laquelle on range plusieurs documents ensemble.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'fichier',
    mot: 'FICHIER',
    definition: 'Document enregistré sur la machine : texte, dessin, musique ou tableau.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'fenetre',
    mot: 'FENÊTRE',
    definition: 'Cadre rectangulaire qui s’ouvre à l’écran pour afficher un logiciel.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'bureau',
    mot: 'BUREAU',
    definition: 'Écran principal qui apparaît au démarrage avec le fond d’écran et les raccourcis.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'corbeille',
    mot: 'CORBEILLE',
    definition: 'Poubelle virtuelle où vont les documents que l’on souhaite effacer.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'internet',
    mot: 'INTERNET',
    definition: 'Immense réseau mondial qui relie des milliards d’appareils entre eux.',
    categorie: 'Internet & Réseau',
    niveau: 'moyen',
  },
  {
    id: 'reseau',
    mot: 'RÉSEAU',
    definition: 'Ensemble d’ordinateurs connectés ensemble pour échanger des informations.',
    categorie: 'Internet & Réseau',
    niveau: 'moyen',
  },
  {
    id: 'navigateur',
    mot: 'NAVIGATEUR',
    definition: 'Logiciel comme Firefox ou Chrome qui permet de visiter des pages web.',
    categorie: 'Internet & Réseau',
    niveau: 'moyen',
  },
  {
    id: 'lien',
    mot: 'LIEN',
    definition: 'Texte ou bouton cliquable qui transporte tout de suite vers une autre page.',
    categorie: 'Internet & Réseau',
    niveau: 'moyen',
  },
  {
    id: 'courriel',
    mot: 'COURRIEL',
    definition: 'Lettre électronique envoyée par internet d’une boîte aux lettres à une autre.',
    categorie: 'Internet & Réseau',
    niveau: 'moyen',
  },
  {
    id: 'logiciel',
    mot: 'LOGICIEL',
    definition: 'Application installée sur l’ordinateur pour écrire, dessiner ou jouer.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'webcam',
    mot: 'WEBCAM',
    definition: 'Petite caméra placée au-dessus de l’écran pour filmer et faire des appels.',
    categorie: 'Matériel',
    niveau: 'moyen',
  },
  {
    id: 'scanner',
    mot: 'SCANNER',
    definition: 'Appareil qui numérise une feuille papier pour la transformer en image.',
    categorie: 'Matériel',
    niveau: 'moyen',
  },
  {
    id: 'curseur',
    mot: 'CURSEUR',
    definition: 'Petit trait clignotant qui montre exactement où la prochaine lettre va s’écrire.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'copier',
    mot: 'COPIER',
    definition: 'Commande qui garde un texte ou une image en mémoire pour le dupliquer ailleurs.',
    categorie: 'Bureau & Fichiers',
    niveau: 'moyen',
  },
  {
    id: 'onglet',
    mot: 'ONGLET',
    definition: 'Petite languette en haut du navigateur permettant d’ouvrir plusieurs pages à la fois.',
    categorie: 'Internet & Réseau',
    niveau: 'moyen',
  },

  // ==========================================================================
  // CM2 – 6ème (20 mots) : Programmation, architecture et cybersécurité
  // ==========================================================================
  {
    id: 'algorithme',
    mot: 'ALGORITHME',
    definition: 'Suite précise d’étapes ordonnées permettant de résoudre un problème.',
    categorie: 'Programmation',
    niveau: 'expert',
  },
  {
    id: 'programme',
    mot: 'PROGRAMME',
    definition: 'Ensemble complet d’instructions écrites pour qu’une machine réalise une tâche.',
    categorie: 'Programmation',
    niveau: 'expert',
  },
  {
    id: 'boucle',
    mot: 'BOUCLE',
    definition: 'Structure qui répète automatiquement plusieurs fois les mêmes instructions.',
    categorie: 'Programmation',
    niveau: 'expert',
  },
  {
    id: 'condition',
    mot: 'CONDITION',
    definition: 'Test logique « SI… ALORS… SINON » qui permet de choisir entre deux actions.',
    categorie: 'Programmation',
    niveau: 'expert',
  },
  {
    id: 'variable',
    mot: 'VARIABLE',
    definition: 'Boîte mémoire nommée qui conserve un score ou une valeur qui peut changer.',
    categorie: 'Programmation',
    niveau: 'expert',
  },
  {
    id: 'pixel',
    mot: 'PIXEL',
    definition: 'Tout petit point lumineux coloré : des millions forment une image à l’écran.',
    categorie: 'Matériel',
    niveau: 'expert',
  },
  {
    id: 'processeur',
    mot: 'PROCESSEUR',
    definition: 'Puce électronique centrale qui exécute tous les calculs : le cerveau de la machine.',
    categorie: 'Matériel',
    niveau: 'expert',
  },
  {
    id: 'memoire',
    mot: 'MÉMOIRE',
    definition: 'Composant qui stocke les informations, soit temporairement (RAM), soit durablement.',
    categorie: 'Matériel',
    niveau: 'expert',
  },
  {
    id: 'serveur',
    mot: 'SERVEUR',
    definition: 'Ordinateur très puissant allumé jour et nuit qui héberge des sites web et des jeux.',
    categorie: 'Internet & Réseau',
    niveau: 'expert',
  },
  {
    id: 'routeur',
    mot: 'ROUTEUR',
    definition: 'Boîtier qui distribue la connexion internet à tous les appareils de l’école ou la maison.',
    categorie: 'Internet & Réseau',
    niveau: 'expert',
  },
  {
    id: 'wifi',
    mot: 'WIFI',
    definition: 'Technologie sans fil qui utilise des ondes radio pour se connecter à internet.',
    categorie: 'Internet & Réseau',
    niveau: 'expert',
  },
  {
    id: 'bluetooth',
    mot: 'BLUETOOTH',
    definition: 'Connexion sans fil à courte distance pour relier une enceinte ou une manette.',
    categorie: 'Internet & Réseau',
    niveau: 'expert',
  },
  {
    id: 'antivirus',
    mot: 'ANTIVIRUS',
    definition: 'Programme bouclier qui repère et bloque les logiciels dangereux sur l’ordinateur.',
    categorie: 'Sécurité & Culture',
    niveau: 'expert',
  },
  {
    id: 'parefeu',
    mot: 'PAREFEU',
    definition: 'Barrière de sécurité qui filtre les connexions entrantes et sortantes sur le réseau.',
    categorie: 'Sécurité & Culture',
    niveau: 'expert',
  },
  {
    id: 'binaire',
    mot: 'BINAIRE',
    definition: 'Langage de base des ordinateurs qui n’utilise que deux chiffres : 0 et 1.',
    categorie: 'Programmation',
    niveau: 'expert',
  },
  {
    id: 'octet',
    mot: 'OCTET',
    definition: 'Unité de mesure de la taille d’un document, composée de 8 bits.',
    categorie: 'Sécurité & Culture',
    niveau: 'expert',
  },
  {
    id: 'capteur',
    mot: 'CAPTEUR',
    definition: 'Élément électronique qui mesure la lumière, la distance ou la température pour un robot.',
    categorie: 'Matériel',
    niveau: 'expert',
  },
  {
    id: 'numerique',
    mot: 'NUMÉRIQUE',
    definition: 'Qualifie tout ce qui fonctionne avec des données informatiques plutôt que sur papier.',
    categorie: 'Sécurité & Culture',
    niveau: 'expert',
  },
  {
    id: 'tableur',
    mot: 'TABLEUR',
    definition: 'Outil composé de lignes et de colonnes pour faire des tableaux et des graphiques.',
    categorie: 'Bureau & Fichiers',
    niveau: 'expert',
  },
  {
    id: 'avatar',
    mot: 'AVATAR',
    definition: 'Petit personnage ou dessin que l’on choisit pour se représenter sans montrer son visage.',
    categorie: 'Sécurité & Culture',
    niveau: 'expert',
  },
];

export interface PenduRoundState {
  maskedLetters: (string | null)[];
  wrongLetters: string[];
  correctLetters: string[];
  wrongCount: number;
  remainingLives: number;
  status: 'playing' | 'won' | 'lost';
}

export function getWordsForFilter(filter: PenduFilter): PenduWord[] {
  if (filter === 'tous') return PENDU_WORDS;
  return PENDU_WORDS.filter((w) => w.niveau === filter);
}

export function evaluatePenduState(
  word: string,
  guessedLetters: string[],
  maxErrors: number = PENDU_MAX_ERRORS
): PenduRoundState {
  const uniqueGuessed = Array.from(
    new Set(guessedLetters.map(normalizeLetter).filter((c) => /^[A-Z]$/.test(c)))
  );
  const chars = Array.from(word);
  const normalizedChars = chars.map(normalizeLetter);
  const wordLetterSet = new Set(normalizedChars);

  const correctLetters = uniqueGuessed.filter((l) => wordLetterSet.has(l));
  const wrongLetters = uniqueGuessed.filter((l) => !wordLetterSet.has(l));
  const wrongCount = wrongLetters.length;
  const remainingLives = Math.max(0, maxErrors - wrongCount);

  const correctSet = new Set(correctLetters);
  const maskedLetters = chars.map((ch, idx) =>
    correctSet.has(normalizedChars[idx]) ? ch : null
  );

  const allRevealed = maskedLetters.every((slot) => slot !== null);
  const status: PenduRoundState['status'] = allRevealed
    ? 'won'
    : wrongCount >= maxErrors
    ? 'lost'
    : 'playing';

  return {
    maskedLetters,
    wrongLetters,
    correctLetters,
    wrongCount,
    remainingLives,
    status,
  };
}

export function pickNextWord(
  filter: PenduFilter,
  usedIds: string[],
  rng: () => number = Math.random
): { word: PenduWord; resetUsed: boolean } {
  const pool = getWordsForFilter(filter);
  const unused = pool.filter((w) => !usedIds.includes(w.id));
  if (unused.length > 0) {
    const idx = Math.floor(rng() * unused.length);
    return { word: unused[idx], resetUsed: false };
  }
  const idx = Math.floor(rng() * pool.length);
  return { word: pool[idx], resetUsed: true };
}

export function pickHintLetter(
  word: string,
  guessedLetters: string[],
  rng: () => number = Math.random
): string | null {
  const guessedSet = new Set(guessedLetters.map(normalizeLetter));
  const remaining = Array.from(
    new Set(
      Array.from(word)
        .map(normalizeLetter)
        .filter((ch) => /^[A-Z]$/.test(ch) && !guessedSet.has(ch))
    )
  );
  if (remaining.length === 0) return null;
  return remaining[Math.floor(rng() * remaining.length)];
}
