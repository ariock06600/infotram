import test from 'node:test';
import assert from 'node:assert/strict';
import {
  countDefiCompletedSteps,
  DEFIS_ROBOT_SCRATCH,
  findDefiById,
  getDefiStepKey,
} from './defisTram';

test('all 16 Robot-Scratch challenges exist in order with official Scratch editor URLs and 4 steps each', () => {
  assert.equal(DEFIS_ROBOT_SCRATCH.length, 16);
  assert.deepEqual(
    DEFIS_ROBOT_SCRATCH.map((d) => d.id),
    [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]
  );

  const expectedScratchUrls = [
    'https://scratch.mit.edu/projects/855475890/editor/',
    'https://scratch.mit.edu/projects/855485425/editor/',
    'https://scratch.mit.edu/projects/855490401/editor/',
    'https://scratch.mit.edu/projects/856710876/editor/',
    'https://scratch.mit.edu/projects/856715533/editor/',
    'https://scratch.mit.edu/projects/856729656/editor/',
    'https://scratch.mit.edu/projects/856732265/editor/',
    'https://scratch.mit.edu/projects/609014037/editor/',
    'https://scratch.mit.edu/projects/609015980/editor/',
    'https://scratch.mit.edu/projects/610300027/editor/',
    'https://scratch.mit.edu/projects/610304352/editor/',
    'https://scratch.mit.edu/projects/610328168/editor/',
    'https://scratch.mit.edu/projects/855413023/editor/',
    'https://scratch.mit.edu/projects/855438618/editor/',
    'https://scratch.mit.edu/projects/855447873/editor/',
    'https://scratch.mit.edu/projects/857220905/editor/',
  ];

  assert.deepEqual(
    DEFIS_ROBOT_SCRATCH.map((d) => d.scratchUrl),
    expectedScratchUrls
  );

  for (const defi of DEFIS_ROBOT_SCRATCH) {
    assert.equal(defi.consignes.length, 4, `Défi #${defi.id} should have 4 steps`);
    assert.equal(findDefiById(defi.id)?.titre, defi.titre);
    assert.ok(defi.objectifLigne1.length > 0);
    assert.ok(defi.objectifLigne2.length > 0);
  }
});

test('step completion counter tallies checked steps per challenge accurately across #1-#16', () => {
  const defi3 = findDefiById(3)!;
  const defi16 = findDefiById(16)!;
  const checked = {
    [getDefiStepKey(3, 1)]: true,
    [getDefiStepKey(3, 2)]: true,
    [getDefiStepKey(3, 4)]: true,
    [getDefiStepKey(16, 1)]: true,
    [getDefiStepKey(16, 2)]: true,
    [getDefiStepKey(16, 3)]: true,
    [getDefiStepKey(16, 4)]: true,
  };
  assert.equal(countDefiCompletedSteps(defi3, checked), 3);
  assert.equal(countDefiCompletedSteps(defi16, checked), 4);
  assert.equal(countDefiCompletedSteps(findDefiById(8)!, checked), 0);
});
