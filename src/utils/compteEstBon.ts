import type { CouleurNiveau } from '../config/emploiDuTemps';

export type CompteDifficultyId = 'chaton' | 'renard' | 'loup' | 'lion' | 'trex';
export type CompteOperator = '+' | '-' | '*' | '/';

export interface CompteDifficultyMeta {
  id: CompteDifficultyId;
  nom: string;
  classes: string;
  regles: string;
  minT: number;
  maxT: number;
  nums?: number[];
  minVal?: number;
  maxVal?: number;
  count: number;
  ops: CompteOperator[];
  couleur: CouleurNiveau;
}

export interface CompteTile {
  id: number;
  val: number;
  used: boolean;
  isDerived?: boolean;
}

export interface CompteStep {
  a: number;
  b: number;
  op: CompteOperator;
  result: number;
  text: string;
}

export interface CompteRound {
  difficulty: CompteDifficultyId;
  target: number;
  tiles: CompteTile[];
  guaranteedSolution: string[];
}

export const COMPTE_DIFFICULTIES: Record<CompteDifficultyId, CompteDifficultyMeta> = {
  chaton: {
    id: 'chaton',
    nom: 'Chaton',
    classes: 'CE1 – CE2',
    regles: 'Cible 10 à 50 · + et − uniquement',
    minT: 10,
    maxT: 50,
    nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    count: 5,
    ops: ['+', '-'],
    couleur: 'green',
  },
  renard: {
    id: 'renard',
    nom: 'Renard',
    classes: 'CE2 – CM1',
    regles: 'Cible 10 à 100 · +, − et ×',
    minT: 10,
    maxT: 100,
    nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 25, 50],
    count: 6,
    ops: ['+', '-', '*'],
    couleur: 'cyan',
  },
  loup: {
    id: 'loup',
    nom: 'Loup',
    classes: 'CM1 – CM2',
    regles: 'Cible 100 à 999 · +, − et ×',
    minT: 100,
    maxT: 999,
    nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 25, 50, 75, 100],
    count: 6,
    ops: ['+', '-', '*'],
    couleur: 'violet',
  },
  lion: {
    id: 'lion',
    nom: 'Lion',
    classes: 'CM2 – 6ème',
    regles: 'Cible 100 à 999 · Les 4 opérations',
    minT: 100,
    maxT: 999,
    nums: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 25, 50, 75, 100],
    count: 6,
    ops: ['+', '-', '*', '/'],
    couleur: 'orange',
  },
  trex: {
    id: 'trex',
    nom: 'T-Rex',
    classes: 'Expert 6ème+',
    regles: 'Cible 1 000 à 9 999 · 7 gros nombres',
    minT: 1000,
    maxT: 9999,
    minVal: 2,
    maxVal: 250,
    count: 7,
    ops: ['+', '-', '*', '/'],
    couleur: 'magenta',
  },
};

export const COMPTE_DIFFICULTY_ORDER: CompteDifficultyId[] = [
  'chaton',
  'renard',
  'loup',
  'lion',
  'trex',
];

export function formatOperatorSymbol(op: CompteOperator): string {
  if (op === '*') return '×';
  if (op === '/') return '÷';
  if (op === '-') return '−';
  return '+';
}

