export interface Fraction {
  num: number;
  den: number;
}

export type FractionGameType = 'miam' | 'duel' | 'atelier';
export type FractionShape = 'pizza' | 'chocolat' | 'fiole';
export type MiamTheme = 'pizzas' | 'chocolats' | 'melange';
export type MiamAgeLevel = 'ce2' | 'cm1' | 'cm2' | '6eme';
export type DuelMode = 'visuel' | 'mixte' | 'chiffres';
export type ComparisonOperator = '<' | '=' | '>';
export type AtelierWorldId = 'pizzeria' | 'chocolaterie' | 'labo';

export interface MiamLevelMeta {
  id: MiamAgeLevel;
  label: string;
  sousTitre: string;
  showWordHint: boolean;
}

export const MIAM_LEVELS: MiamLevelMeta[] = [
  {
    id: 'ce2',
    label: 'CE2',
    sousTitre: 'Demis, tiers, quarts',
    showWordHint: true,
  },
  {
    id: 'cm1',
    label: 'CM1',
    sousTitre: 'Jusqu’aux huitièmes',
    showWordHint: true,
  },
  {
    id: 'cm2',
    label: 'CM2',
    sousTitre: 'Dixièmes, douzièmes & équivalences',
    showWordHint: false,
  },
  {
    id: '6eme',
    label: '6ème',
    sousTitre: 'Équivalences expertes',
    showWordHint: false,
  },
];

export interface MiamQuestion {
  kind: 'read' | 'build';
  shape: 'pizza' | 'chocolat';
  target: Fraction;
  /** Number of visual parts drawn on the pizza/chocolate (equals target.den in CE2/CM1; can be a multiple in CM2/6ème for equivalence challenges). */
  visualDen: number;
  /** Exact number of visual parts representing target on a visualDen grid. */
  expectedParts: number;
  isEquivalenceChallenge: boolean;
  choices: Fraction[]; // Used in 'read' mode (4 choices including target)
}

export interface DuelQuestion {
  mode: DuelMode;
  shape: 'pizza' | 'chocolat';
  left: Fraction;
  right: Fraction;
  answer: ComparisonOperator;
  explication: string;
}

export interface AtelierWorldMeta {
  id: AtelierWorldId;
  numero: number;
  titre: string;
  sousTitre: string;
  niveaux: string;
  shape: FractionShape;
  denominators: number[];
  couleur: 'orange' | 'violet' | 'green';
  winsToUnlockNext: number;
}

export interface AtelierQuestion {
  world: AtelierWorldId;
  shape: FractionShape;
  kind: 'addition' | 'soustraction' | 'equivalence' | 'complement';
  prompt: string;
  left: Fraction;
  right?: Fraction;
  operator?: '+' | '−';
  targetDen: number;
  expectedNum: number;
  choices: number[]; // 4 distinct numerator choices including expectedNum
  explication: string;
}

