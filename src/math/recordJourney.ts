/**
 * Pure deterministic "Data Introduction → Record-by-Record Formula Flow" builder
 * for all 11 algorithms (10 classic/neural ML algorithms + Transformer).
 *
 * Zero React/DOM dependencies so every step substitution can be unit-tested
 * with node:test and guaranteed free of NaN, undefined, or mismatched math.
 */
import {
  type ActivationKind,
  analyzeLinearSVM,
  type BoostingFrame,
  computeKNN,
  evalActivation,
  evaluateDecisionTreeSplit,
  type KMeansFrame,
  type LabeledPoint2D,
  type LinearGDFrame,
  type LogisticGDFrame,
  type NaiveBayesStats,
  type PCAResult,
  type Point1D,
  predictLogisticProb,
  sigmoid,
  type TinyNNParams,
  type TinyNNTrace,
  type TreeSplitEval,
} from './algorithmsMath';
import type { TransformerForwardTrace } from './transformerMath';

export type StageAccent = 'blue' | 'amber' | 'emerald' | 'rose' | 'indigo';

export interface JourneyColumn {
  key: string;
  label: string;
  role: 'id' | 'feature' | 'target' | 'info';
}

export interface JourneyRow {
  index: number;
  cells: string[];
  /** Optional short label inside the row tag (e.g. "Pass", "Fail", "SV") */
  tag?: string;
  tagTone?: 'blue' | 'amber' | 'emerald' | 'rose' | 'slate';
}

export interface RecordFlowStage {
  step: number;
  title: string;
  formula: string;
  substituted: string;
  outputLabel: string;
  plainWhy: string;
  accent: StageAccent;
}

export interface RecordJourney {
  algorithmId: string;
  datasetTitle: string;
  datasetTypeLabel: string;
  datasetIntro: string;
  featureGlossary: Array<{ name: string; meaning: string }>;
  selectableRows: boolean;
  columns: JourneyColumn[];
  rows: JourneyRow[];
  activeRowIndex: number;
  activeRowSummary: string;
  stages: RecordFlowStage[];
  aggregateNote: string;
  updateSummary: string;
}

const f2 = (n: number) => (Number.isFinite(n) ? n.toFixed(2) : '0.00');
const f3 = (n: number) => (Number.isFinite(n) ? n.toFixed(3) : '0.000');
const sgn = (n: number, d = 2) => {
  const v = Number.isFinite(n) ? n : 0;
  return `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(d)}`;
};

function clampIdx(idx: number, length: number): number {
  if (length <= 0) return 0;
  return Math.max(0, Math.min(length - 1, idx));
}

export function buildLinearJourney(
  points: Point1D[],
  frame: LinearGDFrame,
  lr: number,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 0, y: 0 };
  const yHat = frame.m * pt.x + frame.b;
  const err = yHat - pt.y;
  const sqErr = err * err;
  const n = Math.max(1, points.length);
  const contribM = (2 / n) * err * pt.x;
  const contribB = (2 / n) * err;
  const nextM = frame.m - lr * frame.gradM;
  const nextB = frame.b - lr * frame.gradB;

  return {
    algorithmId: 'linear-reg',
    datasetTitle: 'House Price Dataset',
    datasetTypeLabel: `Supervised Regression · ${points.length} rows`,
    datasetIntro:
      'We have historical house records. Each row gives one input clue (x = size) and one known answer (y = sale price). The goal is to find one straight line that predicts price from size.',
    featureGlossary: [
      { name: 'x (input)', meaning: 'Floor area in 1,000 sq ft' },
      { name: 'y (target)', meaning: 'Actual sale price in $100k' },
      { name: 'm, b (weights)', meaning: 'Line slope & starting height the model learns' },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'x', label: 'x (Size)', role: 'feature' },
      { key: 'y', label: 'y (Price)', role: 'target' },
      { key: 'pred', label: 'ŷ (Guess)', role: 'info' },
    ],
    rows: points.map((p, i) => ({
      index: i,
      cells: [`#${i + 1}`, f2(p.x), f2(p.y), f2(frame.m * p.x + frame.b)],
    })),
    activeRowIndex: idx,
    activeRowSummary: `Row #${idx + 1}: x = ${f2(pt.x)} (1k sq ft), actual y = ${f2(pt.y)} ($100k)`,
    stages: [
      {
        step: 1,
        title: 'Take one row',
        formula: '(x, y) from table',
        substituted: `Row #${idx + 1}: x = ${f2(pt.x)}, y = ${f2(pt.y)}`,
        outputLabel: `Input x = ${f2(pt.x)}`,
        plainWhy: 'Only x goes into the prediction formula; y is kept aside to grade the guess.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Predict with line',
        formula: 'ŷ = m · x + b',
        substituted: `ŷ = (${f2(frame.m)})(${f2(pt.x)}) ${sgn(frame.b)} = ${f2(yHat)}`,
        outputLabel: `Pass ŷ = ${f2(yHat)}`,
        plainWhy: 'Multiply house size by current slope m and add starting height b.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Measure error (Loss)',
        formula: 'e = ŷ − y,  loss = e²',
        substituted: `e = ${f2(yHat)} − ${f2(pt.y)} = ${f2(err)} → e² = ${f2(sqErr)}`,
        outputLabel: `Loss = ${f2(sqErr)}`,
        plainWhy: 'Squaring turns negative misses positive and punishes big mistakes harder.',
        accent: 'rose',
      },
      {
        step: 4,
        title: 'Find slope blame',
        formula: '∂L/∂m = (2/N)·e·x,  ∂L/∂b = (2/N)·e',
        substituted: `Row vote: ∂m = ${f2(contribM)}, ∂b = ${f2(contribB)}`,
        outputLabel: `Send blame (${f2(contribM)}, ${f2(contribB)})`,
        plainWhy: 'Tells m and b which direction made this house’s guess wrong and how strongly.',
        accent: 'indigo',
      },
      {
        step: 5,
        title: 'Average & update',
        formula: 'm ← m − η·Σ∂m,  b ← b − η·Σ∂b',
        substituted: `m: ${f2(frame.m)} − ${f3(lr)}(${f2(frame.gradM)}) = ${f2(nextM)}`,
        outputLabel: `New line: ${f2(nextM)}x ${sgn(nextB)}`,
        plainWhy: 'Combine blame votes from all rows, then nudge m and b downhill.',
        accent: 'emerald',
      },
    ],
    aggregateNote: `Steps 2–4 run on all ${points.length} rows and average their errors into MSE = ${f2(frame.mse)}, total ∂m = ${f2(frame.gradM)}, total ∂b = ${f2(frame.gradB)}.`,
    updateSummary: `Step ${frame.step} → ${frame.step + 1}:  m ${f2(frame.m)} → ${f2(nextM)}  ·  b ${f2(frame.b)} → ${f2(nextB)}`,
  };
}

