import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyActivation,
  applyInvertedDropout,
  cosineSim,
  denseLayerOutputShape,
  gradientChainScale,
  layerNorm,
  lossCurvesAtEpoch,
  singleNeuronOutput,
  tinyNeuronBackprop,
} from './phase8Math.ts';

test('single neuron activation functions behave accurately', () => {
  assert.equal(applyActivation(-3.5, 'relu'), 0);
  assert.equal(applyActivation(2.4, 'relu'), 2.4);
  assert.ok(Math.abs(applyActivation(0, 'sigmoid') - 0.5) < 1e-6);
  const res = singleNeuronOutput([2, -1], [1.5, 2], 0.5, 'relu');
  assert.ok(Math.abs(res.pre - 1.5) < 1e-6);
  assert.ok(Math.abs(res.out - 1.5) < 1e-6);
});

test('cosine similarity compares embedding vectors cleanly', () => {
  assert.ok(Math.abs(cosineSim([1, 2], [2, 4]) - 1) < 1e-6);
  assert.ok(Math.abs(cosineSim([1, 0], [0, 1])) < 1e-6);
  assert.ok(Math.abs(cosineSim([1, 0], [-1, 0]) - -1) < 1e-6);
});

test('dense layer parameter count and shapes match matrix multiply', () => {
  const s = denseLayerOutputShape(32, 128, 64);
  assert.deepEqual(s.yShape, [32, 64]);
  assert.equal(s.paramCount, 128 * 64 + 64);
});

test('tiny neuron backprop matches finite difference gradients', () => {
  const x = 2.0;
  const w = 1.5;
  const b = 0.5;
  const y = 5.0;
  const bp = tinyNeuronBackprop(x, w, b, y);
  const eps = 1e-5;
  const fdW = (tinyNeuronBackprop(x, w + eps, b, y).loss - tinyNeuronBackprop(x, w - eps, b, y).loss) / (2 * eps);
  const fdB = (tinyNeuronBackprop(x, w, b + eps, y).loss - tinyNeuronBackprop(x, w, b - eps, y).loss) / (2 * eps);
  assert.ok(Math.abs(bp.dLossDw - fdW) < 1e-4);
  assert.ok(Math.abs(bp.dLossDb - fdB) < 1e-4);
});

test('gradient chain vanishes below 1, explodes above 1, and layerNorm sets mean 0 std 1', () => {
  const vanish = gradientChainScale(0.5, 10);
  const explode = gradientChainScale(1.5, 10);
  assert.ok(vanish[9] < 0.002);
  assert.ok(explode[9] > 50);

  const ln = layerNorm([10, 20, 30, 40]);
  const outMean = ln.normalized.reduce((s, v) => s + v, 0) / ln.normalized.length;
  const outVar = ln.normalized.reduce((s, v) => s + v * v, 0) / ln.normalized.length;
  assert.ok(Math.abs(outMean) < 1e-6);
  assert.ok(Math.abs(Math.sqrt(outVar) - 1) < 1e-4);
});

test('early stopping finds minimum val loss before overfitting climb, and inverted dropout preserves scale', () => {
  const curve = lossCurvesAtEpoch(24);
  const best = curve.reduce((a, b) => (b.val < a.val ? b : a));
  assert.ok(best.epoch > 6 && best.epoch < 22);
  assert.ok(curve[23].val > best.val);

  const out = applyInvertedDropout([10, 10], [true, false], 0.5);
  assert.equal(out[0], 20);
  assert.equal(out[1], 0);
});
