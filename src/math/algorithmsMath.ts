/**
 * Pure deterministic math implementations for all 10 interactive ML algorithms
 * in the Algorithms Studio tab. Zero React/DOM dependencies so every function
 * is fast, deterministic, and unit-tested with node:test.
 */

export interface Point1D {
  x: number;
  y: number;
}

export interface LabeledPoint2D {
  x: number; // 0..10
  y: number; // 0..10
  label: 0 | 1;
}

// ---------------------------------------------------------------------------
// 1. Linear Regression via Gradient Descent
// ---------------------------------------------------------------------------
export interface LinearGDFrame {
  step: number;
  m: number;
  b: number;
  mse: number;
  gradM: number;
  gradB: number;
}

export function computeLinearMSE(points: Point1D[], m: number, b: number): number {
  if (points.length === 0) return 0;
  let sum = 0;
  for (const p of points) {
    const err = m * p.x + b - p.y;
    sum += err * err;
  }
  return sum / points.length;
}

export function runLinearRegressionGD(
  points: Point1D[],
  learningRate: number,
  maxSteps: number,
  initM = -0.2,
  initB = 0.8
): LinearGDFrame[] {
  const frames: LinearGDFrame[] = [];
  let m = initM;
  let b = initB;
  const n = Math.max(1, points.length);

  for (let step = 0; step <= maxSteps; step++) {
    let gradM = 0;
    let gradB = 0;
    for (const p of points) {
      const err = m * p.x + b - p.y;
      gradM += (2 / n) * err * p.x;
      gradB += (2 / n) * err;
    }
    frames.push({
      step,
      m,
      b,
      mse: computeLinearMSE(points, m, b),
      gradM,
      gradB,
    });
    m -= learningRate * gradM;
    b -= learningRate * gradB;
  }
  return frames;
}

// ---------------------------------------------------------------------------
// 2. Logistic Regression (Sigmoid + Binary Cross-Entropy via GD)
// ---------------------------------------------------------------------------
export interface LogisticGDFrame {
  step: number;
  w1: number;
  w2: number;
  b: number;
  logLoss: number;
  accuracy: number;
}

export function sigmoid(z: number): number {
  if (z >= 35) return 1;
  if (z <= -35) return 0;
  return 1 / (1 + Math.exp(-z));
}

export function runLogisticRegressionGD(
  points: LabeledPoint2D[],
  learningRate: number,
  maxSteps: number
): LogisticGDFrame[] {
  const frames: LogisticGDFrame[] = [];
  let w1 = 0.15;
  let w2 = -0.15;
  let b = 0;
  const n = Math.max(1, points.length);
  const eps = 1e-7;

  for (let step = 0; step <= maxSteps; step++) {
    let loss = 0;
    let correct = 0;
    let gw1 = 0;
    let gw2 = 0;
    let gb = 0;
    for (const p of points) {
      // Center around (5, 5) for clean numeric conditioning
      const cx = (p.x - 5) / 2.5;
      const cy = (p.y - 5) / 2.5;
      const prob = sigmoid(w1 * cx + w2 * cy + b);
      const pc = Math.min(1 - eps, Math.max(eps, prob));
      loss += -(p.label * Math.log(pc) + (1 - p.label) * Math.log(1 - pc));
      if ((prob >= 0.5 ? 1 : 0) === p.label) correct++;
      const diff = prob - p.label;
      gw1 += (diff * cx) / n;
      gw2 += (diff * cy) / n;
      gb += diff / n;
    }
    frames.push({
      step,
      w1,
      w2,
      b,
      logLoss: loss / n,
      accuracy: correct / n,
    });
    w1 -= learningRate * gw1;
    w2 -= learningRate * gw2;
    b -= learningRate * gb;
  }
  return frames;
}

export function predictLogisticProb(
  frame: Pick<LogisticGDFrame, 'w1' | 'w2' | 'b'>,
  x: number,
  y: number
): number {
  const cx = (x - 5) / 2.5;
  const cy = (y - 5) / 2.5;
  return sigmoid(frame.w1 * cx + frame.w2 * cy + frame.b);
}

