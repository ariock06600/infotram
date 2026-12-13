import type { CouleurNiveau } from '../config/emploiDuTemps';

export type TenseId =
  | 'present'
  | 'imparfait'
  | 'futur-simple'
  | 'passe-simple'
  | 'passe-compose'
  | 'futur-anterieur'
  | 'passe-anterieur'
  | 'plus-que-parfait'
  | 'imperatif-present'
  | 'imperatif-passe';

export type ConjugaisonModuleId = TenseId | 'avoir' | 'etre';
export type VerbGroup = 1 | 2 | 3;

export interface TenseMeta {
  id: TenseId;
  nom: string;
  nomCourt: string;
  categorie: 'simples' | 'composes' | 'imperatif';
  niveaux: string;
  mission: string;
  protocole: string;
  memo: string;
  couleur: CouleurNiveau;
  isImperatif: boolean;
}

export interface ModuleCardMeta {
  id: ConjugaisonModuleId;
  titre: string;
  sousTitre: string;
  niveaux: string;
  categorie: 'simples' | 'composes' | 'imperatif-aux';
  couleur: CouleurNiveau;
  isMasterclass?: boolean;
}

export interface VerbDefinition {
  inf: string;
  group: VerbGroup;
  aux: 'avoir' | 'etre';
  participePasse: string;
  present: [string, string, string, string, string, string];
  imparfait: [string, string, string, string, string, string];
  futurSimple: [string, string, string, string, string, string];
  passeSimple: [string, string, string, string, string, string];
  imperatifPresent: [string, string, string];
}

export interface ConjugaisonQuestion {
  verbInf: string;
  group: VerbGroup;
  tenseId: TenseId;
  tenseLabel: string;
  pronounIndex: number; // 0..5 for indicatif, 0..2 for imperatif
  pronounDisplay: string;
  expected: string;
  acceptedAnswers: string[];
}

export const INDICATIF_PRONOUNS = [
  'Je',
  'Tu',
  'Il / Elle',
  'Nous',
  'Vous',
  'Ils / Elles',
] as const;

export const IMPERATIF_PRONOUNS = [
  '2e pers. sing. (Tu)',
  '1re pers. plur. (Nous)',
  '2e pers. plur. (Vous)',
] as const;

