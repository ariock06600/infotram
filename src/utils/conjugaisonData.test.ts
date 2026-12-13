import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONJUGAISON_MODULES,
  VERBS_DATABASE,
  buildMasterclassDeck,
  buildTenseDeck,
  conjugateVerb,
  isConjugationCorrect,
} from './conjugaisonData';

test('all 12 conjugaison modules and 15 verbs (5 per group) are defined', () => {
  assert.equal(CONJUGAISON_MODULES.length, 12);
  assert.equal(VERBS_DATABASE.filter((v) => v.group === 1).length, 5);
  assert.equal(VERBS_DATABASE.filter((v) => v.group === 2).length, 5);
  assert.equal(VERBS_DATABASE.filter((v) => v.group === 3).length, 5);
});

test('indicatif tenses generate 30 Q per group and 90 Q in mix; imperatif generates 15 Q and 45 Q', () => {
  assert.equal(buildTenseDeck('present', 1).length, 30);
  assert.equal(buildTenseDeck('present', 'mix').length, 90);
  assert.equal(buildTenseDeck('passe-compose', 2).length, 30);
  assert.equal(buildTenseDeck('imperatif-present', 1).length, 15);
  assert.equal(buildTenseDeck('imperatif-present', 'mix').length, 45);
  assert.equal(buildTenseDeck('imperatif-passe', 'mix').length, 45);
});

test('Avoir and Être masterclasses cover all 10 tenses (8x6 + 2x3 = 54 Q in ultra mix)', () => {
  assert.equal(buildMasterclassDeck('avoir', 'present').length, 6);
  assert.equal(buildMasterclassDeck('avoir', 'imperatif-present').length, 3);
  assert.equal(buildMasterclassDeck('avoir', 'ultra').length, 54);
  assert.equal(buildMasterclassDeck('etre', 'ultra').length, 54);
});

test('tricky French conjugations, elision, and être feminine agreements are accurate', () => {
  const manger = VERBS_DATABASE.find((v) => v.inf === 'Manger')!;
  const aller = VERBS_DATABASE.find((v) => v.inf === 'Aller')!;
  const aimer = VERBS_DATABASE.find((v) => v.inf === 'Aimer')!;
  const avoir = VERBS_DATABASE.find((v) => v.inf === 'Avoir')!;
  const etre = VERBS_DATABASE.find((v) => v.inf === 'Être')!;

  // Manger keeps "e" before o/a
  assert.equal(conjugateVerb(manger, 'present', 3).expected, 'mangeons');
  assert.equal(conjugateVerb(manger, 'imparfait', 0).expected, 'mangeais');
  assert.equal(conjugateVerb(manger, 'passe-simple', 3).expected, 'mangeâmes');
  assert.equal(conjugateVerb(manger, 'imperatif-present', 0).expected, 'mange');

  // Elision J'
  assert.equal(conjugateVerb(aimer, 'present', 0).pronounDisplay, 'J’');
  assert.equal(conjugateVerb(avoir, 'passe-compose', 0).pronounDisplay, 'J’');
  assert.equal(conjugateVerb(avoir, 'passe-compose', 0).expected, 'ai eu');
  assert.equal(conjugateVerb(etre, 'passe-compose', 0).expected, 'ai été');
  assert.equal(conjugateVerb(etre, 'passe-compose', 0).pronounDisplay, 'J’');
  assert.equal(conjugateVerb(etre, 'imperatif-present', 0).expected, 'sois');
  assert.equal(conjugateVerb(etre, 'imperatif-passe', 0).expected, 'aie été');
  assert.equal(conjugateVerb(avoir, 'imperatif-present', 1).expected, 'ayons');

  // Aller uses être auxiliary & accepts feminine agreements
  const allerPC = conjugateVerb(aller, 'passe-compose', 0);
  assert.equal(allerPC.expected, 'suis allé');
  assert.equal(allerPC.pronounDisplay, 'Je');
  assert.equal(
    isConjugationCorrect('suis allée', {
      verbInf: 'Aller',
      group: 3,
      tenseId: 'passe-compose',
      tenseLabel: 'Passé composé',
      pronounIndex: 0,
      pronounDisplay: 'Je',
      expected: allerPC.expected,
      acceptedAnswers: allerPC.acceptedAnswers,
    }),
    true
  );
  assert.equal(conjugateVerb(aller, 'imperatif-present', 0).expected, 'va');
  assert.equal(conjugateVerb(aller, 'imperatif-passe', 0).expected, 'sois allé');
});