export function applyCompteOperation(
  rawA: number,
  rawB: number,
  op: CompteOperator
): CompteStep | null {
  let a = rawA;
  let b = rawB;
  let result: number;

  if (op === '+') {
    result = a + b;
  } else if (op === '-') {
    if (a < b) [a, b] = [b, a];
    result = a - b;
  } else if (op === '*') {
    result = a * b;
  } else {
    if (b !== 0 && a % b === 0) {
      result = a / b;
    } else if (a !== 0 && b % a === 0) {
      [a, b] = [b, a];
      result = a / b;
    } else {
      return null;
    }
  }

  return {
    a,
    b,
    op,
    result,
    text: `${a} ${formatOperatorSymbol(op)} ${b} = ${result}`,
  };
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function drawTiles(config: CompteDifficultyMeta): CompteTile[] {
  const tiles: CompteTile[] = [];
  for (let i = 0; i < config.count; i++) {
    let val: number;
    if (config.nums) {
      val = config.nums[randInt(0, config.nums.length - 1)];
    } else {
      // Mix small multipliers & large numbers for T-Rex so puzzles feel crisp and solvable
      if (i < 3) {
        val = randInt(2, 12);
      } else {
        val = randInt(config.minVal ?? 2, config.maxVal ?? 250);
      }
    }
    tiles.push({ id: i + 1, val, used: false });
  }
  return tiles;
}

/**
 * Generates a guaranteed solvable round with exact step-by-step recipe stored alongside the target.
 */
export function generateCompteRound(difficulty: CompteDifficultyId): CompteRound {
  const config = COMPTE_DIFFICULTIES[difficulty];

  for (let tileAttempt = 0; tileAttempt < 12; tileAttempt++) {
    const tiles = drawTiles(config);
    let bestFallback: { target: number; diff: number; steps: string[] } | null = null;

    for (let i = 0; i < 450; i++) {
      const pool = tiles.map((t) => t.val);
      for (let k = pool.length - 1; k > 0; k--) {
        const j = Math.floor(Math.random() * (k + 1));
        [pool[k], pool[j]] = [pool[j], pool[k]];
      }

      const minUse = Math.min(4, pool.length);
      const count = randInt(minUse, pool.length);

      let currentVal = pool[0];
      const usedOps = new Set<CompteOperator>();
      const steps: string[] = [];
      let hasMult = false;
      let hasDiv = false;
      let validChain = true;

      for (let j = 1; j < count; j++) {
        const nextVal = pool[j];
        let availableOps = config.ops.filter((op) => {
          if (op === '*') return currentVal * nextVal <= config.maxT * 2;
          if (op === '+') return currentVal + nextVal <= config.maxT * 1.5;
          if (op === '-') return currentVal !== nextVal;
          if (op === '/') {
            return (
              (nextVal > 1 && currentVal % nextVal === 0) ||
              (currentVal > 1 && nextVal % currentVal === 0)
            );
          }
          return true;
        });

        if (availableOps.length === 0) {
          availableOps = config.ops.includes('-') ? ['-'] : ['+'];
        }

        const op = availableOps[randInt(0, availableOps.length - 1)];
        const step = applyCompteOperation(currentVal, nextVal, op);
        if (!step || step.result <= 0 || !Number.isInteger(step.result)) {
          validChain = false;
          break;
        }

        currentVal = step.result;
        usedOps.add(op);
        if (op === '*') hasMult = true;
        if (op === '/') hasDiv = true;
        steps.push(step.text);
      }

      if (!validChain || currentVal <= 0) continue;

      let complexityMet = usedOps.size >= 2;
      if (difficulty === 'renard' && !hasMult) complexityMet = false;
      if (
        (difficulty === 'loup' || difficulty === 'lion' || difficulty === 'trex') &&
        !hasMult &&
        !hasDiv
      ) {
        complexityMet = false;
      }

      // Avoid targets that already exist directly as a single starting tile
      if (tiles.some((t) => t.val === currentVal)) continue;

      if (complexityMet) {
        if (currentVal >= config.minT && currentVal <= config.maxT) {
          return {
            difficulty,
            target: currentVal,
            tiles,
            guaranteedSolution: steps,
          };
        }
        const diff =
          currentVal < config.minT
            ? config.minT - currentVal
            : currentVal - config.maxT;
        if (!bestFallback || diff < bestFallback.diff) {
          bestFallback = { target: currentVal, diff, steps };
        }
      }
    }

    if (bestFallback && tileAttempt >= 6) {
      return {
        difficulty,
        target: bestFallback.target,
        tiles,
        guaranteedSolution: bestFallback.steps,
      };
    }
  }

  // Deterministic safe fallback (guaranteed solvable)
  const fallbackTiles: CompteTile[] = [
    { id: 1, val: 10, used: false },
    { id: 2, val: 5, used: false },
    { id: 3, val: 4, used: false },
    { id: 4, val: 3, used: false },
    { id: 5, val: 2, used: false },
  ];
  return {
    difficulty,
    target: 22,
    tiles: fallbackTiles,
    guaranteedSolution: ['10 + 5 = 15', '15 + 4 = 19', '19 + 3 = 22'],
  };
}

/**
 * Fast step-budgeted solver (used for verification or alternative solutions).
 */
export function solveCompteEstBon(
  numbers: number[],
  target: number,
  ops: CompteOperator[],
  maxNodes = 40000
): string[] | null {
  let visited = 0;

  function search(current: number[], path: string[]): string[] | null {
    if (visited++ > maxNodes) return null;
    if (current.includes(target)) return path;
    if (current.length <= 1) return null;

    for (let i = 0; i < current.length; i++) {
      for (let j = i + 1; j < current.length; j++) {
        const a = current[i];
        const b = current[j];
        const rest = current.filter((_, idx) => idx !== i && idx !== j);
        for (const op of ops) {
          const step = applyCompteOperation(a, b, op);
          if (!step || step.result <= 0) continue;
          const found = search([...rest, step.result], [...path, step.text]);
          if (found) return found;
        }
      }
    }
    return null;
  }

  return search(numbers, []);
}

export function getClosestDistance(tiles: CompteTile[], target: number): {
  closestValue: number;
  distance: number;
} {
  const active = tiles.filter((t) => !t.used);
  if (active.length === 0) {
    return { closestValue: 0, distance: target };
  }
  let bestVal = active[0].val;
  let bestDist = Math.abs(bestVal - target);
  for (const t of active) {
    const d = Math.abs(t.val - target);
    if (d < bestDist) {
      bestDist = d;
      bestVal = t.val;
    }
  }
  return { closestValue: bestVal, distance: bestDist };
}