export const TENSES_META: Record<TenseId, TenseMeta> = {
  present: {
    id: 'present',
    nom: 'Présent de l’indicatif',
    nomCourt: 'Présent',
    categorie: 'simples',
    niveaux: 'CE1 – 6ème',
    mission: 'Conjuguer tous les verbes au présent',
    protocole: 'Chaque verbe est testé pour les 6 pronoms.',
    memo: '1er gr. : -e, -es, -e, -ons, -ez, -ent · 2e gr. : -is, -is, -it, -issons, -issez, -issent',
    couleur: 'green',
    isImperatif: false,
  },
  imparfait: {
    id: 'imparfait',
    nom: 'Imparfait de l’indicatif',
    nomCourt: 'Imparfait',
    categorie: 'simples',
    niveaux: 'CE2 – 6ème',
    mission: 'Conjuguer à l’imparfait',
    protocole: 'Toutes les personnes seront testées.',
    memo: 'Terminaisons identiques pour tous les groupes : -ais, -ais, -ait, -ions, -iez, -aient',
    couleur: 'cyan',
    isImperatif: false,
  },
  'futur-simple': {
    id: 'futur-simple',
    nom: 'Futur simple',
    nomCourt: 'Futur simple',
    categorie: 'simples',
    niveaux: 'CE2 – 6ème',
    mission: 'Conjuguer au futur simple',
    protocole: 'Chaque verbe sera testé pour les 6 pronoms.',
    memo: 'Terminaisons toujours identiques : -ai, -as, -a, -ons, -ez, -ont (avec le « r » du futur)',
    couleur: 'violet',
    isImperatif: false,
  },
  'passe-simple': {
    id: 'passe-simple',
    nom: 'Passé simple',
    nomCourt: 'Passé simple',
    categorie: 'simples',
    niveaux: 'CM2 – 6ème',
    mission: 'Conjuguer au passé simple',
    protocole: 'Chaque verbe sera testé pour les 6 pronoms.',
    memo: '1er gr. : -ai, -as, -a, -âmes, -âtes, -èrent · 2e gr. : -is, -is, -it, -îmes, -îtes, -irent',
    couleur: 'orange',
    isImperatif: false,
  },
  'passe-compose': {
    id: 'passe-compose',
    nom: 'Passé composé',
    nomCourt: 'Passé composé',
    categorie: 'composes',
    niveaux: 'CE2 – 6ème',
    mission: 'Conjuguer au passé composé',
    protocole: 'Auxiliaire (présent) + participe passé requis.',
    memo: 'Auxiliaire être ou avoir au présent + participe passé (ex : j’ai mangé, je suis allé)',
    couleur: 'green',
    isImperatif: false,
  },
  'futur-anterieur': {
    id: 'futur-anterieur',
    nom: 'Futur antérieur',
    nomCourt: 'Futur antérieur',
    categorie: 'composes',
    niveaux: 'CM2 – 6ème',
    mission: 'Conjuguer au futur antérieur',
    protocole: 'Auxiliaire (futur simple) + participe passé.',
    memo: 'Auxiliaire être ou avoir au futur simple + participe passé (ex : j’aurai fini)',
    couleur: 'magenta',
    isImperatif: false,
  },
  'passe-anterieur': {
    id: 'passe-anterieur',
    nom: 'Passé antérieur',
    nomCourt: 'Passé antérieur',
    categorie: 'composes',
    niveaux: '6ème',
    mission: 'Conjuguer au passé antérieur',
    protocole: 'Auxiliaire (passé simple) + participe passé.',
    memo: 'Auxiliaire être ou avoir au passé simple + participe passé (ex : j’eus parlé, je fus allé)',
    couleur: 'cyan',
    isImperatif: false,
  },
  'plus-que-parfait': {
    id: 'plus-que-parfait',
    nom: 'Plus-que-parfait',
    nomCourt: 'Plus-que-parfait',
    categorie: 'composes',
    niveaux: 'CM2 – 6ème',
    mission: 'Conjuguer au plus-que-parfait',
    protocole: 'Auxiliaire (imparfait) + participe passé.',
    memo: 'Auxiliaire être ou avoir à l’imparfait + participe passé (ex : j’avais chanté, j’étais allé)',
    couleur: 'magenta',
    isImperatif: false,
  },
  'imperatif-present': {
    id: 'imperatif-present',
    nom: 'Impératif présent',
    nomCourt: 'Impératif présent',
    categorie: 'imperatif',
    niveaux: 'CM1 – 6ème',
    mission: 'Conjuguer à l’impératif présent',
    protocole: 'Note : l’impératif ne se conjugue qu’à 3 personnes (sans pronom).',
    memo: 'Pas de « s » à la 2e pers. sing. pour le 1er groupe et aller (mange, parle, va) !',
    couleur: 'green',
    isImperatif: true,
  },
  'imperatif-passe': {
    id: 'imperatif-passe',
    nom: 'Impératif passé',
    nomCourt: 'Impératif passé',
    categorie: 'imperatif',
    niveaux: 'CM2 – 6ème',
    mission: 'Conjuguer à l’impératif passé',
    protocole: 'Auxiliaire (impératif présent) + participe passé (3 personnes).',
    memo: 'aie / ayons / ayez + participe passé (ou sois / soyons / soyez pour aller)',
    couleur: 'violet',
    isImperatif: true,
  },
};