// ---------------------------------------------------------------------------
// 3. k-Nearest Neighbors (k-NN)
// ---------------------------------------------------------------------------
export interface KNNNeighbor {
  index: number;
  point: LabeledPoint2D;
  distance: number;
}

export interface KNNResult {
  neighbors: KNNNeighbor[];
  votes0: number;
  votes1: number;
  prediction: 0 | 1;
  confidence: number;
  radius: number;
}

export function computeKNN(
  points: LabeledPoint2D[],
  query: { x: number; y: number },
  k: number
): KNNResult {
  const clampedK = Math.max(1, Math.min(points.length, Math.round(k)));
  const sorted = points
    .map((point, index) => ({
      index,
      point,
      distance: Math.hypot(point.x - query.x, point.y - query.y),
    }))
    .sort((a, b) => a.distance - b.distance);

  const neighbors = sorted.slice(0, clampedK);
  let votes0 = 0;
  let votes1 = 0;
  for (const nb of neighbors) {
    if (nb.point.label === 1) votes1++;
    else votes0++;
  }
  const prediction: 0 | 1 = votes1 > votes0 ? 1 : 0;
  const winningVotes = prediction === 1 ? votes1 : votes0;
  return {
    neighbors,
    votes0,
    votes1,
    prediction,
    confidence: winningVotes / clampedK,
    radius: neighbors[neighbors.length - 1]?.distance ?? 0,
  };
}

// ---------------------------------------------------------------------------
// 4. Decision Tree (Gini Impurity & Greedy Best Axis Split)
// ---------------------------------------------------------------------------
export interface TreeSplitEval {
  axis: 'x' | 'y';
  threshold: number;
  leftCount: number;
  rightCount: number;
  leftGini: number;
  rightGini: number;
  weightedGini: number;
  parentGini: number;
  gain: number;
  leftMajority: 0 | 1;
  rightMajority: 0 | 1;
}

export function giniImpurity(labels: Array<0 | 1>): number {
  if (labels.length === 0) return 0;
  let ones = 0;
  for (const l of labels) {
    if (l === 1) ones++;
  }
  const p1 = ones / labels.length;
  const p0 = 1 - p1;
  return 1 - p0 * p0 - p1 * p1;
}

export function evaluateDecisionTreeSplit(
  points: LabeledPoint2D[],
  axis: 'x' | 'y',
  threshold: number
): TreeSplitEval {
  const left = points.filter((p) => p[axis] <= threshold);
  const right = points.filter((p) => p[axis] > threshold);
  const parentGini = giniImpurity(points.map((p) => p.label));
  const leftGini = giniImpurity(left.map((p) => p.label));
  const rightGini = giniImpurity(right.map((p) => p.label));
  const n = Math.max(1, points.length);
  const weightedGini = (left.length / n) * leftGini + (right.length / n) * rightGini;

  const leftOnes = left.filter((p) => p.label === 1).length;
  const rightOnes = right.filter((p) => p.label === 1).length;

  return {
    axis,
    threshold,
    leftCount: left.length,
    rightCount: right.length,
    leftGini,
    rightGini,
    weightedGini,
    parentGini,
    gain: Math.max(0, parentGini - weightedGini),
    leftMajority: leftOnes >= left.length / 2 ? 1 : 0,
    rightMajority: rightOnes >= right.length / 2 ? 1 : 0,
  };
}

export function findBestDecisionTreeSplit(points: LabeledPoint2D[]): TreeSplitEval {
  let best: TreeSplitEval | null = null;
  for (const axis of ['x', 'y'] as const) {
    for (let t = 1; t <= 9; t += 0.25) {
      const ev = evaluateDecisionTreeSplit(points, axis, t);
      if (ev.leftCount === 0 || ev.rightCount === 0) continue;
      if (!best || ev.weightedGini < best.weightedGini) {
        best = ev;
      }
    }
  }
  return best ?? evaluateDecisionTreeSplit(points, 'x', 5);
}

// ---------------------------------------------------------------------------
// 5. Gradient Boosting (Sequential 1-Split Residual Stumps in 1D)
// ---------------------------------------------------------------------------
export interface BoostingStump {
  threshold: number;
  leftVal: number;
  rightVal: number;
}

