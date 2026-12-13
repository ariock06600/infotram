import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OPERATIONS_ORDER,
  calculateAdditionCarries,
  calculateSingleDigitMultCarries,
  calculateSubtractionBorrows,
  generateAstroQuestion,
  generateMemoryDeck,
  generatePoseeProblem,
  getPoseeLevels,
} from './mathGames';

test('Astro-Maths generates valid non-negative answers and 3 unique choices for all 4 operations', () => {
  for (const op of OPERATIONS_ORDER) {
    for (let i = 0; i < 20; i++) {
      const q = generateAstroQuestion(op, [2, 5, 7]);
      assert.equal(q.choices.length, 3);
      assert.equal(new Set(q.choices).size, 3);
      assert.ok(q.choices.includes(q.answer));
      assert.ok(q.answer > 0);
    }
  }
});

test('Memory deck generates 20 cards (10 pairs) in both single-table and challenge modes for all 4 operations', () => {
  for (const op of OPERATIONS_ORDER) {
    const single = generateMemoryDeck(op, { table: 4, isChallenge: false });
    assert.equal(single.length, 20);
    assert.equal(new Set(single.map((c) => c.pairId)).size, 10);

    const challenge = generateMemoryDeck(op, { isChallenge: true });
    assert.equal(challenge.length, 20);
    assert.equal(new Set(challenge.map((c) => c.pairId)).size, 10);
    const answers = challenge.filter((c) => c.type === 'answer').map((c) => c.text);
    assert.equal(new Set(answers).size, 10);
  }
});

test('Calcul Posé has 6 levels and generates mathematically accurate problems for all 4 operations', () => {
  for (const op of OPERATIONS_ORDER) {
    assert.equal(getPoseeLevels(op).length, 6);
    for (const level of [1, 2, 3, 4, 5, 6] as const) {
      const prob = generatePoseeProblem(op, level);
      if (prob.kind === 'addition') {
        assert.equal(
          prob.terms.reduce((a, b) => a + b, 0),
          prob.result
        );
      } else if (prob.kind === 'soustraction') {
        assert.ok(prob.top > prob.bottom);
        assert.equal(prob.top - prob.bottom, prob.result);
        if (level === 1) {
          assert.deepEqual(prob.borrows, {});
        }
      } else if (prob.kind === 'multiplication') {
        assert.equal(prob.top * prob.bottom, prob.result);
        if (prob.partials) {
          assert.equal(prob.partials[0] + prob.partials[1], prob.result);
        }
      } else if (prob.kind === 'division') {
        assert.equal(prob.divisor * prob.quotient + prob.remainder, prob.dividend);
        assert.ok(prob.remainder >= 0 && prob.remainder < prob.divisor);
        if (level === 1 || level === 3) {
          assert.equal(prob.remainder, 0);
        }
      }
    }
  }
});

test('Carry and borrow helpers compute exact column positions', () => {
  // 58 + 67 = 125 (cols=4 -> visual cols 0,1,2,3; units carry -> col 2, tens carry -> col 1)
  const addCarries = calculateAdditionCarries([58, 67], 4);
  assert.equal(addCarries[2], 1);
  assert.equal(addCarries[1], 1);

  // 52 - 27 = 25 (cols=3 -> visual cols 0,1,2; units borrow -> col 1)
  const subBorrows = calculateSubtractionBorrows(52, 27, 3);
  assert.equal(subBorrows[1], 1);

  // 47 * 3 = 141 (cols=4 -> units 7*3=21 carry 2 at col 2; tens 4*3+2=14 carry 1 at col 1)
  const multCarries = calculateSingleDigitMultCarries(47, 3, 4);
  assert.equal(multCarries[2], 2);
  assert.equal(multCarries[1], 1);
});
