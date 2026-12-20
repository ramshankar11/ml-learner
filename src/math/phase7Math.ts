export interface Point2D {
  x: number;
  y: number;
}

export interface LinearFit {
  slope: number;
  intercept: number;
  mse: number;
  r2: number;
}

/** Ordinary least squares linear regression + R^2. */
export function fitLinearRegression(points: Point2D[]): LinearFit {
  if (points.length === 0) return { slope: 0, intercept: 0, mse: 0, r2: 0 };
  const n = points.length;
  const meanX = points.reduce((s, p) => s + p.x, 0) / n;
  const meanY = points.reduce((s, p) => s + p.y, 0) / n;

  let num = 0;
  let den = 0;
  for (const p of points) {
    const dx = p.x - meanX;
    num += dx * (p.y - meanY);
    den += dx * dx;
  }
  const slope = den > 1e-12 ? num / den : 0;
  const intercept = meanY - slope * meanX;

  let ssRes = 0;
  let ssTot = 0;
  for (const p of points) {
    const pred = slope * p.x + intercept;
    ssRes += (p.y - pred) ** 2;
    ssTot += (p.y - meanY) ** 2;
  }
  const mse = ssRes / n;
  const r2 = ssTot > 1e-12 ? 1 - ssRes / ssTot : 1;
  return { slope, intercept, mse, r2 };
}

export function mseForLine(points: Point2D[], slope: number, intercept: number): number {
  if (points.length === 0) return 0;
  const sum = points.reduce((s, p) => {
    const err = p.y - (slope * p.x + intercept);
    return s + err * err;
  }, 0);
  return sum / points.length;
}

export function r2ForLine(points: Point2D[], slope: number, intercept: number): number {
  if (points.length === 0) return 0;
  const meanY = points.reduce((s, p) => s + p.y, 0) / points.length;
  let ssRes = 0;
  let ssTot = 0;
  for (const p of points) {
    ssRes += (p.y - (slope * p.x + intercept)) ** 2;
    ssTot += (p.y - meanY) ** 2;
  }
  return ssTot > 1e-12 ? 1 - ssRes / ssTot : 1;
}

export function sigmoid(z: number): number {
  if (z >= 0) {
    const ez = Math.exp(-z);
    return 1 / (1 + ez);
  }
  const ez = Math.exp(z);
  return ez / (1 + ez);
}

/** Binary log-loss (Cross-Entropy) for logistic curve. */
export function binaryLogLoss(
  samples: Array<{ x: number; y: 0 | 1 }>,
  w: number,
  b: number
): number {
  if (samples.length === 0) return 0;
  const eps = 1e-9;
  const total = samples.reduce((s, pt) => {
    const p = Math.min(1 - eps, Math.max(eps, sigmoid(w * pt.x + b)));
    return s - (pt.y * Math.log(p) + (1 - pt.y) * Math.log(1 - p));
  }, 0);
  return total / samples.length;
}

/** Polynomial evaluation c[0] + c[1]x + c[2]x^2 + ... */
export function evalPoly(coeffs: number[], x: number): number {
  let acc = 0;
  let pow = 1;
  for (const c of coeffs) {
    acc += c * pow;
    pow *= x;
  }
  return acc;
}

/** Fit polynomial of given degree via Gauss-Jordan elimination on normal equations. */
export function fitPolynomial(points: Point2D[], degree: number): number[] {
  const m = degree + 1;
  const a: number[][] = Array.from({ length: m }, () => Array(m + 1).fill(0));
  for (let r = 0; r < m; r++) {
    for (let c = 0; c < m; c++) {
      let s = 0;
      for (const p of points) s += p.x ** (r + c);
      a[r][c] = s;
    }
    // tiny ridge for numerical conditioning at high degree
    a[r][r] += 1e-6;
    let rhs = 0;
    for (const p of points) rhs += p.y * p.x ** r;
    a[r][m] = rhs;
  }

  for (let i = 0; i < m; i++) {
    let pivotRow = i;
    for (let k = i + 1; k < m; k++) {
      if (Math.abs(a[k][i]) > Math.abs(a[pivotRow][i])) pivotRow = k;
    }
    [a[i], a[pivotRow]] = [a[pivotRow], a[i]];
    const piv = a[i][i];
    if (Math.abs(piv) < 1e-12) continue;
    for (let j = i; j <= m; j++) a[i][j] /= piv;
    for (let k = 0; k < m; k++) {
      if (k === i) continue;
      const factor = a[k][i];
      for (let j = i; j <= m; j++) a[k][j] -= factor * a[i][j];
    }
  }
  return a.map((row) => row[m]);
}

/** Ridge (L2) vs Lasso (L1) soft-thresholding shrinkage on a single coefficient. */
export function ridgeShrink(rawWeight: number, lambda: number): number {
  return rawWeight / (1 + lambda);
}

export function lassoShrink(rawWeight: number, lambda: number): number {
  if (Math.abs(rawWeight) <= lambda) return 0;
  return rawWeight > 0 ? rawWeight - lambda : rawWeight + lambda;
}

/** Gradient descent trace on anisotropic bowl f(x, y) = 0.35 x^2 + 3.2 y^2. */
export function valleyLoss(x: number, y: number): number {
  return 0.35 * x * x + 3.2 * y * y;
}