export interface BoostingFrame {
  round: number;
  predictions: number[];
  prevPredictions: number[];
  residuals: number[];
  prevResiduals: number[];
  mse: number;
  prevMse: number;
  stump: BoostingStump | null;
}

export function fitResidualStump(xs: number[], residuals: number[]): BoostingStump {
  let bestThreshold = xs[0] ?? 0;
  let bestError = Infinity;
  let bestLeft = 0;
  let bestRight = 0;

  const sortedUnique = [...new Set(xs)].sort((a, b) => a - b);
  for (let i = 0; i < sortedUnique.length - 1; i++) {
    const thr = (sortedUnique[i] + sortedUnique[i + 1]) / 2;
    const leftR: number[] = [];
    const rightR: number[] = [];
    for (let j = 0; j < xs.length; j++) {
      if (xs[j] <= thr) leftR.push(residuals[j]);
      else rightR.push(residuals[j]);
    }
    if (leftR.length === 0 || rightR.length === 0) continue;
    const lMean = leftR.reduce((a, b) => a + b, 0) / leftR.length;
    const rMean = rightR.reduce((a, b) => a + b, 0) / rightR.length;
    let err = 0;
    for (const v of leftR) err += (v - lMean) ** 2;
    for (const v of rightR) err += (v - rMean) ** 2;
    if (err < bestError) {
      bestError = err;
      bestThreshold = thr;
      bestLeft = lMean;
      bestRight = rMean;
    }
  }

  return { threshold: bestThreshold, leftVal: bestLeft, rightVal: bestRight };
}

export function runGradientBoosting1D(
  points: Point1D[],
  rounds: number,
  learningRate: number
): BoostingFrame[] {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const baseMean = ys.reduce((a, b) => a + b, 0) / Math.max(1, ys.length);
  let preds = ys.map(() => baseMean);

  const calcMse = (p: number[]) =>
    p.reduce((acc, v, i) => acc + (ys[i] - v) ** 2, 0) / Math.max(1, ys.length);

  const baseMse = calcMse(preds);
  const frames: BoostingFrame[] = [
    {
      round: 0,
      predictions: [...preds],
      prevPredictions: [...preds],
      residuals: ys.map((y, i) => y - preds[i]),
      prevResiduals: ys.map((y, i) => y - preds[i]),
      mse: baseMse,
      prevMse: baseMse,
      stump: null,
    },
  ];

  for (let r = 1; r <= rounds; r++) {
    const prevPredictions = [...preds];
    const prevResiduals = ys.map((y, i) => y - prevPredictions[i]);
    const prevMse = calcMse(prevPredictions);
    const stump = fitResidualStump(xs, prevResiduals);
    preds = prevPredictions.map((p, i) => {
      const nudge = xs[i] <= stump.threshold ? stump.leftVal : stump.rightVal;
      return p + learningRate * nudge;
    });
    frames.push({
      round: r,
      predictions: [...preds],
      prevPredictions,
      residuals: ys.map((y, i) => y - preds[i]),
      prevResiduals,
      mse: calcMse(preds),
      prevMse,
      stump,
    });
  }

  return frames;
}

// ---------------------------------------------------------------------------
// 6. Support Vector Machine (Linear Margin & Hinge Loss)
// ---------------------------------------------------------------------------
export interface SVMAnalysis {
  wNorm: number;
  marginWidth: number;
  hingeLoss: number;
  supportIndices: number[];
  misclassifiedIndices: number[];
  closestMargins: Array<{ index: number; ySigned: -1 | 1; raw: number; funcMargin: number; loss: number }>;
}

