import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyAffineMachine,
  composeAffineMachines,
  evalLine,
  lineError,
  fitLineFromTwoPoints,
  findExponentialCrossoverStep,
  verifyLogProductRule,
  halvingsToReach,
  computeArrayStats,
  naiveNormalizedExp,
  stableNormalizedExp,
  repeatedMultiplyUnderflow,
  checkMatMulShape,
} from './phase1Math';

test('function machine composition applies first then second', () => {
  const first = { gain: 2, offset: 3 };
  const second = { gain: 3, offset: -1 };
  assert.equal(applyAffineMachine(4, first), 11);
  const res = composeAffineMachines(4, first, second);
  assert.equal(res.middle, 11);
  assert.equal(res.output, 32);
  assert.equal(res.combinedGain, 6);
  assert.equal(res.combinedOffset, 8);
});

test('line evaluation, error, and two-point fitting match geometry', () => {
  const { m, b } = fitLineFromTwoPoints({ x: 0, y: 1 }, { x: 2, y: 5 });
  assert.equal(m, 2);
  assert.equal(b, 1);
  assert.equal(evalLine(3, m, b), 7);
  const err = lineError([{ x: 0, y: 1 }, { x: 2, y: 5 }], 2, 2);
  assert.equal(err.meanAbsError, 1);
  assert.equal(err.meanSquaredError, 1);
});

test('exponential growth overtakes linear head start cleanly', () => {
  const step = findExponentialCrossoverStep(100, 10, 2);
  assert.equal(step, 8); // 2^8 = 256 > 180; 2^7 = 128 < 170
  assert.equal(findExponentialCrossoverStep(100, 10, 1), null);
});

test('log product rule converts multiplication into addition', () => {
  const res = verifyLogProductRule(8, 32, 2);
  assert.ok(Math.abs(res.logA - 3) < 1e-10);
  assert.ok(Math.abs(res.logB - 5) < 1e-10);
  assert.ok(Math.abs(res.logProduct - 8) < 1e-10);
  assert.ok(res.diff < 1e-10);
  assert.ok(Math.abs(halvingsToReach(1024, 1) - 10) < 1e-10);
});

test('array shorthand distinguishes max height from argmax index', () => {
  const stats = computeArrayStats([2, 7, 4, 1]);
  assert.equal(stats.sum, 14);
  assert.equal(stats.product, 56);
  assert.equal(stats.maxValue, 7);
  assert.equal(stats.argmaxIndex, 1);
  assert.equal(stats.minValue, 1);
  assert.equal(stats.argminIndex, 3);
});

test('naive exp overflows at large scores while shifted log-sum-exp stays exact', () => {
  const naive = naiveNormalizedExp([750, 751, 749]);
  assert.equal(naive.overflowed, true);

  const stable = stableNormalizedExp([750, 751, 749]);
  const baseline = stableNormalizedExp([0, 1, -1]);
  assert.ok(stable.probs.every((p) => Number.isFinite(p) && p > 0));
  const probSum = stable.probs.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(probSum - 1) < 1e-12);
  for (let i = 0; i < stable.probs.length; i++) {
    assert.ok(Math.abs(stable.probs[i] - baseline.probs[i]) < 1e-12);
  }
});

test('repeated small multiplication underflows to zero while log sum stays finite', () => {
  const res = repeatedMultiplyUnderflow(0.01, 200);
  assert.equal(res.underflowedToZero, true);
  assert.ok(Number.isFinite(res.logSum));
  assert.ok(res.logSum < 0);
});

test('matrix shape compatibility checks inner dimensions', () => {
  const ok = checkMatMulShape([3, 2], [2, 4]);
  assert.equal(ok.compatible, true);
  assert.deepEqual(ok.output, [3, 4]);

  const bad = checkMatMulShape([3, 2], [5, 4]);
  assert.equal(bad.compatible, false);
  assert.equal(bad.output, null);
});
