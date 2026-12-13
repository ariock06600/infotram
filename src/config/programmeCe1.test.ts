import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countCe1GroupDone,
  ETAPES_PROGRAMME_CE1,
  getCe1StorageKey,
  getNextCe1CourseForGroup,
  PROGRAMME_ANNUEL_CE1,
  toggleCe1CourseGroup,
} from './programmeCe1';

test('CE1 yearly program contains all 17 lessons numbered 1 through 17 in order', () => {
  assert.equal(PROGRAMME_ANNUEL_CE1.length, 17);
  const numbers = PROGRAMME_ANNUEL_CE1.map((c) => c.numero);
  assert.deepEqual(
    numbers,
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]
  );

  const validStageIds = new Set(ETAPES_PROGRAMME_CE1.map((e) => e.id));
  for (const course of PROGRAMME_ANNUEL_CE1) {
    assert.ok(validStageIds.has(course.periodeId), `Unknown stage ${course.periodeId}`);
    if (course.numero <= 14) {
      assert.ok(
        course.lien?.startsWith('https://'),
        `Course ${course.numero} should have an https link`
      );
    }
    if (course.lien?.includes('docs.google.com/presentation')) {
      assert.ok(
        course.lien.endsWith('/present'),
        `Course ${course.numero} Google Slides link should end with /present`
      );
    }
  }
});

test('Groupe 1 and Groupe 2 checkboxes toggle independently and update progress counts', () => {
  let state = {};
  state = toggleCe1CourseGroup(state, 'ce1-c01', 'g1');
  assert.equal(countCe1GroupDone(state, 'g1'), 1);
  assert.equal(countCe1GroupDone(state, 'g2'), 0);
  assert.equal(getNextCe1CourseForGroup(state, 'g1')?.numero, 2);
  assert.equal(getNextCe1CourseForGroup(state, 'g2')?.numero, 1);

  state = toggleCe1CourseGroup(state, 'ce1-c01', 'g2');
  state = toggleCe1CourseGroup(state, 'ce1-c02', 'g2');
  assert.equal(countCe1GroupDone(state, 'g1'), 1);
  assert.equal(countCe1GroupDone(state, 'g2'), 2);
  assert.equal(getNextCe1CourseForGroup(state, 'g2')?.numero, 3);

  // Unchecking restores previous state
  state = toggleCe1CourseGroup(state, 'ce1-c01', 'g1');
  assert.equal(countCe1GroupDone(state, 'g1'), 0);
  assert.equal(getNextCe1CourseForGroup(state, 'g1')?.numero, 1);
});

test('each CE1 class uses a distinct storage key', () => {
  const keys = new Set([
    getCe1StorageKey('ce1-1'),
    getCe1StorageKey('ce1-2'),
    getCe1StorageKey('ce1-3'),
  ]);
  assert.equal(keys.size, 3);
});
