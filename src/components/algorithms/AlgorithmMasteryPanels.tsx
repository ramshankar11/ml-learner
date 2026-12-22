import { useMemo, useState } from 'react';
import {
  type ActivationKind,
  analyzeLinearSVM,
  type BoostingFrame,
  buildDepth2Tree,
  computeBinaryMetrics,
  computeKMeansElbow,
  computeKNN,
  computeLinearPointBreakdown,
  computePCASpectrum,
  evalTinyNNForward,
  type KMeansFrame,
  type LabeledPoint2D,
  type LinearGDFrame,
  type LogisticGDFrame,
  type NaiveBayesStats,
  type PCAResult,
  type Point1D,
  predictLogisticProb,
  scanDecisionTreeSplits,
  sigmoid,
  solveLinearOLS,
  type TinyNNParams,
  type TinyNNTrace,
  type TreeSplitEval,
} from '../../math/algorithmsMath';
import { MathSymbol } from '../engine/MathSymbol';

export interface MasteryDiagnosticData {
  id: string;
  // Linear
  linPts?: Point1D[];
  linFrames?: LinearGDFrame[];
  linStep?: number;
  linLr?: number;
  onJumpLinStep?: (s: number) => void;
  // Logistic
  logPts?: LabeledPoint2D[];
  logFrames?: LogisticGDFrame[];
  logStep?: number;
  onJumpLogStep?: (s: number) => void;
  // k-NN
  knnPts?: LabeledPoint2D[];
  knnQuery?: Point1D;
  knnK?: number;
  onJumpKnnK?: (k: number) => void;
  // Decision Tree
  treePts?: LabeledPoint2D[];
  treeAxis?: 'x' | 'y';
  treeThr?: number;
  treeBest?: TreeSplitEval;
  onJumpTreeSplit?: (axis: 'x' | 'y', thr: number) => void;
  // Boosting
  boostPts?: Point1D[];
  boostFrames?: BoostingFrame[];
  boostRound?: number;
  boostLr?: number;
  onJumpBoostRound?: (r: number) => void;
  // SVM
  svmPts?: LabeledPoint2D[];
  svmW1?: number;
  svmW2?: number;
  svmB?: number;
  // Naive Bayes
  nbQuery?: Point1D;
  nbStats?: NaiveBayesStats;
  // K-Means
  kmPts?: Point1D[];
  kmFrames?: KMeansFrame[];
  kmStep?: number;
  onJumpKmStep?: (s: number) => void;
  // PCA
  pcaPts?: Point1D[];
  pcaAngle?: number;
  pcaRes?: PCAResult;
  onJumpPcaAngle?: (deg: number) => void;
  // Neural Net
  nnParams?: TinyNNParams;
  nnTrace?: TinyNNTrace;
  nnInputX?: number;
  nnTarget?: number;
  nnLr?: number;
  nnEpoch?: number;
  nnLossHistory?: number[];
  nnActivation?: ActivationKind;
  onChangeNnActivation?: (k: ActivationKind) => void;
}

const fmt = (n: number, d = 2) => (Number.isFinite(n) ? n.toFixed(d) : '0.00');
const sgn = (n: number, d = 2) => `${n >= 0 ? '+' : '−'}${Math.abs(n).toFixed(d)}`;