export function buildLogisticJourney(
  points: LabeledPoint2D[],
  frame: LogisticGDFrame,
  lr: number,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 5, y: 5, label: 0 as const };
  const cx = (pt.x - 5) / 2.5;
  const cy = (pt.y - 5) / 2.5;
  const z = frame.w1 * cx + frame.w2 * cy + frame.b;
  const prob = sigmoid(z);
  const pc = Math.min(1 - 1e-7, Math.max(1e-7, prob));
  const rowLoss = -(pt.label * Math.log(pc) + (1 - pt.label) * Math.log(1 - pc));
  const diff = prob - pt.label;
  const n = Math.max(1, points.length);
  const gw1Row = (diff * cx) / n;
  const gw2Row = (diff * cy) / n;
  const gbRow = diff / n;

  // Full dataset gradient
  let gw1 = 0;
  let gw2 = 0;
  let gb = 0;
  for (const p of points) {
    const px = (p.x - 5) / 2.5;
    const py = (p.y - 5) / 2.5;
    const d = predictLogisticProb(frame, p.x, p.y) - p.label;
    gw1 += (d * px) / n;
    gw2 += (d * py) / n;
    gb += d / n;
  }
  const nw1 = frame.w1 - lr * gw1;
  const nw2 = frame.w2 - lr * gw2;
  const nb = frame.b - lr * gb;

  return {
    algorithmId: 'logistic-reg',
    datasetTitle: 'Exam Pass / Fail Dataset',
    datasetTypeLabel: `Supervised Binary Classification · ${points.length} rows`,
    datasetIntro:
      'Each row is a student with two numeric clues (x₁, x₂) and a yes/no outcome (y = 0 Fail, y = 1 Pass). Instead of predicting a raw number, we squash the score into a probability between 0% and 100%.',
    featureGlossary: [
      { name: 'x₁, x₂ (inputs)', meaning: 'Study hours & practice quiz score (scaled around 5)' },
      { name: 'y (target)', meaning: '0 = Fail (blue), 1 = Pass (amber)' },
      { name: 'σ(z) (sigmoid)', meaning: 'Turns any score z into a 0%–100% probability' },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'x1', label: 'x₁', role: 'feature' },
      { key: 'x2', label: 'x₂', role: 'feature' },
      { key: 'y', label: 'y', role: 'target' },
    ],
    rows: points.map((p, i) => ({
      index: i,
      cells: [`#${i + 1}`, f2(p.x), f2(p.y), String(p.label)],
      tag: p.label === 1 ? 'Pass' : 'Fail',
      tagTone: p.label === 1 ? 'amber' : 'blue',
    })),
    activeRowIndex: idx,
    activeRowSummary: `Student #${idx + 1}: x₁=${f2(pt.x)}, x₂=${f2(pt.y)} → actual y=${pt.label} (${pt.label === 1 ? 'Pass' : 'Fail'})`,
    stages: [
      {
        step: 1,
        title: 'Center the clues',
        formula: 'c₁ = (x₁−5)/2.5,  c₂ = (x₂−5)/2.5',
        substituted: `c₁ = ${f2(cx)}, c₂ = ${f2(cy)}`,
        outputLabel: `Centered (${f2(cx)}, ${f2(cy)})`,
        plainWhy: 'Centering keeps numbers balanced around 0 so gradient steps stay smooth.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Compute raw score z',
        formula: 'z = w₁·c₁ + w₂·c₂ + b',
        substituted: `(${f2(frame.w1)})(${f2(cx)}) + (${f2(frame.w2)})(${f2(cy)}) ${sgn(frame.b)} = ${f2(z)}`,
        outputLabel: `Pass z = ${f2(z)}`,
        plainWhy: 'A positive z leans toward Pass; a negative z leans toward Fail.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Squash to probability',
        formula: 'p = 1 / (1 + e^(−z))',
        substituted: `σ(${f2(z)}) = ${f3(prob)} (${Math.round(prob * 100)}%)`,
        outputLabel: `Guess: ${Math.round(prob * 100)}% Pass`,
        plainWhy: 'The sigmoid curve forces every score cleanly between 0% and 100%.',
        accent: 'emerald',
      },
      {
        step: 4,
        title: 'Grade with Log-Loss',
        formula: 'L = −[y·ln(p) + (1−y)·ln(1−p)]',
        substituted: `y=${pt.label}, p=${f2(prob)} → L = ${f3(rowLoss)}`,
        outputLabel: `Error p−y = ${f2(diff)}`,
        plainWhy: 'Confident wrong guesses get punished steeply (log-loss shoots toward ∞).',
        accent: 'rose',
      },
      {
        step: 5,
        title: 'Compute blame & update',
        formula: '∂wᵢ = (p−y)·cᵢ/N,  w ← w − η·Σ∂w',
        substituted: `Row: ∂w₁=${f3(gw1Row)}, ∂w₂=${f3(gw2Row)}, ∂b=${f3(gbRow)}`,
        outputLabel: `Next w₁=${f2(nw1)}, w₂=${f2(nw2)}`,
        plainWhy: 'Every misclassified student pulls the dividing boundary toward their side.',
        accent: 'indigo',
      },
    ],
    aggregateNote: `Across all ${points.length} students: average Log-Loss = ${f3(frame.logLoss)}, accuracy = ${Math.round(frame.accuracy * 100)}%.`,
    updateSummary: `Step ${frame.step} → ${frame.step + 1}:  w₁ ${f2(frame.w1)}→${f2(nw1)}  ·  w₂ ${f2(frame.w2)}→${f2(nw2)}  ·  b ${f2(frame.b)}→${f2(nb)}`,
  };
}

