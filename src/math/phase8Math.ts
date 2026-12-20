export type ActivationType = 'relu' | 'sigmoid' | 'linear';

export function applyActivation(z: number, kind: ActivationType): number {
  if (kind === 'relu') return Math.max(0, z);
  if (kind === 'sigmoid') {
    if (z >= 0) return 1 / (1 + Math.exp(-z));
    const ez = Math.exp(z);
    return ez / (1 + ez);
  }
  return z;
}

export function singleNeuronOutput(
  inputs: [number, number],
  weights: [number, number],
  bias: number,
  activation: ActivationType
): { pre: number; out: number } {
  const pre = inputs[0] * weights[0] + inputs[1] * weights[1] + bias;
  return { pre, out: applyActivation(pre, activation) };
}

export function cosineSim(a: number[], b: number[]): number {
  let dot = 0;
  let na = 0;
  let nb = 0;
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    dot += a[i] * b[i];
    na += a[i] * a[i];
    nb += b[i] * b[i];
  }
  const den = Math.sqrt(na) * Math.sqrt(nb);
  return den > 1e-12 ? dot / den : 0;
}

export function denseLayerOutputShape(batchSize: number, inFeatures: number, outFeatures: number): {
  xShape: [number, number];
  wShape: [number, number];
  bShape: [number];
  yShape: [number, number];
  paramCount: number;
} {
  return {
    xShape: [batchSize, inFeatures],
    wShape: [inFeatures, outFeatures],
    bShape: [outFeatures],
    yShape: [batchSize, outFeatures],
    paramCount: inFeatures * outFeatures + outFeatures,
  };
}

export interface BackpropResult {
  u: number;        // w * x
  yPred: number;    // u + b
  err: number;      // yPred - yTrue
  loss: number;     // 0.5 * err^2
  dLossDyPred: number; // err
  dLossDw: number;  // err * x
  dLossDb: number;  // err
  dLossDx: number;  // err * w
}

/** Exact forward + backward pass for 1D linear neuron squared loss L = 0.5 * (wx + b - y)^2. */
export function tinyNeuronBackprop(
  x: number,
  w: number,
  b: number,
  yTrue: number
): BackpropResult {
  const u = w * x;
  const yPred = u + b;
  const err = yPred - yTrue;
  const loss = 0.5 * err * err;
  return {
    u,
    yPred,
    err,
    loss,
    dLossDyPred: err,
    dLossDw: err * x,
    dLossDb: err,
    dLossDx: err * w,
  };
}

/** Gradient magnitude after multiplying through `layers` steps each with local slope `factor`. */
export function gradientChainScale(factor: number, layers: number): number[] {
  return Array.from({ length: layers }, (_, i) => factor ** (i + 1));
}

/** Layer normalization: center to mean 0, scale to std 1. */
export function layerNorm(values: number[]): { mean: number; std: number; normalized: number[] } {
  const n = Math.max(1, values.length);
  const mean = values.reduce((s, v) => s + v, 0) / n;
  const variance = values.reduce((s, v) => s + (v - mean) ** 2, 0) / n;
  const std = Math.sqrt(variance + 1e-8);
  return {
    mean,
    std,
    normalized: values.map((v) => (v - mean) / std),
  };
}

/** Realistic synthetic train vs validation loss curve showing optimal early-stopping epoch. */
export function lossCurvesAtEpoch(maxEpoch: number): Array<{ epoch: number; train: number; val: number }> {
  return Array.from({ length: maxEpoch }, (_, idx) => {
    const e = idx + 1;
    const train = 0.92 * Math.exp(-0.16 * e) + 0.05;
    const val = 0.92 * Math.exp(-0.17 * e) + 0.14 + Math.max(0, e - 10) ** 1.55 * 0.011;
    return { epoch: e, train, val };
  });
}

/** Inverted dropout expected-value scaling (keeps active average unbiased!). */
export function applyInvertedDropout(
  activations: number[],
  mask: boolean[],
  dropProb: number
): number[] {
  const keepProb = Math.max(0.1, 1 - dropProb);
  return activations.map((a, i) => (mask[i] ? a / keepProb : 0));
}