function MiniLineChart({
  values,
  activeIdx,
  yLabel,
  xLabel,
  color = '#FB7185',
  onSelectIdx,
}: {
  values: number[];
  activeIdx: number;
  yLabel: string;
  xLabel: string;
  color?: string;
  onSelectIdx?: (idx: number) => void;
}) {
  const W = 400;
  const H = 148;
  const PL = 42;
  const PR = 14;
  const PT = 14;
  const PB = 26;
  const pw = W - PL - PR;
  const ph = H - PT - PB;

  const minV = Math.min(...values, 0);
  const maxV = Math.max(...values, minV + 0.01);
  const sx = (i: number) => PL + (values.length <= 1 ? pw / 2 : (i / (values.length - 1)) * pw);
  const sy = (v: number) => PT + ph - ((v - minV) / (maxV - minV || 1)) * ph;

  const path = values
    .map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(i).toFixed(1)},${sy(v).toFixed(1)}`)
    .join(' ');
  const ai = Math.max(0, Math.min(values.length - 1, activeIdx));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto block bg-[#0A0E16] rounded-xl border border-[#1E293B]">
      {[0, 0.5, 1].map((t) => {
        const yVal = minV + (1 - t) * (maxV - minV);
        const yPos = PT + t * ph;
        return (
          <g key={t}>
            <line x1={PL} y1={yPos} x2={PL + pw} y2={yPos} stroke="#162033" strokeWidth="1" />
            <text x={PL - 6} y={yPos + 3} textAnchor="end" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">
              {yVal.toFixed(yVal >= 10 ? 0 : 2)}
            </text>
          </g>
        );
      })}
      <path d={path} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" />
      {values.map((v, i) => (
        <circle
          key={i}
          cx={sx(i)}
          cy={sy(v)}
          r={i === ai ? 5 : 2.6}
          fill={i === ai ? '#34D399' : color}
          stroke={i === ai ? '#FFFFFF' : '#0A0E16'}
          strokeWidth={i === ai ? 1.8 : 0.8}
          className={onSelectIdx ? 'cursor-pointer' : ''}
          onClick={() => onSelectIdx?.(i)}
        />
      ))}
      <text x={PL + pw / 2} y={H - 6} textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">
        {xLabel}
      </text>
      <text x={11} y={PT + ph / 2} textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif" transform={`rotate(-90 11 ${PT + ph / 2})`}>
        {yLabel}
      </text>
    </svg>
  );
}

export function AlgorithmMasteryPanels({ data }: { data: MasteryDiagnosticData }) {
  const [logThreshold, setLogThreshold] = useState(0.5);
  const [activeSubTab, setActiveSubTab] = useState<'charts' | 'table' | 'log'>('charts');

  const linOls = useMemo(
    () => (data.linPts ? solveLinearOLS(data.linPts) : null),
    [data.linPts]
  );
  const linBreakdown = useMemo(() => {
    if (!data.linPts || !data.linFrames) return [];
    const fr = data.linFrames[Math.min(data.linStep ?? 0, data.linFrames.length - 1)];
    return computeLinearPointBreakdown(data.linPts, fr.m, fr.b);
  }, [data.linPts, data.linFrames, data.linStep]);

  const binaryMetrics = useMemo(() => {
    if (!data.logPts || !data.logFrames) return null;
    const fr = data.logFrames[Math.min(data.logStep ?? 0, data.logFrames.length - 1)];
    return computeBinaryMetrics(data.logPts, fr, logThreshold);
  }, [data.logPts, data.logFrames, data.logStep, logThreshold]);

  const treeScan = useMemo(
    () => (data.treePts ? scanDecisionTreeSplits(data.treePts, data.treeAxis ?? 'x') : []),
    [data.treePts, data.treeAxis]
  );
  const depth2 = useMemo(
    () => (data.treePts ? buildDepth2Tree(data.treePts) : null),
    [data.treePts]
  );

  const kmElbow = useMemo(
    () => (data.kmPts ? computeKMeansElbow(data.kmPts, 5) : []),
    [data.kmPts]
  );

  const pcaSpectrum = useMemo(
    () => (data.pcaPts ? computePCASpectrum(data.pcaPts) : null),
    [data.pcaPts]
  );

  return (
    <section
      data-testid="algo-mastery-panels"
      className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden"
    >
      {/* Header + internal tab selector */}
      <div className="px-5 py-3 border-b border-[#1E293B] flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-semibold text-[#F1F5F9]">
            Deep Diagnostics, Convergence & Iteration Log
          </h2>
          <p className="text-xs text-[#94A3B8] mt-0.5">
            Inspect every internal curve, per-point calculation, and weight update across iterations. Click rows or dots to jump.
          </p>
        </div>

        <div className="inline-flex items-center p-0.5 rounded-lg bg-[#0A0E16] border border-[#1E293B]">
          {(
            [
              { id: 'charts', label: 'Diagnostic Curves' },
              { id: 'table', label: 'Per-Point Breakdown' },
              { id: 'log', label: 'Iteration Log' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveSubTab(t.id)}
              className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                activeSubTab === t.id
                  ? 'bg-[#1E2B42] text-white'
                  : 'text-[#94A3B8] hover:text-[#E6EBF5]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5">
        {/* ---------------- LINEAR REGRESSION ---------------- */}
        {data.id === 'linear-reg' && data.linFrames && data.linPts && linOls && (
          <>
            {activeSubTab === 'charts' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-7 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#E6EBF5]">MSE Loss vs. Gradient Descent Step (click any dot to jump)</span>
                    <span className="font-mono text-[#FDA4AF]">Now: {fmt(data.linFrames[data.linStep ?? 0].mse, 3)}</span>
                  </div>
                  <MiniLineChart
                    values={data.linFrames.map((f) => f.mse)}
                    activeIdx={data.linStep ?? 0}
                    yLabel="MSE"
                    xLabel="Iteration step (0..24)"
                    color="#FB7185"
                    onSelectIdx={data.onJumpLinStep}
                  />
                </div>
                <div className="lg:col-span-5 rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 flex flex-col justify-between space-y-3 text-xs">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-[#E6EBF5]">Iterative GD vs. Exact Closed-Form OLS</span>
                      <MathSymbol symbolId="closedFormOLS" label="OLS" />
                    </div>
                    <p className="text-[#94A3B8] leading-relaxed">
                      Gradient descent walks down the MSE bowl step by step. Closed-form OLS teleports directly to the exact global bottom in one formula.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 font-mono text-[11.5px]">
                    <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
                      <div className="font-sans text-[11px] text-[#FCD34D]">GD Step {data.linStep ?? 0}</div>
                      <div className="text-white">m = {fmt(data.linFrames[data.linStep ?? 0].m, 3)}</div>
                      <div className="text-white">b = {fmt(data.linFrames[data.linStep ?? 0].b, 3)}</div>
                      <div className="text-[#FDA4AF]">MSE {fmt(data.linFrames[data.linStep ?? 0].mse, 3)}</div>
                    </div>
                    <div className="rounded-lg bg-[#111724] border border-[#34D399]/35 p-2.5 space-y-1">
                      <div className="font-sans text-[11px] text-[#6EE7B7]">Exact OLS Winner</div>
                      <div className="text-white">m = {fmt(linOls.m, 3)}</div>
                      <div className="text-white">b = {fmt(linOls.b, 3)}</div>
                      <div className="text-[#6EE7B7]">MSE {fmt(linOls.mse, 3)} · R²={fmt(linOls.r2, 3)}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSubTab === 'table' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs border-collapse tabular-nums">
                  <thead className="text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-2 pr-3">#</th>
                      <th className="py-2 pr-3">x</th>
                      <th className="py-2 pr-3">Real y</th>
                      <th className="py-2 pr-3">Guess ŷ</th>
                      <th className="py-2 pr-3">Residual (ŷ−y)</th>
                      <th className="py-2 pr-3">Squared r²</th>
                      <th className="py-2 pr-3">∂m contribution</th>
                      <th className="py-2">∂b contribution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {linBreakdown.map((r) => (
                      <tr key={r.index} className="hover:bg-[#161E2E]/60">
                        <td className="py-1.5 pr-3 text-[#64748B]">{r.index + 1}</td>
                        <td className="py-1.5 pr-3 text-[#93C5FD]">{fmt(r.x, 1)}</td>
                        <td className="py-1.5 pr-3 text-white">{fmt(r.y, 1)}</td>
                        <td className="py-1.5 pr-3 text-[#FCD34D]">{fmt(r.yHat)}</td>
                        <td className="py-1.5 pr-3 text-[#FDA4AF]">{sgn(r.residual)}</td>
                        <td className="py-1.5 pr-3 text-[#FDA4AF]">{fmt(r.squaredError)}</td>
                        <td className="py-1.5 pr-3 text-[#CBD5E1]">{sgn(r.gradM_i, 3)}</td>
                        <td className="py-1.5 text-[#CBD5E1]">{sgn(r.gradB_i, 3)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeSubTab === 'log' && (
              <div className="overflow-x-auto max-h-[280px] overflow-y-auto">
                <table className="w-full text-left font-mono text-xs border-collapse tabular-nums">
                  <thead className="sticky top-0 bg-[#111724] text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-2 pr-3">Step</th>
                      <th className="py-2 pr-3">Slope m</th>
                      <th className="py-2 pr-3">Intercept b</th>
                      <th className="py-2 pr-3">∂MSE/∂m</th>
                      <th className="py-2 pr-3">∂MSE/∂b</th>
                      <th className="py-2 pr-3">MSE Loss</th>
                      <th className="py-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {data.linFrames.map((fr) => {
                      const curr = fr.step === data.linStep;
                      return (
                        <tr key={fr.step} className={curr ? 'bg-[#162238]' : 'hover:bg-[#161E2E]/60'}>
                          <td className="py-1.5 pr-3 text-white font-semibold">{fr.step}</td>
                          <td className="py-1.5 pr-3 text-[#FCD34D]">{fmt(fr.m, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#FCD34D]">{fmt(fr.b, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#93C5FD]">{sgn(fr.gradM, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#93C5FD]">{sgn(fr.gradB, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#FDA4AF]">{fmt(fr.mse, 3)}</td>
                          <td className="py-1.5">
                            <button
                              type="button"
                              onClick={() => data.onJumpLinStep?.(fr.step)}
                              className="font-sans text-[11px] text-[#60A5FA] hover:text-white"
                            >
                              {curr ? 'Active' : 'Inspect'}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ---------------- LOGISTIC REGRESSION ---------------- */}
        {data.id === 'logistic-reg' && data.logFrames && data.logPts && binaryMetrics && (
          <>
            {activeSubTab === 'charts' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-6 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#E6EBF5]">Sigmoid S-Curve σ(z) with all training points plotted</span>
                    <span className="font-mono text-[#6EE7B7]">cutoff τ={logThreshold.toFixed(2)}</span>
                  </div>
                  <svg viewBox="0 0 400 148" className="w-full h-auto block bg-[#0A0E16] rounded-xl border border-[#1E293B]">
                    {(() => {
                      const PL = 36, PR = 14, PT = 14, PB = 24, pw = 400 - PL - PR, ph = 148 - PT - PB;
                      const sx = (z: number) => PL + ((z + 6) / 12) * pw;
                      const sy = (p: number) => PT + (1 - p) * ph;
                      const curve = Array.from({ length: 49 }, (_, i) => {
                        const z = -6 + i * 0.25;
                        return `${i === 0 ? 'M' : 'L'}${sx(z).toFixed(1)},${sy(sigmoid(z)).toFixed(1)}`;
                      }).join(' ');
                      const fr = data.logFrames![data.logStep ?? 0];
                      return (
                        <>
                          <line x1={PL} y1={sy(logThreshold)} x2={PL + pw} y2={sy(logThreshold)} stroke="#34D399" strokeWidth="1.3" strokeDasharray="4 3" />
                          <line x1={sx(0)} y1={PT} x2={sx(0)} y2={PT + ph} stroke="#1E293B" strokeWidth="1" />
                          <path d={curve} fill="none" stroke="#60A5FA" strokeWidth="2.2" />
                          {data.logPts!.map((pt, i) => {
                            const z = Math.max(-5.8, Math.min(5.8, fr.w1 * ((pt.x - 5) / 2.5) + fr.w2 * ((pt.y - 5) / 2.5) + fr.b));
                            const prob = sigmoid(z);
                            return (
                              <circle
                                key={i}
                                cx={sx(z)}
                                cy={sy(prob)}
                                r="3.8"
                                fill={pt.label === 1 ? '#FBBF24' : '#60A5FA'}
                                stroke="#0A0E16"
                                strokeWidth="1"
                              />
                            );
                          })}
                          <text x={PL - 4} y={sy(1) + 4} textAnchor="end" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">1.0</text>
                          <text x={PL - 4} y={sy(0.5) + 3} textAnchor="end" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">0.5</text>
                          <text x={PL - 4} y={sy(0) + 3} textAnchor="end" fill="#64748B" fontSize="8.5" fontFamily="JetBrains Mono, monospace">0.0</text>
                          <text x={PL + pw / 2} y={142} textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">Signed score z = w·x + b</text>
                        </>
                      );
                    })()}
                  </svg>
                </div>

                <div className="lg:col-span-6 rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-[#E6EBF5]">Confusion Matrix</span>
                      <MathSymbol symbolId="confusionMatrix" label="What is this?" />
                    </div>
                    <span className="font-mono text-[#6EE7B7]">F1 = {(binaryMetrics.f1 * 100).toFixed(0)}%</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <label htmlFor="log-thr-slider" className="text-[#94A3B8]">Probability cutoff (τ)</label>
                      <span className="font-mono text-white">{(logThreshold * 100).toFixed(0)}%</span>
                    </div>
                    <input id="log-thr-slider" type="range" min={0.1} max={0.9} step={0.05} value={logThreshold} onChange={(e) => setLogThreshold(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
                  </div>
                  <div className="grid grid-cols-2 gap-2 font-mono text-[11.5px] text-center">
                    <div className="rounded-lg bg-[#102922] border border-[#34D399]/35 p-2">
                      <div className="font-sans text-[10.5px] text-[#6EE7B7]">True Neg (TN)</div>
                      <div className="text-lg font-semibold text-white">{binaryMetrics.tn}</div>
                    </div>
                    <div className="rounded-lg bg-[#2A151B] border border-[#FB7185]/35 p-2">
                      <div className="font-sans text-[10.5px] text-[#FDA4AF]">False Alarm (FP)</div>
                      <div className="text-lg font-semibold text-white">{binaryMetrics.fp}</div>
                    </div>
                    <div className="rounded-lg bg-[#2A151B] border border-[#FB7185]/35 p-2">
                      <div className="font-sans text-[10.5px] text-[#FDA4AF]">Missed B (FN)</div>
                      <div className="text-lg font-semibold text-white">{binaryMetrics.fn}</div>
                    </div>
                    <div className="rounded-lg bg-[#102922] border border-[#34D399]/35 p-2">
                      <div className="font-sans text-[10.5px] text-[#6EE7B7]">True Pos (TP)</div>
                      <div className="text-lg font-semibold text-white">{binaryMetrics.tp}</div>
                    </div>
                  </div>
                  <div className="flex justify-between text-[11px] font-mono text-[#CBD5E1]">
                    <span>Acc {(binaryMetrics.accuracy * 100).toFixed(0)}%</span>
                    <span>Prec {(binaryMetrics.precision * 100).toFixed(0)}%</span>
                    <span>Recall {(binaryMetrics.recall * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            )}

            {activeSubTab === 'table' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs tabular-nums">
                  <thead className="text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-2 pr-3">Dot</th>
                      <th className="py-2 pr-3">True</th>
                      <th className="py-2 pr-3">Score z</th>
                      <th className="py-2 pr-3">P(Group B)</th>
                      <th className="py-2 pr-3">Pred (τ={logThreshold.toFixed(2)})</th>
                      <th className="py-2">Point Log-Loss</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {data.logPts.map((pt, i) => {
                      const fr = data.logFrames![data.logStep ?? 0];
                      const p = predictLogisticProb(fr, pt.x, pt.y);
                      const pc = Math.min(1 - 1e-6, Math.max(1e-6, p));
                      const loss = -(pt.label * Math.log(pc) + (1 - pt.label) * Math.log(1 - pc));
                      const pred = p >= logThreshold ? 1 : 0;
                      return (
                        <tr key={i} className="hover:bg-[#161E2E]/60">
                          <td className="py-1.5 pr-3 text-[#CBD5E1]">({fmt(pt.x, 1)}, {fmt(pt.y, 1)})</td>
                          <td className={pt.label === 1 ? 'py-1.5 pr-3 text-[#FCD34D]' : 'py-1.5 pr-3 text-[#93C5FD]'}>{pt.label === 1 ? 'B ■' : 'A ●'}</td>
                          <td className="py-1.5 pr-3 text-[#E6EBF5]">{fmt(fr.w1 * ((pt.x - 5) / 2.5) + fr.w2 * ((pt.y - 5) / 2.5) + fr.b)}</td>
                          <td className="py-1.5 pr-3 text-[#6EE7B7]">{(p * 100).toFixed(1)}%</td>
                          <td className={pred === pt.label ? 'py-1.5 pr-3 text-[#6EE7B7]' : 'py-1.5 pr-3 text-[#FDA4AF]'}>{pred === 1 ? 'B' : 'A'} {pred === pt.label ? '✓' : '✗'}</td>
                          <td className="py-1.5 text-[#FDA4AF]">{fmt(loss, 3)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {activeSubTab === 'log' && (
              <div className="space-y-3">
                <MiniLineChart
                  values={data.logFrames.map((f) => f.logLoss)}
                  activeIdx={data.logStep ?? 0}
                  yLabel="LogLoss"
                  xLabel="Training step (click dot to jump)"
                  color="#34D399"
                  onSelectIdx={data.onJumpLogStep}
                />
                <div className="overflow-x-auto max-h-[220px] overflow-y-auto">
                  <table className="w-full text-left font-mono text-xs tabular-nums">
                    <thead className="sticky top-0 bg-[#111724] text-[#94A3B8] border-b border-[#1E293B] font-sans">
                      <tr>
                        <th className="py-2 pr-3">Step</th>
                        <th className="py-2 pr-3">w₁</th>
                        <th className="py-2 pr-3">w₂</th>
                        <th className="py-2 pr-3">Bias b</th>
                        <th className="py-2 pr-3">Log-Loss</th>
                        <th className="py-2">Accuracy</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#162033]">
                      {data.logFrames.map((fr) => (
                        <tr
                          key={fr.step}
                          onClick={() => data.onJumpLogStep?.(fr.step)}
                          className={`cursor-pointer ${fr.step === data.logStep ? 'bg-[#162238]' : 'hover:bg-[#161E2E]/60'}`}
                        >
                          <td className="py-1.5 pr-3 text-white font-semibold">{fr.step}</td>
                          <td className="py-1.5 pr-3 text-[#FCD34D]">{fmt(fr.w1, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#FCD34D]">{fmt(fr.w2, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#93C5FD]">{fmt(fr.b, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#FDA4AF]">{fmt(fr.logLoss, 3)}</td>
                          <td className="py-1.5 text-[#6EE7B7]">{Math.round(fr.accuracy * 100)}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}

        {/* ---------------- k-NN ---------------- */}
        {data.id === 'knn' && data.knnPts && data.knnQuery && (
          <div className="space-y-4">
            {activeSubTab === 'charts' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[#E6EBF5]">Vote Confidence & Winner Across k = 1, 3, 5, 7, 9</div>
                  <div className="grid grid-cols-5 gap-2">
                    {[1, 3, 5, 7, 9].map((k) => {
                      const r = computeKNN(data.knnPts!, data.knnQuery!, k);
                      const active = k === data.knnK;
                      return (
                        <button
                          key={k}
                          type="button"
                          onClick={() => data.onJumpKnnK?.(k)}
                          className={`rounded-xl border p-2.5 text-center transition-colors ${
                            active ? 'bg-[#162238] border-[#34D399]' : 'bg-[#0A0E16] border-[#1E293B] hover:border-[#334666]'
                          }`}
                        >
                          <div className="font-mono text-xs text-white font-semibold">k={k}</div>
                          <div className={`text-xs font-medium mt-1 ${r.prediction === 1 ? 'text-[#FCD34D]' : 'text-[#93C5FD]'}`}>
                            {r.prediction === 1 ? 'Grp B' : 'Grp A'}
                          </div>
                          <div className="font-mono text-[10.5px] text-[#94A3B8] mt-0.5">
                            {r.votes0}A/{r.votes1}B
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-[#E6EBF5]">Why Scaling Changes Everything in k-NN</span>
                    <MathSymbol symbolId="featureScaling" label="Scaling" />
                  </div>
                  <p className="text-[#CBD5E1] leading-relaxed">
                    Imagine measuring Distance using Age (20–60) and Salary ($30,000–$120,000). A $5,000 salary difference dwarfs a 40-year age gap by 125×! Always standardize columns before k-NN queries.
                  </p>
                </div>
              </div>
            )}

            {(activeSubTab === 'table' || activeSubTab === 'log') && (
              <div className="overflow-x-auto max-h-[280px] overflow-y-auto">
                <table className="w-full text-left font-mono text-xs tabular-nums">
                  <thead className="sticky top-0 bg-[#111724] text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-2 pr-3">Rank</th>
                      <th className="py-2 pr-3">Point (x, y)</th>
                      <th className="py-2 pr-3">Euclidean d</th>
                      <th className="py-2 pr-3">1/d Weight</th>
                      <th className="py-2 pr-3">Class</th>
                      <th className="py-2">Votes?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {computeKNN(data.knnPts, data.knnQuery, data.knnPts.length).neighbors.map((nb, i) => {
                      const inTopK = i < (data.knnK ?? 3);
                      return (
                        <tr key={nb.index} className={inTopK ? 'bg-[#162238]/80' : 'opacity-65'}>
                          <td className="py-1.5 pr-3 text-[#94A3B8]">#{i + 1}</td>
                          <td className="py-1.5 pr-3 text-white">({fmt(nb.point.x, 1)}, {fmt(nb.point.y, 1)})</td>
                          <td className="py-1.5 pr-3 text-[#6EE7B7]">{fmt(nb.distance, 3)}</td>
                          <td className="py-1.5 pr-3 text-[#CBD5E1]">{fmt(1 / Math.max(0.05, nb.distance), 2)}</td>
                          <td className={nb.point.label === 1 ? 'py-1.5 pr-3 text-[#FCD34D]' : 'py-1.5 pr-3 text-[#93C5FD]'}>{nb.point.label === 1 ? 'B ■' : 'A ●'}</td>
                          <td className="py-1.5 font-sans text-[11px]">{inTopK ? '✓ Yes' : '—'}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* ---------------- DECISION TREE ---------------- */}
        {data.id === 'decision-tree' && data.treePts && depth2 && (
          <>
            {activeSubTab === 'charts' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-6 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#E6EBF5]">Gini Impurity Scan across axis &ldquo;{data.treeAxis}&rdquo; (lower = purer)</span>
                    <span className="font-mono text-[#6EE7B7]">click dot to test cut</span>
                  </div>
                  <MiniLineChart
                    values={treeScan.map((s) => s.weightedGini)}
                    activeIdx={Math.max(0, treeScan.findIndex((s) => Math.abs(s.threshold - (data.treeThr ?? 4.5)) < 0.13))}
                    yLabel="Weighted Gini"
                    xLabel={`Threshold ${data.treeAxis} (1.0 .. 9.0)`}
                    color="#FBBF24"
                    onSelectIdx={(i) => {
                      const s = treeScan[i];
                      if (s) data.onJumpTreeSplit?.(s.axis, s.threshold);
                    }}
                  />
                </div>

                {/* Live Depth-2 Tree Flowchart */}
                <div className="lg:col-span-6 rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
                  <div className="text-xs font-medium text-[#E6EBF5] mb-1 px-1">Full 2-Level Decision Tree Grown From Current Dots</div>
                  <svg viewBox="0 0 420 154" className="w-full h-auto block">
                    <line x1="210" y1="38" x2="105" y2="74" stroke="#334155" strokeWidth="1.6" />
                    <line x1="210" y1="38" x2="315" y2="74" stroke="#334155" strokeWidth="1.6" />

                    {/* Left subtree connectors */}
                    {depth2.leftChild ? (
                      <>
                        {depth2.leftLeafA.count > 0 && <line x1="105" y1="102" x2="52" y2="124" stroke="#334155" strokeWidth="1.3" />}
                        {depth2.leftLeafB.count > 0 && <line x1="105" y1="102" x2="158" y2="124" stroke="#334155" strokeWidth="1.3" />}
                      </>
                    ) : (
                      depth2.leftLeafA.count > 0 && <line x1="105" y1="102" x2="105" y2="124" stroke="#334155" strokeWidth="1.3" />
                    )}

                    {/* Right subtree connectors */}
                    {depth2.rightChild ? (
                      <>
                        {depth2.rightLeafA.count > 0 && <line x1="315" y1="102" x2="262" y2="124" stroke="#334155" strokeWidth="1.3" />}
                        {depth2.rightLeafB.count > 0 && <line x1="315" y1="102" x2="368" y2="124" stroke="#334155" strokeWidth="1.3" />}
                      </>
                    ) : (
                      depth2.rightLeafA.count > 0 && <line x1="315" y1="102" x2="315" y2="124" stroke="#334155" strokeWidth="1.3" />
                    )}

                    <rect x="138" y="8" width="144" height="30" rx="7" fill="#162238" stroke="#34D399" strokeWidth="1.4" />
                    <text x="210" y="21" textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                      {depth2.root.axis} ≤ {fmt(depth2.root.threshold)} ?
                    </text>
                    <text x="210" y="33" textAnchor="middle" fill="#94A3B8" fontSize="8.2" fontFamily="JetBrains Mono, monospace">
                      {depth2.root.aCount}A/{depth2.root.bCount}B · G={fmt(depth2.root.gini)}
                    </text>

                    {[
                      { x: 40, node: depth2.leftChild, leaf: depth2.leftLeafA, label: 'Left (≤)' },
                      { x: 250, node: depth2.rightChild, leaf: depth2.rightLeafA, label: 'Right (>)' },
                    ].map((b) => (
                      <g key={b.label}>
                        <rect x={b.x} y="74" width="130" height="28" rx="6" fill="#111724" stroke="#60A5FA" strokeWidth="1.2" />
                        <text x={b.x + 65} y="86" textAnchor="middle" fill="#E6EBF5" fontSize="8.8" fontFamily="JetBrains Mono, monospace">
                          {b.node ? `${b.node.axis} ≤ ${fmt(b.node.threshold)} ?` : 'Pure Leaf'}
                        </text>
                        <text x={b.x + 65} y="97" textAnchor="middle" fill="#94A3B8" fontSize="7.8" fontFamily="JetBrains Mono, monospace">
                          {b.node ? `${b.node.aCount}A/${b.node.bCount}B` : `${b.leaf.a}A/${b.leaf.b}B`}
                        </text>
                      </g>
                    ))}

                    {[
                      { x: depth2.leftChild ? 6 : 59, lf: depth2.leftLeafA },
                      { x: 112, lf: depth2.leftChild ? depth2.leftLeafB : { ...depth2.leftLeafB, count: 0 } },
                      { x: depth2.rightChild ? 216 : 269, lf: depth2.rightLeafA },
                      { x: 322, lf: depth2.rightChild ? depth2.rightLeafB : { ...depth2.rightLeafB, count: 0 } },
                    ].map((l, idx) =>
                      l.lf.count > 0 ? (
                        <g key={idx}>
                          <rect x={l.x} y="124" width="92" height="24" rx="5" fill={l.lf.majority === 1 ? '#29210F' : '#112136'} stroke={l.lf.majority === 1 ? '#FBBF24' : '#60A5FA'} strokeWidth="1" />
                          <text x={l.x + 46} y="139" textAnchor="middle" fill="#F1F5F9" fontSize="8.3" fontFamily="JetBrains Mono, monospace">
                            {l.lf.a}A/{l.lf.b}B → {l.lf.majority === 1 ? 'B' : 'A'}
                          </text>
                        </g>
                      ) : null
                    )}
                  </svg>
                </div>
              </div>
            )}

            {(activeSubTab === 'table' || activeSubTab === 'log') && (
              <div className="overflow-x-auto max-h-[260px] overflow-y-auto">
                <table className="w-full text-left font-mono text-xs tabular-nums">
                  <thead className="sticky top-0 bg-[#111724] text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-2 pr-3">Cut Rule</th>
                      <th className="py-2 pr-3">Left (n / Gini)</th>
                      <th className="py-2 pr-3">Right (n / Gini)</th>
                      <th className="py-2 pr-3">Weighted Gini</th>
                      <th className="py-2">Gain Drop</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {treeScan.map((s) => (
                      <tr
                        key={s.threshold}
                        onClick={() => data.onJumpTreeSplit?.(s.axis, s.threshold)}
                        className={`cursor-pointer ${Math.abs(s.threshold - (data.treeThr ?? 4.5)) < 0.13 ? 'bg-[#162238]' : 'hover:bg-[#161E2E]/60'}`}
                      >
                        <td className="py-1.5 pr-3 text-white">{s.axis} ≤ {fmt(s.threshold)}</td>
                        <td className="py-1.5 pr-3 text-[#93C5FD]">{s.leftCount} / {fmt(s.leftGini, 3)}</td>
                        <td className="py-1.5 pr-3 text-[#FCD34D]">{s.rightCount} / {fmt(s.rightGini, 3)}</td>
                        <td className="py-1.5 pr-3 text-[#6EE7B7]">{fmt(s.weightedGini, 3)}</td>
                        <td className="py-1.5 text-[#CBD5E1]">+{fmt(s.gain, 3)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ---------------- BOOSTING ---------------- */}
        {data.id === 'boosting' && data.boostFrames && data.boostPts && (
          <>
            {activeSubTab === 'charts' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-6 space-y-2">
                  <div className="text-xs font-medium text-[#E6EBF5]">MSE Drop Across Boosting Rounds (0 → 6)</div>
                  <MiniLineChart
                    values={data.boostFrames.map((f) => f.mse)}
                    activeIdx={data.boostRound ?? 0}
                    yLabel="MSE"
                    xLabel="Round (click dot to jump)"
                    color="#FBBF24"
                    onSelectIdx={data.onJumpBoostRound}
                  />
                </div>
                <div className="lg:col-span-6 rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3.5 space-y-2 text-xs">
                  <div className="font-medium text-[#E6EBF5]">All Sequential Stumps Built So Far (click round)</div>
                  <ul className="space-y-1.5 font-mono text-[11px]">
                    {data.boostFrames.map((fr) => (
                      <li key={fr.round}>
                        <button
                          type="button"
                          onClick={() => data.onJumpBoostRound?.(fr.round)}
                          className={`w-full text-left px-2.5 py-1.5 rounded-lg border flex justify-between gap-2 transition-colors ${
                            fr.round === data.boostRound
                              ? 'bg-[#162238] border-[#FBBF24]/60 text-white'
                              : 'bg-[#111724] border-[#1E293B] text-[#94A3B8] hover:text-white'
                          }`}
                        >
                          <span>
                            {fr.stump
                              ? `R${fr.round}: x≤${fmt(fr.stump.threshold)} → ${sgn(fr.stump.leftVal)} | ${sgn(fr.stump.rightVal)}`
                              : `R0: Base mean ŷ₀ = ${fmt(fr.predictions[0] ?? 0)}`}
                          </span>
                          <span className="text-[#6EE7B7]">MSE {fmt(fr.mse)}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {(activeSubTab === 'table' || activeSubTab === 'log') && (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-[11px] tabular-nums">
                  <thead className="text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-2 pr-2">x</th>
                      <th className="py-2 pr-2">True y</th>
                      {data.boostFrames.map((fr) => (
                        <th key={fr.round} className="py-2 pr-2">F{fr.round}</th>
                      ))}
                      <th className="py-2">Final Err</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {data.boostPts.map((pt, i) => {
                      const last = data.boostFrames![data.boostFrames!.length - 1].predictions[i];
                      return (
                        <tr key={i} className="hover:bg-[#161E2E]/60">
                          <td className="py-1.5 pr-2 text-[#94A3B8]">{fmt(pt.x, 1)}</td>
                          <td className="py-1.5 pr-2 text-[#93C5FD]">{fmt(pt.y, 1)}</td>
                          {data.boostFrames!.map((fr) => (
                            <td key={fr.round} className={`py-1.5 pr-2 ${fr.round === data.boostRound ? 'text-[#FCD34D] font-semibold' : 'text-[#CBD5E1]'}`}>
                              {fmt(fr.predictions[i], 2)}
                            </td>
                          ))}
                          <td className="py-1.5 text-[#FDA4AF]">{sgn(pt.y - last, 2)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ---------------- SVM ---------------- */}
        {data.id === 'svm' && data.svmPts && (
          (() => {
            const analysis = analyzeLinearSVM(data.svmPts, data.svmW1 ?? 0.4, data.svmW2 ?? 0.4, data.svmB ?? 0);
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                <div className="lg:col-span-6 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#E6EBF5]">Hinge Loss Curve max(0, 1 − m) with every point plotted</span>
                    <MathSymbol symbolId="rbfKernel" label="Nonlinear RBF?" />
                  </div>
                  <svg viewBox="0 0 400 148" className="w-full h-auto block bg-[#0A0E16] rounded-xl border border-[#1E293B]">
                    {(() => {
                      const PL = 36, PR = 14, PT = 14, PB = 24, pw = 400 - PL - PR, ph = 148 - PT - PB;
                      const sx = (m: number) => PL + ((Math.max(-2, Math.min(3, m)) + 2) / 5) * pw;
                      const sy = (l: number) => PT + ph - (Math.min(3, l) / 3) * ph;
                      return (
                        <>
                          <line x1={sx(1)} y1={PT} x2={sx(1)} y2={PT + ph} stroke="#34D399" strokeWidth="1" strokeDasharray="3 3" />
                          <polyline points={`${sx(-2)},${sy(3)} ${sx(1)},${sy(0)} ${sx(3)},${sy(0)}`} fill="none" stroke="#FB7185" strokeWidth="2.4" />
                          {data.svmPts!.map((p, idx) => {
                            const ys = p.label === 1 ? 1 : -1;
                            const m = ys * ((data.svmW1 ?? 0.4) * (p.x - 5) + (data.svmW2 ?? 0.4) * (p.y - 5) + (data.svmB ?? 0));
                            const loss = Math.max(0, 1 - m);
                            return (
                              <circle key={idx} cx={sx(m)} cy={sy(loss)} r="3.8" fill={loss > 0 ? '#FB7185' : '#34D399'} stroke="#0A0E16" strokeWidth="1" />
                            );
                          })}
                          <text x={sx(1)} y={PT + 10} textAnchor="middle" fill="#6EE7B7" fontSize="8.5" fontFamily="JetBrains Mono, monospace">m=1 edge</text>
                          <text x={PL + pw / 2} y={142} textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">Signed margin m = y·(w·x + b)</text>
                        </>
                      );
                    })()}
                  </svg>
                </div>
                <div className="lg:col-span-6 overflow-x-auto max-h-[210px] overflow-y-auto rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
                  <table className="w-full text-left font-mono text-[11px] tabular-nums">
                    <thead className="text-[#94A3B8] border-b border-[#1E293B] font-sans">
                      <tr>
                        <th className="py-1.5 pr-2">Point</th>
                        <th className="py-1.5 pr-2">y</th>
                        <th className="py-1.5 pr-2">Margin m</th>
                        <th className="py-1.5 pr-2">Hinge</th>
                        <th className="py-1.5">Role</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#162033]">
                      {data.svmPts.map((p, idx) => {
                        const ys = p.label === 1 ? 1 : -1;
                        const m = ys * ((data.svmW1 ?? 0.4) * (p.x - 5) + (data.svmW2 ?? 0.4) * (p.y - 5) + (data.svmB ?? 0));
                        const loss = Math.max(0, 1 - m);
                        const isSv = analysis.supportIndices.includes(idx);
                        return (
                          <tr key={idx}>
                            <td className="py-1 pr-2 text-[#CBD5E1]">({fmt(p.x, 1)}, {fmt(p.y, 1)})</td>
                            <td className={ys === 1 ? 'py-1 pr-2 text-[#FCD34D]' : 'py-1 pr-2 text-[#93C5FD]'}>{ys === 1 ? '+1' : '−1'}</td>
                            <td className="py-1 pr-2 text-white">{fmt(m)}</td>
                            <td className={loss > 0 ? 'py-1 pr-2 text-[#FDA4AF]' : 'py-1 pr-2 text-[#6EE7B7]'}>{fmt(loss)}</td>
                            <td className="py-1 font-sans text-[10.5px] text-[#94A3B8]">{m < 0 ? 'Wrong' : isSv ? 'Support Vec' : 'Safe'}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })()
        )}

        {/* ---------------- NAIVE BAYES ---------------- */}
        {data.id === 'naive-bayes' && data.nbStats && data.nbQuery && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
            <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#E6EBF5]">Raw Product vs. Log-Space Addition</span>
                <MathSymbol symbolId="laplaceSmoothing" label="Zero-count fix" />
              </div>
              <p className="text-[#94A3B8] leading-relaxed">
                With 2 clues, multiplying raw densities gives tiny numbers. With 500 words in an email, multiplying hits 0.0000 floating-point underflow—so real libraries sum logs!
              </p>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
                  <div className="text-[#93C5FD] font-sans">Group A</div>
                  <div>Raw: {data.nbStats.raw0.toExponential(2)}</div>
                  <div>Log: {Math.log(Math.max(1e-18, data.nbStats.raw0)).toFixed(2)}</div>
                </div>
                <div className="rounded-lg bg-[#111724] border border-[#1E293B] p-2.5 space-y-1">
                  <div className="text-[#FCD34D] font-sans">Group B</div>
                  <div>Raw: {data.nbStats.raw1.toExponential(2)}</div>
                  <div>Log: {Math.log(Math.max(1e-18, data.nbStats.raw1)).toFixed(2)}</div>
                </div>
              </div>
            </div>
            <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-2 font-mono text-[11.5px]">
              <div className="font-sans font-medium text-[#E6EBF5]">Fitted Gaussian Parameters (μ, σ²)</div>
              <div className="text-[#93C5FD]">A x₁: μ={fmt(data.nbStats.mu0.x)}, σ²={fmt(data.nbStats.var0.x)} → L={fmt(data.nbStats.lx0, 3)}</div>
              <div className="text-[#93C5FD]">A x₂: μ={fmt(data.nbStats.mu0.y)}, σ²={fmt(data.nbStats.var0.y)} → L={fmt(data.nbStats.ly0, 3)}</div>
              <div className="text-[#FCD34D] pt-1 border-t border-[#1E293B]">B x₁: μ={fmt(data.nbStats.mu1.x)}, σ²={fmt(data.nbStats.var1.x)} → L={fmt(data.nbStats.lx1, 3)}</div>
              <div className="text-[#FCD34D]">B x₂: μ={fmt(data.nbStats.mu1.y)}, σ²={fmt(data.nbStats.var1.y)} → L={fmt(data.nbStats.ly1, 3)}</div>
            </div>
          </div>
        )}

        {/* ---------------- K-MEANS ---------------- */}
        {data.id === 'kmeans' && data.kmFrames && (
          <>
            {activeSubTab === 'charts' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#E6EBF5]">Elbow Curve (Inertia vs K = 1..5)</span>
                    <MathSymbol symbolId="elbowMethod" label="How to read elbow" />
                  </div>
                  <MiniLineChart
                    values={kmElbow.map((e) => e.inertia)}
                    activeIdx={2}
                    yLabel="Inertia"
                    xLabel="Number of clusters K (1 → 5)"
                    color="#60A5FA"
                  />
                </div>
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[#E6EBF5]">Inertia Convergence Across Steps (click to jump)</div>
                  <MiniLineChart
                    values={data.kmFrames.map((f) => f.inertia)}
                    activeIdx={data.kmStep ?? 0}
                    yLabel="Inertia"
                    xLabel="Assign / Update step"
                    color="#34D399"
                    onSelectIdx={data.onJumpKmStep}
                  />
                </div>
              </div>
            )}

            {(activeSubTab === 'table' || activeSubTab === 'log') && (
              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs tabular-nums">
                  <thead className="text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-2 pr-3">Step</th>
                      <th className="py-2 pr-3">Phase</th>
                      <th className="py-2 pr-3">Inertia</th>
                      <th className="py-2 pr-3">Centroid A</th>
                      <th className="py-2 pr-3">Centroid B</th>
                      <th className="py-2">Centroid C</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {data.kmFrames.map((fr) => (
                      <tr
                        key={fr.step}
                        onClick={() => data.onJumpKmStep?.(fr.step)}
                        className={`cursor-pointer ${fr.step === data.kmStep ? 'bg-[#162238]' : 'hover:bg-[#161E2E]/60'}`}
                      >
                        <td className="py-1.5 pr-3 text-white font-semibold">{fr.step}</td>
                        <td className="py-1.5 pr-3 text-[#6EE7B7] font-sans uppercase text-[11px]">{fr.phase}</td>
                        <td className="py-1.5 pr-3 text-[#FDA4AF]">{fmt(fr.inertia, 1)}</td>
                        <td className="py-1.5 pr-3 text-[#93C5FD]">({fmt(fr.centroids[0].x, 1)}, {fmt(fr.centroids[0].y, 1)})</td>
                        <td className="py-1.5 pr-3 text-[#FCD34D]">({fmt(fr.centroids[1].x, 1)}, {fmt(fr.centroids[1].y, 1)})</td>
                        <td className="py-1.5 text-[#6EE7B7]">({fmt(fr.centroids[2].x, 1)}, {fmt(fr.centroids[2].y, 1)})</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}

        {/* ---------------- PCA ---------------- */}
        {data.id === 'pca' && pcaSpectrum && data.pcaRes && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            <div className="lg:col-span-7 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#E6EBF5]">Variance Kept (%) vs. Camera Angle (0°..180°)</span>
                <span className="font-mono text-[#6EE7B7]">Best {Math.round(pcaSpectrum.optimalAngleDeg)}°</span>
              </div>
              <MiniLineChart
                values={pcaSpectrum.angleScan.map((a) => a.keptRatio * 100)}
                activeIdx={Math.round((data.pcaAngle ?? 0) / 5)}
                yLabel="% Kept"
                xLabel="Angle θ (click dot to rotate camera)"
                color="#34D399"
                onSelectIdx={(i) => {
                  const pt = pcaSpectrum.angleScan[i];
                  if (pt) data.onJumpPcaAngle?.(pt.angleDeg);
                }}
              />
            </div>
            <div className="lg:col-span-5 rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 flex flex-col justify-between space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-medium text-[#E6EBF5]">Scree Plot & Eigenvalues</span>
                <MathSymbol symbolId="screePlot" label="Eigenvalues" />
              </div>
              <div className="space-y-3">
                {[
                  { label: 'PC1 (keep)', val: pcaSpectrum.lambda1, pct: pcaSpectrum.pc1Ratio * 100, color: '#34D399' },
                  { label: 'PC2 (drop)', val: pcaSpectrum.lambda2, pct: pcaSpectrum.pc2Ratio * 100, color: '#FB7185' },
                ].map((bar) => (
                  <div key={bar.label} className="space-y-1">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-[#E6EBF5]">{bar.label}</span>
                      <span className="text-[#CBD5E1]">λ = {fmt(bar.val, 2)} ({bar.pct.toFixed(1)}%)</span>
                    </div>
                    <div className="h-3 rounded-md bg-[#162033] overflow-hidden">
                      <div className="h-full rounded-md" style={{ width: `${bar.pct}%`, backgroundColor: bar.color }} />
                    </div>
                  </div>
                ))}
              </div>
              <p className="text-[#94A3B8] text-[11.5px] leading-relaxed">
                Notice λ₁ + λ₂ = {fmt(pcaSpectrum.lambda1 + pcaSpectrum.lambda2, 2)} equals exact Total Variance. PC1 & PC2 always sit at exact 90° angles.
              </p>
            </div>
          </div>
        )}

        {/* ---------------- NEURAL NET ---------------- */}
        {data.id === 'neural-net' && data.nnParams && data.nnTrace && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-[#94A3B8]">Compare Activation:</span>
                {(['relu', 'tanh', 'sigmoid'] as const).map((kind) => (
                  <button
                    key={kind}
                    type="button"
                    onClick={() => data.onChangeNnActivation?.(kind)}
                    className={`px-2.5 py-1 rounded-md border font-mono uppercase text-[11px] transition-colors ${
                      (data.nnActivation ?? 'relu') === kind
                        ? 'bg-[#34D399]/20 border-[#34D399]/50 text-[#6EE7B7]'
                        : 'bg-[#0A0E16] border-[#1E293B] text-[#94A3B8] hover:text-white'
                    }`}
                  >
                    {kind}
                  </button>
                ))}
                <MathSymbol symbolId="vanishingGradient" label="Why this matters" />
              </div>
              <span className="font-mono text-[#CBD5E1]">Epoch {data.nnEpoch ?? 0}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
              <div className="lg:col-span-6 space-y-1.5">
                <div className="text-xs font-medium text-[#E6EBF5]">
                  Learned 2-Neuron Function Curve f(x) vs. Target Dot
                </div>
                <svg viewBox="0 0 400 148" className="w-full h-auto block bg-[#0A0E16] rounded-xl border border-[#1E293B]">
                  {(() => {
                    const PL = 36, PR = 14, PT = 14, PB = 24, pw = 400 - PL - PR, ph = 148 - PT - PB;
                    const act = data.nnActivation ?? 'relu';
                    const xs = Array.from({ length: 46 }, (_, i) => i * 0.1);
                    const ys = xs.map((x) => evalTinyNNForward(x, data.nnParams!, act));
                    const minY = Math.min(0, data.nnTarget ?? 4, ...ys) - 0.5;
                    const maxY = Math.max(6, data.nnTarget ?? 4, ...ys) + 0.5;
                    const sx = (x: number) => PL + (x / 4.5) * pw;
                    const sy = (y: number) => PT + ph - ((y - minY) / (maxY - minY || 1)) * ph;
                    const d = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${sx(x).toFixed(1)},${sy(ys[i]).toFixed(1)}`).join(' ');
                    return (
                      <>
                        <path d={d} fill="none" stroke="#FBBF24" strokeWidth="2.4" />
                        <line x1={sx(data.nnInputX ?? 2)} y1={sy(data.nnTarget ?? 4)} x2={sx(data.nnInputX ?? 2)} y2={sy(data.nnTrace!.yHat)} stroke="#FB7185" strokeWidth="1.6" strokeDasharray="3 2" />
                        <circle cx={sx(data.nnInputX ?? 2)} cy={sy(data.nnTarget ?? 4)} r="5.5" fill="#34D399" stroke="#0A0E16" strokeWidth="1.5" />
                        <circle cx={sx(data.nnInputX ?? 2)} cy={sy(data.nnTrace!.yHat)} r="4" fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.2" />
                        <text x={PL + pw / 2} y={142} textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="DM Sans, sans-serif">Input x (0..4.5) — watch hinge bends match green target!</text>
                      </>
                    );
                  })()}
                </svg>
              </div>

              <div className="lg:col-span-6 overflow-x-auto rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
                <div className="text-xs font-medium text-[#E6EBF5] mb-1.5">All 7 Trainable Weights · Exact Chain-Rule Update</div>
                <table className="w-full text-left font-mono text-[11px] tabular-nums">
                  <thead className="text-[#94A3B8] border-b border-[#1E293B] font-sans">
                    <tr>
                      <th className="py-1 pr-2">Weight</th>
                      <th className="py-1 pr-2">Current</th>
                      <th className="py-1 pr-2">∂L/∂w</th>
                      <th className="py-1">Next</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#162033]">
                    {[
                      { k: 'w₁', curr: data.nnParams.w1, grad: data.nnTrace.dL_dw1, next: data.nnTrace.nextParams.w1 },
                      { k: 'b₁', curr: data.nnParams.b1, grad: data.nnTrace.dL_db1, next: data.nnTrace.nextParams.b1 },
                      { k: 'w₂', curr: data.nnParams.w2, grad: data.nnTrace.dL_dw2, next: data.nnTrace.nextParams.w2 },
                      { k: 'b₂', curr: data.nnParams.b2, grad: data.nnTrace.dL_db2, next: data.nnTrace.nextParams.b2 },
                      { k: 'v₁', curr: data.nnParams.v1, grad: data.nnTrace.dL_dv1, next: data.nnTrace.nextParams.v1 },
                      { k: 'v₂', curr: data.nnParams.v2, grad: data.nnTrace.dL_dv2, next: data.nnTrace.nextParams.v2 },
                      { k: 'b_out', curr: data.nnParams.bOut, grad: data.nnTrace.dL_dbOut, next: data.nnTrace.nextParams.bOut },
                    ].map((row) => (
                      <tr key={row.k}>
                        <td className="py-1 pr-2 text-[#FCD34D]">{row.k}</td>
                        <td className="py-1 pr-2 text-white">{fmt(row.curr, 3)}</td>
                        <td className={Math.abs(row.grad) < 0.001 ? 'py-1 pr-2 text-[#64748B]' : 'py-1 pr-2 text-[#FDA4AF]'}>{sgn(row.grad, 3)}</td>
                        <td className="py-1 text-[#6EE7B7]">{fmt(row.next, 3)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