export function buildKNNJourney(
  points: LabeledPoint2D[],
  query: Point1D,
  k: number,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 0, y: 0, label: 0 as const };
  const res = computeKNN(points, query, k);
  const dx = pt.x - query.x;
  const dy = pt.y - query.y;
  const dist = Math.hypot(dx, dy);
  const rank =
    points
      .map((p, i) => ({ i, d: Math.hypot(p.x - query.x, p.y - query.y) }))
      .sort((a, b) => a.d - b.d)
      .findIndex((r) => r.i === idx) + 1;
  const inTopK = rank <= k;

  return {
    algorithmId: 'knn',
    datasetTitle: 'Labeled Neighborhood Dataset',
    datasetTypeLabel: `Lazy Supervised Classifier · ${points.length} stored rows`,
    datasetIntro:
      'k-NN does ZERO training ahead of time — it simply memorizes the table below. When a new mystery point ★ arrives, it measures the straight-line distance to every stored row and lets the closest k rows vote.',
    featureGlossary: [
      { name: 'x₁, x₂ (inputs)', meaning: 'Two numeric measurements on the map' },
      { name: 'y (class)', meaning: 'Known group: 0 = Blue, 1 = Amber' },
      { name: '★ (query)', meaning: `New mystery point at (${f2(query.x)}, ${f2(query.y)})` },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'x1', label: 'x₁', role: 'feature' },
      { key: 'x2', label: 'x₂', role: 'feature' },
      { key: 'd', label: 'Dist to ★', role: 'info' },
    ],
    rows: points.map((p, i) => ({
      index: i,
      cells: [`#${i + 1}`, f2(p.x), f2(p.y), f2(Math.hypot(p.x - query.x, p.y - query.y))],
      tag: p.label === 1 ? 'B' : 'A',
      tagTone: p.label === 1 ? 'amber' : 'blue',
    })),
    activeRowIndex: idx,
    activeRowSummary: `Comparing ★(${f2(query.x)}, ${f2(query.y)}) against Row #${idx + 1} (${f2(pt.x)}, ${f2(pt.y)}, Class ${pt.label === 1 ? 'B' : 'A'})`,
    stages: [
      {
        step: 1,
        title: 'Drop new query ★',
        formula: 'Query q = (qₓ, qᵧ)',
        substituted: `q = (${f2(query.x)}, ${f2(query.y)}) vs Row #${idx + 1} (${f2(pt.x)}, ${f2(pt.y)})`,
        outputLabel: `Δx=${f2(dx)}, Δy=${f2(dy)}`,
        plainWhy: 'No weights exist — the stored data itself IS the model.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Measure distance',
        formula: 'd = √((x₁−qₓ)² + (x₂−qᵧ)²)',
        substituted: `√((${f2(dx)})² + (${f2(dy)})²) = ${f2(dist)}`,
        outputLabel: `Distance = ${f2(dist)}`,
        plainWhy: 'Straight-line (Euclidean) gap tells us how similar this row is to ★.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Rank all rows',
        formula: 'Sort distances ascending',
        substituted: `Row #${idx + 1} ranks #${rank} of ${points.length} closest rows`,
        outputLabel: inTopK ? `IN top k=${k}` : `OUTSIDE top k=${k}`,
        plainWhy: inTopK
          ? `Because #${rank} ≤ ${k}, this row earns a vote!`
          : `Because #${rank} > ${k}, this row is too far away to vote.`,
        accent: inTopK ? 'emerald' : 'rose',
      },
      {
        step: 4,
        title: 'Count k votes',
        formula: 'Tally labels in closest k',
        substituted: `Group A: ${res.votes0} votes  ·  Group B: ${res.votes1} votes`,
        outputLabel: `Radius = ${f2(res.radius)}`,
        plainWhy: 'Every neighbor inside the circle casts one equal vote.',
        accent: 'indigo',
      },
      {
        step: 5,
        title: 'Pick majority winner',
        formula: 'ŷ = argmax(votes)',
        substituted: `Winner: Group ${res.prediction === 1 ? 'B' : 'A'} (${Math.round(res.confidence * 100)}% vote share)`,
        outputLabel: `Predict Group ${res.prediction === 1 ? 'B' : 'A'}`,
        plainWhy: 'Zero weight updates or backprop happen — just fast neighborhood voting.',
        accent: 'emerald',
      },
    ],
    aggregateNote: `Checked all ${points.length} memorized rows; top ${k} neighbors span a circle of radius ${f2(res.radius)}.`,
    updateSummary: `No training weights updated! Drag ★ or change k (${k}) to re-run voting live.`,
  };
}

export function buildDecisionTreeJourney(
  points: LabeledPoint2D[],
  axis: 'x' | 'y',
  threshold: number,
  bestSplit: TreeSplitEval,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 5, y: 5, label: 0 as const };
  const ev = evaluateDecisionTreeSplit(points, axis, threshold);
  const goesLeft = pt[axis] <= threshold;
  const leafPred = goesLeft ? ev.leftMajority : ev.rightMajority;
  const leafGini = goesLeft ? ev.leftGini : ev.rightGini;
  const correct = leafPred === pt.label;

  return {
    algorithmId: 'decision-tree',
    datasetTitle: 'Rule-Splitting Table',
    datasetTypeLabel: `Supervised Flowchart Classifier · ${points.length} rows`,
    datasetIntro:
      'A decision tree plays 20-Questions with the data. It tests one yes/no cutoff (like x ≤ 4.5) at a time, sends each row left or right, and picks whichever question creates the purest (least mixed) groups.',
    featureGlossary: [
      { name: 'x, y (clues)', meaning: 'Two numbers the tree can ask threshold questions about' },
      { name: 'y (class)', meaning: '0 = Group A (blue), 1 = Group B (amber)' },
      { name: 'Gini (0→0.5)', meaning: 'Mix score: 0.00 = pure same class, 0.50 = 50/50 chaos' },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'x', label: 'x', role: 'feature' },
      { key: 'y', label: 'y', role: 'feature' },
      { key: 'branch', label: 'Branch', role: 'info' },
    ],
    rows: points.map((p, i) => ({
      index: i,
      cells: [`#${i + 1}`, f2(p.x), f2(p.y), p[axis] <= threshold ? 'Left' : 'Right'],
      tag: p.label === 1 ? 'B' : 'A',
      tagTone: p.label === 1 ? 'amber' : 'blue',
    })),
    activeRowIndex: idx,
    activeRowSummary: `Row #${idx + 1}: ${axis}=${f2(pt[axis])}, actual Group ${pt.label === 1 ? 'B' : 'A'}`,
    stages: [
      {
        step: 1,
        title: 'Ask yes/no question',
        formula: `Is ${axis} ≤ ${f2(threshold)} ?`,
        substituted: `${f2(pt[axis])} ≤ ${f2(threshold)} is ${goesLeft ? 'YES' : 'NO'}`,
        outputLabel: goesLeft ? 'Route → LEFT' : 'Route → RIGHT',
        plainWhy: 'Every row is tested by this exact single rule and sent down one branch.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Sort into bucket',
        formula: 'Split N rows into Left + Right',
        substituted: `Left: ${ev.leftCount} rows · Right: ${ev.rightCount} rows`,
        outputLabel: goesLeft ? `Bucket = ${ev.leftCount} rows` : `Bucket = ${ev.rightCount} rows`,
        plainWhy: 'Good splits separate blue rows and amber rows into different buckets.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Score bucket purity',
        formula: 'Gini = 1 − p(A)² − p(B)²',
        substituted: `Parent ${f3(ev.parentGini)} → L ${f3(ev.leftGini)} · R ${f3(ev.rightGini)}`,
        outputLabel: `Your leaf Gini = ${f3(leafGini)}`,
        plainWhy: 'Lower Gini means fewer mixed labels inside that branch.',
        accent: 'rose',
      },
      {
        step: 4,
        title: 'Measure Gini Gain',
        formula: 'Gain = Parent − WeightedChild',
        substituted: `${f3(ev.parentGini)} − ${f3(ev.weightedGini)} = ${f3(ev.gain)}`,
        outputLabel: `Gain = ${f3(ev.gain)}`,
        plainWhy: 'The tree tests every possible axis & cutoff and keeps the highest Gain.',
        accent: 'indigo',
      },
      {
        step: 5,
        title: 'Predict majority label',
        formula: 'ŷ = majority class in leaf',
        substituted: `Predict Group ${leafPred === 1 ? 'B' : 'A'} vs real ${pt.label === 1 ? 'B' : 'A'} (${correct ? 'Correct' : 'Wrong'})`,
        outputLabel: correct ? 'Match!' : 'Needs 2nd split',
        plainWhy: 'If a bucket is still mixed, the tree simply asks another question inside it.',
        accent: correct ? 'emerald' : 'rose',
      },
    ],
    aggregateNote: `Current split (${axis} ≤ ${f2(threshold)}) achieves Gain = ${f3(ev.gain)}. Best greedy cut is ${bestSplit.axis} ≤ ${f2(bestSplit.threshold)} (Gain = ${f3(bestSplit.gain)}).`,
    updateSummary: `No gradient descent: tree greedily locks the split with highest Gini Gain (${f3(bestSplit.gain)}).`,
  };
}

