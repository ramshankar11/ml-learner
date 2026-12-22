import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeGaussianNaiveBayes,
  computePCAProjection,
  findBestDecisionTreeSplit,
  runGradientBoosting1D,
  runKMeansFrames,
  runLinearRegressionGD,
  runLogisticRegressionGD,
  stepTinyNeuralNetWithAct,
} from './algorithmsMath';
import {
  initOutputHeadWeights,
  runTransformerForward,
  TRANSFORMER_PRESETS,
} from './transformerMath';
import {
  buildBoostingJourney,
  buildDecisionTreeJourney,
  buildKMeansJourney,
  buildKNNJourney,
  buildLinearJourney,
  buildLogisticJourney,
  buildNaiveBayesJourney,
  buildNeuralNetJourney,
  buildPCAJourney,
  buildSVMJourney,
  buildTransformerJourney,
  type RecordJourney,
} from './recordJourney';

function assertCleanJourney(j: RecordJourney, minStages = 5) {
  assert.ok(j.datasetTitle.length > 0);
  assert.ok(j.datasetIntro.length > 20);
  assert.ok(j.rows.length > 0);
  assert.ok(j.stages.length >= minStages);
  for (const s of j.stages) {
    assert.ok(!s.substituted.includes('NaN'), `NaN found in ${j.algorithmId} step ${s.step}: ${s.substituted}`);
    assert.ok(!s.substituted.includes('undefined'), `undefined found in ${j.algorithmId} step ${s.step}`);
    assert.ok(!s.outputLabel.includes('NaN'), `NaN found in output ${j.algorithmId} step ${s.step}`);
  }
}

const linPts = [
  { x: 1.2, y: 2.3 },
  { x: 2.5, y: 3.8 },
  { x: 5.0, y: 6.2 },
  { x: 8.1, y: 8.9 },
];

const cloudPts = [
  { x: 1.6, y: 2.4, label: 0 as const },
  { x: 2.8, y: 1.9, label: 0 as const },
  { x: 6.8, y: 6.4, label: 1 as const },
  { x: 8.2, y: 6.9, label: 1 as const },
];

test('all 11 record journeys produce valid, NaN-free end-to-end traces', () => {
  const linFrames = runLinearRegressionGD(linPts, 0.025, 10);
  assertCleanJourney(buildLinearJourney(linPts, linFrames[0], 0.025, 0));

  const logFrames = runLogisticRegressionGD(cloudPts, 0.5, 10);
  assertCleanJourney(buildLogisticJourney(cloudPts, logFrames[2], 0.5, 1));

  assertCleanJourney(buildKNNJourney(cloudPts, { x: 5, y: 5 }, 3, 2));

  const bestTree = findBestDecisionTreeSplit(cloudPts);
  assertCleanJourney(buildDecisionTreeJourney(cloudPts, bestTree.axis, bestTree.threshold, bestTree, 0));

  const boostFrames = runGradientBoosting1D(linPts, 3, 0.5);
  assertCleanJourney(buildBoostingJourney(linPts, boostFrames[1], 0.5, 1));

  assertCleanJourney(buildSVMJourney(cloudPts, 0.5, 0.5, 0, 2));

  const nbStats = computeGaussianNaiveBayes(cloudPts, { x: 5, y: 5 });
  assertCleanJourney(buildNaiveBayesJourney({ x: 5, y: 5 }, nbStats));

  const kmFrames = runKMeansFrames(linPts, [
    { x: 1, y: 2 },
    { x: 5, y: 6 },
    { x: 8, y: 9 },
  ], 4);
  assertCleanJourney(buildKMeansJourney(linPts, kmFrames[1], kmFrames[0], 2));

  const pcaRes = computePCAProjection(linPts, 45);
  assertCleanJourney(buildPCAJourney(linPts, 45, pcaRes, 0));

  const nnParams = { w1: 0.7, b1: -0.2, w2: -0.5, b2: 1.0, v1: 1.0, v2: 0.8, bOut: 0.1 };
  const nnTrace = stepTinyNeuralNetWithAct(2.0, 2.5, nnParams, 0.05, 'tanh');
  assertCleanJourney(buildNeuralNetJourney(nnParams, nnTrace, 0.05, 1, 'tanh'), 6);

  const preset = TRANSFORMER_PRESETS[0];
  const tfTrace = runTransformerForward(preset, true, 1, 1, initOutputHeadWeights());
  assertCleanJourney(buildTransformerJourney(tfTrace, 0, true, 4, 0), 6);
});

test('selecting a different row updates the plugged-in live formula values', () => {
  const linFrames = runLinearRegressionGD(linPts, 0.025, 10);
  const j0 = buildLinearJourney(linPts, linFrames[0], 0.025, 0);
  const j3 = buildLinearJourney(linPts, linFrames[0], 0.025, 3);
  assert.notEqual(j0.stages[1].substituted, j3.stages[1].substituted);
  assert.match(j3.stages[0].substituted, /8\.10/);

  const preset = TRANSFORMER_PRESETS[0];
  const tfTrace = runTransformerForward(preset, true, 1, 1, initOutputHeadWeights());
  const t0 = buildTransformerJourney(tfTrace, 0, true, 0, 0);
  const t4 = buildTransformerJourney(tfTrace, 0, true, 4, 0);
  assert.notEqual(t0.stages[0].substituted, t4.stages[0].substituted);
  assert.match(t4.stages[0].substituted, /"it"/);
});

test('unsupervised algorithms explicitly mark that no target y label exists', () => {
  const kmFrames = runKMeansFrames(linPts, [{ x: 1, y: 2 }, { x: 5, y: 6 }, { x: 8, y: 9 }], 2);
  const km = buildKMeansJourney(linPts, kmFrames[0], null, 0);
  assert.match(km.datasetTypeLabel, /NO y label/i);

  const pcaRes = computePCAProjection(linPts, 45);
  const pca = buildPCAJourney(linPts, 45, pcaRes, 0);
  assert.match(pca.datasetTypeLabel, /NO y label/i);
});
