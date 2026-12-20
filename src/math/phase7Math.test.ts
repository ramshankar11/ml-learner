import assert from 'node:assert/strict';
import test from 'node:test';
import {
  binaryLogLoss,
  computeClassificationMetrics,
  evalPoly,
  fitLinearRegression,
  fitPolynomial,
  kMeansStep,
  knnPredict,
  lassoShrink,
  projectionVariance,
  ridgeShrink,
  sigmoid,
  traceGradientDescent,
  traceSgdPath,
} from './phase7Math.ts';

test('linear regression recovers exact line and R^2 = 1', () => {
  const pts = [
    { x: 0, y: 1 },
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
  ];
  const fit = fitLinearRegression(pts);
  assert.ok(Math.abs(fit.slope - 2) < 1e-6);
  assert.ok(Math.abs(fit.intercept - 1) < 1e-6);
  assert.ok(Math.abs(fit.r2 - 1) < 1e-6);
  assert.ok(Math.abs(fit.mse) < 1e-6);
});

test('sigmoid stays bounded and binary log-loss rewards accurate separation', () => {
  assert.ok(Math.abs(sigmoid(0) - 0.5) < 1e-6);
  assert.ok(sigmoid(100) > 0.9999 && sigmoid(-100) < 0.0001);
  const samples: Array<{ x: number; y: 0 | 1 }> = [
    { x: -2, y: 0 },
    { x: -1, y: 0 },
    { x: 1, y: 1 },
    { x: 2, y: 1 },
  ];
  assert.ok(binaryLogLoss(samples, 2.5, 0) < binaryLogLoss(samples, -1.0, 0));
});

test('polynomial fit fits quadratic cleanly', () => {
  const pts = [-2, -1, 0, 1, 2].map((x) => ({ x, y: 1 + x * x }));
  const coeffs = fitPolynomial(pts, 2);
  assert.ok(Math.abs(evalPoly(coeffs, 2) - 5) < 1e-3);
  assert.ok(Math.abs(evalPoly(coeffs, 0) - 1) < 1e-3);
});

test('ridge shrinks smoothly while lasso hits exact zero', () => {
  assert.ok(Math.abs(ridgeShrink(0.4, 1.0) - 0.2) < 1e-6);
  assert.equal(lassoShrink(0.4, 0.6), 0);
  assert.ok(Math.abs(lassoShrink(-1.2, 0.5) - -0.7) < 1e-6);
});

test('gradient descent and mini-batch SGD move toward minimum', () => {
  const gd = traceGradientDescent(4, 2.5, 0.08, 0.5, 25);
  assert.ok(Math.hypot(gd[gd.length - 1].x, gd[gd.length - 1].y) < 1.0);
  const sgdFull = traceSgdPath(8, 20, 0.15);
  const sgdOne = traceSgdPath(1, 20, 0.15);
  assert.ok(Math.abs(sgdFull[sgdFull.length - 1]) < 1.0);
  assert.ok(sgdOne.length === 21);
});

test('classification metrics handle precision, recall, and F1', () => {
  const scores: Array<{ score: number; label: 0 | 1 }> = [
    { score: 0.9, label: 1 },
    { score: 0.7, label: 0 },
    { score: 0.4, label: 1 },
    { score: 0.1, label: 0 },
  ];
  const m = computeClassificationMetrics(scores, 0.5);
  assert.equal(m.tp, 1);
  assert.equal(m.fp, 1);
  assert.equal(m.fn, 1);
  assert.equal(m.tn, 1);
  assert.ok(Math.abs(m.precision - 0.5) < 1e-6);
  assert.ok(Math.abs(m.recall - 0.5) < 1e-6);
  assert.ok(Math.abs(m.f1 - 0.5) < 1e-6);
});

test('PCA projection variance peaks along true data axis', () => {
  const pts = [-3, -2, -1, 1, 2, 3].map((t) => ({ x: t, y: t }));
  const along = projectionVariance(pts, Math.PI / 4);
  const ortho = projectionVariance(pts, -Math.PI / 4);
  assert.ok(along.explainedRatio > 0.99);
  assert.ok(ortho.explainedRatio < 0.01);
});

test('k-means step moves centroids to group centers and knn votes correctly', () => {
  const pts = [
    { x: 0, y: 0 },
    { x: 0.2, y: 0.2 },
    { x: 10, y: 10 },
    { x: 10.2, y: 10.2 },
  ];
  const { assignments, nextCentroids } = kMeansStep(pts, [
    { x: 1, y: 1 },
    { x: 9, y: 9 },
  ]);
  assert.deepEqual(assignments, [0, 0, 1, 1]);
  assert.ok(Math.abs(nextCentroids[0].x - 0.1) < 1e-6);
  assert.ok(Math.abs(nextCentroids[1].x - 10.1) < 1e-6);

  const labeled: Array<{ x: number; y: number; cls: 0 | 1 }> = [
    { x: 0, y: 0, cls: 0 },
    { x: 0.5, y: 0, cls: 0 },
    { x: 5, y: 5, cls: 1 },
  ];
  const vote = knnPredict(labeled, { x: 0.2, y: 0.1 }, 3);
  assert.equal(vote.cls, 0);
  assert.equal(vote.votes0, 2);
});