export function buildBoostingJourney(
  points: Point1D[],
  frame: BoostingFrame,
  lr: number,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 0, y: 0 };
  const afterPred = frame.predictions[idx] ?? 0;
  const beforePred = frame.prevPredictions[idx] ?? afterPred;
  const residual = frame.residuals[idx] ?? 0;
  const prevResidual = frame.prevResiduals[idx] ?? residual;
  const stump = frame.stump;
  const stumpOut = stump ? (pt.x <= stump.threshold ? stump.leftVal : stump.rightVal) : 0;
  const stepContribution = stump ? lr * stumpOut : 0;

  return {
    algorithmId: 'boosting',
    datasetTitle: 'Curved Target Dataset',
    datasetTypeLabel: `Sequential Ensemble · ${points.length} rows`,
    datasetIntro:
      'These 10 measurements go up sharply in the middle and drop back down — a single straight line fails badly. Boosting builds a team of tiny step-trees: each new tree only tries to fix the leftover mistakes (residuals) of the previous team!',
    featureGlossary: [
      { name: 'x (input)', meaning: 'Numeric position from 1.0 to 9.0' },
      { name: 'y (target)', meaning: 'Measured value (rises to ~8 in the middle, drops to ~4)' },
      { name: 'r = y − F(x)', meaning: 'Leftover error the next weak stump must predict' },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'x', label: 'x', role: 'feature' },
      { key: 'y', label: 'y', role: 'target' },
      { key: 'r', label: 'Leftover r', role: 'info' },
    ],
    rows: points.map((p, i) => ({
      index: i,
      cells: [`#${i + 1}`, f2(p.x), f2(p.y), sgn(frame.residuals[i] ?? 0)],
    })),
    activeRowIndex: idx,
    activeRowSummary: `Row #${idx + 1}: x=${f2(pt.x)}, actual y=${f2(pt.y)} · Round ${frame.round} prediction F=${f2(afterPred)}`,
    stages: [
      {
        step: 1,
        title: 'Start with team guess',
        formula: 'F₀ = mean(y), then Fₘ₋₁(x)',
        substituted: stump
          ? `Before round ${frame.round}: F = ${f2(beforePred)}`
          : `Baseline mean guess: F₀ = ${f2(afterPred)}`,
        outputLabel: `F = ${f2(stump ? beforePred : afterPred)}`,
        plainWhy: 'Boosting starts with one dumb flat average before adding any trees.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Find leftover error',
        formula: 'r = y − F(x)',
        substituted: stump
          ? `Previous mistake: ${f2(pt.y)} − ${f2(beforePred)} = ${sgn(prevResidual)}`
          : `r = ${f2(pt.y)} − ${f2(afterPred)} = ${sgn(residual)}`,
        outputLabel: `Residual = ${sgn(stump ? prevResidual : residual)}`,
        plainWhy: 'Residuals are simply "how much higher or lower the team still needs to move."',
        accent: 'rose',
      },
      {
        step: 3,
        title: 'Tiny stump fits errors',
        formula: stump
          ? `If x ≤ ${f2(stump.threshold)} → ${f2(stump.leftVal)} else ${f2(stump.rightVal)}`
          : 'No stump yet (Round 0)',
        substituted: stump
          ? `x=${f2(pt.x)} ${pt.x <= stump.threshold ? '≤' : '>'} ${f2(stump.threshold)} → h = ${sgn(stumpOut)}`
          : 'Advance to Round 1 to train first stump',
        outputLabel: `Stump h = ${sgn(stumpOut)}`,
        plainWhy: 'Each weak tree asks just 1 question to predict the sign and size of residuals.',
        accent: 'amber',
      },
      {
        step: 4,
        title: 'Shrink by learning rate',
        formula: 'update = η · h(x)',
        substituted: `(${f2(lr)}) × (${sgn(stumpOut)}) = ${sgn(stepContribution)}`,
        outputLabel: `Scaled step ${sgn(stepContribution)}`,
        plainWhy: 'Taking small steps (η < 1) stops one tree from overcorrecting noise.',
        accent: 'indigo',
      },
      {
        step: 5,
        title: 'Add to team sum',
        formula: 'Fₘ(x) = Fₘ₋₁(x) + η·hₘ(x)',
        substituted: `${f2(beforePred)} ${sgn(stepContribution)} = ${f2(afterPred)} (new r = ${sgn(residual)})`,
        outputLabel: `New F = ${f2(afterPred)}`,
        plainWhy: 'Each new round stacks on top of earlier trees, shrinking leftover error.',
        accent: 'emerald',
      },
    ],
    aggregateNote: `Round ${frame.round} team MSE across all ${points.length} rows is ${f2(frame.mse)}.`,
    updateSummary: stump
      ? `Stump #${frame.round} cut at x ≤ ${f2(stump.threshold)} and shifted row #${idx + 1} by ${sgn(stepContribution)}.`
      : `Baseline F₀ = ${f2(afterPred)} predicts the same constant for every row.`,
  };
}

