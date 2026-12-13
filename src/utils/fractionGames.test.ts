import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ATELIER_WORLDS,
  MIAM_LEVELS,
  addFractions,
  areEquivalentFractions,
  compareFractions,
  fractionToFrenchWords,
  generateAtelierQuestion,
  generateDuelQuestion,
  generateMiamQuestion,
  simplifyFraction,
  subtractFractions,
} from './fractionGames';

test('fraction arithmetic and exact integer comparison work without floating-point errors', () => {
  assert.equal(compareFractions({ num: 1, den: 2 }, { num: 2, den: 4 }), '=');
  assert.equal(compareFractions({ num: 2, den: 3 }, { num: 3, den: 5 }), '>');
  assert.equal(compareFractions({ num: 3, den: 8 }, { num: 1, den: 2 }), '<');
  assert.equal(areEquivalentFractions({ num: 3, den: 4 }, { num: 6, den: 8 }), true);
  assert.deepEqual(simplifyFraction({ num: 6, den: 8 }), { num: 3, den: 4 });
  assert.deepEqual(addFractions({ num: 1, den: 3 }, { num: 1, den: 6 }), { num: 1, den: 2 });
  assert.deepEqual(subtractFractions({ num: 5, den: 6 }, { num: 1, den: 3 }), { num: 1, den: 2 });
});

test('fractionToFrenchWords formats French elementary fraction names accurately', () => {
  assert.equal(fractionToFrenchWords({ num: 1, den: 2 }), 'un demi');
  assert.equal(fractionToFrenchWords({ num: 3, den: 4 }), 'trois quarts');
  assert.equal(fractionToFrenchWords({ num: 2, den: 3 }), 'deux tiers');
  assert.equal(fractionToFrenchWords({ num: 5, den: 8 }), 'cinq huitièmes');
  assert.equal(fractionToFrenchWords({ num: 1, den: 10 }), 'un dixième');
});

test('Miam les Fractions supports all 4 grade levels (CE2 to 6ème) with exact expectedParts and 4 distinct choices', () => {
  assert.equal(MIAM_LEVELS.length, 4);
  for (const theme of ['pizzas', 'chocolats', 'melange'] as const) {
    for (const level of ['ce2', 'cm1', 'cm2', '6eme'] as const) {
      for (let i = 0; i < 15; i++) {
        const q = generateMiamQuestion(theme, level);
        if (theme === 'pizzas') assert.equal(q.shape, 'pizza');
        if (theme === 'chocolats') assert.equal(q.shape, 'chocolat');
        assert.ok(q.target.num >= 1 && q.target.num <= q.target.den);
        assert.equal(
          areEquivalentFractions(q.target, {
            num: q.expectedParts,
            den: q.visualDen,
          }),
          true
        );
        if (level === 'ce2') {
          assert.ok([2, 3, 4].includes(q.visualDen));
        }
        assert.equal(q.choices.length, 4);
        assert.ok(
          q.choices.some(
            (c) => c.num === q.target.num && c.den === q.target.den
          )
        );
      }
    }
  }
});

test('Duel de Fractions matches compareFractions across all 3 progressive modes', () => {
  for (const mode of ['visuel', 'mixte', 'chiffres'] as const) {
    for (let i = 0; i < 25; i++) {
      const q = generateDuelQuestion(mode);
      assert.equal(q.answer, compareFractions(q.left, q.right));
      assert.ok(q.explication.length > 10);
      if (mode !== 'chiffres') {
        assert.ok(q.left.num <= q.left.den && q.right.num <= q.right.den);
      }
    }
  }
});

test('Atelier des Fractions generates mathematically accurate questions across all 3 worlds', () => {
  assert.equal(ATELIER_WORLDS.length, 3);
  for (const world of ATELIER_WORLDS) {
    for (let i = 0; i < 30; i++) {
      const q = generateAtelierQuestion(world.id);
      assert.equal(q.choices.length, 4);
      assert.equal(new Set(q.choices).size, 4);
      assert.ok(q.choices.includes(q.expectedNum));
      assert.ok(q.expectedNum >= 1 && q.expectedNum <= q.targetDen);

      if (q.kind === 'addition' && q.right) {
        const sum = addFractions(q.left, q.right);
        assert.equal(
          areEquivalentFractions(sum, { num: q.expectedNum, den: q.targetDen }),
          true
        );
      } else if (q.kind === 'soustraction' && q.right) {
        const diff = subtractFractions(q.left, q.right);
        assert.equal(
          areEquivalentFractions(diff, { num: q.expectedNum, den: q.targetDen }),
          true
        );
      } else if (q.kind === 'equivalence') {
        assert.equal(
          areEquivalentFractions(q.left, { num: q.expectedNum, den: q.targetDen }),
          true
        );
      } else if (q.kind === 'complement') {
        const total = addFractions(q.left, { num: q.expectedNum, den: q.targetDen });
        assert.equal(areEquivalentFractions(total, { num: 1, den: 1 }), true);
      }
    }
  }
});
