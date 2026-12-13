import type { CouleurNiveau } from '../config/emploiDuTemps';
import { ROBOT_LEVELS } from './algo/robotLevels';
import { CERVEAU_LEVELS } from './algo/cerveauLevels';
import { SUITES_LEVELS } from './algo/suitesLevels';
import { CONDITIONS_LEVELS } from './algo/conditionsLevels';
import { BUGS_LEVELS } from './algo/bugsLevels';

export {
  ROBOT_LEVELS,
  CERVEAU_LEVELS,
  SUITES_LEVELS,
  CONDITIONS_LEVELS,
  BUGS_LEVELS,
};

export const ALGO_LEVELS_PER_WORKSHOP = 15;

export type AlgoExerciseId =
  | 'robot-parcours'
  | 'cerveau-ordi'
  | 'suites-logiques'
  | 'si-alors'
  | 'chasse-bugs';

export interface AlgoExerciseMeta {
  id: AlgoExerciseId;
  numero: string;
  titre: string;
  tag: string;
  niveaux: string;
  description: string;
  competence: string;
  couleur: CouleurNiveau;
}

export const ALGO_EXERCISES_META: AlgoExerciseMeta[] = [
  {
    id: 'robot-parcours',
    numero: 'Atelier 01',
    titre: 'Parcours du Robot',
    tag: 'Blocs & Boucles',
    niveaux: 'CE1 – 6ème · 15 niveaux',
    description:
      'Assemble les blocs de déplacement et les boucles Répéter pour guider le robot jusqu’à l’étoile.',
    competence: 'Programmer une séquence',
    couleur: 'green',
  },
  {
    id: 'cerveau-ordi',
    numero: 'Atelier 02',
    titre: 'Le Cerveau de l’Ordinateur',
    tag: 'Exécution pas-à-pas',
    niveaux: 'CE2 – 6ème · 15 niveaux',
    description:
      'Lis le programme ligne par ligne et joue le rôle du processeur avec les flèches.',
    competence: 'Lire un algorithme',
    couleur: 'cyan',
  },
  {
    id: 'suites-logiques',
    numero: 'Atelier 03',
    titre: 'Suites & Motifs Néon',
    tag: 'Logique & Motifs',
    niveaux: 'CE1 – 6ème · 15 niveaux',
    description:
      'Repère la règle cachée dans chaque suite de formes ou de nombres pour trouver l’élément manquant.',
    competence: 'Reconnaître un motif',
    couleur: 'magenta',
  },
  {
    id: 'si-alors',
    numero: 'Atelier 04',
    titre: 'L’Atelier des Conditions',
    tag: 'SI / ALORS / SINON',
    niveaux: 'CE2 – 6ème · 15 niveaux',
    description:
      'Trie chaque objet néon dans le bon bac en appliquant les règles SI, ET, OU et SINON.',
    competence: 'Conditions logiques',
    couleur: 'violet',
  },
  {
    id: 'chasse-bugs',
    numero: 'Atelier 05',
    titre: 'Chasse aux Bugs',
    tag: 'Débogage',
    niveaux: 'CE2 – 6ème · 15 niveaux',
    description:
      'Teste un programme qui échoue, repère l’instruction erronée et corrige le code pour réussir.',
    competence: 'Corriger un bug',
    couleur: 'orange',
  },
];

// ============================================================================
// 1. PARCOURS DU ROBOT (Séquences, orientations & boucles Répéter)
// ============================================================================

export type RobotDir = 'N' | 'E' | 'S' | 'W';
export type SimpleRobotCmd = 'AVANCER' | 'GAUCHE' | 'DROITE';

export type RobotBlock =
  | { type: 'AVANCER' | 'GAUCHE' | 'DROITE' }
  | { type: 'REPETER'; times: 2 | 3 | 4; body: SimpleRobotCmd[] };

export interface GridPos {
  row: number;
  col: number;
}

export interface RobotLevel {
  level: number;
  titre: string;
  grade: string;
  objectif: string;
  rows: number;
  cols: number;
  start: GridPos;
  startDir: RobotDir;
  goal: GridPos;
  walls: GridPos[];
  gems: GridPos[];
  maxBlocks: number;
  allowLoops: boolean;
  hint: string;
  referenceSolution: RobotBlock[];
}