export function traceGradientDescent(
  startX: number,
  startY: number,
  lr: number,
  momentum: number,
  steps: number
): Point2D[] {
  const path: Point2D[] = [{ x: startX, y: startY }];
  let x = startX;
  let y = startY;
  let vx = 0;
  let vy = 0;
  for (let i = 0; i < steps; i++) {
    const gx = 0.7 * x;
    const gy = 6.4 * y;
    vx = momentum * vx - lr * gx;
    vy = momentum * vy - lr * gy;
    x = Math.max(-6, Math.min(6, x + vx));
    y = Math.max(-6, Math.min(6, y + vy));
    path.push({ x, y });
  }
  return path;
}

/** Deterministic mini-batch SGD trace on 1D quadratic with per-sample noise offsets. */
export function traceSgdPath(
  batchSize: number,
  steps: number,
  lr: number
): number[] {
  const offsets = [-1.6, 1.4, -0.9, 1.1, -1.2, 0.8, 1.5, -1.3];
  const path: number[] = [3.6];
  let w = 3.6;
  for (let t = 0; t < steps; t++) {
    let gradSum = 0;
    for (let k = 0; k < batchSize; k++) {
      const target = offsets[(t * 3 + k) % offsets.length];
      gradSum += 2 * (w - target);
    }
    const gradAvg = gradSum / batchSize;
    w -= lr * gradAvg;
    path.push(Math.max(-4, Math.min(4.5, w)));
  }
  return path;
}

export interface ClassificationMetrics {
  tp: number;
  fp: number;
  fn: number;
  tn: number;
  accuracy: number;
  precision: number;
  recall: number;
  fpr: number;
  f1: number;
}

export function computeClassificationMetrics(
  scores: Array<{ score: number; label: 0 | 1 }>,
  threshold: number
): ClassificationMetrics {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  let tn = 0;
  for (const s of scores) {
    const pred = s.score >= threshold ? 1 : 0;
    if (pred === 1 && s.label === 1) tp++;
    else if (pred === 1 && s.label === 0) fp++;
    else if (pred === 0 && s.label === 1) fn++;
    else tn++;
  }
  const total = Math.max(1, tp + fp + fn + tn);
  const accuracy = (tp + tn) / total;
  const precision = tp + fp > 0 ? tp / (tp + fp) : 1;
  const recall = tp + fn > 0 ? tp / (tp + fn) : 0;
  const fpr = fp + tn > 0 ? fp / (fp + tn) : 0;
  const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
  return { tp, fp, fn, tn, accuracy, precision, recall, fpr, f1 };
}

/** Variance of a 2D point cloud projected onto unit direction angle (radians). */
export function projectionVariance(points: Point2D[], angleRad: number): {
  variance: number;
  totalVariance: number;
  explainedRatio: number;
} {
  if (points.length === 0) return { variance: 0, totalVariance: 1, explainedRatio: 0 };
  const n = points.length;
  const mx = points.reduce((s, p) => s + p.x, 0) / n;
  const my = points.reduce((s, p) => s + p.y, 0) / n;
  const ux = Math.cos(angleRad);
  const uy = Math.sin(angleRad);

  let projVar = 0;
  let totVar = 0;
  for (const p of points) {
    const dx = p.x - mx;
    const dy = p.y - my;
    const proj = dx * ux + dy * uy;
    projVar += proj * proj;
    totVar += dx * dx + dy * dy;
  }
  const variance = projVar / n;
  const totalVariance = Math.max(1e-9, totVar / n);
  return {
    variance,
    totalVariance,
    explainedRatio: variance / totalVariance,
  };
}

/** Exact single step of K-Means assignment + centroid update. */
export function kMeansStep(
  points: Point2D[],
  centroids: Point2D[]
): { assignments: number[]; nextCentroids: Point2D[] } {
  const assignments = points.map((p) => {
    let best = 0;
    let bestD = Infinity;
    for (let k = 0; k < centroids.length; k++) {
      const d = (p.x - centroids[k].x) ** 2 + (p.y - centroids[k].y) ** 2;
      if (d < bestD) {
        bestD = d;
        best = k;
      }
    }
    return best;
  });

  const nextCentroids = centroids.map((c, k) => {
    const group = points.filter((_, i) => assignments[i] === k);
    if (group.length === 0) return c;
    return {
      x: group.reduce((s, p) => s + p.x, 0) / group.length,
      y: group.reduce((s, p) => s + p.y, 0) / group.length,
    };
  });
  return { assignments, nextCentroids };
}

/** KNN majority vote among k nearest labeled points. */
export function knnPredict(
  points: Array<Point2D & { cls: 0 | 1 }>,
  query: Point2D,
  k: number
): { cls: 0 | 1; votes0: number; votes1: number; neighbors: Array<Point2D & { cls: 0 | 1; dist: number }> } {
  const sorted = points
    .map((p) => ({ ...p, dist: Math.hypot(p.x - query.x, p.y - query.y) }))
    .sort((a, b) => a.dist - b.dist)
    .slice(0, Math.max(1, k));
  const votes1 = sorted.filter((p) => p.cls === 1).length;
  const votes0 = sorted.length - votes1;
  return { cls: votes1 >= votes0 ? 1 : 0, votes0, votes1, neighbors: sorted };
}
