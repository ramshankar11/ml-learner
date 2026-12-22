import type {
  BoostingFrame,
  KMeansFrame,
  KNNResult,
  LabeledPoint2D,
  LinearGDFrame,
  LogisticGDFrame,
  NaiveBayesStats,
  PCAResult,
  Point1D,
  SVMAnalysis,
  TinyNNParams,
  TinyNNTrace,
  TreeSplitEval,
} from '../../math/algorithmsMath';
import type { ActivationKind } from '../../math/algorithmsMath';

export type LiveAlgorithmSnapshot =
  | {
      id: 'linear-reg';
      points: Point1D[];
      frame: LinearGDFrame;
      nextFrame: LinearGDFrame | null;
      lr: number;
      maxSteps: number;
    }
  | {
      id: 'logistic-reg';
      points: LabeledPoint2D[];
      frame: LogisticGDFrame;
      nextFrame: LogisticGDFrame | null;
      focusPoint: LabeledPoint2D;
      focusProb: number;
      lr: number;
      maxSteps: number;
    }
  | {
      id: 'knn';
      query: { x: number; y: number };
      k: number;
      result: KNNResult;
    }
  | {
      id: 'decision-tree';
      evalResult: TreeSplitEval;
      bestSplit: TreeSplitEval;
      leftCounts: { a: number; b: number };
      rightCounts: { a: number; b: number };
      totalCounts: { a: number; b: number };
    }
  | {
      id: 'boosting';
      points: Point1D[];
      frame: BoostingFrame;
      lr: number;
      maxRounds: number;
    }
  | {
      id: 'svm';
      points: LabeledPoint2D[];
      w1: number;
      w2: number;
      b: number;
      analysis: SVMAnalysis;
    }
  | {
      id: 'naive-bayes';
      query: { x: number; y: number };
      stats: NaiveBayesStats;
    }
  | {
      id: 'kmeans';
      points: Point1D[];
      frame: KMeansFrame;
      prevFrame: KMeansFrame | null;
      maxSteps: number;
    }
  | {
      id: 'pca';
      angleDeg: number;
      result: PCAResult;
    }
  | {
      id: 'neural-net';
      params: TinyNNParams;
      trace: TinyNNTrace;
      lr: number;
      epoch: number;
      mode: 'forward' | 'backward';
      lossHistory: number[];
      activation?: ActivationKind;
    };

export interface LiveStepReadout {
  label: string;
  formula: string;
  note: string;
}