export function analyzeLinearSVM(
  points: LabeledPoint2D[],
  w1: number,
  w2: number,
  b: number
): SVMAnalysis {
  const norm = Math.hypot(w1, w2);
  const safeNorm = norm > 1e-6 ? norm : 1e-6;
  const supportIndices: number[] = [];
  const misclassifiedIndices: number[] = [];
  const perPoint: Array<{ index: number; ySigned: -1 | 1; raw: number; funcMargin: number; loss: number }> = [];
  let hingeSum = 0;

  points.forEach((p, idx) => {
    const ySigned: -1 | 1 = p.label === 1 ? 1 : -1;
    const raw = w1 * (p.x - 5) + w2 * (p.y - 5) + b;
    const funcMargin = ySigned * raw;
    const loss = Math.max(0, 1 - funcMargin);
    hingeSum += loss;
    perPoint.push({ index: idx, ySigned, raw, funcMargin, loss });
    if (funcMargin < 0) misclassifiedIndices.push(idx);
    if (Math.abs(funcMargin) <= 1.25) supportIndices.push(idx);
  });

  const closestMargins = [...perPoint]
    .sort((a, b) => a.funcMargin - b.funcMargin)
    .slice(0, 3);

  return {
    wNorm: safeNorm,
    marginWidth: 2 / safeNorm,
    hingeLoss: hingeSum / Math.max(1, points.length),
    supportIndices,
    misclassifiedIndices,
    closestMargins,
  };
}

/**
 * Simple deterministic subgradient solver for a soft-margin linear SVM in centered coords.
 */
export function findBestLinearSVM(
  points: LabeledPoint2D[],
  cPenalty = 2.5,
  steps = 260
): { w1: number; w2: number; b: number } {
  let w1 = 0.4;
  let w2 = 0.4;
  let b = 0;
  const n = Math.max(1, points.length);
  for (let s = 0; s < steps; s++) {
    const lr = 0.08 / (1 + s * 0.012);
    let gw1 = w1;
    let gw2 = w2;
    let gb = 0;
    for (const p of points) {
      const y = p.label === 1 ? 1 : -1;
      const cx = p.x - 5;
      const cy = p.y - 5;
      const margin = y * (w1 * cx + w2 * cy + b);
      if (margin < 1) {
        gw1 -= (cPenalty * y * cx) / n;
        gw2 -= (cPenalty * y * cy) / n;
        gb -= (cPenalty * y) / n;
      }
    }
    w1 -= lr * gw1;
    w2 -= lr * gw2;
    b -= lr * gb;
  }
  return {
    w1: +Math.max(0.08, Math.min(1.2, w1)).toFixed(2),
    w2: +Math.max(0.08, Math.min(1.2, w2)).toFixed(2),
    b: +Math.max(-2, Math.min(2, b)).toFixed(2),
  };
}

// ---------------------------------------------------------------------------
// 7. Gaussian Naive Bayes
// ---------------------------------------------------------------------------
export interface NaiveBayesStats {
  prior0: number;
  prior1: number;
  mu0: { x: number; y: number };
  mu1: { x: number; y: number };
  var0: { x: number; y: number };
  var1: { x: number; y: number };
  lx0: number;
  ly0: number;
  lx1: number;
  ly1: number;
  raw0: number;
  raw1: number;
  likelihood0: number;
  likelihood1: number;
  post0: number;
  post1: number;
  prediction: 0 | 1;
}

function gaussianPdf(val: number, mean: number, variance: number): number {
  const v = Math.max(0.25, variance);
  return (1 / Math.sqrt(2 * Math.PI * v)) * Math.exp(-((val - mean) ** 2) / (2 * v));
}

