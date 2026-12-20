import assert from 'node:assert/strict';
import test from 'node:test';
import {
  argmaxIndex,
  crossEntropyBits,
  entropyBits,
  klDivergenceBits,
  logSumExpStable,
  mutualInfoFromJoint,
  softmaxStable,
  surprisalBits,
} from './phase6Math.ts';

test('surprisal and entropy measure bits cleanly', () => {
  assert.ok(Math.abs(surprisalBits(1) - 0) < 1e-9);
  assert.ok(Math.abs(surprisalBits(0.5) - 1) < 1e-9);
  assert.ok(Math.abs(surprisalBits(0.25) - 2) < 1e-9);
  // Fair coin = 1 bit, deterministic = 0 bits, fair 4-sided die = 2 bits
  assert.ok(Math.abs(entropyBits([0.5, 0.5]) - 1) < 1e-9);
  assert.ok(Math.abs(entropyBits([1, 0]) - 0) < 1e-9);
  assert.ok(Math.abs(entropyBits([0.25, 0.25, 0.25, 0.25]) - 2) < 1e-9);
});

test('cross-entropy equals entropy + KL and KL is 0 when distributions match', () => {
  const p = [0.7, 0.3];
  const q = [0.2, 0.8];
  const h = entropyBits(p);
  const ce = crossEntropyBits(p, q);
  const kl = klDivergenceBits(p, q);
  assert.ok(Math.abs(ce - (h + kl)) < 1e-9);
  assert.ok(Math.abs(klDivergenceBits(p, p)) < 1e-9);
  assert.ok(kl > 0.5);
});

test('mutual information is 0 for independent grid and 1 bit for perfect lockstep', () => {
  const independent = [
    [0.25, 0.25],
    [0.25, 0.25],
  ];
  const lockstep = [
    [0.5, 0.0],
    [0.0, 0.5],
  ];
  assert.ok(Math.abs(mutualInfoFromJoint(independent).mi) < 1e-9);
  assert.ok(Math.abs(mutualInfoFromJoint(lockstep).mi - 1) < 1e-9);
});

test('softmax stays stable on huge logits and temperature sharpens or flattens', () => {
  const huge = [1000, 1002, 1001];
  const probs = softmaxStable(huge, 1);
  assert.ok(Number.isFinite(probs[0]));
  assert.ok(Math.abs(probs.reduce((a, b) => a + b, 0) - 1) < 1e-9);
  assert.equal(argmaxIndex(probs), 1);

  const hot = softmaxStable([1, 3, 2], 4);
  const cold = softmaxStable([1, 3, 2], 0.25);
  assert.ok(cold[1] > hot[1]);
  assert.ok(Math.abs(logSumExpStable([1000, 1000]) - (1000 + Math.log(2))) < 1e-6);
});
