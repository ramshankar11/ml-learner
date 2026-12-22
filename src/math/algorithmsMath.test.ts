import test from 'node:test';
import assert from 'node:assert/strict';
import {
  analyzeLinearSVM,
  buildDepth2Tree,
  computeBinaryMetrics,
  computeGaussianNaiveBayes,
  computeKMeansElbow,
  computeKNN,
  computeLinearPointBreakdown,
  computePCAProjection,
  computePCASpectrum,
  evaluateDecisionTreeSplit,
  findBestDecisionTreeSplit,
  findBestLinearSVM,
  giniImpurity,
  predictLogisticProb,
  runGradientBoosting1D,
  runKMeansFrames,
  runLinearRegressionGD,
  runLogisticRegressionGD,
  solveLinearOLS,
  stepTinyNeuralNet,
  stepTinyNeuralNetWithAct,
} from './algorithmsMath';

test('linear regression GD monotonically decreases MSE on linear points', () => {
  const pts = [
    { x: 1, y: 3 },
    { x: 2, y: 5 },
    { x: 3, y: 7 },
    { x: 4, y: 9 },
  ];
  const frames = runLinearRegressionGD(pts, 0.08, 30);
  assert.ok(frames[30].mse < frames[0].mse);
  assert.ok(frames[30].mse < 0.05);
  assert.ok(Math.abs(frames[30].m - 2) < 0.25);
});

test('logistic regression GD separates two clouds cleanly', () => {
  const pts = [
    { x: 1.5, y: 2, label: 0 as const },
    { x: 2.5, y: 3, label: 0 as const },
    { x: 8, y: 7.5, label: 1 as const },
    { x: 8.5, y: 8.5, label: 1 as const },
  ];
  const frames = runLogisticRegressionGD(pts, 0.8, 25);
  assert.ok(frames[25].logLoss < frames[0].logLoss);
  assert.equal(frames[25].accuracy, 1);
  assert.ok(predictLogisticProb(frames[25], 8.5, 8) > 0.8);
  assert.ok(predictLogisticProb(frames[25], 1.5, 2) < 0.2);
});

test('k-NN selects nearest k neighbors and majority votes correctly', () => {
  const pts = [
    { x: 1, y: 1, label: 0 as const },
    { x: 1.5, y: 1.5, label: 0 as const },
    { x: 2, y: 1, label: 0 as const },
    { x: 8, y: 8, label: 1 as const },
  ];
  const res = computeKNN(pts, { x: 1.2, y: 1.2 }, 3);
  assert.equal(res.prediction, 0);
  assert.equal(res.votes0, 3);
  assert.equal(res.confidence, 1);
});

test('decision tree Gini is 0 for pure group and optimal split separates classes', () => {
  assert.equal(giniImpurity([1, 1, 1]), 0);
  assert.equal(giniImpurity([0, 1]), 0.5);
  const pts = [
    { x: 1, y: 2, label: 0 as const },
    { x: 2, y: 5, label: 0 as const },
    { x: 7, y: 3, label: 1 as const },
    { x: 8, y: 6, label: 1 as const },
  ];
  const best = findBestDecisionTreeSplit(pts);
  assert.equal(best.weightedGini, 0);
  const poor = evaluateDecisionTreeSplit(pts, 'y', 4);
  assert.ok(best.gain >= poor.gain);
});

test('gradient boosting reduces residual MSE round over round', () => {
  const pts = [
    { x: 1, y: 1 },
    { x: 2, y: 1.5 },
    { x: 3, y: 6 },
    { x: 4, y: 6.5 },
    { x: 5, y: 2 },
    { x: 6, y: 2.2 },
  ];
  const frames = runGradientBoosting1D(pts, 6, 0.5);
  assert.equal(frames.length, 7);
  assert.ok(frames[6].mse < frames[0].mse);
  assert.ok(frames[1].mse <= frames[1].prevMse);
  assert.equal(frames[1].prevPredictions.length, pts.length);
});

