import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countCm2GroupDone,
  ETAPES_PROGRAMME_CM2,
  getCm2StorageKey,
  getNextCm2CourseForGroup,
  PROGRAMME_ANNUEL_CM2,
  toggleCm2CourseGroup,
} from './programmeCm2';

test('CM2 yearly program contains all 27 lessons with exact numbering, all Google Slides in /present mode, and 9 quizzes', () => {
  assert.equal(ETAPES_PROGRAMME_CM2.length, 5);
  assert.equal(PROGRAMME_ANNUEL_CM2.length, 27);
  assert.deepEqual(
    PROGRAMME_ANNUEL_CM2.map((c) => c.numero),
    [
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
    ]
  );

  // Verify every Google Slides link ends cleanly with /present (never /edit)
  const slideLinks = PROGRAMME_ANNUEL_CM2.flatMap((c) => c.ressources)
    .map((r) => r.lien)
    .filter((url) => url.includes('docs.google.com/presentation/'));

  assert.equal(slideLinks.length, 15);
  for (const url of slideLinks) {
    assert.ok(url.endsWith('/present'), `Expected Google Slide link to end with /present: ${url}`);
  }

  // Verify all 9 quiz resources are flagged properly
  const quizLinks = PROGRAMME_ANNUEL_CM2.flatMap((c) => c.ressources).filter((r) => r.estQuiz);
  assert.equal(quizLinks.length, 9);

  // Verify Cours 1 has both keyboard links
  assert.equal(PROGRAMME_ANNUEL_CM2[0].ressources.length, 2);
});

test('CM2 Groupe 1 & Groupe 2 progress tracking updates independently per class', () => {
  assert.equal(getCm2StorageKey('cm2-1'), 'infotram-cm2-suivi-cm2-1');
  assert.equal(getCm2StorageKey('cm2-3'), 'infotram-cm2-suivi-cm2-3');

  let state = toggleCm2CourseGroup({}, 'cm2-c01', 'g1');
  state = toggleCm2CourseGroup(state, 'cm2-c02', 'g1');
  state = toggleCm2CourseGroup(state, 'cm2-c01', 'g2');

  assert.equal(countCm2GroupDone(state, 'g1'), 2);
  assert.equal(countCm2GroupDone(state, 'g2'), 1);
  assert.equal(getNextCm2CourseForGroup(state, 'g1')?.numero, 3);
  assert.equal(getNextCm2CourseForGroup(state, 'g2')?.numero, 2);
});