const f = (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : '0.00');
const sgn = (n: number, d = 2) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(d)}`;

/**
 * Returns the exact live executed math lines for a given algorithm & step index (0..3).
 * Used directly inside the right-hand "How It Works Step by Step" walkthrough card.
 */
export function getLiveStepReadout(snap: LiveAlgorithmSnapshot, stepIdx: number): LiveStepReadout {
  const s = Math.max(0, Math.min(3, stepIdx));

  switch (snap.id) {
    case 'linear-reg': {
      const p0 = snap.points[0] ?? { x: 1, y: 2 };
      const yHat0 = snap.frame.m * p0.x + snap.frame.b;
      const err0 = yHat0 - p0.y;
      const nextM = snap.frame.m - snap.lr * snap.frame.gradM;
      const nextB = snap.frame.b - snap.lr * snap.frame.gradB;
      return [
        {
          label: `Current line (step ${snap.frame.step}/${snap.maxSteps})`,
          formula: `ŷ = ${f(snap.frame.m)}x ${sgn(snap.frame.b)}`,
          note: `Plugging dot #1 (x=${f(p0.x, 1)}) gives ŷ = ${f(yHat0)} vs real y = ${f(p0.y, 1)}.`,
        },
        {
          label: 'Squared residual error',
          formula: `MSE = (1/${snap.points.length})∑(ŷᵢ−yᵢ)² = ${f(snap.frame.mse)}`,
          note: `Dot #1 gap: ${f(yHat0)} − ${f(p0.y, 1)} = ${f(err0)} → squared = ${f(err0 * err0)}.`,
        },
        {
          label: 'Gradient step computed live',
          formula: `∂MSE/∂m = ${f(snap.frame.gradM)}, ∂MSE/∂b = ${f(snap.frame.gradB)}`,
          note: `m_new = ${f(snap.frame.m)} − ${f(snap.lr, 3)}×(${f(snap.frame.gradM)}) = ${f(nextM)}`,
        },
        {
          label: 'Updated knobs',
          formula: `b_new = ${f(snap.frame.b)} − ${f(snap.lr, 3)}×(${f(snap.frame.gradB)}) = ${f(nextB)}`,
          note: snap.nextFrame
            ? `Next step MSE drops/moves from ${f(snap.frame.mse)} → ${f(snap.nextFrame.mse)}.`
            : `Settled at step ${snap.frame.step} with MSE ${f(snap.frame.mse)}.`,
        },
      ][s];
    }

    case 'logistic-reg': {
      const cx = (snap.focusPoint.x - 5) / 2.5;
      const cy = (snap.focusPoint.y - 5) / 2.5;
      const z = snap.frame.w1 * cx + snap.frame.w2 * cy + snap.frame.b;
      return [
        {
          label: 'Weighted score z (centered)',
          formula: `z = ${f(snap.frame.w1)}(${f(cx)}) ${sgn(snap.frame.w2)}(${f(cy)}) ${sgn(snap.frame.b)} = ${f(z)}`,
          note: `Scored on highlighted dot (${f(snap.focusPoint.x, 1)}, ${f(snap.focusPoint.y, 1)}), true Group ${snap.focusPoint.label === 1 ? 'B' : 'A'}.`,
        },
        {
          label: 'Sigmoid probability squash',
          formula: `p = 1 / (1 + e^(${f(-z)})) = ${(snap.focusProb * 100).toFixed(1)}%`,
          note: `Predicts Group ${snap.focusProb >= 0.5 ? 'B (■)' : 'A (●)'} since p ${snap.focusProb >= 0.5 ? '≥' : '<'} 50%.`,
        },
        {
          label: `Binary cross-entropy (step ${snap.frame.step}/${snap.maxSteps})`,
          formula: `LogLoss = ${f(snap.frame.logLoss, 3)} · Acc = ${Math.round(snap.frame.accuracy * 100)}%`,
          note: `Confident wrong guesses incur huge −log(p) penalties.`,
        },
        {
          label: 'Next gradient update',
          formula: snap.nextFrame
            ? `w₁: ${f(snap.frame.w1)}→${f(snap.nextFrame.w1)}, w₂: ${f(snap.frame.w2)}→${f(snap.nextFrame.w2)}`
            : `w₁ = ${f(snap.frame.w1)}, w₂ = ${f(snap.frame.w2)}, b = ${f(snap.frame.b)}`,
          note: snap.nextFrame
            ? `LogLoss moves ${f(snap.frame.logLoss, 3)} → ${f(snap.nextFrame.logLoss, 3)}.`
            : 'Reached final training frame — add a point or reset to step 0.',
        },
      ][s];
    }

    case 'knn': {
      const n0 = snap.result.neighbors[0];
      const nLast = snap.result.neighbors[snap.result.neighbors.length - 1];
      return [
        {
          label: 'Store all points (0 training)',
          formula: `query★ = (${f(snap.query.x, 1)}, ${f(snap.query.y, 1)}) · k = ${snap.k}`,
          note: 'No weights are trained — every decision compares directly to the saved dots.',
        },
        {
          label: 'Closest Euclidean distance',
          formula: n0
            ? `d₁ = √((${f(n0.point.x, 1)}−${f(snap.query.x, 1)})²+(${f(n0.point.y, 1)}−${f(snap.query.y, 1)})²) = ${f(n0.distance)}`
            : '—',
          note: `Farthest of the k=${snap.k} ring touches d = ${f(nLast?.distance ?? 0)}.`,
        },
        {
          label: 'Pick k nearest neighbors',
          formula: `Ring radius r = ${f(snap.result.radius)} (${snap.k} dots inside)`,
          note: 'The dashed ellipse touches the exact k-th nearest dot in data units.',
        },
        {
          label: 'Majority vote decides',
          formula: `${snap.result.votes0}A vs ${snap.result.votes1}B → Group ${snap.result.prediction === 1 ? 'B' : 'A'} (${Math.round(snap.result.confidence * 100)}%)`,
          note: 'Try sweeping k from 1 → 7 to watch borderline votes flip.',
        },
      ][s];
    }

    case 'decision-tree': {
      const e = snap.evalResult;
      const tot = Math.max(1, snap.totalCounts.a + snap.totalCounts.b);
      const pA = snap.totalCounts.a / tot;
      const pB = snap.totalCounts.b / tot;
      return [
        {
          label: 'Parent impurity (before cut)',
          formula: `Gini = 1 − (${f(pA)})² − (${f(pB)})² = ${f(e.parentGini, 3)}`,
          note: `Parent mixes ${snap.totalCounts.a} Group A + ${snap.totalCounts.b} Group B.`,
        },
        {
          label: `Test cut ${e.axis} ≤ ${f(e.threshold)}`,
          formula: `L: ${snap.leftCounts.a}A/${snap.leftCounts.b}B (G=${f(e.leftGini, 3)}) · R: ${snap.rightCounts.a}A/${snap.rightCounts.b}B (G=${f(e.rightGini, 3)})`,
          note: 'Lower Gini means purer groups (0.000 = 100% pure).',
        },
        {
          label: 'Weighted Gini & gain',
          formula: `(${e.leftCount}/${tot})·${f(e.leftGini, 3)} + (${e.rightCount}/${tot})·${f(e.rightGini, 3)} = ${f(e.weightedGini, 3)}`,
          note: `Impurity drop (gain) = ${f(e.parentGini, 3)} − ${f(e.weightedGini, 3)} = +${f(e.gain, 3)}.`,
        },
        {
          label: 'Greedy best split found',
          formula: `Best: ${snap.bestSplit.axis} ≤ ${f(snap.bestSplit.threshold)} → Gini ${f(snap.bestSplit.weightedGini, 3)}`,
          note: `Hit "Snap to Best Split" to compare your cut vs the greedy winner.`,
        },
      ][s];
    }

    case 'boosting': {
      const fr = snap.frame;
      const st = fr.stump;
      const y0 = snap.points[0]?.y ?? 0;
      const p0 = fr.predictions[0] ?? 0;
      return [
        {
          label: `Baseline average (round ${fr.round}/${snap.maxRounds})`,
          formula: `MSE: ${f(fr.prevMse)} → ${f(fr.mse)}`,
          note: `Point #1: real y=${f(y0, 1)}, current ŷ=${f(p0)}, residual=${f(y0 - p0)}.`,
        },
        {
          label: 'Residuals left to fix',
          formula: `rᵢ = yᵢ − ŷᵢ (coral dashed bars on plot)`,
          note: st
            ? `Round ${fr.round} fitted residuals from round ${fr.round - 1}.`
            : 'Advance to Round 1 to train the first tiny residual stump.',
        },
        {
          label: 'Newest residual stump added',
          formula: st
            ? `if x ≤ ${f(st.threshold)} → ${sgn(st.leftVal)} else ${sgn(st.rightVal)}`
            : 'No stump yet (flat mean baseline)',
          note: `Scaled by learning rate η = ${f(snap.lr)} before adding to total prediction.`,
        },
        {
          label: 'Updated ensemble score',
          formula: st
            ? `ŷ_new = ŷ_old + ${f(snap.lr)} × stump(x)`
            : `ŷ₀ = mean(y) = ${f(p0)}`,
          note: `After ${fr.round} rounds, MSE dropped to ${f(fr.mse)}.`,
        },
      ][s];
    }

    case 'svm': {
      const a = snap.analysis;
      const cm = a.closestMargins[0];
      return [
        {
          label: 'Hyperplane equation',
          formula: `${f(snap.w1)}(x₁−5) ${sgn(snap.w2)}(x₂−5) ${sgn(snap.b)} = 0`,
          note: 'Points scoring > 0 are Group B (■); < 0 are Group A (●).',
        },
        {
          label: 'Weight length ||w||',
          formula: `||w|| = √(${f(snap.w1)}² + ${f(snap.w2)}²) = ${f(a.wNorm)}`,
          note: 'Smaller weights stretch the dashed street wider apart!',
        },
        {
          label: 'Street margin width',
          formula: `Margin = 2 / ||w|| = 2 / ${f(a.wNorm)} = ${f(a.marginWidth)}`,
          note: `${a.supportIndices.length} support vectors sit near/on the ±1 edge rings.`,
        },
        {
          label: 'Closest point hinge penalty',
          formula: cm
            ? `max(0, 1 − (${cm.ySigned})(${f(cm.raw)})) = ${f(cm.loss)} · Avg ${f(a.hingeLoss)}`
            : `Avg hinge loss = ${f(a.hingeLoss)}`,
          note: `${a.misclassifiedIndices.length} misclassified point(s) right now.`,
        },
      ][s];
    }

    case 'naive-bayes': {
      const st = snap.stats;
      return [
        {
          label: 'Starting priors P(Group)',
          formula: `P(A) = ${f(st.prior0)} · P(B) = ${f(st.prior1)}`,
          note: 'Base odds purely from how many dots belong to each group.',
        },
        {
          label: `Bell fit for x₁ = ${f(snap.query.x, 1)}`,
          formula: `L_A(x₁) = ${f(st.lx0, 3)} · L_B(x₁) = ${f(st.lx1, 3)}`,
          note: `Group A μ₁=${f(st.mu0.x, 1)}, Group B μ₁=${f(st.mu1.x, 1)}.`,
        },
        {
          label: `Bell fit for x₂ = ${f(snap.query.y, 1)} (independent)`,
          formula: `L_A(x₂) = ${f(st.ly0, 3)} · L_B(x₂) = ${f(st.ly1, 3)}`,
          note: '"Naive" multiplies x₁ and x₂ likelihoods as separate clues.',
        },
        {
          label: 'Multiply & normalize to 100%',
          formula: `rawA=${st.raw0.toExponential(1)}, rawB=${st.raw1.toExponential(1)} → ${(st.post0 * 100).toFixed(1)}% vs ${(st.post1 * 100).toFixed(1)}%`,
          note: `Winner: Group ${st.prediction === 1 ? 'B (■)' : 'A (●)'}.`,
        },
      ][s];
    }

    case 'kmeans': {
      const fr = snap.frame;
      const c0Members = snap.points.filter((_, i) => fr.assignments[i] === 0);
      const meanX =
        c0Members.length > 0
          ? c0Members.reduce((a, p) => a + p.x, 0) / c0Members.length
          : fr.centroids[0].x;
      const meanY =
        c0Members.length > 0
          ? c0Members.reduce((a, p) => a + p.y, 0) / c0Members.length
          : fr.centroids[0].y;
      const prevInertia = snap.prevFrame?.inertia ?? fr.inertia;
      return [
        {
          label: `Phase: ${fr.phase.toUpperCase()} (step ${fr.step}/${snap.maxSteps})`,
          formula: `A(${f(fr.centroids[0].x, 1)},${f(fr.centroids[0].y, 1)}) · B(${f(fr.centroids[1].x, 1)},${f(fr.centroids[1].y, 1)}) · C(${f(fr.centroids[2].x, 1)},${f(fr.centroids[2].y, 1)})`,
          note: 'Try Shuffle Seeds to see how starting positions change convergence.',
        },
        {
          label: 'Assign nearest diamond',
          formula: `Group A: ${c0Members.length} dots · Inertia = ${f(fr.inertia, 1)}`,
          note: 'Every dot joins whichever diamond minimizes squared Euclidean distance.',
        },
        {
          label: 'Move each diamond to its mean',
          formula: `μ_A = (∑x/${c0Members.length || 1}, ∑y/${c0Members.length || 1}) = (${f(meanX, 2)}, ${f(meanY, 2)})`,
          note: `Motion arrows show old diamond → new mean position.`,
        },
        {
          label: 'Check inertia drop',
          formula: `Inertia: ${f(prevInertia, 1)} → ${f(fr.inertia, 1)} (Δ ${f(fr.inertia - prevInertia, 1)})`,
          note: 'When Δ hits 0.0 and dots stop switching teams, K-Means has converged.',
        },
      ][s];
    }

    case 'pca': {
      const r = snap.result;
      return [
        {
          label: 'Center cloud on mean',
          formula: `μ = (${f(r.mean.x)}, ${f(r.mean.y)}) · Total var = ${f(r.totalVariance)}`,
          note: `Covariance: sₓₓ=${f(r.covXX)}, sₓᵧ=${f(r.covXY)}, sᵧᵧ=${f(r.covYY)}.`,
        },
        {
          label: `Test axis angle θ = ${snap.angleDeg}°`,
          formula: `Kept = ${f(r.keptVariance)} · Lost = ${f(r.lostVariance)}`,
          note: `Check identity: ${f(r.keptVariance)} + ${f(r.lostVariance)} = ${f(r.keptVariance + r.lostVariance)} (Total).`,
        },
        {
          label: 'Score variance kept (%)',
          formula: `Kept / Total = ${Math.round(r.keptRatio * 100)}% (best ${Math.round(r.optimalAngleDeg)}°)`,
          note: 'Coral perpendicular dashes shrink to minimum exactly at optimal θ.',
        },
        {
          label: '1D compression achieved',
          formula: `2 coords (x, y) → 1 coordinate along ${Math.round(snap.angleDeg)}°`,
          note: `Keeping ${Math.round(r.keptRatio * 100)}% of the cloud's information in half the numbers.`,
        },
      ][s];
    }

    case 'neural-net': {
      const t = snap.trace;
      const p = snap.params;
      const act = snap.activation ?? 'relu';
      const actLabel = act === 'relu' ? 'ReLU' : act === 'tanh' ? 'Tanh' : 'Sigmoid';
      return [
        {
          label: `Forward hidden ${actLabel} layer`,
          formula: `z₁=${f(p.w1)}(${f(t.x, 1)})${sgn(p.b1)}=${f(t.z1)} → h₁=${f(t.h1)} · z₂=${f(t.z2)} → h₂=${f(t.h2)}`,
          note:
            act === 'relu'
              ? `ReLU kills negatives: slope₁=${f(t.dh1)}, slope₂=${f(t.dh2)}.`
              : `${actLabel} squashes smoothly: slope₁=${f(t.dh1)}, slope₂=${f(t.dh2)}.`,
        },
        {
          label: 'Forward output & error loss',
          formula: `ŷ = ${f(p.v1)}(${f(t.h1)}) + ${f(p.v2)}(${f(t.h2)}) ${sgn(p.bOut)} = ${f(t.yHat)} · L = ${f(t.loss)}`,
          note: `L = ½(ŷ − y)² = ½(${f(t.yHat)} − ${f(t.target, 1)})².`,
        },
        {
          label: 'Backward chain-rule gradients',
          formula: `∂L/∂ŷ=${f(t.dL_dy)} → ∂L/∂v₁=${f(t.dL_dv1)}, ∂L/∂w₁=${f(t.dL_dw1)}`,
          note:
            t.dh2 === 0
              ? `Neuron 2 is flat (${actLabel}′=0), so its gradient is exactly 0.00!`
              : `Both neurons pass blame back via local slopes (${f(t.dh1)}, ${f(t.dh2)}).`,
        },
        {
          label: `Next weight update (step ${snap.epoch})`,
          formula: `w₁: ${f(p.w1)}→${f(t.nextParams.w1)} · v₁: ${f(p.v1)}→${f(t.nextParams.v1)}`,
          note: `Update rule: weight ← weight − ${f(snap.lr)} × gradient.`,
        },
      ][s];
    }
  }
}