export function computeGaussianNaiveBayes(
  points: LabeledPoint2D[],
  query: { x: number; y: number }
): NaiveBayesStats {
  const c0 = points.filter((p) => p.label === 0);
  const c1 = points.filter((p) => p.label === 1);
  const n = Math.max(1, points.length);

  const meanVar = (arr: LabeledPoint2D[]) => {
    if (arr.length === 0) return { mu: { x: 5, y: 5 }, vr: { x: 2, y: 2 } };
    const mx = arr.reduce((a, p) => a + p.x, 0) / arr.length;
    const my = arr.reduce((a, p) => a + p.y, 0) / arr.length;
    const vx = arr.reduce((a, p) => a + (p.x - mx) ** 2, 0) / arr.length + 0.35;
    const vy = arr.reduce((a, p) => a + (p.y - my) ** 2, 0) / arr.length + 0.35;
    return { mu: { x: mx, y: my }, vr: { x: vx, y: vy } };
  };

  const s0 = meanVar(c0);
  const s1 = meanVar(c1);
  const prior0 = c0.length / n;
  const prior1 = c1.length / n;

  const lx0 = gaussianPdf(query.x, s0.mu.x, s0.vr.x);
  const ly0 = gaussianPdf(query.y, s0.mu.y, s0.vr.y);
  const lx1 = gaussianPdf(query.x, s1.mu.x, s1.vr.x);
  const ly1 = gaussianPdf(query.y, s1.mu.y, s1.vr.y);
  const l0 = lx0 * ly0;
  const l1 = lx1 * ly1;

  const raw0 = prior0 * l0;
  const raw1 = prior1 * l1;
  const total = raw0 + raw1 || 1;
  const post0 = raw0 / total;
  const post1 = raw1 / total;

  return {
    prior0,
    prior1,
    mu0: s0.mu,
    mu1: s1.mu,
    var0: s0.vr,
    var1: s1.vr,
    lx0,
    ly0,
    lx1,
    ly1,
    raw0,
    raw1,
    likelihood0: l0,
    likelihood1: l1,
    post0,
    post1,
    prediction: post1 >= post0 ? 1 : 0,
  };
}

// ---------------------------------------------------------------------------
// 8. K-Means Clustering (Alternating Assignment & Mean Update)
// ---------------------------------------------------------------------------
export interface KMeansFrame {
  step: number;
  phase: 'init' | 'assign' | 'update';
  centroids: Point1D[];
  assignments: number[];
  inertia: number;
}

