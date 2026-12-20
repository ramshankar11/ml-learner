export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((acc, v) => acc + v, 0) / values.length;
}

export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 1
    ? sorted[mid]
    : (sorted[mid - 1] + sorted[mid]) / 2;
}

export function variance(values: number[], sample = true): number {
  const n = values.length;
  if (n === 0 || (sample && n < 2)) return 0;
  const m = mean(values);
  const sqSum = values.reduce((acc, v) => acc + (v - m) * (v - m), 0);
  return sqSum / (sample ? n - 1 : n);
}

export function stdDev(values: number[], sample = true): number {
  return Math.sqrt(variance(values, sample));
}

export function zScore(x: number, values: number[], sample = true): number {
  const s = stdDev(values, sample);
  if (s < 1e-12) return 0;
  return (x - mean(values)) / s;
}

export function normalPdf(x: number, mu = 0, sigma = 1): number {
  const s = Math.max(1e-6, sigma);
  const z = (x - mu) / s;
  return Math.exp(-0.5 * z * z) / (s * Math.sqrt(2 * Math.PI));
}

// Fast accurate erf approximation (Abramowitz & Stegun 7.1.26)
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t) *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalCdf(x: number, mu = 0, sigma = 1): number {
  const s = Math.max(1e-6, sigma);
  return 0.5 * (1 + erf((x - mu) / (s * Math.SQRT2)));
}

export function covariance(xs: number[], ys: number[], sample = true): number {
  const n = Math.min(xs.length, ys.length);
  if (n === 0 || (sample && n < 2)) return 0;
  const mx = mean(xs.slice(0, n));
  const my = mean(ys.slice(0, n));
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += (xs[i] - mx) * (ys[i] - my);
  }
  return sum / (sample ? n - 1 : n);
}

export function correlation(xs: number[], ys: number[]): number {
  const n = Math.min(xs.length, ys.length);
  if (n < 2) return 0;
  const xSub = xs.slice(0, n);
  const ySub = ys.slice(0, n);
  const sx = stdDev(xSub, true);
  const sy = stdDev(ySub, true);
  if (sx < 1e-12 || sy < 1e-12) return 0;
  return Math.max(-1, Math.min(1, covariance(xSub, ySub, true) / (sx * sy)));
}

export function bayesPosterior(
  prior: number,
  sensitivity: number,
  falsePositiveRate: number
): {
  posterior: number;
  pEvidence: number;
  truePositiveJoint: number;
  falsePositiveJoint: number;
} {
  const tp = prior * sensitivity;
  const fp = (1 - prior) * falsePositiveRate;
  const pEvidence = tp + fp;
  return {
    posterior: pEvidence > 1e-12 ? tp / pEvidence : 0,
    pEvidence,
    truePositiveJoint: tp,
    falsePositiveJoint: fp,
  };
}

export function expectedValue(values: number[], probs: number[]): number {
  const n = Math.min(values.length, probs.length);
  let sum = 0;
  for (let i = 0; i < n; i++) sum += values[i] * probs[i];
  return sum;
}

export function logOdds(p: number): number {
  const clamped = Math.max(1e-6, Math.min(1 - 1e-6, p));
  return Math.log(clamped / (1 - clamped));
}

export function sigmoid(z: number): number {
  if (z >= 0) {
    const ez = Math.exp(-z);
    return 1 / (1 + ez);
  }
  const ez = Math.exp(z);
  return ez / (1 + ez);
}

export function bernoulliLogLikelihood(k: number, n: number, p: number): number {
  const clamped = Math.max(1e-6, Math.min(1 - 1e-6, p));
  return k * Math.log(clamped) + (n - k) * Math.log(1 - clamped);
}

export function gaussianLogLikelihood(values: number[], mu: number, sigma: number): number {
  const s = Math.max(1e-3, sigma);
  let sum = 0;
  for (const x of values) {
    const z = (x - mu) / s;
    sum += -0.5 * Math.log(2 * Math.PI) - Math.log(s) - 0.5 * z * z;
  }
  return sum;
}

export function deterministicRand(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function bootstrapMeans(values: number[], resamples = 400, seed = 42): number[] {
  if (values.length === 0) return [];
  const rand = deterministicRand(seed);
  const n = values.length;
  const out: number[] = [];
  for (let r = 0; r < resamples; r++) {
    let sum = 0;
    for (let i = 0; i < n; i++) {
      sum += values[Math.floor(rand() * n)];
    }
    out.push(sum / n);
  }
  return out;
}

export function quantile(sortedValues: number[], q: number): number {
  if (sortedValues.length === 0) return 0;
  const pos = (sortedValues.length - 1) * Math.max(0, Math.min(1, q));
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  const frac = pos - lo;
  return sortedValues[lo] * (1 - frac) + sortedValues[hi] * frac;
}
