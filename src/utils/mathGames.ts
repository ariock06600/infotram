import type { CouleurNiveau } from '../config/emploiDuTemps';

export type OperationType =
  | 'addition'
  | 'soustraction'
  | 'multiplication'
  | 'division';

export type MathGameType =
  | 'posee-progression'
  | 'astro'
  | 'posee-libre'
  | 'memory';

export interface OperationMeta {
  id: OperationType;
  nom: string;
  nomPluriel: string;
  symbole: string;
  prefixeTable: string;
  couleur: CouleurNiveau;
  description: string;
}

export const OPERATIONS_META: Record<OperationType, OperationMeta> = {
  addition: {
    id: 'addition',
    nom: 'Addition',
    nomPluriel: 'Additions',
    symbole: '+',
    prefixeTable: '+',
    couleur: 'green',
    description: '4 ateliers pour maîtriser les additions posées et mentales.',
  },
  soustraction: {
    id: 'soustraction',
    nom: 'Soustraction',
    nomPluriel: 'Soustractions',
    symbole: '−',
    prefixeTable: '−',
    couleur: 'cyan',
    description: '4 ateliers pour réussir toutes les soustractions sans erreur.',
  },
  multiplication: {
    id: 'multiplication',
    nom: 'Multiplication',
    nomPluriel: 'Multiplications',
    symbole: '×',
    prefixeTable: '×',
    couleur: 'magenta',
    description: '4 ateliers pour connaître ses tables et poser les multiplications.',
  },
  division: {
    id: 'division',
    nom: 'Division',
    nomPluriel: 'Divisions',
    symbole: '÷',
    prefixeTable: '÷',
    couleur: 'orange',
    description: '4 ateliers pour partager, diviser et calculer quotient et reste.',
  },
};

export const OPERATIONS_ORDER: OperationType[] = [
  'addition',
  'soustraction',
  'multiplication',
  'division',
];

// -----------------------------------------------------------------------------
// 1. ASTRO-MATHS QUESTION & ASTEROID GENERATOR
// -----------------------------------------------------------------------------
export interface AstroQuestion {
  label: string;
  answer: number;
  choices: number[];
}

export function generateAstroQuestion(
  operation: OperationType,
  activeTables: number[],
  rng: () => number = Math.random
): AstroQuestion {
  const tables = activeTables.length > 0 ? activeTables : [1];
  const table = tables[Math.floor(rng() * tables.length)];
  const n = Math.floor(rng() * 10) + 1;

  let label = '';
  let answer = 0;

  switch (operation) {
    case 'addition':
      answer = table + n;
      label = `${table} + ${n}`;
      break;
    case 'soustraction':
      // Always positive result 1..10
      answer = n;
      label = `${n + table} − ${table}`;
      break;
    case 'multiplication':
      answer = table * n;
      label = `${table} × ${n}`;
      break;
    case 'division':
      // Exact division with whole quotient 1..10
      answer = n;
      label = `${n * table} ÷ ${table}`;
      break;
  }

  const wrongs = new Set<number>();
  let safety = 0;
  while (wrongs.size < 2 && safety < 50) {
    safety++;
    let offset = Math.floor(rng() * 9) - 4;
    if (offset === 0) offset = 1;
    let candidate = answer + offset;
    if (candidate <= 0) {
      candidate = answer + Math.abs(offset) + 1;
    }
    if (candidate !== answer) {
      wrongs.add(candidate);
    }
  }
  while (wrongs.size < 2) {
    wrongs.add(answer + wrongs.size + 1);
  }

  const choices = [answer, ...Array.from(wrongs)].sort(() => rng() - 0.5);
  return { label, answer, choices };
}

// -----------------------------------------------------------------------------
// 2. MEMORY DECK GENERATOR (Single Table & Challenge Mode with Unique Answers)
// -----------------------------------------------------------------------------
export interface MemoryCardData {
  uid: string;
  pairId: string;
  text: string;
  type: 'question' | 'answer';
}

