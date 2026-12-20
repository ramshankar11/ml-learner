import assert from 'node:assert/strict';
import test from 'node:test';
import {
  bayesPosterior,
  bernoulliLogLikelihood,
  bootstrapMeans,
  correlation,
  expectedValue,
  gaussianLogLikelihood,
  logOdds,
  mean,
  median,
  normalCdf,
  quantile,
  sigmoid,
  stdDev,
  variance,
  zScore,
} from './phase5Math.ts';

test('mean, median, variance (N vs N-1), and z-score behave accurately', () => {
  const skewed = [2, 3, 3, 4, 100];
  assert.equal(mean(skewed), 22.4);
  assert.equal(median(skewed), 3);

  const sample = [2, 4, 4, 4, 5, 5, 7, 9];
  assert.equal(mean(sample), 5);
  assert.ok(Math.abs(variance(sample, false) - 4) < 1e-9);
  assert.ok(Math.abs(variance(sample, true) - 32 / 7) < 1e-9);
  assert.ok(Math.abs(stdDev(sample, false) - 2) < 1e-9);
  assert.ok(Math.abs(zScore(7, sample, false) - 1) < 1e-9);
});

test('normal CDF matches the 68-95-99.7 rule', () => {
  const p1 = normalCdf(1, 0, 1) - normalCdf(-1, 0, 1);
  const p2 = normalCdf(2, 0, 1) - normalCdf(-2, 0, 1);
  assert.ok(Math.abs(p1 - 0.682689) < 1e-3);
  assert.ok(Math.abs(p2 - 0.954499) < 1e-3);
});

test('correlation hits +1 for positive line, -1 for negative line, ~0 for symmetric cloud', () => {
  assert.ok(Math.abs(correlation([1, 2, 3, 4], [2, 4, 6, 8]) - 1) < 1e-9);
  assert.ok(Math.abs(correlation([1, 2, 3, 4], [10, 8, 6, 4]) + 1) < 1e-9);
  assert.ok(Math.abs(correlation([-2, -1, 1, 2], [4, 1, 1, 4])) < 1e-9);
});

test('Bayes posterior handles classic rare-disease base-rate paradox', () => {
  // 1% prevalence, 90% sensitivity, 9% false positive rate -> ~9.17% posterior
  const res = bayesPosterior(0.01, 0.9, 0.09);
  assert.ok(Math.abs(res.posterior - 0.009 / 0.0981) < 1e-6);
  assert.ok(res.posterior < 0.1);
});

test('expected value, log-odds, and sigmoid invert cleanly', () => {
  const ev = expectedValue([1, 2, 3, 4, 5, 6], [1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6, 1 / 6]);
  assert.ok(Math.abs(ev - 3.5) < 1e-9);
  assert.ok(Math.abs(logOdds(0.5)) < 1e-9);
  assert.ok(Math.abs(sigmoid(logOdds(0.83)) - 0.83) < 1e-9);
});

test('MLE peaks at sample proportion k/n and sample mean mu', () => {
  // 7 heads in 10 flips -> p = 0.7 beats 0.5 and 0.9
  const ll7 = bernoulliLogLikelihood(7, 10, 0.7);
  assert.ok(ll7 > bernoulliLogLikelihood(7, 10, 0.5));
  assert.ok(ll7 > bernoulliLogLikelihood(7, 10, 0.9));

  const data = [4, 5, 5, 6];
  const g5 = gaussianLogLikelihood(data, 5, 1);
  assert.ok(g5 > gaussianLogLikelihood(data, 3.5, 1));
  assert.ok(g5 > gaussianLogLikelihood(data, 6.5, 1));
});

test('bootstrap resampling stays deterministic and centers near sample mean', () => {
  const data = [10, 12, 13, 15, 20];
  const b1 = bootstrapMeans(data, 500, 123);
  const b2 = bootstrapMeans(data, 500, 123);
  assert.deepEqual(b1, b2);
  const sorted = [...b1].sort((a, b) => a - b);
  assert.ok(Math.abs(mean(b1) - mean(data)) < 0.4);
  assert.ok(quantile(sorted, 0.025) < mean(data));
  assert.ok(quantile(sorted, 0.975) > mean(data));
});
