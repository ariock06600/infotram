import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countCe2GroupDone,
  ETAPES_PROGRAMME_CE2,
  getCe2StorageKey,
  getNextCe2CourseForGroup,
  PROGRAMME_ANNUEL_CE2,
  toggleCe2CourseGroup,
} from './programmeCe2';

test('CE2 yearly program contains all 36 lessons in order across 5 stages with Google Slides in /present mode', () => {
  assert.equal(ETAPES_PROGRAMME_CE2.length, 5);
  assert.equal(PROGRAMME_ANNUEL_CE2.length, 36);
  assert.deepEqual(
    PROGRAMME_ANNUEL_CE2.map((c) => c.numero),
    Array.from({ length: 36 }, (_, i) => i + 1)
  );

  // Verify every Google Slides link uses /present (never /edit)
  const slideLinks = PROGRAMME_ANNUEL_CE2.flatMap((c) => c.ressources)
    .map((r) => r.lien)
    .filter((url) => url.includes('docs.google.com/presentation/'));

  assert.equal(slideLinks.length, 3);
  for (const url of slideLinks) {
    assert.ok(url.endsWith('/present'), `Expected Google Slide link to end with /present: ${url}`);
  }

  // Verify multi-link courses have both exact resources
  assert.equal(PROGRAMME_ANNUEL_CE2[0].ressources.length, 2); // Cours 1
  assert.equal(PROGRAMME_ANNUEL_CE2[1].ressources.length, 2); // Cours 2
  assert.equal(PROGRAMME_ANNUEL_CE2[2].ressources.length, 2); // Cours 3
  assert.equal(PROGRAMME_ANNUEL_CE2[5].ressources.length, 2); // Cours 6
  assert.equal(PROGRAMME_ANNUEL_CE2[14].ressources.length, 2); // Cours 15
  assert.equal(PROGRAMME_ANNUEL_CE2[21].ressources.length, 2); // Cours 22
});

test('CE2 Groupe 1 & Groupe 2 progress tracking updates independently per class', () => {
  assert.equal(getCe2StorageKey('ce2-1'), 'infotram-ce2-suivi-ce2-1');
  assert.equal(getCe2StorageKey('ce2-3'), 'infotram-ce2-suivi-ce2-3');

  let state = toggleCe2CourseGroup({}, 'ce2-c01', 'g1');
  state = toggleCe2CourseGroup(state, 'ce2-c02', 'g1');
  state = toggleCe2CourseGroup(state, 'ce2-c01', 'g2');

  assert.equal(countCe2GroupDone(state, 'g1'), 2);
  assert.equal(countCe2GroupDone(state, 'g2'), 1);
  assert.equal(getNextCe2CourseForGroup(state, 'g1')?.numero, 3);
  assert.equal(getNextCe2CourseForGroup(state, 'g2')?.numero, 2);
});
