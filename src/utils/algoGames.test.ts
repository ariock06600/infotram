import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ALGO_EXERCISES_META,
  ALGO_LEVELS_PER_WORKSHOP,
  applyDirection4,
  BUGS_LEVELS,
  buildBlocksFromBugSelections,
  CERVEAU_LEVELS,
  CONDITIONS_LEVELS,
  evaluateConditionLevel,
  posKey,
  ROBOT_LEVELS,
  simulateRobotProgram,
  SUITES_LEVELS,
} from './algoGames';

test('all 5 algorithm exercises have metadata and 15 sequential levels each', () => {
  assert.equal(ALGO_EXERCISES_META.length, 5);
  assert.equal(ALGO_LEVELS_PER_WORKSHOP, 15);

  const datasets = [
    { name: 'ROBOT_LEVELS', list: ROBOT_LEVELS },
    { name: 'CERVEAU_LEVELS', list: CERVEAU_LEVELS },
    { name: 'SUITES_LEVELS', list: SUITES_LEVELS },
    { name: 'CONDITIONS_LEVELS', list: CONDITIONS_LEVELS },
    { name: 'BUGS_LEVELS', list: BUGS_LEVELS },
  ];

  for (const { name, list } of datasets) {
    assert.equal(list.length, 15, `${name} should have 15 levels`);
    list.forEach((lvl, idx) => {
      assert.equal(
        lvl.level,
        idx + 1,
        `${name} index ${idx} should have level ${idx + 1}, got ${lvl.level}`
      );
    });
  }
});

test('Parcours du Robot reference solutions succeed on all 15 levels, respect block/loop limits, and collect all gems', () => {
  for (const level of ROBOT_LEVELS) {
    assert.ok(
      level.referenceSolution.length <= level.maxBlocks,
      `Robot level ${level.level} (${level.titre}) reference solution (${level.referenceSolution.length}) exceeds maxBlocks (${level.maxBlocks})`
    );
    for (const blk of level.referenceSolution) {
      if (blk.type === 'REPETER') {
        assert.equal(
          level.allowLoops,
          true,
          `Robot level ${level.level} uses REPETER while allowLoops is false`
        );
        assert.ok(
          blk.body.length >= 1 && blk.body.length <= 4,
          `Robot level ${level.level} loop body must have 1..4 commands`
        );
      }
    }
    const res = simulateRobotProgram(level, level.referenceSolution);
    assert.equal(
      res.success,
      true,
      `Robot level ${level.level} (${level.titre}) failed with reason: ${res.reason}`
    );
  }
});

test('Le Cerveau de l Ordinateur steps safely navigate from start to goal on all 15 levels', () => {
  for (const level of CERVEAU_LEVELS) {
    const wallSet = new Set(level.walls.map(posKey));
    const lineIds = new Set(level.codeLines.map((l) => l.id));
    let pos = { ...level.start };
    assert.ok(level.steps.length >= 4, `Cerveau level ${level.level} should have steps`);

    for (const step of level.steps) {
      assert.ok(
        lineIds.has(step.activeLineId),
        `Cerveau level ${level.level} references missing line id ${step.activeLineId}`
      );
      pos = applyDirection4(pos, step.expectedMove);
      assert.ok(
        pos.row >= 0 && pos.row < level.rows && pos.col >= 0 && pos.col < level.cols,
        `Cerveau level ${level.level} (${level.titre}) stepped out of bounds at ${posKey(pos)}`
      );
      assert.equal(
        wallSet.has(posKey(pos)),
        false,
        `Cerveau level ${level.level} (${level.titre}) hit wall at ${posKey(pos)}`
      );
    }
    assert.deepEqual(
      pos,
      level.goal,
      `Cerveau level ${level.level} (${level.titre}) ended at ${posKey(pos)} instead of goal ${posKey(level.goal)}`
    );
  }
});

