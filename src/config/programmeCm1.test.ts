import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countCm1GroupDone,
  ETAPES_PROGRAMME_CM1,
  getCm1StorageKey,
  getNextCm1CourseForGroup,
  PROGRAMME_ANNUEL_CM1,
  toggleCm1CourseGroup,
} from './programmeCm1';

test('CM1 yearly program contains all 36 lessons in order across 5 stages with all Google Slides in /present mode', () => {
  assert.equal(ETAPES_PROGRAMME_CM1.length, 5);
  assert.equal(PROGRAMME_ANNUEL_CM1.length, 36);
  assert.deepEqual(
    PROGRAMME_ANNUEL_CM1.map((c) => c.numero),
    Array.from({ length: 36 }, (_, i) => i + 1)
  );

  // Verify every Google Slides link uses /present (never /edit)
  const slideLinks = PROGRAMME_ANNUEL_CM1.flatMap((c) => c.ressources)
    .map((r) => r.lien)
    .filter((url) => url.includes('docs.google.com/presentation/'));

  assert.equal(slideLinks.length, 13);
  for (const url of slideLinks) {
    assert.ok(url.endsWith('/present'), `Expected Google Slide link to end with /present: ${url}`);
  }

  // Verify Cours 1 has both keyboard links and Cours 36 has internal shortcut
  assert.equal(PROGRAMME_ANNUEL_CM1[0].ressources.length, 2);
  assert.equal(PROGRAMME_ANNUEL_CM1[35].interne, '#/quand-jai-fini');
});

test('CM1 Groupe 1 & Groupe 2 progress tracking updates independently per class', () => {
  assert.equal(getCm1StorageKey('cm1-1'), 'infotram-cm1-suivi-cm1-1');
  assert.equal(getCm1StorageKey('cm1-3'), 'infotram-cm1-suivi-cm1-3');

  let state = toggleCm1CourseGroup({}, 'cm1-c01', 'g1');
  state = toggleCm1CourseGroup(state, 'cm1-c02', 'g1');
  state = toggleCm1CourseGroup(state, 'cm1-c01', 'g2');

  assert.equal(countCm1GroupDone(state, 'g1'), 2);
  assert.equal(countCm1GroupDone(state, 'g2'), 1);
  assert.equal(getNextCm1CourseForGroup(state, 'g1')?.numero, 3);
  assert.equal(getNextCm1CourseForGroup(state, 'g2')?.numero, 2);
});