/**
 * Rich, compact "Executed Math Right Now" readout directly under the stage controls.
 * Displays live numbers, mini data tables, and exact parameter updates updating in real time.
 */
export function AlgorithmLiveTrace({ snapshot }: { snapshot: LiveAlgorithmSnapshot }) {
  return (
    <div
      data-testid="algo-live-math"
      className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3.5 space-y-2.5 text-xs"
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium text-[#E6EBF5]">
          Live Math Executed Right Now
        </span>
        <span className="font-mono text-[11px] text-[#6EE7B7]">
          Updates as you interact
        </span>
      </div>

      {snapshot.id === 'linear-reg' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[11.5px]">
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
            <div className="text-[#94A3B8] font-sans text-[11px]">Line & squared error ({snapshot.points.length} dots)</div>
            <div className="text-[#FCD34D]">ŷ = {f(snapshot.frame.m)}x {sgn(snapshot.frame.b)}</div>
            <div className="text-[#FDA4AF]">MSE = {f(snapshot.frame.mse, 3)} {snapshot.nextFrame ? `→ next ${f(snapshot.nextFrame.mse, 3)}` : '(final)'}</div>
          </div>
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
            <div className="text-[#94A3B8] font-sans text-[11px]">Slope update (m ← m − η·∂MSE/∂m)</div>
            <div className="text-[#93C5FD]">∂m = {f(snapshot.frame.gradM)} · ∂b = {f(snapshot.frame.gradB)}</div>
            <div className="text-[#6EE7B7]">
              m: {f(snapshot.frame.m)} − {f(snapshot.lr, 3)}×({f(snapshot.frame.gradM)}) = {f(snapshot.frame.m - snapshot.lr * snapshot.frame.gradM)}
            </div>
          </div>
        </div>
      )}

      {snapshot.id === 'logistic-reg' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[11.5px]">
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
            <div className="text-[#94A3B8] font-sans text-[11px]">
              Focused dot ({f(snapshot.focusPoint.x, 1)}, {f(snapshot.focusPoint.y, 1)}) · true {snapshot.focusPoint.label === 1 ? 'B■' : 'A●'}
            </div>
            <div className="text-[#93C5FD]">
              z = {f(snapshot.frame.w1 * ((snapshot.focusPoint.x - 5) / 2.5) + snapshot.frame.w2 * ((snapshot.focusPoint.y - 5) / 2.5) + snapshot.frame.b)}
            </div>
            <div className="text-[#6EE7B7]">
              σ(z) = 1/(1+e⁻ᶻ) = {(snapshot.focusProb * 100).toFixed(1)}% Group B
            </div>
          </div>
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
            <div className="text-[#94A3B8] font-sans text-[11px]">Weights & LogLoss</div>
            <div className="text-[#FCD34D]">w₁={f(snapshot.frame.w1)} · w₂={f(snapshot.frame.w2)} · b={f(snapshot.frame.b)}</div>
            <div className="text-[#FDA4AF]">
              Loss = {f(snapshot.frame.logLoss, 3)} {snapshot.nextFrame ? `→ next ${f(snapshot.nextFrame.logLoss, 3)}` : ''}
            </div>
          </div>
        </div>
      )}

      {snapshot.id === 'knn' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="text-[#94A3B8] border-b border-[#1E293B]">
              <tr>
                <th className="py-1 pr-2 font-sans font-medium">Rank</th>
                <th className="py-1 pr-2 font-sans font-medium">Neighbor (x, y)</th>
                <th className="py-1 pr-2 font-sans font-medium">Distance √(Δx²+Δy²)</th>
                <th className="py-1 font-sans font-medium">Vote</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162033]">
              {snapshot.result.neighbors.slice(0, 5).map((nb, idx) => (
                <tr key={nb.index}>
                  <td className="py-1 pr-2 text-[#94A3B8]">#{idx + 1}</td>
                  <td className="py-1 pr-2 text-[#E6EBF5]">({f(nb.point.x, 1)}, {f(nb.point.y, 1)})</td>
                  <td className="py-1 pr-2 text-[#6EE7B7]">
                    √({f(nb.point.x - snapshot.query.x, 1)}²+{f(nb.point.y - snapshot.query.y, 1)}²) = {f(nb.distance)}
                  </td>
                  <td className={nb.point.label === 1 ? 'py-1 text-[#FCD34D]' : 'py-1 text-[#93C5FD]'}>
                    {nb.point.label === 1 ? 'B ■' : 'A ●'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {snapshot.result.neighbors.length > 5 && (
            <div className="text-[11px] text-[#94A3B8] pt-1">
              Showing closest 5 of {snapshot.k} voting neighbors · Final tally: {snapshot.result.votes0}A vs {snapshot.result.votes1}B.
            </div>
          )}
        </div>
      )}

      {snapshot.id === 'decision-tree' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px]">
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2">
            <div className="text-[#94A3B8] font-sans">Left ({snapshot.evalResult.axis} ≤ {f(snapshot.evalResult.threshold)})</div>
            <div className="text-[#E6EBF5]">{snapshot.leftCounts.a}A / {snapshot.leftCounts.b}B</div>
            <div className="text-[#93C5FD]">Gini = {f(snapshot.evalResult.leftGini, 3)}</div>
          </div>
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2">
            <div className="text-[#94A3B8] font-sans">Right ({snapshot.evalResult.axis} &gt; {f(snapshot.evalResult.threshold)})</div>
            <div className="text-[#E6EBF5]">{snapshot.rightCounts.a}A / {snapshot.rightCounts.b}B</div>
            <div className="text-[#FCD34D]">Gini = {f(snapshot.evalResult.rightGini, 3)}</div>
          </div>
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2">
            <div className="text-[#94A3B8] font-sans">Weighted vs Best</div>
            <div className="text-[#6EE7B7]">Now: {f(snapshot.evalResult.weightedGini, 3)}</div>
            <div className="text-[#CBD5E1]">Best: {f(snapshot.bestSplit.weightedGini, 3)} ({snapshot.bestSplit.axis}={f(snapshot.bestSplit.threshold)})</div>
          </div>
        </div>
      )}

      {snapshot.id === 'boosting' && (
        <div className="space-y-2">
          <div className="flex flex-wrap justify-between gap-2 font-mono text-[11px] bg-[#111724] border border-[#1E293B] rounded-lg px-2.5 py-1.5">
            <span className="text-[#FCD34D]">
              {snapshot.frame.stump
                ? `Round ${snapshot.frame.round} stump: x≤${f(snapshot.frame.stump.threshold)} → ${sgn(snapshot.frame.stump.leftVal)} | else ${sgn(snapshot.frame.stump.rightVal)}`
                : `Round 0: flat average ŷ = ${f(snapshot.frame.predictions[0] ?? 0)}`}
            </span>
            <span className="text-[#6EE7B7]">MSE {f(snapshot.frame.prevMse)} → {f(snapshot.frame.mse)}</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-[11px]">
              <thead className="text-[#94A3B8] border-b border-[#1E293B]">
                <tr>
                  <th className="py-1 pr-2 font-sans font-medium">Point</th>
                  <th className="py-1 pr-2 font-sans font-medium">Real y</th>
                  <th className="py-1 pr-2 font-sans font-medium">Prev ŷ</th>
                  <th className="py-1 pr-2 font-sans font-medium">Residual</th>
                  <th className="py-1 pr-2 font-sans font-medium">η·Stump</th>
                  <th className="py-1 font-sans font-medium">New ŷ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#162033]">
                {[0, 3, 6, 9].map((idx) => {
                  const pt = snapshot.points[idx];
                  if (!pt) return null;
                  const prevY = snapshot.frame.prevPredictions[idx];
                  const newY = snapshot.frame.predictions[idx];
                  const delta = newY - prevY;
                  const prevR = snapshot.frame.prevResiduals[idx];
                  return (
                    <tr key={idx}>
                      <td className="py-1 pr-2 text-[#94A3B8]">x={f(pt.x, 1)}</td>
                      <td className="py-1 pr-2 text-[#93C5FD]">{f(pt.y, 1)}</td>
                      <td className="py-1 pr-2 text-[#CBD5E1]">{f(prevY)}</td>
                      <td className="py-1 pr-2 text-[#FDA4AF]">{sgn(prevR)}</td>
                      <td className="py-1 pr-2 text-[#FCD34D]">{sgn(delta)}</td>
                      <td className="py-1 text-[#6EE7B7] font-semibold">{f(newY)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {snapshot.id === 'svm' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[11px]">
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
            <div className="text-[#94A3B8] font-sans">Street geometry</div>
            <div className="text-[#FCD34D]">||w|| = √({f(snapshot.w1)}²+{f(snapshot.w2)}²) = {f(snapshot.analysis.wNorm)}</div>
            <div className="text-[#6EE7B7]">Width = 2/||w|| = {f(snapshot.analysis.marginWidth)} ({snapshot.analysis.supportIndices.length} SVs)</div>
          </div>
          <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
            <div className="text-[#94A3B8] font-sans">Worst-margin points (hinge loss)</div>
            {snapshot.analysis.closestMargins.slice(0, 2).map((cm) => (
              <div key={cm.index} className={cm.loss > 0 ? 'text-[#FDA4AF]' : 'text-[#6EE7B7]'}>
                pt#{cm.index + 1}: max(0, 1−({f(cm.funcMargin)})) = {f(cm.loss)}
              </div>
            ))}
          </div>
        </div>
      )}

      {snapshot.id === 'naive-bayes' && (
        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-[11px]">
            <thead className="text-[#94A3B8] border-b border-[#1E293B]">
              <tr>
                <th className="py-1 pr-2 font-sans font-medium">Group</th>
                <th className="py-1 pr-2 font-sans font-medium">Prior</th>
                <th className="py-1 pr-2 font-sans font-medium">× L(x₁={f(snapshot.query.x, 1)})</th>
                <th className="py-1 pr-2 font-sans font-medium">× L(x₂={f(snapshot.query.y, 1)})</th>
                <th className="py-1 font-sans font-medium">Posterior</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162033]">
              <tr>
                <td className="py-1 pr-2 text-[#93C5FD]">A ●</td>
                <td className="py-1 pr-2 text-[#E6EBF5]">{f(snapshot.stats.prior0)}</td>
                <td className="py-1 pr-2 text-[#E6EBF5]">{f(snapshot.stats.lx0, 3)}</td>
                <td className="py-1 pr-2 text-[#E6EBF5]">{f(snapshot.stats.ly0, 3)}</td>
                <td className="py-1 text-[#93C5FD] font-semibold">{(snapshot.stats.post0 * 100).toFixed(1)}%</td>
              </tr>
              <tr>
                <td className="py-1 pr-2 text-[#FCD34D]">B ■</td>
                <td className="py-1 pr-2 text-[#E6EBF5]">{f(snapshot.stats.prior1)}</td>
                <td className="py-1 pr-2 text-[#E6EBF5]">{f(snapshot.stats.lx1, 3)}</td>
                <td className="py-1 pr-2 text-[#E6EBF5]">{f(snapshot.stats.ly1, 3)}</td>
                <td className="py-1 text-[#FCD34D] font-semibold">{(snapshot.stats.post1 * 100).toFixed(1)}%</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {snapshot.id === 'kmeans' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-[11px]">
          {snapshot.frame.centroids.map((c, k) => {
            const count = snapshot.frame.assignments.filter((a) => a === k).length;
            const prev = snapshot.prevFrame?.centroids[k];
            const color = k === 0 ? 'text-[#93C5FD]' : k === 1 ? 'text-[#FCD34D]' : 'text-[#6EE7B7]';
            const label = k === 0 ? 'Group A' : k === 1 ? 'Group B' : 'Group C';
            return (
              <div key={k} className="rounded-lg bg-[#111724] border border-[#1E293B] p-2">
                <div className={`${color} font-sans font-medium`}>{label} ({count} dots)</div>
                <div className="text-[#E6EBF5]">
                  ({f(c.x, 2)}, {f(c.y, 2)})
                </div>
                <div className="text-[#94A3B8] text-[10.5px]">
                  {prev && (Math.abs(prev.x - c.x) > 0.01 || Math.abs(prev.y - c.y) > 0.01)
                    ? `from (${f(prev.x, 1)}, ${f(prev.y, 1)})`
                    : 'stayed still'}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {snapshot.id === 'pca' && (
        <div className="space-y-2 font-mono text-[11px]">
          <div className="flex flex-wrap justify-between gap-2 text-[#CBD5E1]">
            <span>Kept <strong className="text-[#6EE7B7]">{f(snapshot.result.keptVariance)}</strong> + Lost <strong className="text-[#FDA4AF]">{f(snapshot.result.lostVariance)}</strong> = Total <strong className="text-white">{f(snapshot.result.totalVariance)}</strong></span>
            <span className="text-[#94A3B8]">cov=[[ {f(snapshot.result.covXX)}, {f(snapshot.result.covXY)} ], [ {f(snapshot.result.covXY)}, {f(snapshot.result.covYY)} ]]</span>
          </div>
          <div className="h-3 rounded-md bg-[#162033] overflow-hidden flex border border-[#243249]">
            <div
              className="bg-[#34D399] transition-all duration-150"
              style={{ width: `${Math.round(snapshot.result.keptRatio * 100)}%` }}
            />
            <div className="bg-[#FB7185]/70 flex-1" />
          </div>
          <div className="flex justify-between text-[10.5px] font-sans">
            <span className="text-[#6EE7B7]">Kept along {snapshot.angleDeg}° ({Math.round(snapshot.result.keptRatio * 100)}%)</span>
            <span className="text-[#FDA4AF]">Dropped perpendicular error ({100 - Math.round(snapshot.result.keptRatio * 100)}%)</span>
          </div>
        </div>
      )}

      {snapshot.id === 'neural-net' && (() => {
        const act = snapshot.activation ?? 'relu';
        const actLabel = act === 'relu' ? 'ReLU' : act === 'tanh' ? 'Tanh' : 'Sigmoid';
        return (
        <div className="space-y-2 font-mono text-[11px]">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2 space-y-0.5">
              <div className="text-[#6EE7B7] font-sans font-medium">→ Forward Pass</div>
              <div className="text-[#CBD5E1]">h₁ = {actLabel}({f(snapshot.trace.z1)}) = {f(snapshot.trace.h1)}</div>
              <div className="text-[#CBD5E1]">h₂ = {actLabel}({f(snapshot.trace.z2)}) = {f(snapshot.trace.h2)}</div>
              <div className="text-white">ŷ = {f(snapshot.trace.yHat)} · L = {f(snapshot.trace.loss, 3)}</div>
            </div>
            <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2 space-y-0.5">
              <div className="text-[#FDA4AF] font-sans font-medium">← Backprop & Update (η={f(snapshot.lr)})</div>
              <div className="text-[#CBD5E1]">v₁: {f(snapshot.params.v1)} → {f(snapshot.trace.nextParams.v1)} (∂={f(snapshot.trace.dL_dv1)})</div>
              <div className="text-[#CBD5E1]">w₁: {f(snapshot.params.w1)} → {f(snapshot.trace.nextParams.w1)} (∂={f(snapshot.trace.dL_dw1)})</div>
              <div className="text-[#94A3B8]">w₂ gate: {snapshot.trace.dh2 === 0 ? 'OFF (∂=0)' : `∂=${f(snapshot.trace.dL_dw2)} (σ′=${f(snapshot.trace.dh2)})`}</div>
            </div>
          </div>
          {snapshot.lossHistory.length > 1 && (
            <div className="flex items-end gap-0.5 h-8 px-1.5 py-1 rounded-lg bg-[#111724] border border-[#1E293B]" aria-label="Loss history bars">
              {snapshot.lossHistory.slice(-20).map((lv, idx) => {
                const maxL = Math.max(0.5, ...snapshot.lossHistory.slice(-20));
                const hPct = Math.max(8, Math.round((lv / maxL) * 100));
                return (
                  <div
                    key={idx}
                    title={`Step ${idx}: loss ${lv.toFixed(3)}`}
                    className="flex-1 rounded-sm bg-[#FB7185]/80"
                    style={{ height: `${hPct}%` }}
                  />
                );
              })}
              <span className="text-[10px] font-sans text-[#94A3B8] pl-1.5 whitespace-nowrap">
                Loss trend
              </span>
            </div>
          )}
        </div>
        );
      })()}
    </div>
  );
}