export function makeOperationFact(
  operation: OperationType,
  table: number,
  n: number
): { question: string; answer: number } {
  switch (operation) {
    case 'addition':
      return { question: `${n} + ${table}`, answer: n + table };
    case 'soustraction':
      return { question: `${n + table} − ${table}`, answer: n };
    case 'multiplication':
      return { question: `${n} × ${table}`, answer: n * table };
    case 'division':
      return { question: `${n * table} ÷ ${table}`, answer: n };
  }
}

export function generateMemoryDeck(
  operation: OperationType,
  options: { table?: number; isChallenge: boolean },
  rng: () => number = Math.random
): MemoryCardData[] {
  const pairs: { pairId: string; q: string; a: number }[] = [];

  if (options.isChallenge) {
    // 10 pairs across tables 1..10 with strictly unique answers so every pair is unambiguous
    let built = false;
    for (let attempt = 0; attempt < 60 && !built; attempt++) {
      const tempPairs: { pairId: string; q: string; a: number }[] = [];
      const usedAnswers = new Set<number>();
      let ok = true;

      for (let t = 1; t <= 10; t++) {
        const operands = Array.from({ length: 10 }, (_, k) => k + 1).sort(
          () => rng() - 0.5
        );
        let found = false;
        for (const n of operands) {
          const fact = makeOperationFact(operation, t, n);
          if (!usedAnswers.has(fact.answer)) {
            usedAnswers.add(fact.answer);
            tempPairs.push({
              pairId: `defi-${t}-${n}`,
              q: fact.question,
              a: fact.answer,
            });
            found = true;
            break;
          }
        }
        if (!found) {
          ok = false;
          break;
        }
      }

      if (ok) {
        pairs.push(...tempPairs);
        built = true;
      }
    }

    // Deterministic fallback if random attempts ever collided
    if (!built) {
      for (let i = 1; i <= 10; i++) {
        const fact = makeOperationFact(operation, i, i);
        pairs.push({ pairId: `defi-fb-${i}`, q: fact.question, a: fact.answer });
      }
    }
  } else {
    const table = options.table ?? 1;
    for (let i = 1; i <= 10; i++) {
      const fact = makeOperationFact(operation, table, i);
      pairs.push({
        pairId: `pair-${i}`,
        q: fact.question,
        a: fact.answer,
      });
    }
  }

  const deck: MemoryCardData[] = [];
  pairs.forEach((p) => {
    deck.push({
      uid: `${p.pairId}-q`,
      pairId: p.pairId,
      text: p.q,
      type: 'question',
    });
    deck.push({
      uid: `${p.pairId}-a`,
      pairId: p.pairId,
      text: String(p.a),
      type: 'answer',
    });
  });

  return deck.sort(() => rng() - 0.5);
}

// -----------------------------------------------------------------------------
// 3. CALCUL POSÉ (6 LEVELS FOR ALL 4 OPERATIONS)
// -----------------------------------------------------------------------------
export interface PoseeLevelDef {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  titre: string;
  etoiles: string;
  description: string;
  manualCarries: boolean;
  couleur: CouleurNiveau;
}