export interface RobotStepTrace {
  pos: GridPos;
  dir: RobotDir;
  collectedGems: string[];
  blockIndex: number;
  subIndex?: number;
  hitWall?: boolean;
  outOfBounds?: boolean;
}

export interface RobotSimResult {
  success: boolean;
  reason: 'goal' | 'wall' | 'bounds' | 'missing-gems' | 'not-at-goal';
  trace: RobotStepTrace[];
}

export function posKey(pos: GridPos): string {
  return `${pos.row},${pos.col}`;
}

export function turnLeft(dir: RobotDir): RobotDir {
  const order: RobotDir[] = ['N', 'W', 'S', 'E'];
  return order[(order.indexOf(dir) + 1) % 4];
}

export function turnRight(dir: RobotDir): RobotDir {
  const order: RobotDir[] = ['N', 'E', 'S', 'W'];
  return order[(order.indexOf(dir) + 1) % 4];
}

export function stepForward(pos: GridPos, dir: RobotDir): GridPos {
  if (dir === 'N') return { row: pos.row - 1, col: pos.col };
  if (dir === 'S') return { row: pos.row + 1, col: pos.col };
  if (dir === 'E') return { row: pos.row, col: pos.col + 1 };
  return { row: pos.row, col: pos.col - 1 };
}

export function simulateRobotProgram(
  level: Pick<RobotLevel, 'rows' | 'cols' | 'start' | 'startDir' | 'goal' | 'walls' | 'gems'>,
  blocks: RobotBlock[]
): RobotSimResult {
  const wallSet = new Set(level.walls.map(posKey));
  const gemSet = new Set(level.gems.map(posKey));
  const collected = new Set<string>();

  let pos: GridPos = { ...level.start };
  let dir: RobotDir = level.startDir;

  if (gemSet.has(posKey(pos))) {
    collected.add(posKey(pos));
  }

  const trace: RobotStepTrace[] = [
    { pos: { ...pos }, dir, collectedGems: Array.from(collected), blockIndex: -1 },
  ];

  const expanded: { cmd: SimpleRobotCmd; blockIndex: number; subIndex?: number }[] = [];
  blocks.forEach((blk, bIdx) => {
    if (blk.type === 'REPETER') {
      for (let t = 0; t < blk.times; t++) {
        blk.body.forEach((cmd, sIdx) => {
          expanded.push({ cmd, blockIndex: bIdx, subIndex: sIdx });
        });
      }
    } else {
      expanded.push({ cmd: blk.type, blockIndex: bIdx });
    }
  });

  for (const step of expanded) {
    if (step.cmd === 'GAUCHE') {
      dir = turnLeft(dir);
      trace.push({
        pos: { ...pos },
        dir,
        collectedGems: Array.from(collected),
        blockIndex: step.blockIndex,
        subIndex: step.subIndex,
      });
    } else if (step.cmd === 'DROITE') {
      dir = turnRight(dir);
      trace.push({
        pos: { ...pos },
        dir,
        collectedGems: Array.from(collected),
        blockIndex: step.blockIndex,
        subIndex: step.subIndex,
      });
    } else {
      const next = stepForward(pos, dir);
      if (
        next.row < 0 ||
        next.row >= level.rows ||
        next.col < 0 ||
        next.col >= level.cols
      ) {
        trace.push({
          pos: { ...pos },
          dir,
          collectedGems: Array.from(collected),
          blockIndex: step.blockIndex,
          subIndex: step.subIndex,
          outOfBounds: true,
        });
        return { success: false, reason: 'bounds', trace };
      }
      if (wallSet.has(posKey(next))) {
        trace.push({
          pos: { ...pos },
          dir,
          collectedGems: Array.from(collected),
          blockIndex: step.blockIndex,
          subIndex: step.subIndex,
          hitWall: true,
        });
        return { success: false, reason: 'wall', trace };
      }
      pos = next;
      if (gemSet.has(posKey(pos))) {
        collected.add(posKey(pos));
      }
      trace.push({
        pos: { ...pos },
        dir,
        collectedGems: Array.from(collected),
        blockIndex: step.blockIndex,
        subIndex: step.subIndex,
      });
    }
  }

  const atGoal = pos.row === level.goal.row && pos.col === level.goal.col;
  const allGems = collected.size === gemSet.size;
  if (atGoal && allGems) {
    return { success: true, reason: 'goal', trace };
  }
  if (atGoal && !allGems) {
    return { success: false, reason: 'missing-gems', trace };
  }
  return { success: false, reason: 'not-at-goal', trace };
}