export function buildSVMJourney(
  points: LabeledPoint2D[],
  w1: number,
  w2: number,
  b: number,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 5, y: 5, label: 0 as const };
  const analysis = analyzeLinearSVM(points, w1, w2, b);
  const cx = pt.x - 5;
  const cy = pt.y - 5;
  const ySign = pt.label === 1 ? 1 : -1;
  const rawScore = w1 * cx + w2 * cy + b;
  const functionalMargin = ySign * rawScore;
  const hinge = Math.max(0, 1 - functionalMargin);
  const isSV = analysis.supportIndices.includes(idx);

  return {
    algorithmId: 'svm',
    datasetTitle: 'Two-Class Street Separation',
    datasetTypeLabel: `Maximum-Margin Classifier · ${points.length} rows`,
    datasetIntro:
      'SVM tries to draw the widest possible "street" between Class −1 (blue) and Class +1 (amber). Only the closest border points — called Support Vectors — hold the street walls up.',
    featureGlossary: [
      { name: 'x₁, x₂ (inputs)', meaning: 'Coordinates centered around (5, 5) before scoring' },
      { name: 'y ∈ {−1, +1}', meaning: 'Group A becomes −1, Group B becomes +1' },
      { name: 'Margin (2/‖w‖)', meaning: 'Total width of the empty buffer street' },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'x1', label: 'x₁', role: 'feature' },
      { key: 'x2', label: 'x₂', role: 'feature' },
      { key: 'y', label: 'y', role: 'target' },
    ],
    rows: points.map((p, i) => {
      const sv = analysis.supportIndices.includes(i);
      return {
        index: i,
        cells: [`#${i + 1}`, f2(p.x), f2(p.y), p.label === 1 ? '+1' : '−1'],
        tag: sv ? 'SV' : p.label === 1 ? '+' : '−',
        tagTone: sv ? 'emerald' : p.label === 1 ? 'amber' : 'blue',
      };
    }),
    activeRowIndex: idx,
    activeRowSummary: `Row #${idx + 1}: (${f2(pt.x)}, ${f2(pt.y)}) with sign y=${ySign > 0 ? '+1' : '−1'}`,
    stages: [
      {
        step: 1,
        title: 'Convert label to ±1',
        formula: 'y = +1 (B) or −1 (A),  c = x − 5',
        substituted: `c = (${f2(cx)}, ${f2(cy)}), y = ${ySign > 0 ? '+1' : '−1'}`,
        outputLabel: `Centered sign y=${ySign > 0 ? '+1' : '−1'}`,
        plainWhy: 'Using −1 and +1 lets one single multiplication check if the side is right.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Score side of street',
        formula: 's = w₁·c₁ + w₂·c₂ + b',
        substituted: `(${f2(w1)})(${f2(cx)}) + (${f2(w2)})(${f2(cy)}) ${sgn(b)} = ${f2(rawScore)}`,
        outputLabel: `Score s = ${f2(rawScore)}`,
        plainWhy: 's = 0 is the exact centerline; s = ±1 are the two painted curb lines.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Compute safety margin',
        formula: 'margin = y · s',
        substituted: `(${ySign > 0 ? '+1' : '−1'}) × (${f2(rawScore)}) = ${f2(functionalMargin)}`,
        outputLabel: functionalMargin >= 1 ? 'Safe outside curb' : 'Inside/wrong side',
        plainWhy: 'Values ≥ +1 mean the point is safely on the right side behind its curb.',
        accent: functionalMargin >= 1 ? 'emerald' : 'rose',
      },
      {
        step: 4,
        title: 'Apply Hinge Loss',
        formula: 'L = max(0, 1 − y·s)',
        substituted: `max(0, 1 − ${f2(functionalMargin)}) = ${f2(hinge)}`,
        outputLabel: `Hinge loss = ${f2(hinge)}`,
        plainWhy: 'Safe points pay ZERO penalty! Only curb-violators push the street.',
        accent: hinge === 0 ? 'emerald' : 'rose',
      },
      {
        step: 5,
        title: 'Check Support Vector',
        formula: 'Street width = 2 / ‖w‖',
        substituted: `‖w‖ = ${f2(analysis.wNorm)} → width = ${f2(analysis.marginWidth)}`,
        outputLabel: isSV ? 'SUPPORT VECTOR' : 'Ignored safely',
        plainWhy: isSV
          ? 'This row sits inside or near the curb, so it anchors the boundary!'
          : 'This row sits comfortably behind the curb and exerts zero pull.',
        accent: isSV ? 'indigo' : 'blue',
      },
    ],
    aggregateNote: `${analysis.supportIndices.length} of ${points.length} rows are active Support Vectors · Misclassified = ${analysis.misclassifiedIndices.length} · Street width = ${f2(analysis.marginWidth)}.`,
    updateSummary: `SVM maximizes street width (2/‖w‖ = ${f2(analysis.marginWidth)}) while lowering average Hinge Loss (${f3(analysis.hingeLoss)}).`,
  };
}

export function buildNaiveBayesJourney(
  query: Point1D,
  stats: NaiveBayesStats
): RecordJourney {
  const px0 = stats.lx0;
  const py0 = stats.ly0;
  const px1 = stats.lx1;
  const py1 = stats.ly1;
  const score0 = stats.raw0;
  const score1 = stats.raw1;
  const winner = stats.post1 >= stats.post0 ? 'Group B' : 'Group A';

  return {
    algorithmId: 'naive-bayes',
    datasetTitle: 'Two-Class Bell Curve Summary',
    datasetTypeLabel: 'Generative Probability Classifier · Summary Stats',
    datasetIntro:
      'Instead of drawing a line, Naive Bayes compresses each class into a bell curve (mean μ and variance σ²) for each clue separately. To classify ★, it multiplies the starting odds by how tall each clue’s bell curve is!',
    featureGlossary: [
      { name: 'Clue 1 (x₁), Clue 2 (x₂)', meaning: 'Treated independently ("naive" assumption)' },
      { name: 'Prior P(Class)', meaning: 'Baseline chance before looking at any clues' },
      { name: 'Bell PDF P(xᵢ | Class)', meaning: 'How typical this clue value is for that group' },
    ],
    selectableRows: true,
    columns: [
      { key: 'grp', label: 'Class', role: 'id' },
      { key: 'prior', label: 'Prior', role: 'info' },
      { key: 'mu', label: 'Mean (μ₁, μ₂)', role: 'feature' },
      { key: 'post', label: 'Final P', role: 'target' },
    ],
    rows: [
      {
        index: 0,
        cells: [
          'Group A',
          `${Math.round(stats.prior0 * 100)}%`,
          `(${f2(stats.mu0.x)}, ${f2(stats.mu0.y)})`,
          `${(stats.post0 * 100).toFixed(1)}%`,
        ],
        tag: stats.post0 >= stats.post1 ? 'Win' : undefined,
        tagTone: 'blue',
      },
      {
        index: 1,
        cells: [
          'Group B',
          `${Math.round(stats.prior1 * 100)}%`,
          `(${f2(stats.mu1.x)}, ${f2(stats.mu1.y)})`,
          `${(stats.post1 * 100).toFixed(1)}%`,
        ],
        tag: stats.post1 > stats.post0 ? 'Win' : undefined,
        tagTone: 'amber',
      },
    ],
    activeRowIndex: stats.post1 > stats.post0 ? 1 : 0,
    activeRowSummary: `Evaluating query ★ = (${f2(query.x)}, ${f2(query.y)}) against both classes’ bell curves`,
    stages: [
      {
        step: 1,
        title: 'Start with base odds',
        formula: 'Prior P(A), P(B)',
        substituted: `P(A) = ${f2(stats.prior0)},  P(B) = ${f2(stats.prior1)}`,
        outputLabel: 'Starting belief set',
        plainWhy: 'Before reading any clues, how common is each class in the training set?',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Score Clue 1 (x₁)',
        formula: 'P(x₁ | class) via Gaussian bell',
        substituted: `A: ${f3(px0)}  ·  B: ${f3(px1)} (at x₁=${f2(query.x)})`,
        outputLabel: px1 > px0 ? 'Clue 1 favors B' : 'Clue 1 favors A',
        plainWhy: 'Measures how close x₁ lands to each group’s center μ₁.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Score Clue 2 (x₂)',
        formula: 'P(x₂ | class) independently',
        substituted: `A: ${f3(py0)}  ·  B: ${f3(py1)} (at x₂=${f2(query.y)})`,
        outputLabel: py1 > py0 ? 'Clue 2 favors B' : 'Clue 2 favors A',
        plainWhy: 'Called "naive" because we pretend x₁ and x₂ don’t depend on each other.',
        accent: 'indigo',
      },
      {
        step: 4,
        title: 'Multiply together',
        formula: 'Score = Prior × P(x₁|C) × P(x₂|C)',
        substituted: `A: ${score0.toExponential(1)}  ·  B: ${score1.toExponential(1)}`,
        outputLabel: 'Raw Bayes products',
        plainWhy: 'One single pass through training computes means & variances — no iterations!',
        accent: 'rose',
      },
      {
        step: 5,
        title: 'Normalize to 100%',
        formula: 'P(C|x) = Score(C) / (Score(A)+Score(B))',
        substituted: `A: ${(stats.post0 * 100).toFixed(1)}%  ·  B: ${(stats.post1 * 100).toFixed(1)}%`,
        outputLabel: `Winner: ${winner}`,
        plainWhy: 'Dividing by the sum turns tiny likelihood products into clean percentages.',
        accent: 'emerald',
      },
    ],
    aggregateNote: `Gaussian parameters learned directly in one pass from class means and variances (no gradient descent).`,
    updateSummary: `Click anywhere on the plot to move ★ (${f2(query.x)}, ${f2(query.y)}) and see live Bayes probabilities update.`,
  };
}

