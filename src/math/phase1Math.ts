export interface MachineParams {
  gain: number;
  offset: number;
}

export function applyAffineMachine(x: number, params: MachineParams): number {
  return params.gain * x + params.offset;
}

export function composeAffineMachines(
  x: number,
  first: MachineParams,
  second: MachineParams
): { middle: number; output: number; combinedGain: number; combinedOffset: number } {
  const middle = applyAffineMachine(x, first);
  const output = applyAffineMachine(middle, second);
  return {
    middle,
    output,
    combinedGain: second.gain * first.gain,
    combinedOffset: second.gain * first.offset + second.offset,
  };
}

export function evalLine(x: number, m: number, b: number): number {
  return m * x + b;
}

export function lineError(
  points: ReadonlyArray<{ x: number; y: number }>,
  m: number,
  b: number
): { residuals: number[]; meanAbsError: number; meanSquaredError: number } {
  if (points.length === 0) {
    return { residuals: [], meanAbsError: 0, meanSquaredError: 0 };
  }
  const residuals = points.map((p) => evalLine(p.x, m, b) - p.y);
  const absSum = residuals.reduce((acc, r) => acc + Math.abs(r), 0);
  const sqSum = residuals.reduce((acc, r) => acc + r * r, 0);
  return {
    residuals,
    meanAbsError: absSum / points.length,
    meanSquaredError: sqSum / points.length,
  };
}

export function fitLineFromTwoPoints(
  p1: { x: number; y: number },
  p2: { x: number; y: number }
): { m: number; b: number } {
  const dx = p2.x - p1.x;
  if (Math.abs(dx) < 1e-9) {
    return { m: 0, b: p1.y };
  }
  const m = (p2.y - p1.y) / dx;
  const b = p1.y - m * p1.x;
  return { m, b };
}

export function compareGrowth(
  step: number,
  linearStart: number,
  linearAdd: number,
  expBase: number
): { linearValue: number; expValue: number; eulerValue: number } {
  return {
    linearValue: linearStart + linearAdd * step,
    expValue: Math.pow(expBase, step),
    eulerValue: Math.exp(step),
  };
}

export function findExponentialCrossoverStep(
  linearStart: number,
  linearAdd: number,
  expBase: number,
  maxSteps = 100
): number | null {
  if (expBase <= 1) return null;
  for (let n = 0; n <= maxSteps; n++) {
    if (Math.pow(expBase, n) > linearStart + linearAdd * n) {
      return n;
    }
  }
  return null;
}

export function logTransform(value: number, base: number): number {
  if (value <= 0 || base <= 0 || base === 1) return NaN;
  return Math.log(value) / Math.log(base);
}

export function verifyLogProductRule(
  a: number,
  b: number,
  base: number
): { logA: number; logB: number; logProduct: number; sumLogs: number; diff: number } {
  const logA = logTransform(a, base);
  const logB = logTransform(b, base);
  const logProduct = logTransform(a * b, base);
  const sumLogs = logA + logB;
  return {
    logA,
    logB,
    logProduct,
    sumLogs,
    diff: Math.abs(logProduct - sumLogs),
  };
}

export function halvingsToReach(start: number, target: number): number {
  if (start <= 0 || target <= 0 || target >= start) return 0;
  return Math.log2(start / target);
}

export interface ArrayStats {
  sum: number;
  product: number;
  maxValue: number;
  argmaxIndex: number;
  minValue: number;
  argminIndex: number;
  mean: number;
}

export function computeArrayStats(values: ReadonlyArray<number>): ArrayStats {
  if (values.length === 0) {
    return {
      sum: 0,
      product: 1,
      maxValue: 0,
      argmaxIndex: -1,
      minValue: 0,
      argminIndex: -1,
      mean: 0,
    };
  }
  let sum = 0;
  let product = 1;
  let maxValue = values[0];
  let argmaxIndex = 0;
  let minValue = values[0];
  let argminIndex = 0;

  for (let i = 0; i < values.length; i++) {
    const v = values[i];
    sum += v;
    product *= v;
    if (v > maxValue) {
      maxValue = v;
      argmaxIndex = i;
    }
    if (v < minValue) {
      minValue = v;
      argminIndex = i;
    }
  }
  return {
    sum,
    product,
    maxValue,
    argmaxIndex,
    minValue,
    argminIndex,
    mean: sum / values.length,
  };
}

export function naiveNormalizedExp(scores: ReadonlyArray<number>): {
  exps: number[];
  sum: number;
  probs: number[];
  overflowed: boolean;
} {
  const exps = scores.map((s) => Math.exp(s));
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / sum);
  const overflowed = !Number.isFinite(sum) || probs.some((p) => !Number.isFinite(p));
  return { exps, sum, probs, overflowed };
}

export function stableNormalizedExp(scores: ReadonlyArray<number>): {
  maxScore: number;
  shifted: number[];
  exps: number[];
  sum: number;
  probs: number[];
} {
  if (scores.length === 0) {
    return { maxScore: 0, shifted: [], exps: [], sum: 0, probs: [] };
  }
  const maxScore = Math.max(...scores);
  const shifted = scores.map((s) => s - maxScore);
  const exps = shifted.map((s) => Math.exp(s));
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / sum);
  return { maxScore, shifted, exps, sum, probs };
}

export function repeatedMultiplyUnderflow(p: number, count: number): {
  directProduct: number;
  underflowedToZero: boolean;
  logSum: number;
} {
  let prod = 1;
  for (let i = 0; i < count; i++) {
    prod *= p;
  }
  return {
    directProduct: prod,
    underflowedToZero: prod === 0 && p > 0,
    logSum: count * Math.log(p),
  };
}

export interface ShapeResult {
  compatible: boolean;
  left: readonly number[];
  right: readonly number[];
  output: readonly number[] | null;
  reason: string;
}

export function checkMatMulShape(
  left: readonly [number, number],
  right: readonly [number, number]
): ShapeResult {
  const compatible = left[1] === right[0];
  return {
    compatible,
    left,
    right,
    output: compatible ? [left[0], right[1]] : null,
    reason: compatible
      ? `Inner dimensions match (${left[1]} = ${right[0]}), yielding shape (${left[0]} × ${right[1]}).`
      : `Inner dimensions mismatch (${left[1]} ≠ ${right[0]}) — cannot multiply directly.`,
  };
}

export function formatNum(n: number, decimals = 2): string {
  if (Number.isNaN(n)) return 'NaN';
  if (!Number.isFinite(n)) return n > 0 ? '∞' : '-∞';
  if (Object.is(n, -0)) return '0';
  if (Math.abs(n) >= 1e6 || (Math.abs(n) > 0 && Math.abs(n) < 1e-4)) {
    return n.toExponential(2);
  }
  const fixed = n.toFixed(decimals);
  return fixed.replace(/\.?0+$/, '') || '0';
}