// ============================================================================
// 2. LE CERVEAU DE L'ORDINATEUR (Style Compute-It — Exécution pas-à-pas)
// ============================================================================

export type Direction4 = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface CodeLineDisplay {
  id: number;
  indent: number;
  text: string;
}

export interface CerveauStep {
  expectedMove: Direction4;
  activeLineId: number;
  explanation: string;
}

export interface CerveauLevel {
  level: number;
  titre: string;
  grade: string;
  objectif: string;
  rows: number;
  cols: number;
  start: GridPos;
  goal: GridPos;
  walls: GridPos[];
  coloredTiles: { pos: GridPos; color: 'yellow' | 'cyan'; label: string }[];
  codeLines: CodeLineDisplay[];
  steps: CerveauStep[];
}

export function applyDirection4(pos: GridPos, move: Direction4): GridPos {
  if (move === 'UP') return { row: pos.row - 1, col: pos.col };
  if (move === 'DOWN') return { row: pos.row + 1, col: pos.col };
  if (move === 'LEFT') return { row: pos.row, col: pos.col - 1 };
  return { row: pos.row, col: pos.col + 1 };
}

// ============================================================================
// 3. SUITES & MOTIFS NÉON (Reconnaissance de motifs et règles logiques)
// ============================================================================

export type MotifShape = 'circle' | 'square' | 'triangle' | 'star';
export type MotifColor = 'cyan' | 'magenta' | 'green' | 'orange';

export type SequenceToken =
  | { kind: 'shape'; shape: MotifShape; color: MotifColor; label: string }
  | { kind: 'number'; value: number };

export interface SequencePuzzle {
  id: string;
  prompt: string;
  items: (SequenceToken | null)[]; // null marks the missing '?' slot
  choices: SequenceToken[];
  answerIndex: number;
  rule: string;
}

export interface SuiteLevel {
  level: number;
  titre: string;
  grade: string;
  puzzles: SequencePuzzle[];
}

// ============================================================================
// 4. L'ATELIER DES CONDITIONS (Logique SI / ALORS / SINON / ET / OU)
// ============================================================================

export type BinId = 'A' | 'B' | 'C';

export interface SortItem {
  id: string;
  shape: MotifShape;
  color: MotifColor;
  number: number;
  label: string;
}

export interface ConditionLevel {
  level: number;
  titre: string;
  grade: string;
  bins: { id: BinId; label: string; description: string }[];
  codeLines: string[];
  evaluate: (item: SortItem) => BinId;
  items: SortItem[];
}

export function evaluateConditionLevel(levelNum: number, item: SortItem): BinId {
  const lvl = CONDITIONS_LEVELS[levelNum - 1];
  if (!lvl) {
    throw new Error(`Unknown condition level: ${levelNum}`);
  }
  return lvl.evaluate(item);
}

// ============================================================================
// 5. CHASSE AUX BUGS (Débogage d'algorithmes de robot)
// ============================================================================

export interface BugChoiceOption {
  label: string;
  block: RobotBlock;
}

export interface BugCodeLine {
  id: number;
  initialOptionIndex: number;
  correctOptionIndex: number;
  options: BugChoiceOption[];
}

export interface BugLevel {
  level: number;
  titre: string;
  grade: string;
  bugCount: number;
  objectif: string;
  rows: number;
  cols: number;
  start: GridPos;
  startDir: RobotDir;
  goal: GridPos;
  walls: GridPos[];
  gems: GridPos[];
  hint: string;
  lines: BugCodeLine[];
}

export function buildBlocksFromBugSelections(
  level: BugLevel,
  selectedIndices: number[]
): RobotBlock[] {
  return level.lines.map((line, idx) => {
    const chosen = selectedIndices[idx] ?? line.initialOptionIndex;
    return line.options[chosen]?.block ?? line.options[0].block;
  });
}