export const TENSE_ORDER: TenseId[] = [
  'present',
  'imparfait',
  'futur-simple',
  'passe-simple',
  'passe-compose',
  'plus-que-parfait',
  'futur-anterieur',
  'passe-anterieur',
  'imperatif-present',
  'imperatif-passe',
];

export const CONJUGAISON_MODULES: ModuleCardMeta[] = [
  // Row 1: Temps simples
  {
    id: 'present',
    titre: 'Présent de l’indicatif',
    sousTitre: 'Groupes 1, 2, 3 et Mélange (30 à 90 Q)',
    niveaux: 'CE1 – 6ème',
    categorie: 'simples',
    couleur: 'green',
  },
  {
    id: 'imparfait',
    titre: 'Imparfait de l’indicatif',
    sousTitre: 'Groupes 1, 2, 3 et Mélange (30 à 90 Q)',
    niveaux: 'CE2 – 6ème',
    categorie: 'simples',
    couleur: 'cyan',
  },
  {
    id: 'futur-simple',
    titre: 'Futur simple',
    sousTitre: 'Groupes 1, 2, 3 et Mélange (30 à 90 Q)',
    niveaux: 'CE2 – 6ème',
    categorie: 'simples',
    couleur: 'violet',
  },
  {
    id: 'passe-simple',
    titre: 'Passé simple',
    sousTitre: 'Groupes 1, 2, 3 et Mélange (30 à 90 Q)',
    niveaux: 'CM2 – 6ème',
    categorie: 'simples',
    couleur: 'orange',
  },
  // Row 2: Temps composés
  {
    id: 'passe-compose',
    titre: 'Passé composé',
    sousTitre: 'Auxiliaire (présent) + participe passé',
    niveaux: 'CE2 – 6ème',
    categorie: 'composes',
    couleur: 'green',
  },
  {
    id: 'futur-anterieur',
    titre: 'Futur antérieur',
    sousTitre: 'Auxiliaire (futur) + participe passé',
    niveaux: 'CM2 – 6ème',
    categorie: 'composes',
    couleur: 'magenta',
  },
  {
    id: 'passe-anterieur',
    titre: 'Passé antérieur',
    sousTitre: 'Auxiliaire (passé simple) + participe passé',
    niveaux: '6ème',
    categorie: 'composes',
    couleur: 'cyan',
  },
  {
    id: 'plus-que-parfait',
    titre: 'Plus-que-parfait',
    sousTitre: 'Auxiliaire (imparfait) + participe passé',
    niveaux: 'CM2 – 6ème',
    categorie: 'composes',
    couleur: 'magenta',
  },
  // Row 3: Impératif & Masterclass Auxiliaires
  {
    id: 'imperatif-present',
    titre: 'Impératif présent',
    sousTitre: '3 personnes : Tu, Nous, Vous (15 à 45 Q)',
    niveaux: 'CM1 – 6ème',
    categorie: 'imperatif-aux',
    couleur: 'green',
  },
  {
    id: 'imperatif-passe',
    titre: 'Impératif passé',
    sousTitre: 'Auxiliaire (impératif) + participe passé',
    niveaux: 'CM2 – 6ème',
    categorie: 'imperatif-aux',
    couleur: 'violet',
  },
  {
    id: 'avoir',
    titre: 'AVOIR — Masterclass',
    sousTitre: 'Les 10 temps du verbe Avoir + Ultra Mélange',
    niveaux: 'CE1 – 6ème',
    categorie: 'imperatif-aux',
    couleur: 'orange',
    isMasterclass: true,
  },
  {
    id: 'etre',
    titre: 'ÊTRE — Masterclass',
    sousTitre: 'Les 10 temps du verbe Être + Ultra Mélange',
    niveaux: 'CE1 – 6ème',
    categorie: 'imperatif-aux',
    couleur: 'cyan',
    isMasterclass: true,
  },
];