test('Suites & Motifs Néon has 3 valid puzzles per level (45 total) with unique choices and 1 missing slot', () => {
  const seenIds = new Set<string>();
  for (const level of SUITES_LEVELS) {
    assert.equal(level.puzzles.length, 3, `Suite level ${level.level} should have 3 puzzles`);
    for (const p of level.puzzles) {
      assert.equal(seenIds.has(p.id), false, `Duplicate puzzle id ${p.id}`);
      seenIds.add(p.id);
      const missingCount = p.items.filter((x) => x === null).length;
      assert.equal(missingCount, 1, `Puzzle ${p.id} should have exactly 1 missing slot`);
      assert.equal(p.choices.length, 4, `Puzzle ${p.id} should have 4 choices`);
      assert.ok(p.answerIndex >= 0 && p.answerIndex < 4);
      const choiceKeys = new Set(
        p.choices.map((c) =>
          c.kind === 'number' ? `n:${c.value}` : `s:${c.shape}:${c.color}`
        )
      );
      assert.equal(choiceKeys.size, 4, `Puzzle ${p.id} choices must all be distinct`);
    }
  }
  assert.equal(seenIds.size, 45);
});

test('L Atelier des Conditions evaluates all 15 levels accurately and exercises every bin', () => {
  for (const level of CONDITIONS_LEVELS) {
    assert.ok(level.items.length >= 5, `Condition level ${level.level} should have >= 5 items`);
    const validBins = new Set(level.bins.map((b) => b.id));
    const hitBins = new Set<string>();
    for (const item of level.items) {
      const target = evaluateConditionLevel(level.level, item);
      assert.ok(
        validBins.has(target),
        `Condition level ${level.level} produced invalid bin ${target}`
      );
      hitBins.add(target);
    }
    for (const bin of level.bins) {
      assert.ok(
        hitBins.has(bin.id),
        `Condition level ${level.level} (${level.titre}) never routes an item to Bin ${bin.id}`
      );
    }
  }

  // Spot-check key boundary cases across difficulty tiers
  assert.equal(evaluateConditionLevel(1, CONDITIONS_LEVELS[0].items[0]), 'A');
  assert.equal(evaluateConditionLevel(3, CONDITIONS_LEVELS[2].items[2]), 'B'); // 5 is NOT > 5
  assert.equal(evaluateConditionLevel(4, CONDITIONS_LEVELS[3].items[0]), 'A'); // 4 IS <= 4
  assert.equal(evaluateConditionLevel(7, CONDITIONS_LEVELS[6].items[0]), 'A'); // star AND magenta
  assert.equal(evaluateConditionLevel(7, CONDITIONS_LEVELS[6].items[1]), 'B'); // star AND cyan
  assert.equal(evaluateConditionLevel(10, CONDITIONS_LEVELS[9].items[0]), 'A'); // square 3 -> OU
  assert.equal(evaluateConditionLevel(13, CONDITIONS_LEVELS[12].items[0]), 'A'); // green triangle 8 -> A first
  assert.equal(evaluateConditionLevel(13, CONDITIONS_LEVELS[12].items[1]), 'B'); // green triangle 3 -> B
  assert.equal(evaluateConditionLevel(15, CONDITIONS_LEVELS[14].items[0]), 'A'); // circle 3 -> A
  assert.equal(evaluateConditionLevel(15, CONDITIONS_LEVELS[14].items[1]), 'B'); // orange square 5 -> odd & != magenta -> B
  assert.equal(evaluateConditionLevel(15, CONDITIONS_LEVELS[14].items[2]), 'C'); // magenta triangle 7 -> C
});

test('Chasse aux Bugs initial programs fail, match bugCount, and fixed programs succeed on all 15 levels', () => {
  for (const level of BUGS_LEVELS) {
    const actualBugLines = level.lines.filter(
      (l) => l.initialOptionIndex !== l.correctOptionIndex
    ).length;
    assert.equal(
      actualBugLines,
      level.bugCount,
      `Bug level ${level.level} (${level.titre}) declares bugCount=${level.bugCount} but has ${actualBugLines} differing lines`
    );

    const initialBlocks = buildBlocksFromBugSelections(
      level,
      level.lines.map((l) => l.initialOptionIndex)
    );
    const initialRes = simulateRobotProgram(level, initialBlocks);
    assert.equal(
      initialRes.success,
      false,
      `Bug level ${level.level} (${level.titre}) initial buggy code unexpectedly succeeded`
    );

    const fixedBlocks = buildBlocksFromBugSelections(
      level,
      level.lines.map((l) => l.correctOptionIndex)
    );
    const fixedRes = simulateRobotProgram(level, fixedBlocks);
    assert.equal(
      fixedRes.success,
      true,
      `Bug level ${level.level} (${level.titre}) fixed code failed: ${fixedRes.reason}`
    );
  }
});