export function getPoseeLevels(operation: OperationType): PoseeLevelDef[] {
  switch (operation) {
    case 'addition':
      return [
        { level: 1, titre: 'Initiation', etoiles: '★', description: '2 nombres (2 chiffres). Retenues auto.', manualCarries: false, couleur: 'cyan' },
        { level: 2, titre: 'Apprenti', etoiles: '★★', description: '2 nombres (2 chiffres). Retenues manuelles !', manualCarries: true, couleur: 'green' },
        { level: 3, titre: 'Confirmé', etoiles: '★★★', description: '2 nombres (3 chiffres). Retenues auto.', manualCarries: false, couleur: 'orange' },
        { level: 4, titre: 'Expert', etoiles: '★★★★', description: '2 nombres (3 chiffres). Tout manuel.', manualCarries: true, couleur: 'magenta' },
        { level: 5, titre: 'Maître', etoiles: '★★★★★', description: '3 nombres (3 chiffres). Retenues auto.', manualCarries: false, couleur: 'violet' },
        { level: 6, titre: 'Légende', etoiles: '👑', description: '3 nombres (4 chiffres). Défi manuel !', manualCarries: true, couleur: 'orange' },
      ];
    case 'soustraction':
      return [
        { level: 1, titre: 'Initiation', etoiles: '★', description: '2 chiffres sans retenue.', manualCarries: false, couleur: 'cyan' },
        { level: 2, titre: 'Apprenti', etoiles: '★★', description: '2 chiffres avec retenues affichées.', manualCarries: false, couleur: 'green' },
        { level: 3, titre: 'Confirmé', etoiles: '★★★', description: '2 chiffres. Retenues manuelles !', manualCarries: true, couleur: 'orange' },
        { level: 4, titre: 'Expert', etoiles: '★★★★', description: '3 chiffres avec retenues affichées.', manualCarries: false, couleur: 'magenta' },
        { level: 5, titre: 'Maître', etoiles: '★★★★★', description: '3 chiffres. Tout manuel.', manualCarries: true, couleur: 'violet' },
        { level: 6, titre: 'Légende', etoiles: '👑', description: '4 chiffres. Défi manuel !', manualCarries: true, couleur: 'orange' },
      ];
    case 'multiplication':
      return [
        { level: 1, titre: 'Initiation', etoiles: '★', description: '2 chiffres × 1 chiffre. Retenues auto.', manualCarries: false, couleur: 'cyan' },
        { level: 2, titre: 'Apprenti', etoiles: '★★', description: '2 chiffres × 1 chiffre. Retenues manuelles !', manualCarries: true, couleur: 'green' },
        { level: 3, titre: 'Confirmé', etoiles: '★★★', description: '3 chiffres × 1 chiffre. Retenues auto.', manualCarries: false, couleur: 'orange' },
        { level: 4, titre: 'Expert', etoiles: '★★★★', description: '3 chiffres × 1 chiffre. Tout manuel.', manualCarries: true, couleur: 'magenta' },
        { level: 5, titre: 'Maître', etoiles: '★★★★★', description: '2 chiffres × 2 chiffres (2 étapes).', manualCarries: false, couleur: 'violet' },
        { level: 6, titre: 'Légende', etoiles: '👑', description: '3 chiffres × 2 chiffres (défi complet !).', manualCarries: false, couleur: 'orange' },
      ];
    case 'division':
      return [
        { level: 1, titre: 'Initiation', etoiles: '★', description: '2 chiffres ÷ 1 chiffre (reste 0).', manualCarries: false, couleur: 'cyan' },
        { level: 2, titre: 'Apprenti', etoiles: '★★', description: '2 chiffres ÷ 1 chiffre (avec reste).', manualCarries: false, couleur: 'green' },
        { level: 3, titre: 'Confirmé', etoiles: '★★★', description: '3 chiffres ÷ 1 chiffre (reste 0).', manualCarries: false, couleur: 'orange' },
        { level: 4, titre: 'Expert', etoiles: '★★★★', description: '3 chiffres ÷ 1 chiffre (avec reste).', manualCarries: false, couleur: 'magenta' },
        { level: 5, titre: 'Maître', etoiles: '★★★★★', description: '3 chiffres ÷ 2 chiffres (avec reste).', manualCarries: false, couleur: 'violet' },
        { level: 6, titre: 'Légende', etoiles: '👑', description: '4 chiffres ÷ 1 ou 2 chiffres (défi !).', manualCarries: false, couleur: 'orange' },
      ];
  }
}

export interface AdditionProblem {
  kind: 'addition';
  terms: number[];
  result: number;
  cols: number;
  carries: Record<number, number>; // keyed by visual column index
  manualCarries: boolean;
}

export interface SoustractionProblem {
  kind: 'soustraction';
  top: number;
  bottom: number;
  result: number;
  cols: number;
  borrows: Record<number, number>; // keyed by visual column index where carry/borrow occurs
  manualCarries: boolean;
}