export function buildKMeansJourney(
  points: Point1D[],
  frame: KMeansFrame,
  prevFrame: KMeansFrame | null,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 0, y: 0 };
  const assigned = frame.assignments[idx] ?? 0;
  const groupNames = ['Group A', 'Group B', 'Group C'];
  const dists = frame.centroids.map((c) => Math.hypot(pt.x - c.x, pt.y - c.y));
  const minDist = dists[assigned] ?? 0;
  const prevC = prevFrame?.centroids[assigned];
  const currC = frame.centroids[assigned] ?? { x: 0, y: 0 };

  return {
    algorithmId: 'kmeans',
    datasetTitle: 'Unlabeled Map Coordinates',
    datasetTypeLabel: `Unsupervised Clustering · NO y label · ${points.length} rows`,
    datasetIntro:
      'Notice there is NO answer column (y) here! K-Means discovers 3 natural neighborhoods by repeating two simple steps: (1) assign every dot to its nearest pin, and (2) slide each pin to the average of its dots.',
    featureGlossary: [
      { name: 'x₁, x₂ (inputs)', meaning: 'Coordinates of each unlabeled dot' },
      { name: 'No y target!', meaning: 'Algorithm invents Group A / B / C itself' },
      { name: 'Inertia', meaning: 'Total squared distance from dots to their pins (lower = tighter)' },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'x1', label: 'x₁', role: 'feature' },
      { key: 'x2', label: 'x₂', role: 'feature' },
      { key: 'grp', label: 'Assigned', role: 'target' },
    ],
    rows: points.map((p, i) => {
      const g = frame.assignments[i] ?? 0;
      return {
        index: i,
        cells: [`#${i + 1}`, f2(p.x), f2(p.y), groupNames[g] ?? 'Group A'],
      };
    }),
    activeRowIndex: idx,
    activeRowSummary: `Dot #${idx + 1}: (${f2(pt.x)}, ${f2(pt.y)}) — currently owned by ${groupNames[assigned]}`,
    stages: [
      {
        step: 1,
        title: 'Take unlabeled dot',
        formula: 'p = (x₁, x₂)  [no y!]',
        substituted: `Dot #${idx + 1}: (${f2(pt.x)}, ${f2(pt.y)})`,
        outputLabel: 'Send to all 3 pins',
        plainWhy: 'With no answer key, K-Means can only compare distances to the 3 current pins.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Measure gap to pins',
        formula: 'dₖ = √((x−cₓ)² + (y−cᵧ)²)',
        substituted: `A:${f2(dists[0] ?? 0)}  ·  B:${f2(dists[1] ?? 0)}  ·  C:${f2(dists[2] ?? 0)}`,
        outputLabel: `Shortest = ${f2(minDist)}`,
        plainWhy: 'Measures straight-line gap from this dot to each group center pin.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Assign nearest pin',
        formula: 'cluster = argmin(d₁, d₂, d₃)',
        substituted: `${groupNames[assigned]} is closest (${f2(minDist)})`,
        outputLabel: `Join ${groupNames[assigned]}`,
        plainWhy: 'Every dot joins whichever colored pin is physically closest right now.',
        accent: 'indigo',
      },
      {
        step: 4,
        title: 'Add squared error',
        formula: 'Inertia = Σ d(dot, pin)²',
        substituted: `This dot adds (${f2(minDist)})² = ${f2(minDist * minDist)}`,
        outputLabel: `Total inertia = ${f2(frame.inertia)}`,
        plainWhy: 'Tracks how tightly packed the clusters are. Must drop or stay flat every round.',
        accent: 'rose',
      },
      {
        step: 5,
        title: 'Recenter group pins',
        formula: 'cₖ ← mean of dots in group k',
        substituted: prevC
          ? `${groupNames[assigned]}: (${f2(prevC.x)},${f2(prevC.y)}) → (${f2(currC.x)},${f2(currC.y)})`
          : `${groupNames[assigned]} pin = (${f2(currC.x)}, ${f2(currC.y)})`,
        outputLabel: `Round ${frame.step} complete`,
        plainWhy: 'Pins drift to the center of gravity of their members until nothing moves.',
        accent: 'emerald',
      },
    ],
    aggregateNote: `Round ${frame.step}: all ${points.length} dots assigned · total tightness Inertia = ${f2(frame.inertia)}.`,
    updateSummary: `Iteration ${frame.step}: group center pins updated to exact member averages.`,
  };
}

export function buildPCAJourney(
  points: Point1D[],
  angleDeg: number,
  pcaRes: PCAResult,
  rowIndex: number
): RecordJourney {
  const idx = clampIdx(rowIndex, points.length);
  const pt = points[idx] ?? { x: 0, y: 0 };
  const rad = (angleDeg * Math.PI) / 180;
  const ux = Math.cos(rad);
  const uy = Math.sin(rad);
  const cx = pt.x - pcaRes.mean.x;
  const cy = pt.y - pcaRes.mean.y;
  const proj = cx * ux + cy * uy;
  const reconX = pcaRes.mean.x + proj * ux;
  const reconY = pcaRes.mean.y + proj * uy;
  const dropErr = Math.hypot(pt.x - reconX, pt.y - reconY);

  return {
    algorithmId: 'pca',
    datasetTitle: 'Two-Measurement Cloud',
    datasetTypeLabel: `Unsupervised Compression · NO y label · ${points.length} rows`,
    datasetIntro:
      'No target label here either! PCA compresses 2 numbers (x, y) down into 1 single number along a tilted line. The best angle keeps the maximum spread (variance) and throws away the smallest sideways error.',
    featureGlossary: [
      { name: 'Measurement 1, 2', meaning: 'Two correlated numbers to squeeze into 1' },
      { name: 'No y target!', meaning: 'Goal is shrinking dimensions with minimal lost detail' },
      { name: 'Shadow score (t)', meaning: 'The single compressed number stored for this row' },
    ],
    selectableRows: true,
    columns: [
      { key: 'row', label: 'Row', role: 'id' },
      { key: 'm1', label: 'Meas 1', role: 'feature' },
      { key: 'm2', label: 'Meas 2', role: 'feature' },
      { key: 't', label: '1D t', role: 'info' },
    ],
    rows: points.map((p, i) => {
      const t = (p.x - pcaRes.mean.x) * ux + (p.y - pcaRes.mean.y) * uy;
      return {
        index: i,
        cells: [`#${i + 1}`, f2(p.x), f2(p.y), f2(t)],
      };
    }),
    activeRowIndex: idx,
    activeRowSummary: `Row #${idx + 1}: (${f2(pt.x)}, ${f2(pt.y)}) projected onto ${Math.round(angleDeg)}° axis`,
    stages: [
      {
        step: 1,
        title: 'Subtract cloud center',
        formula: 'c = (x − μₓ, y − μᵧ)',
        substituted: `(${f2(pt.x)}−${f2(pcaRes.mean.x)}, ${f2(pt.y)}−${f2(pcaRes.mean.y)}) = (${f2(cx)}, ${f2(cy)})`,
        outputLabel: `Centered (${f2(cx)}, ${f2(cy)})`,
        plainWhy: 'Re-centering around (0, 0) guarantees the line pivots right through the middle.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Pick direction vector',
        formula: 'u = (cos θ, sin θ)',
        substituted: `θ = ${Math.round(angleDeg)}° → u = (${f2(ux)}, ${f2(uy)})`,
        outputLabel: `Unit arrow (${f2(ux)}, ${f2(uy)})`,
        plainWhy: 'Unit length 1 ensures multiplying doesn’t accidentally stretch the data.',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Project via dot product',
        formula: 't = cₓ·uₓ + cᵧ·uᵧ',
        substituted: `(${f2(cx)})(${f2(ux)}) + (${f2(cy)})(${f2(uy)}) = ${f2(proj)}`,
        outputLabel: `1D score t = ${f2(proj)}`,
        plainWhy: '2 coordinates just collapsed into 1 shadow coordinate along the line!',
        accent: 'emerald',
      },
      {
        step: 4,
        title: 'Check dropped error',
        formula: 'error = ‖p − (μ + t·u)‖',
        substituted: `Dropped sideways gap = ${f2(dropErr)}`,
        outputLabel: `Lost dist² = ${f2(dropErr * dropErr)}`,
        plainWhy: 'That perpendicular gap is the detail thrown away when deleting the 2nd axis.',
        accent: 'rose',
      },
      {
        step: 5,
        title: 'Check kept variance',
        formula: 'Kept % = Var(t) / Total Var',
        substituted: `${f2(pcaRes.keptVariance)} / ${f2(pcaRes.totalVariance)} = ${Math.round(pcaRes.keptRatio * 100)}%`,
        outputLabel: `Optimal angle ≈ ${Math.round(pcaRes.optimalAngleDeg)}°`,
        plainWhy: 'Maximizing kept spread and minimizing dropped error always pick the exact same angle.',
        accent: 'indigo',
      },
    ],
    aggregateNote: `At ${Math.round(angleDeg)}°, PCA preserves ${Math.round(pcaRes.keptRatio * 100)}% of all variance across ${points.length} rows (${100 - Math.round(pcaRes.keptRatio * 100)}% dropped).`,
    updateSummary: `Rotate angle slider toward ${Math.round(pcaRes.optimalAngleDeg)}° to capture the maximum possible information in 1 number.`,
  };
}

