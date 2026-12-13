import test from 'node:test';
import assert from 'node:assert/strict';
import {
  count6emeGroupDone,
  DOMAINES_PROGRAMME_6EME,
  get6emeStorageKey,
  getNext6emeCourseForGroup,
  PROGRAMME_ANNUEL_6EME,
  toggle6emeCourseGroup,
} from './programme6eme';

test('6ème program has 17 ordered courses across 5 CRCN domains with 15 exact competence links and 5 evaluations', () => {
  assert.equal(DOMAINES_PROGRAMME_6EME.length, 5);
  assert.equal(PROGRAMME_ANNUEL_6EME.length, 17);
  assert.deepEqual(
    PROGRAMME_ANNUEL_6EME.map((c) => c.numero),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
  );

  const evaluations = PROGRAMME_ANNUEL_6EME.filter((c) => c.estEvaluation).map((c) => c.numero);
  assert.deepEqual(evaluations, [3, 8, 10, 14, 17]);

  const allLinks = PROGRAMME_ANNUEL_6EME.flatMap((c) => c.competences.map((comp) => comp.lien));
  assert.deepEqual(allLinks, [
    'https://ariock066.github.io/les-competences-6eme-V2/#1.1',
    'https://ariock066.github.io/les-competences-6eme-V2/#1.2',
    'https://ariock066.github.io/les-competences-6eme-V2/#1.3',
    'https://ariock066.github.io/les-competences-6eme-V2/#2.1',
    'https://ariock066.github.io/les-competences-6eme-V2/#2.2',
    'https://ariock066.github.io/les-competences-6eme-V2/#2.3',
    'https://ariock066.github.io/les-competences-6eme-V2/#2.4',
    'https://ariock066.github.io/les-competences-6eme-V2/#3.1',
    'https://ariock066.github.io/les-competences-6eme-V2/#3.2',
    'https://ariock066.github.io/les-competences-6eme-V2/#3.3',
    'https://ariock066.github.io/les-competences-6eme-V2/#4.1',
    'https://ariock066.github.io/les-competences-6eme-V2/#4.2',
    'https://ariock066.github.io/les-competences-6eme-V2/#4.3',
    'https://ariock066.github.io/les-competences-6eme-V2/#5.1',
    'https://ariock066.github.io/les-competences-6eme-V2/#5.2',
  ]);
});

test('6ème Groupe 1 & Groupe 2 progress tracking updates independently per class', () => {
  assert.equal(get6emeStorageKey('6a'), 'infotram-6eme-suivi-6a');
  assert.equal(get6emeStorageKey('6e'), 'infotram-6eme-suivi-6e');

  let state = toggle6emeCourseGroup({}, '6eme-c01', 'g1');
  state = toggle6emeCourseGroup(state, '6eme-c02', 'g1');
  state = toggle6emeCourseGroup(state, '6eme-c01', 'g2');

  assert.equal(count6emeGroupDone(state, 'g1'), 2);
  assert.equal(count6emeGroupDone(state, 'g2'), 1);
  assert.equal(getNext6emeCourseForGroup(state, 'g1')?.numero, 3);
  assert.equal(getNext6emeCourseForGroup(state, 'g2')?.numero, 2);
});
