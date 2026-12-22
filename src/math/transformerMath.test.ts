import test from 'node:test';
import assert from 'node:assert/strict';
import {
  D_MODEL,
  initOutputHeadWeights,
  layerNormMatrix,
  runTransformerForward,
  sinusoidalPositionalEncoding,
  stepTransformerOutputHead,
  TRANSFORMER_PRESETS,
} from './transformerMath';

test('sinusoidal positional encodings stay bounded inside [-1, 1]', () => {
  const pe = sinusoidalPositionalEncoding(8, D_MODEL);
  assert.equal(pe.length, 8);
  for (const row of pe) {
    assert.equal(row.length, D_MODEL);
    for (const v of row) {
      assert.ok(v >= -1.00001 && v <= 1.00001, `out of range: ${v}`);
    }
  }
});

test('causal mask strictly zeros all future attention weights and keeps rows summing to 1', () => {
  const trace = runTransformerForward(
    TRANSFORMER_PRESETS[0],
    true,
    1.0,
    1.0,
    initOutputHeadWeights()
  );
  for (const head of [trace.head1, trace.head2]) {
    const T = head.weights.length;
    for (let i = 0; i < T; i++) {
      const rowSum = head.weights[i].reduce((a, b) => a + b, 0);
      assert.ok(Math.abs(rowSum - 1) < 1e-6, `Row ${i} sum ${rowSum} != 1`);
      for (let j = i + 1; j < T; j++) {
        assert.equal(head.maskedScores[i][j], -Infinity);
        assert.equal(head.weights[i][j], 0);
      }
    }
  }
});

test('turning off causal mask lets earlier tokens attend to future tokens', () => {
  const trace = runTransformerForward(
    TRANSFORMER_PRESETS[0],
    false,
    1.0,
    1.0,
    initOutputHeadWeights()
  );
  assert.ok(trace.head1.weights[0][4] > 0);
  assert.ok(trace.head2.weights[0][4] > 0);
});

test('layerNorm produces zero mean and unit variance per token row', () => {
  const { stats } = layerNormMatrix([
    [1, 3, 5, 7],
    [-4, 2, 0, 10],
  ]);
  for (const st of stats) {
    const m = st.normalized.reduce((a, b) => a + b, 0) / st.normalized.length;
    const v =
      st.normalized.reduce((a, x) => a + (x - m) ** 2, 0) / st.normalized.length;
    assert.ok(Math.abs(m) < 1e-5, `mean ${m}`);
    assert.ok(Math.abs(v - 1) < 1e-3, `var ${v}`);
  }
});

test('1-step output head gradient update strictly reduces cross-entropy loss', () => {
  const W0 = initOutputHeadWeights();
  const t0 = runTransformerForward(TRANSFORMER_PRESETS[0], true, 1.0, 1.0, W0);
  const { nextW } = stepTransformerOutputHead(t0, W0, 0.45);
  const t1 = runTransformerForward(TRANSFORMER_PRESETS[0], true, 1.0, 1.0, nextW);
  assert.ok(
    t1.crossEntropyLoss < t0.crossEntropyLoss,
    `Expected loss drop: ${t0.crossEntropyLoss} -> ${t1.crossEntropyLoss}`
  );
  assert.ok(t1.probs[t1.targetIndex] > t0.probs[t0.targetIndex]);
});

test('output logits softmax sums to 1', () => {
  const trace = runTransformerForward(
    TRANSFORMER_PRESETS[1],
    true,
    0.8,
    0.7,
    initOutputHeadWeights()
  );
  const pSum = trace.probs.reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(pSum - 1) < 1e-6);
});