export function buildNeuralNetJourney(
  params: TinyNNParams,
  trace: TinyNNTrace,
  lr: number,
  epoch: number,
  activation: ActivationKind
): RecordJourney {
  const actLabel = activation === 'relu' ? 'ReLU' : activation === 'tanh' ? 'Tanh' : 'Sigmoid';
  const a1 = evalActivation(trace.z1, activation);
  const a2 = evalActivation(trace.z2, activation);

  return {
    algorithmId: 'neural-net',
    datasetTitle: 'Single Training Example Through a 1-2-1 Net',
    datasetTypeLabel: `Supervised Deep Learning · Forward + Backprop`,
    datasetIntro:
      'A tiny neural network has 7 learnable knobs (w₁, b₁, w₂, b₂, v₁, v₂, bₒᵤₜ). One example (x, target y) travels FORWARD to produce a guess ŷ and loss L — then the error travels BACKWARD via the chain rule to nudge every knob.',
    featureGlossary: [
      { name: 'x → y (example)', meaning: `Current training row: input x = ${f2(trace.x)}, target y = ${f2(trace.target)}` },
      { name: 'h₁, h₂ (hidden)', meaning: `Two hidden neurons using ${actLabel} activation` },
      { name: '∂L/∂weight', meaning: 'Blame slope pushed backward to tell each knob how to move' },
    ],
    selectableRows: false,
    columns: [
      { key: 'node', label: 'Layer', role: 'id' },
      { key: 'val', label: 'Current Value', role: 'feature' },
      { key: 'info', label: 'Role', role: 'info' },
    ],
    rows: [
      { index: 0, cells: ['Input x', f2(trace.x), 'Raw feature'] },
      { index: 1, cells: ['Hidden h₁', f2(trace.h1), `${actLabel}(${f2(trace.z1)}) · σ′=${f2(a1.deriv)}`] },
      { index: 2, cells: ['Hidden h₂', f2(trace.h2), `${actLabel}(${f2(trace.z2)}) · σ′=${f2(a2.deriv)}`] },
      { index: 3, cells: ['Guess ŷ', f2(trace.yHat), `Target y=${f2(trace.target)}`] },
    ],
    activeRowIndex: 0,
    activeRowSummary: `Tracing x = ${f2(trace.x)} → target y = ${f2(trace.target)} (${actLabel} activation, Step #${epoch})`,
    stages: [
      {
        step: 1,
        title: 'Forward hidden sums',
        formula: 'zᵢ = wᵢ·x + bᵢ',
        substituted: `z₁=${f2(params.w1)}(${f2(trace.x)})${sgn(params.b1)}=${f2(trace.z1)} · z₂=${f2(trace.z2)}`,
        outputLabel: `Send (z₁, z₂) to ${actLabel}`,
        plainWhy: 'Each hidden neuron computes its own weighted sum of input x.',
        accent: 'blue',
      },
      {
        step: 2,
        title: `Activate (${actLabel})`,
        formula: `hᵢ = ${actLabel}(zᵢ)`,
        substituted: `h₁=${f2(trace.h1)} (σ′=${f2(trace.dh1)}),  h₂=${f2(trace.h2)} (σ′=${f2(trace.dh2)})`,
        outputLabel: `Hidden (${f2(trace.h1)}, ${f2(trace.h2)})`,
        plainWhy: 'Without a bendy activation, stacking layers would collapse into one plain line!',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Predict output ŷ',
        formula: 'ŷ = v₁·h₁ + v₂·h₂ + bₒᵤₜ',
        substituted: `${f2(params.v1)}(${f2(trace.h1)}) + ${f2(params.v2)}(${f2(trace.h2)}) ${sgn(params.bOut)} = ${f2(trace.yHat)}`,
        outputLabel: `Guess ŷ = ${f2(trace.yHat)}`,
        plainWhy: 'The final neuron blends both hidden features into one predicted number.',
        accent: 'emerald',
      },
      {
        step: 4,
        title: 'Compute Loss L',
        formula: 'L = ½(ŷ − y)²',
        substituted: `½(${f2(trace.yHat)} − ${f2(trace.target)})² = ${f3(trace.loss)}`,
        outputLabel: `∂L/∂ŷ = ${f2(trace.dL_dy)}`,
        plainWhy: 'A single score tells the network how badly it missed target y.',
        accent: 'rose',
      },
      {
        step: 5,
        title: 'Backprop chain rule',
        formula: '∂L/∂wᵢ = (∂L/∂ŷ)·vᵢ·σ′(zᵢ)·x',
        substituted: `∂v₁=${f2(trace.dL_dv1)}, ∂w₁=${f2(trace.dL_dw1)}, ∂w₂=${f2(trace.dL_dw2)}`,
        outputLabel: `Blame reaches input`,
        plainWhy: 'Multiplies slopes backward layer by layer. Flat σ′=0 shuts blame flow off!',
        accent: 'indigo',
      },
      {
        step: 6,
        title: 'Update all 7 weights',
        formula: 'θ ← θ − η · ∂L/∂θ',
        substituted: `w₁: ${f2(params.w1)}→${f2(trace.nextParams.w1)} · v₁: ${f2(params.v1)}→${f2(trace.nextParams.v1)}`,
        outputLabel: `Ready for Step #${epoch + 1}`,
        plainWhy: 'Every single knob moves slightly downhill to lower L next pass.',
        accent: 'emerald',
      },
    ],
    aggregateNote: `Chain-rule blame passed through ${actLabel} gates: neuron 1 slope=${f2(trace.dh1)}, neuron 2 slope=${f2(trace.dh2)}.`,
    updateSummary: `Step ${epoch} → ${epoch + 1} (η=${f2(lr)}):  w₁ ${f2(params.w1)}→${f2(trace.nextParams.w1)} · w₂ ${f2(params.w2)}→${f2(trace.nextParams.w2)} · v₁ ${f2(params.v1)}→${f2(trace.nextParams.v1)} · v₂ ${f2(params.v2)}→${f2(trace.nextParams.v2)}`,
  };
}