export function runKMeansFrames(
  points: Point1D[],
  initialCentroids: Point1D[],
  iterations = 4
): KMeansFrame[] {
  const assign = (centroids: Point1D[]) =>
    points.map((p) => {
      let bestIdx = 0;
      let bestDist = Infinity;
      centroids.forEach((c, idx) => {
        const d = (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
        if (d < bestDist) {
          bestDist = d;
          bestIdx = idx;
        }
      });
      return bestIdx;
    });

  const calcInertia = (centroids: Point1D[], assignments: number[]) =>
    points.reduce((acc, p, i) => {
      const c = centroids[assignments[i]];
      return acc + (p.x - c.x) ** 2 + (p.y - c.y) ** 2;
    }, 0);

  let centroids = initialCentroids.map((c) => ({ ...c }));
  let assignments = assign(centroids);
  const frames: KMeansFrame[] = [
    {
      step: 0,
      phase: 'init',
      centroids: centroids.map((c) => ({ ...c })),
      assignments: [...assignments],
      inertia: calcInertia(centroids, assignments),
    },
  ];

  let stepCounter = 1;
  for (let it = 0; it < iterations; it++) {
    assignments = assign(centroids);
    frames.push({
      step: stepCounter++,
      phase: 'assign',
      centroids: centroids.map((c) => ({ ...c })),
      assignments: [...assignments],
      inertia: calcInertia(centroids, assignments),
    });

    centroids = centroids.map((c, k) => {
      const members = points.filter((_, i) => assignments[i] === k);
      if (members.length === 0) return c;
      return {
        x: members.reduce((a, p) => a + p.x, 0) / members.length,
        y: members.reduce((a, p) => a + p.y, 0) / members.length,
      };
    });

    frames.push({
      step: stepCounter++,
      phase: 'update',
      centroids: centroids.map((c) => ({ ...c })),
      assignments: [...assignments],
      inertia: calcInertia(centroids, assignments),
    });
  }

  return frames;
}

// ---------------------------------------------------------------------------
// 9. PCA (Variance Kept Along Any Projection Angle)
// ---------------------------------------------------------------------------
export interface PCAResult {
  mean: Point1D;
  projections: Point1D[];
  keptVariance: number;
  lostVariance: number;
  totalVariance: number;
  keptRatio: number;
  covXX: number;
  covYY: number;
  covXY: number;
  optimalAngleDeg: number;
}

export function computePCAProjection(points: Point1D[], angleDeg: number): PCAResult {
  const n = Math.max(1, points.length);
  const mx = points.reduce((a, p) => a + p.x, 0) / n;
  const my = points.reduce((a, p) => a + p.y, 0) / n;

  const rad = (angleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);

  let sxx = 0;
  let syy = 0;
  let sxy = 0;
  let kept = 0;

  const projections = points.map((p) => {
    const dx = p.x - mx;
    const dy = p.y - my;
    sxx += dx * dx;
    syy += dy * dy;
    sxy += dx * dy;
    const projLen = dx * ux + dy * uy;
    kept += projLen * projLen;
    return { x: mx + projLen * ux, y: my + projLen * uy };
  });

  const totalVariance = (sxx + syy) / n;
  const keptVariance = kept / n;
  const lostVariance = Math.max(0, totalVariance - keptVariance);
  const optimalRad = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  let optimalAngleDeg = (optimalRad * 180) / Math.PI;
  if (optimalAngleDeg < 0) optimalAngleDeg += 180;

  return {
    mean: { x: mx, y: my },
    projections,
    keptVariance,
    lostVariance,
    totalVariance,
    keptRatio: totalVariance > 1e-9 ? keptVariance / totalVariance : 1,
    covXX: sxx / n,
    covYY: syy / n,
    covXY: sxy / n,
    optimalAngleDeg,
  };
}

// ---------------------------------------------------------------------------
// 10. Tiny Neural Net (1 → 2 ReLU Hidden → 1 Output) + Backprop Step
// ---------------------------------------------------------------------------
export interface TinyNNParams {
  w1: number;
  b1: number;
  w2: number;
  b2: number;
  v1: number;
  v2: number;
  bOut: number;
}

export interface TinyNNTrace {
  x: number;
  target: number;
  z1: number;
  h1: number;
  z2: number;
  h2: number;
  dh1: 0 | 1;
  dh2: 0 | 1;
  yHat: number;
  loss: number;
  dL_dy: number;
  dL_dz1: number;
  dL_dz2: number;
  dL_dv1: number;
  dL_dv2: number;
  dL_dbOut: number;
  dL_dw1: number;
  dL_dw2: number;
  dL_db1: number;
  dL_db2: number;
  nextParams: TinyNNParams;
}

export function stepTinyNeuralNet(
  x: number,
  target: number,
  p: TinyNNParams,
  lr: number
): TinyNNTrace {
  const z1 = p.w1 * x + p.b1;
  const h1 = Math.max(0, z1);
  const z2 = p.w2 * x + p.b2;
  const h2 = Math.max(0, z2);
  const yHat = p.v1 * h1 + p.v2 * h2 + p.bOut;
  const err = yHat - target;
  const loss = 0.5 * err * err;

  const dL_dy = err;
  const dL_dv1 = dL_dy * h1;
  const dL_dv2 = dL_dy * h2;
  const dL_dbOut = dL_dy;

  const dh1: 0 | 1 = z1 > 0 ? 1 : 0;
  const dh2: 0 | 1 = z2 > 0 ? 1 : 0;
  const dL_dz1 = dL_dy * p.v1 * dh1 || 0;
  const dL_dz2 = dL_dy * p.v2 * dh2 || 0;

  const dL_dw1 = dL_dz1 * x || 0;
  const dL_db1 = dL_dz1 || 0;
  const dL_dw2 = dL_dz2 * x || 0;
  const dL_db2 = dL_dz2 || 0;

  const nextParams: TinyNNParams = {
    w1: p.w1 - lr * dL_dw1,
    b1: p.b1 - lr * dL_db1,
    w2: p.w2 - lr * dL_dw2,
    b2: p.b2 - lr * dL_db2,
    v1: p.v1 - lr * dL_dv1,
    v2: p.v2 - lr * dL_dv2,
    bOut: p.bOut - lr * dL_dbOut,
  };

  return {
    x,
    target,
    z1,
    h1,
    z2,
    h2,
    dh1,
    dh2,
    yHat,
    loss,
    dL_dy,
    dL_dz1,
    dL_dz2,
    dL_dv1,
    dL_dv2,
    dL_dbOut,
    dL_dw1,
    dL_dw2,
    dL_db1,
    dL_db2,
    nextParams,
  };
}
