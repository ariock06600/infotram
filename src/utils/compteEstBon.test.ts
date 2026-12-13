import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMPTE_DIFFICULTIES,
  COMPTE_DIFFICULTY_ORDER,
  applyCompteOperation,
  generateCompteRound,
  getClosestDistance,
  solveCompteEstBon,
} from './compteEstBon';

test('applyCompteOperation handles +, -, *, and exact integer division safely', () => {
  assert.equal(applyCompteOperation(7, 5, '+')?.result, 12);
  assert.equal(applyCompteOperation(4, 15, '-')?.result, 11);
  assert.equal(applyCompteOperation(6, 8, '*')?.result, 48);
  assert.equal(applyCompteOperation(20, 4, '/')?.result, 5);
  assert.equal(applyCompteOperation(4, 20, '/')?.result, 5);
  assert.equal(applyCompteOperation(7, 3, '/'), null);
});

test('generateCompteRound produces guaranteed solvable targets across all 5 animal levels', () => {
  assert.equal(COMPTE_DIFFICULTY_ORDER.length, 5);
  for (const diffId of COMPTE_DIFFICULTY_ORDER) {
    const meta = COMPTE_DIFFICULTIES[diffId];
    for (let i = 0; i < 8; i++) {
      const round = generateCompteRound(diffId);
      assert.equal(round.tiles.length, meta.count);
      assert.ok(round.target > 0);
      assert.ok(round.guaranteedSolution.length >= 2);
      const lastStep = round.guaranteedSolution[round.guaranteedSolution.length - 1];
      assert.ok(lastStep.endsWith(`= ${round.target}`));
    }
  }
});

test('solveCompteEstBon finds exact solutions and getClosestDistance measures proximity', () => {
  const sol = solveCompteEstBon([25, 4, 7, 2], 105, ['+', '-', '*']);
  assert.ok(sol !== null && sol.length >= 1);

  const proximity = getClosestDistance(
    [
      { id: 1, val: 98, used: false },
      { id: 2, val: 100, used: true },
      { id: 3, val: 40, used: false },
    ],
    100
  );
  assert.deepEqual(proximity, { closestValue: 98, distance: 2 });
});