export const VERBS_DATABASE: VerbDefinition[] = [
  // Groupe 1
  {
    inf: 'Manger',
    group: 1,
    aux: 'avoir',
    participePasse: 'mangé',
    present: ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'],
    imparfait: ['mangeais', 'mangeais', 'mangeait', 'mangions', 'mangiez', 'mangeaient'],
    futurSimple: ['mangerai', 'mangeras', 'mangera', 'mangerons', 'mangerez', 'mangeront'],
    passeSimple: ['mangeai', 'mangeas', 'mangea', 'mangeâmes', 'mangeâtes', 'mangèrent'],
    imperatifPresent: ['mange', 'mangeons', 'mangez'],
  },
  {
    inf: 'Parler',
    group: 1,
    aux: 'avoir',
    participePasse: 'parlé',
    present: ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'],
    imparfait: ['parlais', 'parlais', 'parlait', 'parlions', 'parliez', 'parlaient'],
    futurSimple: ['parlerai', 'parleras', 'parlera', 'parlerons', 'parlerez', 'parleront'],
    passeSimple: ['parlai', 'parlas', 'parla', 'parlâmes', 'parlâtes', 'parlèrent'],
    imperatifPresent: ['parle', 'parlons', 'parlez'],
  },
  {
    inf: 'Chanter',
    group: 1,
    aux: 'avoir',
    participePasse: 'chanté',
    present: ['chante', 'chantes', 'chante', 'chantons', 'chantez', 'chantent'],
    imparfait: ['chantais', 'chantais', 'chantait', 'chantions', 'chantiez', 'chantaient'],
    futurSimple: ['chanterai', 'chanteras', 'chantera', 'chanterons', 'chanterez', 'chanteront'],
    passeSimple: ['chantai', 'chantas', 'chanta', 'chantâmes', 'chantâtes', 'chantèrent'],
    imperatifPresent: ['chante', 'chantons', 'chantez'],
  },
  {
    inf: 'Jouer',
    group: 1,
    aux: 'avoir',
    participePasse: 'joué',
    present: ['joue', 'joues', 'joue', 'jouons', 'jouez', 'jouent'],
    imparfait: ['jouais', 'jouais', 'jouait', 'jouions', 'jouiez', 'jouaient'],
    futurSimple: ['jouerai', 'joueras', 'jouera', 'jouerons', 'jouerez', 'joueront'],
    passeSimple: ['jouai', 'jouas', 'joua', 'jouâmes', 'jouâtes', 'jouèrent'],
    imperatifPresent: ['joue', 'jouons', 'jouez'],
  },
  {
    inf: 'Aimer',
    group: 1,
    aux: 'avoir',
    participePasse: 'aimé',
    present: ['aime', 'aimes', 'aime', 'aimons', 'aimez', 'aiment'],
    imparfait: ['aimais', 'aimais', 'aimait', 'aimions', 'aimiez', 'aimaient'],
    futurSimple: ['aimerai', 'aimeras', 'aimera', 'aimerons', 'aimerez', 'aimeront'],
    passeSimple: ['aimai', 'aimas', 'aima', 'aimâmes', 'aimâtes', 'aimèrent'],
    imperatifPresent: ['aime', 'aimons', 'aimez'],
  },

  // Groupe 2
  {
    inf: 'Finir',
    group: 2,
    aux: 'avoir',
    participePasse: 'fini',
    present: ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'],
    imparfait: ['finissais', 'finissais', 'finissait', 'finissions', 'finissiez', 'finissaient'],
    futurSimple: ['finirai', 'finiras', 'finira', 'finirons', 'finirez', 'finiront'],
    passeSimple: ['finis', 'finis', 'finit', 'finîmes', 'finîtes', 'finirent'],
    imperatifPresent: ['finis', 'finissons', 'finissez'],
  },
  {
    inf: 'Choisir',
    group: 2,
    aux: 'avoir',
    participePasse: 'choisi',
    present: ['choisis', 'choisis', 'choisit', 'choisissons', 'choisissez', 'choisissent'],
    imparfait: ['choisissais', 'choisissais', 'choisissait', 'choisissions', 'choisissiez', 'choisissaient'],
    futurSimple: ['choisirai', 'choisiras', 'choisira', 'choisirons', 'choisirez', 'choisiront'],
    passeSimple: ['choisis', 'choisis', 'choisit', 'choisîmes', 'choisîtes', 'choisirent'],
    imperatifPresent: ['choisis', 'choisissons', 'choisissez'],
  },
  {
    inf: 'Réussir',
    group: 2,
    aux: 'avoir',
    participePasse: 'réussi',
    present: ['réussis', 'réussis', 'réussit', 'réussissons', 'réussissez', 'réussissent'],
    imparfait: ['réussissais', 'réussissais', 'réussissait', 'réussissions', 'réussissiez', 'réussissaient'],
    futurSimple: ['réussirai', 'réussiras', 'réussira', 'réussirons', 'réussirez', 'réussiront'],
    passeSimple: ['réussis', 'réussis', 'réussit', 'réussîmes', 'réussîtes', 'réussirent'],
    imperatifPresent: ['réussis', 'réussissons', 'réussissez'],
  },
  {
    inf: 'Grandir',
    group: 2,
    aux: 'avoir',
    participePasse: 'grandi',
    present: ['grandis', 'grandis', 'grandit', 'grandissons', 'grandissez', 'grandissent'],
    imparfait: ['grandissais', 'grandissais', 'grandissait', 'grandissions', 'grandissiez', 'grandissaient'],
    futurSimple: ['grandirai', 'grandiras', 'grandira', 'grandirons', 'grandirez', 'grandiront'],
    passeSimple: ['grandis', 'grandis', 'grandit', 'grandîmes', 'grandîtes', 'grandirent'],
    imperatifPresent: ['grandis', 'grandissons', 'grandissez'],
  },
  {
    inf: 'Bâtir',
    group: 2,
    aux: 'avoir',
    participePasse: 'bâti',
    present: ['bâtis', 'bâtis', 'bâtit', 'bâtissons', 'bâtissez', 'bâtissent'],
    imparfait: ['bâtissais', 'bâtissais', 'bâtissait', 'bâtissions', 'bâtissiez', 'bâtissaient'],
    futurSimple: ['bâtirai', 'bâtiras', 'bâtira', 'bâtirons', 'bâtirez', 'bâtiront'],
    passeSimple: ['bâtis', 'bâtis', 'bâtit', 'bâtîmes', 'bâtîtes', 'bâtirent'],
    imperatifPresent: ['bâtis', 'bâtissons', 'bâtissez'],
  },

  // Groupe 3
  {
    inf: 'Être',
    group: 3,
    aux: 'avoir',
    participePasse: 'été',
    present: ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
    imparfait: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'],
    futurSimple: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'],
    passeSimple: ['fus', 'fus', 'fut', 'fûmes', 'fûtes', 'furent'],
    imperatifPresent: ['sois', 'soyons', 'soyez'],
  },
  {
    inf: 'Avoir',
    group: 3,
    aux: 'avoir',
    participePasse: 'eu',
    present: ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
    imparfait: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'],
    futurSimple: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'],
    passeSimple: ['eus', 'eus', 'eut', 'eûmes', 'eûtes', 'eurent'],
    imperatifPresent: ['aie', 'ayons', 'ayez'],
  },
  {
    inf: 'Aller',
    group: 3,
    aux: 'etre',
    participePasse: 'allé',
    present: ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
    imparfait: ['allais', 'allais', 'allait', 'allions', 'alliez', 'allaient'],
    futurSimple: ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'],
    passeSimple: ['allai', 'allas', 'alla', 'allâmes', 'allâtes', 'allèrent'],
    imperatifPresent: ['va', 'allons', 'allez'],
  },
  {
    inf: 'Faire',
    group: 3,
    aux: 'avoir',
    participePasse: 'fait',
    present: ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
    imparfait: ['faisais', 'faisais', 'faisait', 'faisions', 'faisiez', 'faisaient'],
    futurSimple: ['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'],
    passeSimple: ['fis', 'fis', 'fit', 'fîmes', 'fîtes', 'firent'],
    imperatifPresent: ['fais', 'faisons', 'faites'],
  },
  {
    inf: 'Prendre',
    group: 3,
    aux: 'avoir',
    participePasse: 'pris',
    present: ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
    imparfait: ['prenais', 'prenais', 'prenait', 'prenions', 'preniez', 'prenaient'],
    futurSimple: ['prendrai', 'prendras', 'prendra', 'prendrons', 'prendrez', 'prendront'],
    passeSimple: ['pris', 'pris', 'prit', 'prîmes', 'prîtes', 'prirent'],
    imperatifPresent: ['prends', 'prenons', 'prenez'],
  },
];