export const ATELIER_WORLDS: AtelierWorldMeta[] = [
  {
    id: 'pizzeria',
    numero: 1,
    titre: 'La Pizzeria',
    sousTitre: 'Les demis, quarts et huitièmes',
    niveaux: 'CE2 – CM1',
    shape: 'pizza',
    denominators: [2, 4, 8],
    couleur: 'orange',
    winsToUnlockNext: 5,
  },
  {
    id: 'chocolaterie',
    numero: 2,
    titre: 'La Chocolaterie',
    sousTitre: 'Les tiers, sixièmes et douzièmes',
    niveaux: 'CM1 – CM2',
    shape: 'chocolat',
    denominators: [3, 6, 12],
    couleur: 'violet',
    winsToUnlockNext: 5,
  },
  {
    id: 'labo',
    numero: 3,
    titre: 'Le Labo Magique',
    sousTitre: 'Les cinquièmes, dixièmes et vingtièmes',
    niveaux: 'CM2 – 6ème',
    shape: 'fiole',
    denominators: [5, 10, 20],
    couleur: 'green',
    winsToUnlockNext: 5,
  },
];

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pick<T>(arr: readonly T[]): T {
  return arr[randInt(0, arr.length - 1)];
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function simplifyFraction(f: Fraction): Fraction {
  if (f.num === 0) return { num: 0, den: 1 };
  const d = gcd(f.num, f.den);
  return { num: f.num / d, den: f.den / d };
}

export function compareFractions(a: Fraction, b: Fraction): ComparisonOperator {
  const lhs = a.num * b.den;
  const rhs = b.num * a.den;
  if (lhs < rhs) return '<';
  if (lhs > rhs) return '>';
  return '=';
}

export function areEquivalentFractions(a: Fraction, b: Fraction): boolean {
  return a.num * b.den === b.num * a.den;
}

export function addFractions(a: Fraction, b: Fraction): Fraction {
  return simplifyFraction({
    num: a.num * b.den + b.num * a.den,
    den: a.den * b.den,
  });
}

export function subtractFractions(a: Fraction, b: Fraction): Fraction {
  return simplifyFraction({
    num: a.num * b.den - b.num * a.den,
    den: a.den * b.den,
  });
}

const NUM_WORDS: Record<number, string> = {
  0: 'zéro',
  1: 'un',
  2: 'deux',
  3: 'trois',
  4: 'quatre',
  5: 'cinq',
  6: 'six',
  7: 'sept',
  8: 'huit',
  9: 'neuf',
  10: 'dix',
  11: 'onze',
  12: 'douze',
  13: 'treize',
  14: 'quatorze',
  15: 'quinze',
  16: 'seize',
  17: 'dix-sept',
  18: 'dix-huit',
  19: 'dix-neuf',
  20: 'vingt',
};

const DEN_WORDS_SINGULAR: Record<number, string> = {
  2: 'demi',
  3: 'tiers',
  4: 'quart',
  5: 'cinquième',
  6: 'sixième',
  7: 'septième',
  8: 'huitième',
  9: 'neuvième',
  10: 'dixième',
  12: 'douzième',
  20: 'vingtième',
};

export function fractionToFrenchWords(f: Fraction): string {
  const numWord = NUM_WORDS[f.num] ?? String(f.num);
  const baseDen = DEN_WORDS_SINGULAR[f.den] ?? `${f.den}e`;
  if (f.num <= 1 || baseDen === 'tiers') {
    return `${numWord} ${baseDen}`;
  }
  return `${numWord} ${baseDen}s`;
}

// ============================================================================
// 1. MIAM LES FRACTIONS ! (4 niveaux progressifs CE2 -> CM1 -> CM2 -> 6ème)
// ============================================================================
const EQUIVALENCE_BUILD_CM2: { target: Fraction; visualDen: number }[] = [
  { target: { num: 1, den: 2 }, visualDen: 6 },
  { target: { num: 1, den: 2 }, visualDen: 8 },
  { target: { num: 1, den: 2 }, visualDen: 10 },
  { target: { num: 1, den: 3 }, visualDen: 6 },
  { target: { num: 2, den: 3 }, visualDen: 6 },
  { target: { num: 1, den: 4 }, visualDen: 8 },
  { target: { num: 3, den: 4 }, visualDen: 8 },
];

const EQUIVALENCE_BUILD_6EME: { target: Fraction; visualDen: number }[] = [
  ...EQUIVALENCE_BUILD_CM2,
  { target: { num: 1, den: 3 }, visualDen: 12 },
  { target: { num: 2, den: 3 }, visualDen: 12 },
  { target: { num: 1, den: 4 }, visualDen: 12 },
  { target: { num: 3, den: 4 }, visualDen: 12 },
  { target: { num: 2, den: 5 }, visualDen: 10 },
  { target: { num: 3, den: 5 }, visualDen: 10 },
  { target: { num: 5, den: 6 }, visualDen: 12 },
];

export function generateMiamQuestion(
  theme: MiamTheme,
  ageLevel: MiamAgeLevel,
  forceKind?: 'read' | 'build'
): MiamQuestion {
  const shape: 'pizza' | 'chocolat' =
    theme === 'pizzas'
      ? 'pizza'
      : theme === 'chocolats'
        ? 'chocolat'
        : Math.random() < 0.5
          ? 'pizza'
          : 'chocolat';

  const kind: 'read' | 'build' = forceKind ?? (Math.random() < 0.5 ? 'read' : 'build');

  // CM2 & 6ème equivalence challenges (reduced fraction on a finer grid!)
  const useEquivalence =
    (ageLevel === 'cm2' && Math.random() < 0.45) ||
    (ageLevel === '6eme' && Math.random() < 0.75);

  let target: Fraction;
  let visualDen: number;
  let expectedParts: number;
  let isEquivalenceChallenge = false;
  let dens: number[];

  if (ageLevel === 'ce2') {
    dens = [2, 3, 4];
  } else if (ageLevel === 'cm1') {
    dens = shape === 'pizza' ? [3, 4, 6, 8] : [3, 4, 5, 6, 8];
  } else if (ageLevel === 'cm2') {
    dens = [4, 5, 6, 8, 10, 12];
  } else {
    dens = [6, 8, 10, 12];
  }

  if (useEquivalence) {
    const pool = ageLevel === '6eme' ? EQUIVALENCE_BUILD_6EME : EQUIVALENCE_BUILD_CM2;
    const item = pick(pool);
    target = item.target;
    visualDen = item.visualDen;
    expectedParts = (target.num * visualDen) / target.den;
    isEquivalenceChallenge = true;
  } else {
    const den = pick(dens);
    const maxNum = ageLevel === 'ce2' ? Math.max(1, den - 1) : den;
    const num = randInt(1, maxNum);
    target = { num, den };
    visualDen = den;
    expectedParts = num;
  }

  // Generate 3 distinct distractors that are NOT mathematically equivalent to target
  const choices: Fraction[] = [target];
  const candidatePool: Fraction[] = [];

  for (let n = 1; n <= target.den; n++) {
    if (n !== target.num) candidatePool.push({ num: n, den: target.den });
  }
  if (isEquivalenceChallenge) {
    // Include plausible distractors on visualDen (wrong count!)
    for (const delta of [-2, -1, 1, 2]) {
      const n = expectedParts + delta;
      if (n >= 1 && n <= visualDen) {
        candidatePool.push({ num: n, den: visualDen });
      }
    }
  }
  if (target.num !== target.den && target.num >= 2 && target.num <= 12) {
    candidatePool.push({ num: target.den, den: target.num });
  }
  for (const d of dens) {
    if (d !== target.den && target.num <= d) {
      candidatePool.push({ num: target.num, den: d });
    }
  }

  for (const cand of shuffle(candidatePool)) {
    if (choices.length >= 4) break;
    const duplicateExact = choices.some(
      (c) => c.num === cand.num && c.den === cand.den
    );
    const duplicateValue = choices.some((c) => areEquivalentFractions(c, cand));
    if (!duplicateExact && !duplicateValue) {
      choices.push(cand);
    }
  }

  let guard = 1;
  while (choices.length < 4 && guard < 40) {
    const d = pick([2, 3, 4, 5, 6, 8, 10, 12]);
    const n = randInt(1, d);
    const cand = { num: n, den: d };
    if (!choices.some((c) => areEquivalentFractions(c, cand))) {
      choices.push(cand);
    }
    guard++;
  }

  return {
    kind,
    shape,
    target,
    visualDen,
    expectedParts,
    isEquivalenceChallenge,
    choices: shuffle(choices),
  };
}

// ============================================================================
// 2. DUEL DE FRACTIONS (Comparaison <, =, > — 3 niveaux progressifs)
// ============================================================================
const EQUIVALENT_PAIRS_MIXTE: [Fraction, Fraction][] = [
  [{ num: 1, den: 2 }, { num: 2, den: 4 }],
  [{ num: 1, den: 2 }, { num: 3, den: 6 }],
  [{ num: 1, den: 2 }, { num: 4, den: 8 }],
  [{ num: 1, den: 3 }, { num: 2, den: 6 }],
  [{ num: 2, den: 3 }, { num: 4, den: 6 }],
  [{ num: 3, den: 4 }, { num: 6, den: 8 }],
  [{ num: 1, den: 4 }, { num: 2, den: 8 }],
  [{ num: 2, den: 5 }, { num: 4, den: 10 }],
];

function buildDuelExplanation(
  left: Fraction,
  right: Fraction,
  answer: ComparisonOperator
): string {
  const sym =
    answer === '='
      ? 'est égale à'
      : answer === '>'
        ? 'est plus grande que'
        : 'est plus petite que';
  if (answer === '=') {
    return `${left.num}/${left.den} et ${right.num}/${right.den} représentent exactement la même quantité !`;
  }
  if (left.den === right.den) {
    return `Les parts ont la même taille (/${left.den}) : ${left.num}/${left.den} ${sym} ${right.num}/${right.den}.`;
  }
  if (left.num === right.num) {
    return `Même nombre de parts (${left.num}), mais plus le dénominateur est petit, plus chaque part est grande !`;
  }
  if (left.num > left.den && right.num <= right.den) {
    return `${left.num}/${left.den} est plus grande que 1 entier, alors que ${right.num}/${right.den} est plus petite ou égale à 1.`;
  }
  if (right.num > right.den && left.num <= left.den) {
    return `${right.num}/${right.den} est plus grande que 1 entier, alors que ${left.num}/${left.den} est plus petite ou égale à 1.`;
  }
  return `${left.num}/${left.den} ${sym} ${right.num}/${right.den}.`;
}

export function generateDuelQuestion(mode: DuelMode): DuelQuestion {
  const shape: 'pizza' | 'chocolat' = Math.random() < 0.5 ? 'pizza' : 'chocolat';
  let left: Fraction;
  let right: Fraction;

  if (mode === 'visuel') {
    const roll = Math.random();
    if (roll < 0.28) {
      const [a, b] = pick(EQUIVALENT_PAIRS_MIXTE.slice(0, 6));
      left = Math.random() < 0.5 ? a : b;
      right = left === a ? b : a;
    } else if (roll < 0.65) {
      const den = pick([3, 4, 5, 6, 8]);
      const n1 = randInt(1, den - 1);
      let n2 = randInt(1, den - 1);
      while (n2 === n1) n2 = randInt(1, den - 1);
      left = { num: n1, den };
      right = { num: n2, den };
    } else {
      const dens = [2, 3, 4, 6, 8];
      left = { num: 1, den: 2 };
      right = { num: 1, den: 4 };
      for (let attempt = 0; attempt < 25; attempt++) {
        const d1 = pick(dens);
        const d2 = pick(dens);
        const n1 = randInt(1, d1 - 1);
        const n2 = randInt(1, d2 - 1);
        if (Math.abs(n1 / d1 - n2 / d2) >= 0.14) {
          left = { num: n1, den: d1 };
          right = { num: n2, den: d2 };
          break;
        }
      }
    }
  } else if (mode === 'mixte') {
    const roll = Math.random();
    if (roll < 0.3) {
      const [a, b] = pick(EQUIVALENT_PAIRS_MIXTE);
      left = Math.random() < 0.5 ? a : b;
      right = left === a ? b : a;
    } else if (roll < 0.65) {
      const num = randInt(1, 3);
      const validDens = [3, 4, 5, 6, 8, 10].filter((d) => d > num);
      const d1 = pick(validDens);
      let d2 = pick(validDens);
      while (d2 === d1) d2 = pick(validDens);
      left = { num, den: d1 };
      right = { num, den: d2 };
    } else {
      const den = pick([4, 6, 8, 10]);
      const n1 = randInt(1, den - 1);
      let n2 = randInt(1, den - 1);
      while (n2 === n1) n2 = randInt(1, den - 1);
      left = { num: n1, den };
      right = { num: n2, den };
    }
  } else {
    const roll = Math.random();
    if (roll < 0.28) {
      const pairs: [Fraction, Fraction][] = [
        ...EQUIVALENT_PAIRS_MIXTE,
        [{ num: 1, den: 3 }, { num: 4, den: 12 }],
        [{ num: 3, den: 5 }, { num: 6, den: 10 }],
        [{ num: 5, den: 6 }, { num: 10, den: 12 }],
        [{ num: 4, den: 4 }, { num: 6, den: 6 }],
      ];
      const [a, b] = pick(pairs);
      left = Math.random() < 0.5 ? a : b;
      right = left === a ? b : a;
    } else if (roll < 0.55) {
      const num = randInt(2, 5);
      const validDens = [3, 4, 5, 6, 8, 10, 12].filter((d) => d >= num);
      const d1 = pick(validDens);
      let d2 = pick(validDens);
      while (d2 === d1) d2 = pick(validDens);
      left = { num, den: d1 };
      right = { num, den: d2 };
    } else if (roll < 0.8) {
      const d1 = pick([3, 4, 5, 6, 8]);
      const d2 = pick([3, 4, 5, 6, 8]);
      const overOne: Fraction = { num: d1 + randInt(1, Math.min(3, d1)), den: d1 };
      const underOne: Fraction = { num: randInt(1, d2 - 1), den: d2 };
      if (Math.random() < 0.5) {
        left = overOne;
        right = underOne;
      } else {
        left = underOne;
        right = overOne;
      }
    } else {
      const aboveHalf: Fraction = pick([
        { num: 3, den: 4 },
        { num: 5, den: 8 },
        { num: 2, den: 3 },
        { num: 7, den: 10 },
        { num: 7, den: 12 },
      ]);
      const belowHalf: Fraction = pick([
        { num: 1, den: 3 },
        { num: 3, den: 8 },
        { num: 2, den: 5 },
        { num: 3, den: 10 },
        { num: 5, den: 12 },
      ]);
      if (Math.random() < 0.5) {
        left = aboveHalf;
        right = belowHalf;
      } else {
        left = belowHalf;
        right = aboveHalf;
      }
    }
  }

  const answer = compareFractions(left, right);
  return {
    mode,
    shape,
    left,
    right,
    answer,
    explication: buildDuelExplanation(left, right, answer),
  };
}

// ============================================================================
// 3. L'ATELIER DES FRACTIONS (3 aventures progressives de calcul)
// ============================================================================
function buildNumericChoices(expected: number, maxVal: number): number[] {
  const set = new Set<number>([expected]);
  const offsets = [-3, -2, -1, 1, 2, 3, 4];
  for (const offset of shuffle(offsets)) {
    if (set.size >= 4) break;
    const cand = expected + offset;
    if (cand >= 1 && cand <= Math.max(maxVal, expected + 4)) {
      set.add(cand);
    }
  }
  let fallback = 1;
  while (set.size < 4) {
    set.add(fallback);
    fallback++;
  }
  return shuffle(Array.from(set));
}

export function generateAtelierQuestion(world: AtelierWorldId): AtelierQuestion {
  if (world === 'pizzeria') {
    const roll = Math.random();
    if (roll < 0.35) {
      const den = pick([4, 8]);
      const a = randInt(1, den - 2);
      const b = randInt(1, den - a);
      const expected = a + b;
      return {
        world,
        shape: 'pizza',
        kind: 'addition',
        prompt: 'Additionne les parts de pizza :',
        left: { num: a, den },
        right: { num: b, den },
        operator: '+',
        targetDen: den,
        expectedNum: expected,
        choices: buildNumericChoices(expected, den),
        explication: `${a}/${den} + ${b}/${den} = ${expected}/${den} (on additionne les numérateurs).`,
      };
    } else if (roll < 0.65) {
      const den = pick([4, 8]);
      const a = randInt(2, den);
      const b = randInt(1, a - 1);
      const expected = a - b;
      return {
        world,
        shape: 'pizza',
        kind: 'soustraction',
        prompt: 'Calcule les parts restantes :',
        left: { num: a, den },
        right: { num: b, den },
        operator: '−',
        targetDen: den,
        expectedNum: expected,
        choices: buildNumericChoices(expected, den),
        explication: `${a}/${den} − ${b}/${den} = ${expected}/${den}.`,
      };
    } else if (roll < 0.82) {
      const den = pick([2, 4, 8]);
      const a = randInt(1, den - 1);
      const expected = den - a;
      return {
        world,
        shape: 'pizza',
        kind: 'complement',
        prompt: 'Complète pour obtenir 1 pizza entière :',
        left: { num: a, den },
        operator: '+',
        targetDen: den,
        expectedNum: expected,
        choices: buildNumericChoices(expected, den),
        explication: `Pour faire 1 entier (${den}/${den}), il manque ${expected}/${den} car ${a} + ${expected} = ${den}.`,
      };
    } else {
      const eq = pick([
        { left: { num: 1, den: 2 }, targetDen: 4, expected: 2 },
        { left: { num: 1, den: 2 }, targetDen: 8, expected: 4 },
        { left: { num: 1, den: 4 }, targetDen: 8, expected: 2 },
        { left: { num: 3, den: 4 }, targetDen: 8, expected: 6 },
      ]);
      return {
        world,
        shape: 'pizza',
        kind: 'equivalence',
        prompt: 'Trouve la fraction équivalente :',
        left: eq.left,
        targetDen: eq.targetDen,
        expectedNum: eq.expected,
        choices: buildNumericChoices(eq.expected, eq.targetDen),
        explication: `${eq.left.num}/${eq.left.den} = ${eq.expected}/${eq.targetDen} (on multiplie en haut et en bas par ${eq.targetDen / eq.left.den}).`,
      };
    }
  }

  if (world === 'chocolaterie') {
    const roll = Math.random();
    if (roll < 0.3) {
      const den = pick([6, 12]);
      const a = randInt(1, den - 2);
      const b = randInt(1, den - a);
      const expected = a + b;
      return {
        world,
        shape: 'chocolat',
        kind: 'addition',
        prompt: 'Assemble les carrés de chocolat :',
        left: { num: a, den },
        right: { num: b, den },
        operator: '+',
        targetDen: den,
        expectedNum: expected,
        choices: buildNumericChoices(expected, den),
        explication: `${a}/${den} + ${b}/${den} = ${expected}/${den}.`,
      };
    } else if (roll < 0.55) {
      const den = pick([6, 12]);
      const a = randInt(3, den);
      const b = randInt(1, a - 1);
      const expected = a - b;
      return {
        world,
        shape: 'chocolat',
        kind: 'soustraction',
        prompt: 'Combien reste-t-il de chocolat ?',
        left: { num: a, den },
        right: { num: b, den },
        operator: '−',
        targetDen: den,
        expectedNum: expected,
        choices: buildNumericChoices(expected, den),
        explication: `${a}/${den} − ${b}/${den} = ${expected}/${den}.`,
      };
    } else if (roll < 0.78) {
      const eq = pick([
        { left: { num: 1, den: 3 }, targetDen: 6, expected: 2 },
        { left: { num: 2, den: 3 }, targetDen: 6, expected: 4 },
        { left: { num: 1, den: 3 }, targetDen: 12, expected: 4 },
        { left: { num: 2, den: 3 }, targetDen: 12, expected: 8 },
        { left: { num: 1, den: 6 }, targetDen: 12, expected: 2 },
        { left: { num: 5, den: 6 }, targetDen: 12, expected: 10 },
      ]);
      return {
        world,
        shape: 'chocolat',
        kind: 'equivalence',
        prompt: 'Convertis la tablette en parts plus fines :',
        left: eq.left,
        targetDen: eq.targetDen,
        expectedNum: eq.expected,
        choices: buildNumericChoices(eq.expected, eq.targetDen),
        explication: `${eq.left.num}/${eq.left.den} = ${eq.expected}/${eq.targetDen} (×${eq.targetDen / eq.left.den} en haut et en bas).`,
      };
    } else {
      const eq = pick([
        { left: { num: 1, den: 3 }, right: { num: 1, den: 6 }, targetDen: 6, expected: 3 },
        { left: { num: 1, den: 3 }, right: { num: 2, den: 6 }, targetDen: 6, expected: 4 },
        { left: { num: 2, den: 3 }, right: { num: 1, den: 6 }, targetDen: 6, expected: 5 },
        { left: { num: 1, den: 6 }, right: { num: 5, den: 12 }, targetDen: 12, expected: 7 },
        { left: { num: 1, den: 3 }, right: { num: 3, den: 12 }, targetDen: 12, expected: 7 },
      ]);
      const factor = eq.targetDen / eq.left.den;
      return {
        world,
        shape: 'chocolat',
        kind: 'addition',
        prompt: 'Mets au même dénominateur puis additionne :',
        left: eq.left,
        right: eq.right,
        operator: '+',
        targetDen: eq.targetDen,
        expectedNum: eq.expected,
        choices: buildNumericChoices(eq.expected, eq.targetDen),
        explication: `${eq.left.num}/${eq.left.den} = ${eq.left.num * factor}/${eq.targetDen}, donc ${eq.left.num * factor}/${eq.targetDen} + ${eq.right.num}/${eq.targetDen} = ${eq.expected}/${eq.targetDen}.`,
      };
    }
  }

  // World 3: Le Labo Magique — cinquièmes (5), dixièmes (10), vingtièmes (20)
  const roll = Math.random();
  if (roll < 0.28) {
    const den = pick([10, 20]);
    const a = randInt(2, den - 3);
    const b = randInt(1, den - a);
    const expected = a + b;
    return {
      world,
      shape: 'fiole',
      kind: 'addition',
      prompt: 'Mélange les deux doses de potion :',
      left: { num: a, den },
      right: { num: b, den },
      operator: '+',
      targetDen: den,
      expectedNum: expected,
      choices: buildNumericChoices(expected, den),
      explication: `${a}/${den} + ${b}/${den} = ${expected}/${den}.`,
    };
  } else if (roll < 0.52) {
    const eq = pick([
      { left: { num: 1, den: 5 }, targetDen: 10, expected: 2 },
      { left: { num: 2, den: 5 }, targetDen: 10, expected: 4 },
      { left: { num: 3, den: 5 }, targetDen: 10, expected: 6 },
      { left: { num: 4, den: 5 }, targetDen: 10, expected: 8 },
      { left: { num: 3, den: 10 }, targetDen: 20, expected: 6 },
      { left: { num: 7, den: 10 }, targetDen: 20, expected: 14 },
      { left: { num: 2, den: 5 }, targetDen: 20, expected: 8 },
    ]);
    return {
      world,
      shape: 'fiole',
      kind: 'equivalence',
      prompt: 'Convertis la dose pour la fiole graduée :',
      left: eq.left,
      targetDen: eq.targetDen,
      expectedNum: eq.expected,
      choices: buildNumericChoices(eq.expected, eq.targetDen),
      explication: `${eq.left.num}/${eq.left.den} = ${eq.expected}/${eq.targetDen} (on multiplie par ${eq.targetDen / eq.left.den}).`,
    };
  } else if (roll < 0.78) {
    const eq = pick([
      { left: { num: 1, den: 5 }, right: { num: 3, den: 10 }, targetDen: 10, expected: 5 },
      { left: { num: 2, den: 5 }, right: { num: 3, den: 10 }, targetDen: 10, expected: 7 },
      { left: { num: 3, den: 5 }, right: { num: 2, den: 10 }, targetDen: 10, expected: 8 },
      { left: { num: 3, den: 10 }, right: { num: 5, den: 20 }, targetDen: 20, expected: 11 },
      { left: { num: 4, den: 10 }, right: { num: 7, den: 20 }, targetDen: 20, expected: 15 },
      { left: { num: 1, den: 5 }, right: { num: 9, den: 20 }, targetDen: 20, expected: 13 },
    ]);
    const factor = eq.targetDen / eq.left.den;
    return {
      world,
      shape: 'fiole',
      kind: 'addition',
      prompt: 'Convertis puis calcule la potion totale :',
      left: eq.left,
      right: eq.right,
      operator: '+',
      targetDen: eq.targetDen,
      expectedNum: eq.expected,
      choices: buildNumericChoices(eq.expected, eq.targetDen),
      explication: `${eq.left.num}/${eq.left.den} = ${eq.left.num * factor}/${eq.targetDen}, puis ${eq.left.num * factor} + ${eq.right.num} = ${eq.expected}/${eq.targetDen}.`,
    };
  } else {
    const den = pick([10, 20]);
    const a = randInt(2, den - 2);
    const expected = den - a;
    return {
      world,
      shape: 'fiole',
      kind: 'complement',
      prompt: 'Complète la fiole jusqu’à 1 unité :',
      left: { num: a, den },
      operator: '+',
      targetDen: den,
      expectedNum: expected,
      choices: buildNumericChoices(expected, den),
      explication: `Il manque ${expected}/${den} pour atteindre ${den}/${den} (= 1).`,
    };
  }
}
