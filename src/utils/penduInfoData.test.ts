import test from 'node:test';
import assert from 'node:assert/strict';
import {
  AZERTY_ROWS,
  evaluatePenduState,
  getWordsForFilter,
  normalizeLetter,
  normalizeWord,
  PENDU_MAX_ERRORS,
  PENDU_WORDS,
  pickHintLetter,
  pickNextWord,
} from './penduInfoData';

test('Pendu Informatique has at least 50 unique words (60 total, 20 per tier) with valid definitions', () => {
  assert.ok(PENDU_WORDS.length >= 50, `Expected >= 50 words, got ${PENDU_WORDS.length}`);
  assert.equal(PENDU_WORDS.length, 60);
  assert.equal(getWordsForFilter('facile').length, 20);
  assert.equal(getWordsForFilter('moyen').length, 20);
  assert.equal(getWordsForFilter('expert').length, 20);

  const seenIds = new Set<string>();
  const seenNormalized = new Set<string>();

  for (const entry of PENDU_WORDS) {
    assert.equal(seenIds.has(entry.id), false, `Duplicate word id: ${entry.id}`);
    seenIds.add(entry.id);

    const norm = normalizeWord(entry.mot);
    assert.equal(
      norm.length,
      Array.from(entry.mot).length,
      `Word ${entry.mot} must contain only alphabetic letters (no spaces/hyphens)`
    );
    assert.ok(norm.length >= 3 && norm.length <= 12, `Word ${entry.mot} length out of bounds`);
    assert.equal(seenNormalized.has(norm), false, `Duplicate normalized word: ${norm}`);
    seenNormalized.add(norm);

    assert.ok(
      entry.definition.trim().length >= 20,
      `Definition too short for ${entry.mot}`
    );
    // Ensure the definition does not directly reveal the target word
    const defNorm = normalizeLetter(entry.definition);
    const wordRegex = new RegExp(`\\b${norm}\\b`);
    assert.equal(
      wordRegex.test(defNorm),
      false,
      `Definition for ${entry.mot} directly contains the target word!`
    );
  }
});

test('AZERTY keyboard covers all 26 letters A-Z exactly once', () => {
  const flat = AZERTY_ROWS.flat();
  assert.equal(flat.length, 26);
  assert.equal(new Set(flat).size, 26);
  for (let code = 65; code <= 90; code++) {
    assert.ok(flat.includes(String.fromCharCode(code)));
  }
});

test('evaluatePenduState handles French accents, wins, and losses accurately', () => {
  // Guessing E reveals É in ÉCRAN
  const step1 = evaluatePenduState('ÉCRAN', ['e']);
  assert.deepEqual(step1.maskedLetters, ['É', null, null, null, null]);
  assert.equal(step1.wrongCount, 0);
  assert.equal(step1.status, 'playing');

  // Winning with all letters (accents stripped)
  const won = evaluatePenduState('FENÊTRE', ['f', 'e', 'n', 't', 'r']);
  assert.equal(won.status, 'won');
  assert.deepEqual(won.maskedLetters, ['F', 'E', 'N', 'Ê', 'T', 'R', 'E']);
  assert.equal(won.wrongCount, 0);

  // Losing after PENDU_MAX_ERRORS wrong letters
  const lost = evaluatePenduState('ROBOT', ['a', 'c', 'd', 'e', 'f', 'g', 'h']);
  assert.equal(lost.status, 'lost');
  assert.equal(lost.wrongCount, PENDU_MAX_ERRORS);
  assert.equal(lost.remainingLives, 0);
});

test('pickNextWord avoids repeats until exhausted and pickHintLetter picks an unguessed letter', () => {
  const used: string[] = [];
  for (let i = 0; i < 20; i++) {
    const res = pickNextWord('facile', used, () => 0);
    assert.equal(res.resetUsed, false);
    assert.equal(used.includes(res.word.id), false);
    used.push(res.word.id);
  }
  const wrap = pickNextWord('facile', used, () => 0);
  assert.equal(wrap.resetUsed, true);

  const hint = pickHintLetter('ÉCRAN', ['E', 'C', 'R', 'A'], () => 0);
  assert.equal(hint, 'N');
  assert.equal(pickHintLetter('ÉCRAN', ['E', 'C', 'R', 'A', 'N'], () => 0), null);
});