const AUX_AVOIR = VERBS_DATABASE.find((v) => v.inf === 'Avoir')!;
const AUX_ETRE = VERBS_DATABASE.find((v) => v.inf === 'Être')!;

function needsElision(word: string): boolean {
  return /^[aeiouhyàâäéèêëîïôöùûü]/i.test(word);
}

/**
 * Returns the primary expected conjugation AND all grammatically valid agreement variants
 * (e.g. feminine / polite-vous agreement for verbs conjugated with être like "Aller").
 */
export function conjugateVerb(
  verb: VerbDefinition,
  tenseId: TenseId,
  pronounIndex: number
): { expected: string; acceptedAnswers: string[]; pronounDisplay: string } {
  const auxVerb = verb.aux === 'etre' ? AUX_ETRE : AUX_AVOIR;
  const pp = verb.participePasse;

  const buildCompound = (auxForm: string, isPlural: boolean, isVous: boolean) => {
    if (verb.aux === 'avoir') {
      const form = `${auxForm} ${pp}`;
      return { expected: form, accepted: [form] };
    }
    // Auxiliaire être (ex: aller)
    if (isVous) {
      return {
        expected: `${auxForm} ${pp}s`,
        accepted: [
          `${auxForm} ${pp}s`,
          `${auxForm} ${pp}es`,
          `${auxForm} ${pp}`,
          `${auxForm} ${pp}e`,
        ],
      };
    }
    if (isPlural) {
      return {
        expected: `${auxForm} ${pp}s`,
        accepted: [`${auxForm} ${pp}s`, `${auxForm} ${pp}es`],
      };
    }
    return {
      expected: `${auxForm} ${pp}`,
      accepted: [`${auxForm} ${pp}`, `${auxForm} ${pp}e`],
    };
  };

  if (tenseId === 'imperatif-present') {
    const form = verb.imperatifPresent[pronounIndex];
    return {
      expected: form,
      acceptedAnswers: [form],
      pronounDisplay: IMPERATIF_PRONOUNS[pronounIndex],
    };
  }

  if (tenseId === 'imperatif-passe') {
    const auxForm = auxVerb.imperatifPresent[pronounIndex];
    const isPlural = pronounIndex >= 1;
    const isVous = pronounIndex === 2;
    const comp = buildCompound(auxForm, isPlural, isVous);
    return {
      expected: comp.expected,
      acceptedAnswers: comp.accepted,
      pronounDisplay: IMPERATIF_PRONOUNS[pronounIndex],
    };
  }

  let expected = '';
  let accepted: string[] = [];

  if (tenseId === 'present') {
    expected = verb.present[pronounIndex];
    accepted = [expected];
  } else if (tenseId === 'imparfait') {
    expected = verb.imparfait[pronounIndex];
    accepted = [expected];
  } else if (tenseId === 'futur-simple') {
    expected = verb.futurSimple[pronounIndex];
    accepted = [expected];
  } else if (tenseId === 'passe-simple') {
    expected = verb.passeSimple[pronounIndex];
    accepted = [expected];
  } else if (tenseId === 'passe-compose') {
    const comp = buildCompound(
      auxVerb.present[pronounIndex],
      pronounIndex >= 3,
      pronounIndex === 4
    );
    expected = comp.expected;
    accepted = comp.accepted;
  } else if (tenseId === 'plus-que-parfait') {
    const comp = buildCompound(
      auxVerb.imparfait[pronounIndex],
      pronounIndex >= 3,
      pronounIndex === 4
    );
    expected = comp.expected;
    accepted = comp.accepted;
  } else if (tenseId === 'futur-anterieur') {
    const comp = buildCompound(
      auxVerb.futurSimple[pronounIndex],
      pronounIndex >= 3,
      pronounIndex === 4
    );
    expected = comp.expected;
    accepted = comp.accepted;
  } else {
    // passe-anterieur
    const comp = buildCompound(
      auxVerb.passeSimple[pronounIndex],
      pronounIndex >= 3,
      pronounIndex === 4
    );
    expected = comp.expected;
    accepted = comp.accepted;
  }

  const pronounDisplay =
    pronounIndex === 0 && needsElision(expected)
      ? 'J’'
      : INDICATIF_PRONOUNS[pronounIndex];

  return { expected, acceptedAnswers: accepted, pronounDisplay };
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildTenseDeck(
  tenseId: TenseId,
  mode: 1 | 2 | 3 | 'mix'
): ConjugaisonQuestion[] {
  const pool =
    mode === 'mix'
      ? VERBS_DATABASE
      : VERBS_DATABASE.filter((v) => v.group === mode);
  const meta = TENSES_META[tenseId];
  const pronounCount = meta.isImperatif ? 3 : 6;
  const deck: ConjugaisonQuestion[] = [];

  for (const verb of pool) {
    for (let pIdx = 0; pIdx < pronounCount; pIdx++) {
      const res = conjugateVerb(verb, tenseId, pIdx);
      deck.push({
        verbInf: verb.inf,
        group: verb.group,
        tenseId,
        tenseLabel: meta.nomCourt,
        pronounIndex: pIdx,
        pronounDisplay: res.pronounDisplay,
        expected: res.expected,
        acceptedAnswers: res.acceptedAnswers,
      });
    }
  }

  return shuffle(deck);
}

export function buildMasterclassDeck(
  verbKey: 'avoir' | 'etre',
  selection: TenseId | 'ultra'
): ConjugaisonQuestion[] {
  const verb = verbKey === 'avoir' ? AUX_AVOIR : AUX_ETRE;
  const tenses = selection === 'ultra' ? TENSE_ORDER : [selection];
  const deck: ConjugaisonQuestion[] = [];

  for (const tId of tenses) {
    const meta = TENSES_META[tId];
    const pronounCount = meta.isImperatif ? 3 : 6;
    for (let pIdx = 0; pIdx < pronounCount; pIdx++) {
      const res = conjugateVerb(verb, tId, pIdx);
      deck.push({
        verbInf: verb.inf,
        group: verb.group,
        tenseId: tId,
        tenseLabel: meta.nomCourt,
        pronounIndex: pIdx,
        pronounDisplay: res.pronounDisplay,
        expected: res.expected,
        acceptedAnswers: res.acceptedAnswers,
      });
    }
  }

  return shuffle(deck);
}

export function normalizeConjugationInput(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[’']/g, "'");
}

export function isConjugationCorrect(
  userInput: string,
  question: ConjugaisonQuestion
): boolean {
  const cleaned = normalizeConjugationInput(userInput);
  if (!cleaned) return false;
  return question.acceptedAnswers.some(
    (ans) => normalizeConjugationInput(ans) === cleaned
  );
}