export function buildTransformerJourney(
  trace: TransformerForwardTrace,
  headIdx: number,
  causalMask: boolean,
  tokenIndex: number,
  stepCount: number
): RecordJourney {
  const tokens = trace.tokens;
  const idx = clampIdx(tokenIndex, tokens.length);
  const tok = tokens[idx] ?? '';
  const tokId = trace.tokenInfos[idx]?.id ?? 0;
  const xRow = trace.inputX[idx] ?? [];
  const head = headIdx === 1 ? trace.head2 : trace.head1;
  const qRow = head.Q[idx] ?? [];
  const attnRow = head.weights[idx] ?? [];
  const normRow = trace.norm1.output[idx] ?? [];
  const ffnRow = trace.ffnOut[idx] ?? [];

  let topAttnIdx = 0;
  let topAttnVal = -1;
  attnRow.forEach((v, j) => {
    if (v > topAttnVal) {
      topAttnVal = v;
      topAttnIdx = j;
    }
  });

  let topWordIdx = 0;
  trace.probs.forEach((p, i) => {
    if (p > (trace.probs[topWordIdx] ?? 0)) topWordIdx = i;
  });
  const topWord = trace.candidateWords[topWordIdx] ?? '';
  const topProb = trace.probs[topWordIdx] ?? 0;
  const targetProb = trace.probs[trace.targetIndex] ?? 0;

  return {
    algorithmId: 'transformer',
    datasetTitle: 'Input Sentence → Next-Token Prediction',
    datasetTypeLabel: `Autoregressive LLM · ${tokens.length} tokens · Causal Mask ${causalMask ? 'ON' : 'OFF'}`,
    datasetIntro:
      'A Transformer reads a sentence as a table of word tokens and predicts what word comes NEXT. Pick any word row below to watch it travel from raw word → vector numbers → Q/K/V attention → LayerNorm → FFN → next-word probabilities & loss!',
    featureGlossary: [
      { name: 'Token ID', meaning: 'Integer lookup index in the vocabulary dictionary' },
      { name: 'Embed + Pos (x)', meaning: 'Meaning vector + sinusoidal position fingerprint' },
      { name: 'Next-word target', meaning: `Correct continuation word is "${trace.targetWord}"` },
    ],
    selectableRows: true,
    columns: [
      { key: 'pos', label: 'Pos', role: 'id' },
      { key: 'tok', label: 'Token', role: 'feature' },
      { key: 'id', label: 'ID', role: 'info' },
      { key: 'attn', label: 'Focus', role: 'target' },
    ],
    rows: tokens.map((t, i) => {
      const aRow = head.weights[i] ?? [];
      let bestJ = 0;
      aRow.forEach((w, j) => {
        if (w > (aRow[bestJ] ?? -1)) bestJ = j;
      });
      return {
        index: i,
        cells: [`#${i + 1}`, `"${t}"`, String(trace.tokenInfos[i]?.id ?? 0), `"${tokens[bestJ] ?? t}"`],
        tag: i === tokens.length - 1 ? 'Next' : undefined,
        tagTone: 'emerald',
      };
    }),
    activeRowIndex: idx,
    activeRowSummary: `Tracing token #${idx + 1}: "${tok}" (ID ${tokId}) through Head ${head.headIndex}`,
    stages: [
      {
        step: 1,
        title: 'Tokenize & embed',
        formula: 'x = Embed[id] + PE(pos)',
        substituted: `"${tok}" → ID ${tokId} → [${xRow.slice(0, 2).map(f2).join(', ')}, …]`,
        outputLabel: '4-number vector x',
        plainWhy: 'Words must become numbers, and PE stamps WHERE the word sits in the sentence.',
        accent: 'blue',
      },
      {
        step: 2,
        title: 'Make Q, K, V vectors',
        formula: 'Q = x·Wq,  K = x·Wk,  V = x·Wv',
        substituted: `Head ${head.headIndex}: Q = [${qRow.map(f2).join(', ')}]`,
        outputLabel: 'Query asks what to look for',
        plainWhy: 'Query = "what I seek", Key = "my label tag", Value = "my information payload".',
        accent: 'amber',
      },
      {
        step: 3,
        title: 'Self-Attention weights',
        formula: 'softmax(Q·Kᵀ/√d + Mask)',
        substituted: `"${tok}" focuses ${Math.round(topAttnVal * 100)}% on "${tokens[topAttnIdx] ?? tok}"`,
        outputLabel: causalMask ? 'Future masked (−∞)' : 'Bidirectional',
        plainWhy: causalMask
          ? 'Causal mask stops words from peeking ahead at future tokens during prediction.'
          : 'Unmasked: token can read BOTH past and future context words.',
        accent: 'indigo',
      },
      {
        step: 4,
        title: 'Add & LayerNorm',
        formula: 'LN(x + MultiHead(Q,K,V)·Wo)',
        substituted: `norm1 = [${normRow.slice(0, 2).map(f2).join(', ')}, …]`,
        outputLabel: 'Mean≈0, Var≈1',
        plainWhy: 'Residual shortcut saves original meaning; LayerNorm stabilizes scale.',
        accent: 'blue',
      },
      {
        step: 5,
        title: 'FFN thinking MLP',
        formula: 'GELU(LN·W₁)·W₂',
        substituted: `ffn = [${ffnRow.slice(0, 2).map(f2).join(', ')}, …]`,
        outputLabel: 'Enriched meaning vector',
        plainWhy: 'After gathering context via attention, each token thinks privately in a small MLP.',
        accent: 'amber',
      },
      {
        step: 6,
        title: 'Next-word logits & loss',
        formula: 'L = −ln(P[target])',
        substituted: `P("${trace.targetWord}")=${(targetProb * 100).toFixed(1)}% → L = ${f3(trace.crossEntropyLoss)}`,
        outputLabel: `Top guess: "${topWord}" (${Math.round(topProb * 100)}%)`,
        plainWhy: 'Only the last token’s output vector predicts the next word and computes training loss.',
        accent: 'emerald',
      },
    ],
    aggregateNote: `Training target after "${tokens.join(' ')}" is "${trace.targetWord}". Current cross-entropy loss = ${f3(trace.crossEntropyLoss)}.`,
    updateSummary: `Output-head updates completed: ${stepCount}. Use Step 8 inside the lab below to take another gradient step and watch "${trace.targetWord}" probability rise.`,
  };
}