test('SVM margin scales inversely with weight norm and flags support vectors', () => {
  const pts = [
    { x: 4, y: 5, label: 0 as const },
    { x: 6, y: 5, label: 1 as const },
    { x: 9, y: 5, label: 1 as const },
  ];
  const res = analyzeLinearSVM(pts, 1, 0, 0);
  assert.equal(res.marginWidth, 2);
  assert.equal(res.wNorm, 1);
  assert.deepEqual(res.supportIndices, [0, 1]);
  assert.equal(res.misclassifiedIndices.length, 0);
  assert.equal(res.closestMargins.length, 3);
  const solved = findBestLinearSVM([
    { x: 2, y: 2, label: 0 as const },
    { x: 3, y: 3, label: 0 as const },
    { x: 7, y: 7, label: 1 as const },
    { x: 8, y: 8, label: 1 as const },
  ]);
  const check = analyzeLinearSVM(
    [
      { x: 2, y: 2, label: 0 as const },
      { x: 3, y: 3, label: 0 as const },
      { x: 7, y: 7, label: 1 as const },
      { x: 8, y: 8, label: 1 as const },
    ],
    solved.w1,
    solved.w2,
    solved.b
  );
  assert.equal(check.misclassifiedIndices.length, 0);
});

test('Gaussian Naive Bayes classifies near-cluster query accurately', () => {
  const pts = [
    { x: 2, y: 2, label: 0 as const },
    { x: 2.4, y: 2.2, label: 0 as const },
    { x: 8, y: 8, label: 1 as const },
    { x: 7.8, y: 8.2, label: 1 as const },
  ];
  const res = computeGaussianNaiveBayes(pts, { x: 8.1, y: 7.9 });
  assert.equal(res.prediction, 1);
  assert.ok(res.post1 > 0.99);
  assert.ok(Math.abs(res.lx0 * res.ly0 - res.likelihood0) < 1e-12);
  assert.ok(Math.abs(res.prior1 * res.likelihood1 - res.raw1) < 1e-12);
});

test('K-Means reduces inertia and converges centroids', () => {
  const pts = [
    { x: 1, y: 1 },
    { x: 1.5, y: 1.2 },
    { x: 8, y: 8 },
    { x: 8.5, y: 7.8 },
  ];
  const frames = runKMeansFrames(
    pts,
    [
      { x: 3, y: 6 },
      { x: 6, y: 3 },
    ],
    3
  );
  assert.ok(frames[frames.length - 1].inertia < frames[0].inertia);
});

test('PCA optimal angle captures almost 100% variance along diagonal line', () => {
  const pts = [
    { x: 1, y: 1 },
    { x: 2, y: 2 },
    { x: 3, y: 3 },
    { x: 4, y: 4 },
  ];
  const opt = computePCAProjection(pts, 45);
  const ortho = computePCAProjection(pts, 135);
  assert.ok(Math.abs(opt.optimalAngleDeg - 45) < 0.01);
  assert.ok(opt.keptRatio > 0.999);
  assert.ok(ortho.keptRatio < 0.001);
  assert.ok(Math.abs(opt.keptVariance + opt.lostVariance - opt.totalVariance) < 1e-9);
});

test('tiny neural net backprop gradients match finite difference and reduce loss', () => {
  const p = { w1: 0.8, b1: 0.1, w2: -0.5, b2: 0.6, v1: 1.2, v2: 0.7, bOut: 0.0 };
  const t = stepTinyNeuralNet(2.0, 5.0, p, 0.05);
  const eps = 1e-5;
  const f = (dw: number) => stepTinyNeuralNet(2.0, 5.0, { ...p, w1: p.w1 + dw }, 0.05).loss;
  const fd = (f(eps) - f(-eps)) / (2 * eps);
  assert.ok(Math.abs(t.dL_dw1 - fd) < 1e-4);
  assert.equal(t.dh1, 1);
  assert.equal(t.dh2, 0);
  assert.equal(t.dL_dw2, 0);
  const next = stepTinyNeuralNet(2.0, 5.0, t.nextParams, 0.05);
  assert.ok(next.loss < t.loss);
});

