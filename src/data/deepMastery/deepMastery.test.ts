import assert from 'node:assert/strict';
import test from 'node:test';
import { CURRICULUM, ORIGINAL_LESSON_COUNT } from '../curriculum';
import {
  DEEP_MASTERY,
  MODERN_AI_BRIDGES,
  SELF_CHECK_QUESTIONS,
  UNIVERSAL_AI_TRICKS,
} from './index';

test('Original interactive deep-mastery metadata covers lessons 1..56 with zero gaps', () => {
  assert.equal(CURRICULUM.filter(l => l.id <= ORIGINAL_LESSON_COUNT).length, ORIGINAL_LESSON_COUNT);
  const keys = Object.keys(DEEP_MASTERY)
    .map(Number)
    .sort((a, b) => a - b);
  assert.equal(keys.length, 56, `Expected 56 specs, found ${keys.length}`);
  for (let id = 1; id <= 56; id++) {
    assert.ok(DEEP_MASTERY[id], `Missing DeepMasterySpec for lesson ${id}`);
    assert.equal(DEEP_MASTERY[id].lessonId, id, `lessonId mismatch on lesson ${id}`);
  }
});

test('Every lesson has complete piece-by-piece anatomy, worked steps, spoken explanation, myth, and AI bridge', () => {
  const badPatterns = [/\*[^*\s][^*]*\*/];

  for (let id = 1; id <= 56; id++) {
    const spec = DEEP_MASTERY[id];
    assert.ok(spec.formulaQuestion.trim().length > 15, `L${id}: formulaQuestion too short`);
    assert.ok(spec.formulaPieces.length >= 3, `L${id}: needs at least 3 formulaPieces`);
    assert.ok(spec.workedExampleTitle.trim().length > 10, `L${id}: workedExampleTitle too short`);
    assert.ok(spec.workedSteps.length >= 3, `L${id}: needs at least 3 workedSteps`);
    assert.ok(spec.sayOutLoud.trim().length > 40, `L${id}: sayOutLoud too short`);
    assert.ok(spec.misconception.myth.trim().length > 15, `L${id}: myth too short`);
    assert.ok(spec.misconception.truth.trim().length > 15, `L${id}: truth too short`);
    assert.ok(spec.modernAIBridge.trim().length > 25, `L${id}: modernAIBridge too short`);

    const allStrings: string[] = [
      spec.formulaQuestion,
      spec.workedExampleTitle,
      ...spec.workedSteps,
      spec.sayOutLoud,
      spec.misconception.myth,
      spec.misconception.truth,
      spec.modernAIBridge,
      ...spec.formulaPieces.flatMap((p) => [p.symbol, p.whyItIsHere, p.ifRemoved]),
    ];

    for (const p of spec.formulaPieces) {
      assert.ok(p.symbol.trim().length > 0, `L${id}: empty piece symbol`);
      assert.ok(p.whyItIsHere.trim().length > 20, `L${id}: piece "${p.symbol}" whyItIsHere too short`);
      assert.ok(p.ifRemoved.trim().length > 20, `L${id}: piece "${p.symbol}" ifRemoved too short`);
    }

    for (const txt of allStrings) {
      for (const re of badPatterns) {
        assert.ok(
          !re.test(txt),
          `L${id}: forbidden pattern ${re} in text: "${txt.slice(0, 90)}"`
        );
      }
    }
  }
});

test('Foundations Map balances 12 core building blocks evenly across 3 pillars', () => {
  assert.equal(UNIVERSAL_AI_TRICKS.length, 12);
  const byPillar: Record<string, number> = {};
  for (const block of UNIVERSAL_AI_TRICKS) {
    byPillar[block.pillar] = (byPillar[block.pillar] ?? 0) + 1;
    assert.ok(block.examples.length >= 4, `Block ${block.id} should have >=4 examples`);
    assert.ok(block.mentalModel.length > 30, `Block ${block.id} mentalModel too short`);
    assert.ok(block.modernAIUsage.length > 30, `Block ${block.id} modernAIUsage too short`);
    for (const ex of block.examples) {
      if (ex.lessonId !== undefined) {
        assert.ok(CURRICULUM.some(l=>l.id===ex.lessonId), `Invalid lessonId ${ex.lessonId}`);
      }
    }
  }
  assert.equal(byPillar['Math & Algebra'], 4);
  assert.equal(byPillar['Geometry & Calculus'], 4);
  assert.equal(byPillar['Probability & Learning'], 4);
});

test('Modern AI Bridges and Self-Check cover all 4 areas with valid lesson links', () => {
  assert.equal(MODERN_AI_BRIDGES.length, 8);
  for (const bridge of MODERN_AI_BRIDGES) {
    assert.ok(bridge.mathPipeline.length >= 4, `${bridge.id}: needs >=4 pipeline steps`);
    assert.ok(bridge.prerequisiteLessons.length >= 3, `${bridge.id}: needs >=3 prereqs`);
    for (const lid of bridge.prerequisiteLessons) {
      assert.ok(CURRICULUM.some(l=>l.id===lid), `${bridge.id}: invalid lesson ${lid}`);
    }
  }

  assert.equal(SELF_CHECK_QUESTIONS.length, 12);
  for (const q of SELF_CHECK_QUESTIONS) {
    assert.ok(q.prompt.length > 20, `${q.id}: prompt too short`);
    assert.ok(q.hint.length > 15, `${q.id}: hint too short`);
    assert.ok(q.modelAnswer.length > 40, `${q.id}: modelAnswer too short`);
    assert.ok(CURRICULUM.some(l=>l.id===q.linkedLessonId), `${q.id}: invalid lesson link`);
  }
});

test('Cross-entropy (L38) and logarithms (L4) explicitly explain the user-requested intuition', () => {
  const l4 = JSON.stringify(DEEP_MASTERY[4]).toLowerCase();
  assert.ok(l4.includes('multipl') && l4.includes('add'), 'L4 must explain multiplication → addition');
  assert.ok(l4.includes('underflow') || l4.includes('log'), 'L4 must explain why log appears everywhere');

  const l38 = JSON.stringify(DEEP_MASTERY[38]).toLowerCase();
  assert.ok(l38.includes('outside') && l38.includes('inside'), 'L38 must contrast p outside vs q inside');
  assert.ok(l38.includes('kl'), 'L38 must connect cross-entropy to KL divergence');
  assert.ok(l38.includes('0.74') || l38.includes('1.74'), 'L38 must show worked numeric bits example');
});