export interface MultiplicationProblem {
  kind: 'multiplication';
  top: number;
  bottom: number;
  result: number;
  cols: number;
  carries: Record<number, number>; // for 1-digit multiplier
  partials?: [number, number]; // [unitsPartial, tensPartialShiftedBy10] for 2-digit multiplier
  manualCarries: boolean;
}

export interface DivisionProblem {
  kind: 'division';
  dividend: number;
  divisor: number;
  quotient: number;
  remainder: number;
}

export type PoseeProblem =
  | AdditionProblem
  | SoustractionProblem
  | MultiplicationProblem
  | DivisionProblem;

function randInt(min: number, max: number, rng: () => number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function calculateAdditionCarries(
  terms: number[],
  cols: number
): Record<number, number> {
  let currentCarry = 0;
  const carries: Record<number, number> = {};
  for (let power = 0; power < cols; power++) {
    let columnSum = currentCarry;
    for (const term of terms) {
      columnSum += Math.floor(term / Math.pow(10, power)) % 10;
    }
    const nextCarry = Math.floor(columnSum / 10);
    if (nextCarry > 0) {
      const targetCol = cols - 1 - power - 1;
      if (targetCol >= 0) {
        carries[targetCol] = nextCarry;
      }
    }
    currentCarry = nextCarry;
  }
  return carries;
}

export function calculateSubtractionBorrows(
  top: number,
  bottom: number,
  cols: number
): Record<number, number> {
  // Standard French method: if topDigit < bottomDigit + carryIn, add 10 to top and 1 carry to next bottom column
  let carryIn = 0;
  const borrows: Record<number, number> = {};
  for (let power = 0; power < cols; power++) {
    const tDigit = Math.floor(top / Math.pow(10, power)) % 10;
    const bDigit = Math.floor(bottom / Math.pow(10, power)) % 10 + carryIn;
    if (tDigit < bDigit) {
      const targetCol = cols - 1 - power - 1;
      if (targetCol >= 0) {
        borrows[targetCol] = 1;
      }
      carryIn = 1;
    } else {
      carryIn = 0;
    }
  }
  return borrows;
}

export function calculateSingleDigitMultCarries(
  top: number,
  multiplier: number,
  cols: number
): Record<number, number> {
  let carry = 0;
  const carries: Record<number, number> = {};
  const topLen = String(top).length;
  for (let power = 0; power < topLen; power++) {
    const digit = Math.floor(top / Math.pow(10, power)) % 10;
    const prod = digit * multiplier + carry;
    const nextCarry = Math.floor(prod / 10);
    if (nextCarry > 0) {
      const targetCol = cols - 1 - power - 1;
      if (targetCol >= 0) {
        carries[targetCol] = nextCarry;
      }
    }
    carry = nextCarry;
  }
  return carries;
}

export function generatePoseeProblem(
  operation: OperationType,
  level: 1 | 2 | 3 | 4 | 5 | 6,
  rng: () => number = Math.random
): PoseeProblem {
  if (operation === 'addition') {
    const cfg = {
      1: { nbTerms: 2, digits: 2, manual: false },
      2: { nbTerms: 2, digits: 2, manual: true },
      3: { nbTerms: 2, digits: 3, manual: false },
      4: { nbTerms: 2, digits: 3, manual: true },
      5: { nbTerms: 3, digits: 3, manual: false },
      6: { nbTerms: 3, digits: 4, manual: true },
    }[level];

    const min = Math.pow(10, cfg.digits - 1);
    const max = Math.pow(10, cfg.digits) - 1;
    const terms = Array.from({ length: cfg.nbTerms }, () => randInt(min, max, rng));
    const result = terms.reduce((s, n) => s + n, 0);
    const cols = Math.max(String(result).length + 1, cfg.digits + 1);
    const carries = calculateAdditionCarries(terms, cols);
    return {
      kind: 'addition',
      terms,
      result,
      cols,
      carries,
      manualCarries: cfg.manual,
    };
  }

  if (operation === 'soustraction') {
    const cfg = {
      1: { digits: 2, noBorrow: true, manual: false },
      2: { digits: 2, noBorrow: false, manual: false },
      3: { digits: 2, noBorrow: false, manual: true },
      4: { digits: 3, noBorrow: false, manual: false },
      5: { digits: 3, noBorrow: false, manual: true },
      6: { digits: 4, noBorrow: false, manual: true },
    }[level];

    let top = 0;
    let bottom = 0;

    if (cfg.noBorrow) {
      // Build digit-by-digit so every top digit >= bottom digit
      const tTens = randInt(3, 9, rng);
      const bTens = randInt(1, tTens - 1, rng);
      const tUnits = randInt(2, 9, rng);
      const bUnits = randInt(1, tUnits, rng);
      top = tTens * 10 + tUnits;
      bottom = bTens * 10 + bUnits;
    } else {
      const min = Math.pow(10, cfg.digits - 1);
      const max = Math.pow(10, cfg.digits) - 1;
      const a = randInt(min + Math.floor((max - min) * 0.25), max, rng);
      const b = randInt(min, a - 1, rng);
      top = a;
      bottom = b;
    }

    const result = top - bottom;
    const cols = cfg.digits + 1; // +1 for operator column
    const borrows = calculateSubtractionBorrows(top, bottom, cols);
    return {
      kind: 'soustraction',
      top,
      bottom,
      result,
      cols,
      borrows,
      manualCarries: cfg.manual,
    };
  }

  if (operation === 'multiplication') {
    const cfg = {
      1: { topDigits: 2, botDigits: 1, manual: false },
      2: { topDigits: 2, botDigits: 1, manual: true },
      3: { topDigits: 3, botDigits: 1, manual: false },
      4: { topDigits: 3, botDigits: 1, manual: true },
      5: { topDigits: 2, botDigits: 2, manual: false },
      6: { topDigits: 3, botDigits: 2, manual: false },
    }[level];

    const top = randInt(
      Math.pow(10, cfg.topDigits - 1),
      Math.pow(10, cfg.topDigits) - 1,
      rng
    );
    const bottom =
      cfg.botDigits === 1 ? randInt(2, 9, rng) : randInt(12, 49, rng);
    const result = top * bottom;
    const cols = Math.max(String(result).length + 1, cfg.topDigits + 2);

    if (cfg.botDigits === 2) {
      const u = bottom % 10;
      const t = Math.floor(bottom / 10);
      return {
        kind: 'multiplication',
        top,
        bottom,
        result,
        cols,
        carries: {},
        partials: [top * u, top * t * 10],
        manualCarries: false,
      };
    }

    const carries = calculateSingleDigitMultCarries(top, bottom, cols);
    return {
      kind: 'multiplication',
      top,
      bottom,
      result,
      cols,
      carries,
      manualCarries: cfg.manual,
    };
  }

  // Division
  const cfg = {
    1: { divMin: 2, divMax: 6, qMin: 4, qMax: 15, exact: true },
    2: { divMin: 3, divMax: 8, qMin: 4, qMax: 14, exact: false },
    3: { divMin: 3, divMax: 9, qMin: 15, qMax: 65, exact: true },
    4: { divMin: 3, divMax: 9, qMin: 15, qMax: 75, exact: false },
    5: { divMin: 11, divMax: 24, qMin: 11, qMax: 35, exact: false },
    6: { divMin: 12, divMax: 32, qMin: 35, qMax: 95, exact: false },
  }[level];

  const divisor = randInt(cfg.divMin, cfg.divMax, rng);
  const quotient = randInt(cfg.qMin, cfg.qMax, rng);
  const remainder = cfg.exact ? 0 : randInt(1, divisor - 1, rng);
  const dividend = divisor * quotient + remainder;

  return {
    kind: 'division',
    dividend,
    divisor,
    quotient,
    remainder,
  };
}