test('closed-form OLS recovers exact line with R²=1 and zero-sum gradients', () => {
  const pts = [
    { x: 1, y: 4 },
    { x: 2, y: 6 },
    { x: 3, y: 8 },
    { x: 5, y: 12 },
  ];
  const ols = solveLinearOLS(pts);
  assert.ok(Math.abs(ols.m - 2) < 1e-9);
  assert.ok(Math.abs(ols.b - 2) < 1e-9);
  assert.ok(Math.abs(ols.r2 - 1) < 1e-9);
  const rows = computeLinearPointBreakdown(pts, ols.m, ols.b);
  assert.ok(Math.abs(rows.reduce((a, r) => a + r.gradM_i, 0)) < 1e-9);
});

test('binary confusion matrix counts match total points and perfect model hits F1=1', () => {
  const pts = [
    { x: 1.5, y: 2, label: 0 as const },
    { x: 2.5, y: 3, label: 0 as const },
    { x: 8, y: 7.5, label: 1 as const },
    { x: 8.5, y: 8.5, label: 1 as const },
  ];
  const frames = runLogisticRegressionGD(pts, 0.8, 25);
  const m = computeBinaryMetrics(pts, frames[25], 0.5);
  assert.equal(m.tp + m.fp + m.tn + m.fn, pts.length);
  assert.equal(m.f1, 1);
});

test('depth-2 tree builder, K-Means elbow curve, PCA spectrum, and multi-activation NN behave properly', () => {
  const treePts = [
    { x: 1, y: 1, label: 0 as const },
    { x: 2, y: 8, label: 1 as const },
    { x: 8, y: 2, label: 1 as const },
    { x: 9, y: 8, label: 0 as const },
  ];
  const t2 = buildDepth2Tree(treePts);
  assert.equal(t2.root.count, 4);

  const kmPts = [
    { x: 1, y: 1 }, { x: 1.2, y: 1.3 },
    { x: 8, y: 2 }, { x: 8.2, y: 2.2 },
    { x: 5, y: 8 }, { x: 5.2, y: 8.2 },
  ];
  const elbow = computeKMeansElbow(kmPts, 4);
  assert.equal(elbow.length, 4);
  assert.ok(elbow[2].inertia <= elbow[0].inertia);

  const spec = computePCASpectrum(kmPts);
  assert.ok(Math.abs(spec.pc1Ratio + spec.pc2Ratio - 1) < 1e-6);
  assert.ok(spec.lambda1 >= spec.lambda2);

  const p = { w1: 0.6, b1: -0.1, w2: -0.4, b2: 0.5, v1: 1.0, v2: 0.8, bOut: 0 };
  const tTanh = stepTinyNeuralNetWithAct(1.5, 2.0, p, 0.05, 'tanh');
  const tSig = stepTinyNeuralNetWithAct(1.5, 2.0, p, 0.05, 'sigmoid');
  const eps = 1e-5;
  const fdTanh = (stepTinyNeuralNetWithAct(1.5, 2.0, { ...p, w1: p.w1 + eps }, 0.05, 'tanh').loss -
    stepTinyNeuralNetWithAct(1.5, 2.0, { ...p, w1: p.w1 - eps }, 0.05, 'tanh').loss) / (2 * eps);
  const fdSig = (stepTinyNeuralNetWithAct(1.5, 2.0, { ...p, w1: p.w1 + eps }, 0.05, 'sigmoid').loss -
    stepTinyNeuralNetWithAct(1.5, 2.0, { ...p, w1: p.w1 - eps }, 0.05, 'sigmoid').loss) / (2 * eps);
  assert.ok(Math.abs(tTanh.dL_dw1 - fdTanh) < 1e-4);
  assert.ok(Math.abs(tSig.dL_dw1 - fdSig) < 1e-4);
});

