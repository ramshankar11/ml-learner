import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  Sparkles,
} from 'lucide-react';
import type { AlgorithmSpec } from '../../data/algorithmsCatalog';
import {
  type ActivationKind,
  analyzeLinearSVM,
  computeGaussianNaiveBayes,
  computeKNN,
  computePCAProjection,
  evaluateDecisionTreeSplit,
  findBestDecisionTreeSplit,
  findBestLinearSVM,
  type LabeledPoint2D,
  type Point1D,
  predictLogisticProb,
  runGradientBoosting1D,
  runKMeansFrames,
  runLinearRegressionGD,
  runLogisticRegressionGD,
  stepTinyNeuralNetWithAct,
  type TinyNNParams,
} from '../../math/algorithmsMath';
import {
  AlgorithmLiveTrace,
  type LiveAlgorithmSnapshot,
} from './AlgorithmLiveTrace';
import type { MasteryDiagnosticData } from './AlgorithmMasteryPanels';

interface AlgorithmStageProps {
  algo: AlgorithmSpec;
  activeStepIdx: number;
  requestedStep: { idx: number; seq: number } | null;
  onChangeStep: (idx: number) => void;
  onLiveSnapshot: (snapshot: LiveAlgorithmSnapshot) => void;
  onMasteryData: (data: MasteryDiagnosticData) => void;
}

const DEFAULT_LINEAR_PTS: Point1D[] = [
  { x: 1.2, y: 2.3 },
  { x: 2.0, y: 3.1 },
  { x: 2.9, y: 4.5 },
  { x: 3.7, y: 5.0 },
  { x: 4.6, y: 5.9 },
  { x: 5.6, y: 6.8 },
  { x: 6.5, y: 7.4 },
  { x: 7.8, y: 8.6 },
  { x: 8.7, y: 8.9 },
];

const DEFAULT_CLOUD_PTS: LabeledPoint2D[] = [
  { x: 1.6, y: 2.4, label: 0 },
  { x: 2.3, y: 3.8, label: 0 },
  { x: 2.8, y: 1.9, label: 0 },
  { x: 3.5, y: 3.2, label: 0 },
  { x: 4.0, y: 2.1, label: 0 },
  { x: 2.1, y: 5.0, label: 0 },
  { x: 6.1, y: 7.8, label: 1 },
  { x: 6.8, y: 6.4, label: 1 },
  { x: 7.5, y: 8.4, label: 1 },
  { x: 8.2, y: 6.9, label: 1 },
  { x: 8.6, y: 8.0, label: 1 },
  { x: 7.0, y: 5.2, label: 1 },
];

const DEFAULT_KNN_PTS: LabeledPoint2D[] = [
  { x: 1.8, y: 2.5, label: 0 },
  { x: 2.4, y: 3.9, label: 0 },
  { x: 3.1, y: 2.2, label: 0 },
  { x: 3.8, y: 4.1, label: 0 },
  { x: 4.5, y: 3.0, label: 0 },
  { x: 5.1, y: 4.8, label: 0 },
  { x: 2.2, y: 6.2, label: 1 },
  { x: 6.4, y: 7.6, label: 1 },
  { x: 7.1, y: 6.1, label: 1 },
  { x: 7.8, y: 8.2, label: 1 },
  { x: 8.5, y: 6.7, label: 1 },
  { x: 6.2, y: 3.4, label: 1 },
];

const DEFAULT_TREE_PTS: LabeledPoint2D[] = [
  { x: 1.4, y: 2.5, label: 0 },
  { x: 2.1, y: 6.2, label: 0 },
  { x: 2.7, y: 4.0, label: 0 },
  { x: 3.3, y: 7.6, label: 0 },
  { x: 3.9, y: 2.2, label: 0 },
  { x: 4.2, y: 5.6, label: 0 },
  { x: 5.4, y: 7.9, label: 1 },
  { x: 6.1, y: 6.3, label: 1 },
  { x: 6.7, y: 2.9, label: 1 },
  { x: 7.4, y: 4.7, label: 1 },
  { x: 8.1, y: 7.4, label: 1 },
  { x: 8.7, y: 3.3, label: 1 },
  { x: 4.8, y: 3.1, label: 1 },
];

const DEFAULT_BOOST_PTS: Point1D[] = [
  { x: 1.0, y: 1.8 },
  { x: 1.8, y: 2.1 },
  { x: 2.6, y: 2.3 },
  { x: 3.5, y: 7.8 },
  { x: 4.3, y: 8.3 },
  { x: 5.2, y: 8.0 },
  { x: 6.2, y: 4.2 },
  { x: 7.1, y: 3.9 },
  { x: 8.0, y: 4.4 },
  { x: 9.0, y: 3.8 },
];

const DEFAULT_KMEANS_PTS: Point1D[] = [
  { x: 1.6, y: 2.2 },
  { x: 2.2, y: 1.6 },
  { x: 2.5, y: 2.9 },
  { x: 1.9, y: 3.1 },
  { x: 3.0, y: 2.1 },
  { x: 7.2, y: 2.0 },
  { x: 7.9, y: 2.6 },
  { x: 8.5, y: 1.8 },
  { x: 8.1, y: 3.1 },
  { x: 7.4, y: 3.3 },
  { x: 4.2, y: 7.6 },
  { x: 4.9, y: 8.3 },
  { x: 5.6, y: 7.4 },
  { x: 5.0, y: 6.8 },
  { x: 4.4, y: 8.5 },
];

const DEFAULT_PCA_PTS: Point1D[] = [
  { x: 2.0, y: 2.3 },
  { x: 2.7, y: 3.6 },
  { x: 3.4, y: 3.1 },
  { x: 4.0, y: 4.7 },
  { x: 4.6, y: 4.3 },
  { x: 5.2, y: 5.8 },
  { x: 5.8, y: 5.4 },
  { x: 6.4, y: 6.9 },
  { x: 7.1, y: 6.6 },
  { x: 7.8, y: 7.9 },
  { x: 8.3, y: 7.4 },
];

const INIT_NN_PARAMS: TinyNNParams = {
  w1: 0.75,
  b1: -0.2,
  w2: -0.55,
  b2: 1.1,
  v1: 1.05,
  v2: 0.85,
  bOut: 0.1,
};

const SEED_PRESETS: Point1D[][] = [
  [
    { x: 3.8, y: 4.4 },
    { x: 5.4, y: 4.8 },
    { x: 6.0, y: 2.2 },
  ],
  [
    { x: 2.0, y: 7.5 },
    { x: 8.2, y: 7.8 },
    { x: 5.0, y: 1.8 },
  ],
  [
    { x: 1.8, y: 1.8 },
    { x: 2.8, y: 8.0 },
    { x: 8.4, y: 5.5 },
  ],
];

// Coordinate helpers for 0..10 data space inside 560x316 SVG
const SVG_W = 560;
const SVG_H = 316;
const PAD_L = 44;
const PAD_R = 22;
const PAD_T = 20;
const PAD_B = 34;
const PLOT_W = SVG_W - PAD_L - PAD_R;
const PLOT_H = SVG_H - PAD_T - PAD_B;

const tx = (x: number) => PAD_L + (x / 10) * PLOT_W;
const ty = (y: number) => PAD_T + ((10 - y) / 10) * PLOT_H;
const fromClientToData = (svg: SVGSVGElement, clientX: number, clientY: number) => {
  const rect = svg.getBoundingClientRect();
  const sx = ((clientX - rect.left) / rect.width) * SVG_W;
  const sy = ((clientY - rect.top) / rect.height) * SVG_H;
  const x = Math.max(0.2, Math.min(9.8, ((sx - PAD_L) / PLOT_W) * 10));
  const y = Math.max(0.2, Math.min(9.8, 10 - ((sy - PAD_T) / PLOT_H) * 10));
  return { x: +x.toFixed(2), y: +y.toFixed(2) };
};

const CLUSTER_COLORS = ['#60A5FA', '#FBBF24', '#34D399'];
const CLUSTER_NAMES = ['Group A', 'Group B', 'Group C'];

function PlotAxes({ xLabel, yLabel }: { xLabel: string; yLabel: string }) {
  const ticks = [0, 2, 4, 6, 8, 10];
  return (
    <g>
      {ticks.map((t) => (
        <g key={`g-${t}`}>
          <line x1={tx(t)} y1={PAD_T} x2={tx(t)} y2={PAD_T + PLOT_H} stroke="#162033" strokeWidth="1" />
          <line x1={PAD_L} y1={ty(t)} x2={PAD_L + PLOT_W} y2={ty(t)} stroke="#162033" strokeWidth="1" />
          <text x={tx(t)} y={PAD_T + PLOT_H + 14} textAnchor="middle" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {t}
          </text>
          <text x={PAD_L - 8} y={ty(t) + 3} textAnchor="end" fill="#64748B" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
            {t}
          </text>
        </g>
      ))}
      <line x1={PAD_L} y1={PAD_T + PLOT_H} x2={PAD_L + PLOT_W} y2={PAD_T + PLOT_H} stroke="#334155" strokeWidth="1.2" />
      <line x1={PAD_L} y1={PAD_T} x2={PAD_L} y2={PAD_T + PLOT_H} stroke="#334155" strokeWidth="1.2" />
      <text x={PAD_L + PLOT_W / 2} y={SVG_H - 4} textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="DM Sans, sans-serif">
        {xLabel}
      </text>
      <text x={12} y={PAD_T + PLOT_H / 2} textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="DM Sans, sans-serif" transform={`rotate(-90 12 ${PAD_T + PLOT_H / 2})`}>
        {yLabel}
      </text>
    </g>
  );
}

/**
 * Computes clipped polygon representing the SVM margin band -1 <= w·(x-5) + b <= +1
 * inside the 0..10 data rectangle.
 */
function svmStreetPolygon(w1: number, w2: number, b: number): string {
  const sampleBoundary = (offset: number): Point1D[] => {
    const pts: Point1D[] = [];
    const push = (x: number, y: number) => {
      if (x >= -0.01 && x <= 10.01 && y >= -0.01 && y <= 10.01) {
        if (!pts.some((p) => Math.hypot(p.x - x, p.y - y) < 0.02)) {
          pts.push({ x, y });
        }
      }
    };
    if (Math.abs(w2) > 1e-4) {
      push(0, 5 + (offset - b - w1 * -5) / w2);
      push(10, 5 + (offset - b - w1 * 5) / w2);
    }
    if (Math.abs(w1) > 1e-4) {
      push(5 + (offset - b - w2 * -5) / w1, 0);
      push(5 + (offset - b - w2 * 5) / w1, 10);
    }
    return pts;
  };
  const evalAt = (x: number, y: number) => w1 * (x - 5) + w2 * (y - 5) + b;
  const corners: Point1D[] = [
    { x: 0, y: 0 },
    { x: 10, y: 0 },
    { x: 10, y: 10 },
    { x: 0, y: 10 },
  ].filter((c) => {
    const v = evalAt(c.x, c.y);
    return v >= -1 && v <= 1;
  });
  const poly = [...corners, ...sampleBoundary(1), ...sampleBoundary(-1)];
  if (poly.length < 3) return '';
  const cx = poly.reduce((a, p) => a + p.x, 0) / poly.length;
  const cy = poly.reduce((a, p) => a + p.y, 0) / poly.length;
  poly.sort((a, bPt) => Math.atan2(a.y - cy, a.x - cx) - Math.atan2(bPt.y - cy, bPt.x - cx));
  return poly.map((p) => `${tx(p.x).toFixed(1)},${ty(p.y).toFixed(1)}`).join(' ');
}

function gaussianPath1D(
  mean: number,
  variance: number,
  axis: 'x' | 'y',
  scalePx = 28
): string {
  const v = Math.max(0.25, variance);
  const peak = 1 / Math.sqrt(2 * Math.PI * v);
  const coords: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * 10;
    const g = (1 / Math.sqrt(2 * Math.PI * v)) * Math.exp(-((t - mean) ** 2) / (2 * v));
    const h = (g / peak) * scalePx;
    if (axis === 'x') {
      coords.push(`${i === 0 ? 'M' : 'L'}${tx(t).toFixed(1)},${(PAD_T + PLOT_H - h).toFixed(1)}`);
    } else {
      coords.push(`${i === 0 ? 'M' : 'L'}${(PAD_L + h).toFixed(1)},${ty(t).toFixed(1)}`);
    }
  }
  return coords.join(' ');
}

export function AlgorithmStage({
  algo,
  activeStepIdx,
  requestedStep,
  onChangeStep,
  onLiveSnapshot,
  onMasteryData,
}: AlgorithmStageProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  // Per-algorithm interactive state (start early so Play/Step visibly teaches!)
  const [linPts, setLinPts] = useState<Point1D[]>(DEFAULT_LINEAR_PTS);
  const [linLr, setLinLr] = useState(0.025);
  const [linStep, setLinStep] = useState(2);

  const [logPts, setLogPts] = useState<LabeledPoint2D[]>(DEFAULT_CLOUD_PTS);
  const [logAddLabel, setLogAddLabel] = useState<0 | 1>(1);
  const [logFocusIdx, setLogFocusIdx] = useState(6);
  const [logStep, setLogStep] = useState(4);

  const [knnPts, setKnnPts] = useState<LabeledPoint2D[]>(DEFAULT_KNN_PTS);
  const [knnQuery, setKnnQuery] = useState({ x: 5.2, y: 5.2 });
  const [knnK, setKnnK] = useState(3);

  const [treePts, setTreePts] = useState<LabeledPoint2D[]>(DEFAULT_TREE_PTS);
  const [treeAddLabel, setTreeAddLabel] = useState<0 | 1>(1);
  const [treeAxis, setTreeAxis] = useState<'x' | 'y'>('x');
  const [treeThr, setTreeThr] = useState(4.5);

  const [boostRound, setBoostRound] = useState(1);
  const [boostLr, setBoostLr] = useState(0.5);

  const [svmPts, setSvmPts] = useState<LabeledPoint2D[]>(DEFAULT_CLOUD_PTS);
  const [svmAddLabel, setSvmAddLabel] = useState<0 | 1>(1);
  const [svmW1, setSvmW1] = useState(0.42);
  const [svmW2, setSvmW2] = useState(0.42);
  const [svmB, setSvmB] = useState(0.0);

  const [nbPts] = useState<LabeledPoint2D[]>(DEFAULT_CLOUD_PTS);
  const [nbQuery, setNbQuery] = useState({ x: 5.1, y: 5.1 });

  const [kmPts, setKmPts] = useState<Point1D[]>(DEFAULT_KMEANS_PTS);
  const [kmSeedIdx, setKmSeedIdx] = useState(0);
  const [kmStep, setKmStep] = useState(0);

  const [pcaAngle, setPcaAngle] = useState(20);

  const [nnInputX, setNnInputX] = useState(2.2);
  const [nnTarget, setNnTarget] = useState(4.8);
  const [nnLr, setNnLr] = useState(0.04);
  const [nnParams, setNnParams] = useState<TinyNNParams>(INIT_NN_PARAMS);
  const [nnHistory, setNnHistory] = useState<TinyNNParams[]>([]);
  const [nnMode, setNnMode] = useState<'forward' | 'backward'>('forward');
  const [nnEpoch, setNnEpoch] = useState(0);
  const [nnActivation, setNnActivation] = useState<ActivationKind>('relu');

  const [playing, setPlaying] = useState(false);

  // Stop playback when switching algorithms
  useEffect(() => {
    setPlaying(false);
  }, [algo.id]);

  // Precompute deterministic trajectories/results
  const linFrames = useMemo(() => runLinearRegressionGD(linPts, linLr, 24), [linPts, linLr]);
  const linCurr = linFrames[Math.min(linStep, linFrames.length - 1)];
  const linNext = linStep < linFrames.length - 1 ? linFrames[linStep + 1] : null;

  const logFrames = useMemo(() => runLogisticRegressionGD(logPts, 0.7, 24), [logPts]);
  const logCurr = logFrames[Math.min(logStep, logFrames.length - 1)];
  const logNext = logStep < logFrames.length - 1 ? logFrames[logStep + 1] : null;
  const focusPt = logPts[Math.min(logFocusIdx, logPts.length - 1)] ?? logPts[0];
  const focusProb = predictLogisticProb(logCurr, focusPt.x, focusPt.y);

  const knnRes = useMemo(() => computeKNN(knnPts, knnQuery, knnK), [knnPts, knnQuery, knnK]);

  const treeEval = useMemo(() => evaluateDecisionTreeSplit(treePts, treeAxis, treeThr), [treePts, treeAxis, treeThr]);
  const treeBest = useMemo(() => findBestDecisionTreeSplit(treePts), [treePts]);
  const treeCounts = useMemo(() => {
    const left = treePts.filter((p) => p[treeAxis] <= treeThr);
    const right = treePts.filter((p) => p[treeAxis] > treeThr);
    const countAB = (arr: LabeledPoint2D[]) => ({
      a: arr.filter((p) => p.label === 0).length,
      b: arr.filter((p) => p.label === 1).length,
    });
    return { left: countAB(left), right: countAB(right), total: countAB(treePts) };
  }, [treePts, treeAxis, treeThr]);

  const boostFrames = useMemo(() => runGradientBoosting1D(DEFAULT_BOOST_PTS, 6, boostLr), [boostLr]);
  const boostCurr = boostFrames[Math.min(boostRound, boostFrames.length - 1)];

  const svmRes = useMemo(() => analyzeLinearSVM(svmPts, svmW1, svmW2, svmB), [svmPts, svmW1, svmW2, svmB]);
  const nbRes = useMemo(() => computeGaussianNaiveBayes(nbPts, nbQuery), [nbPts, nbQuery]);

  const kmFrames = useMemo(() => runKMeansFrames(kmPts, SEED_PRESETS[kmSeedIdx], 3), [kmPts, kmSeedIdx]);
  const kmCurr = kmFrames[Math.min(kmStep, kmFrames.length - 1)];
  const kmPrev = kmStep > 0 ? kmFrames[kmStep - 1] : null;

  const pcaRes = useMemo(() => computePCAProjection(DEFAULT_PCA_PTS, pcaAngle), [pcaAngle]);

  const nnTrace = useMemo(
    () => stepTinyNeuralNetWithAct(nnInputX, nnTarget, nnParams, nnLr, nnActivation),
    [nnInputX, nnTarget, nnParams, nnLr, nnActivation]
  );
  const nnLossHistory = useMemo(
    () => [
      ...nnHistory.map((p) => stepTinyNeuralNetWithAct(nnInputX, nnTarget, p, nnLr, nnActivation).loss),
      nnTrace.loss,
    ],
    [nnHistory, nnInputX, nnTarget, nnLr, nnActivation, nnTrace.loss]
  );

  // Build snapshot & push upward so right-hand walkthrough displays live math
  const snapshot: LiveAlgorithmSnapshot = useMemo(() => {
    switch (algo.id) {
      case 'linear-reg':
        return { id: 'linear-reg', points: linPts, frame: linCurr, nextFrame: linNext, lr: linLr, maxSteps: 24 };
      case 'logistic-reg':
        return { id: 'logistic-reg', points: logPts, frame: logCurr, nextFrame: logNext, focusPoint: focusPt, focusProb, lr: 0.7, maxSteps: 24 };
      case 'knn':
        return { id: 'knn', query: knnQuery, k: knnK, result: knnRes };
      case 'decision-tree':
        return { id: 'decision-tree', evalResult: treeEval, bestSplit: treeBest, leftCounts: treeCounts.left, rightCounts: treeCounts.right, totalCounts: treeCounts.total };
      case 'boosting':
        return { id: 'boosting', points: DEFAULT_BOOST_PTS, frame: boostCurr, lr: boostLr, maxRounds: 6 };
      case 'svm':
        return { id: 'svm', points: svmPts, w1: svmW1, w2: svmW2, b: svmB, analysis: svmRes };
      case 'naive-bayes':
        return { id: 'naive-bayes', query: nbQuery, stats: nbRes };
      case 'kmeans':
        return { id: 'kmeans', points: kmPts, frame: kmCurr, prevFrame: kmPrev, maxSteps: 6 };
      case 'pca':
        return { id: 'pca', angleDeg: pcaAngle, result: pcaRes };
      default:
        return { id: 'neural-net', params: nnParams, trace: nnTrace, lr: nnLr, epoch: nnEpoch, mode: nnMode, lossHistory: nnLossHistory, activation: nnActivation };
    }
  }, [
    algo.id, linPts, linCurr, linNext, linLr,
    logPts, logCurr, logNext, focusPt, focusProb,
    knnQuery, knnK, knnRes,
    treeEval, treeBest, treeCounts,
    boostCurr, boostLr,
    svmPts, svmW1, svmW2, svmB, svmRes,
    nbQuery, nbRes,
    kmPts, kmCurr, kmPrev,
    pcaAngle, pcaRes,
    nnParams, nnTrace, nnLr, nnEpoch, nnMode, nnLossHistory, nnActivation,
  ]);

  useEffect(() => {
    onLiveSnapshot(snapshot);
  }, [snapshot, onLiveSnapshot]);

  // Push full diagnostic arrays & jump handlers upward for the full-width Mastery Panels
  useEffect(() => {
    onMasteryData({
      id: algo.id,
      linPts,
      linFrames,
      linStep,
      linLr,
      onJumpLinStep: (s) => { setPlaying(false); setLinStep(s); onChangeStep(Math.min(3, Math.floor((s / 24) * 4))); },
      logPts,
      logFrames,
      logStep,
      onJumpLogStep: (s) => { setPlaying(false); setLogStep(s); onChangeStep(Math.min(3, Math.floor((s / 24) * 4))); },
      knnPts,
      knnQuery,
      knnK,
      onJumpKnnK: (k) => { setPlaying(false); setKnnK(k); },
      treePts,
      treeAxis,
      treeThr,
      treeBest,
      onJumpTreeSplit: (axis, thr) => { setPlaying(false); setTreeAxis(axis); setTreeThr(thr); },
      boostPts: DEFAULT_BOOST_PTS,
      boostFrames,
      boostRound,
      boostLr,
      onJumpBoostRound: (r) => { setPlaying(false); setBoostRound(r); },
      svmPts,
      svmW1,
      svmW2,
      svmB,
      nbQuery,
      nbStats: nbRes,
      kmPts,
      kmFrames,
      kmStep,
      onJumpKmStep: (s) => { setPlaying(false); setKmStep(s); },
      pcaPts: DEFAULT_PCA_PTS,
      pcaAngle,
      pcaRes,
      onJumpPcaAngle: (deg) => { setPlaying(false); setPcaAngle(deg); },
      nnParams,
      nnTrace,
      nnInputX,
      nnTarget,
      nnLr,
      nnEpoch,
      nnLossHistory,
      nnActivation,
      onChangeNnActivation: (kind) => { setPlaying(false); setNnActivation(kind); },
    });
  }, [
    algo.id, linPts, linFrames, linStep, linLr,
    logPts, logFrames, logStep,
    knnPts, knnQuery, knnK,
    treePts, treeAxis, treeThr, treeBest,
    boostFrames, boostRound, boostLr,
    svmPts, svmW1, svmW2, svmB,
    nbQuery, nbRes,
    kmPts, kmFrames, kmStep,
    pcaAngle, pcaRes,
    nnParams, nnTrace, nnInputX, nnTarget, nnLr, nnEpoch, nnLossHistory, nnActivation,
    onMasteryData, onChangeStep,
  ]);

  // Apply step jumps clicked from the right-hand walkthrough panel!
  useEffect(() => {
    if (!requestedStep) return;
    setPlaying(false);
    const idx = requestedStep.idx;
    if (algo.id === 'linear-reg') {
      setLinStep([0, 4, 12, 24][idx] ?? 0);
    } else if (algo.id === 'logistic-reg') {
      setLogStep([0, 4, 12, 24][idx] ?? 0);
    } else if (algo.id === 'knn') {
      setKnnK([1, 3, 5, 7][idx] ?? 3);
    } else if (algo.id === 'decision-tree') {
      if (idx === 0) { setTreeAxis('x'); setTreeThr(2.0); }
      else if (idx === 1) { setTreeAxis('y'); setTreeThr(5.0); }
      else if (idx === 2) { setTreeAxis('x'); setTreeThr(6.5); }
      else { setTreeAxis(treeBest.axis); setTreeThr(treeBest.threshold); }
    } else if (algo.id === 'boosting') {
      setBoostRound([0, 1, 3, 6][idx] ?? 0);
    } else if (algo.id === 'svm') {
      if (idx === 0) { setSvmW1(0.95); setSvmW2(0.18); setSvmB(-0.2); }
      else if (idx === 1) { setSvmW1(0.75); setSvmW2(0.75); setSvmB(0.1); }
      else if (idx === 2) { setSvmW1(0.32); setSvmW2(0.32); setSvmB(0); }
      else {
        const best = findBestLinearSVM(svmPts);
        setSvmW1(best.w1); setSvmW2(best.w2); setSvmB(best.b);
      }
    } else if (algo.id === 'kmeans') {
      setKmStep([0, 1, 2, 6][idx] ?? 0);
    } else if (algo.id === 'pca') {
      const opt = Math.round(pcaRes.optimalAngleDeg);
      setPcaAngle([0, 90, opt, (opt + 90) % 180][idx] ?? opt);
    } else if (algo.id === 'neural-net') {
      if (idx === 0 || idx === 1) setNnMode('forward');
      else setNnMode('backward');
    }
  }, [requestedStep, algo.id, treeBest.axis, treeBest.threshold, svmPts, pcaRes.optimalAngleDeg]);

  // Playback loop genuinely drives live algorithm frames across ALL 10 algorithms!
  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (algo.id === 'linear-reg') {
        setLinStep((s) => {
          const next = s >= 24 ? 0 : s + 1;
          onChangeStep(Math.min(3, Math.floor((next / 24) * 4)));
          return next;
        });
      } else if (algo.id === 'logistic-reg') {
        setLogStep((s) => {
          const next = s >= 24 ? 0 : s + 1;
          onChangeStep(Math.min(3, Math.floor((next / 24) * 4)));
          return next;
        });
      } else if (algo.id === 'knn') {
        setKnnK((k) => {
          const seq = [1, 3, 5, 7, 9];
          const next = seq[(seq.indexOf(k) + 1) % seq.length];
          onChangeStep(Math.min(3, seq.indexOf(next)));
          return next;
        });
      } else if (algo.id === 'decision-tree') {
        const nextIdx = (activeStepIdx + 1) % 4;
        onChangeStep(nextIdx);
        if (nextIdx === 0) { setTreeAxis('x'); setTreeThr(2.0); }
        else if (nextIdx === 1) { setTreeAxis('y'); setTreeThr(5.0); }
        else if (nextIdx === 2) { setTreeAxis('x'); setTreeThr(6.5); }
        else { setTreeAxis(treeBest.axis); setTreeThr(treeBest.threshold); }
      } else if (algo.id === 'boosting') {
        setBoostRound((r) => {
          const next = r >= 6 ? 0 : r + 1;
          onChangeStep(next === 0 ? 0 : next <= 2 ? 1 : next <= 4 ? 2 : 3);
          return next;
        });
      } else if (algo.id === 'svm') {
        const nextIdx = (activeStepIdx + 1) % 4;
        onChangeStep(nextIdx);
        if (nextIdx === 0) { setSvmW1(0.95); setSvmW2(0.18); setSvmB(-0.2); }
        else if (nextIdx === 1) { setSvmW1(0.75); setSvmW2(0.75); setSvmB(0.1); }
        else if (nextIdx === 2) { setSvmW1(0.32); setSvmW2(0.32); setSvmB(0); }
        else {
          const best = findBestLinearSVM(svmPts);
          setSvmW1(best.w1); setSvmW2(best.w2); setSvmB(best.b);
        }
      } else if (algo.id === 'naive-bayes') {
        onChangeStep((activeStepIdx + 1) % 4);
      } else if (algo.id === 'kmeans') {
        setKmStep((s) => {
          const next = s >= 6 ? 0 : s + 1;
          onChangeStep(next === 0 ? 0 : next % 2 === 1 ? 1 : next === 6 ? 3 : 2);
          return next;
        });
      } else if (algo.id === 'pca') {
        setPcaAngle((a) => {
          const next = (a + 12) % 180;
          const diff = Math.abs(next - pcaRes.optimalAngleDeg);
          onChangeStep(diff < 12 ? 2 : next < 45 ? 0 : next < 135 ? 1 : 3);
          return next;
        });
      } else if (algo.id === 'neural-net') {
        setNnMode('backward');
        setNnHistory((h) => [...h.slice(-19), nnParams]);
        setNnParams(nnTrace.nextParams);
        setNnEpoch((e) => e + 1);
        onChangeStep(3);
      }
    }, algo.id === 'pca' ? 350 : 750);
    return () => window.clearInterval(id);
  }, [playing, algo.id, activeStepIdx, nnParams, nnTrace.nextParams, onChangeStep, treeBest, svmPts, pcaRes.optimalAngleDeg]);

  function handleReset() {
    setPlaying(false);
    onChangeStep(0);
    if (algo.id === 'linear-reg') {
      setLinPts(DEFAULT_LINEAR_PTS);
      setLinLr(0.025);
      setLinStep(0);
    } else if (algo.id === 'logistic-reg') {
      setLogPts(DEFAULT_CLOUD_PTS);
      setLogFocusIdx(6);
      setLogStep(0);
    } else if (algo.id === 'knn') {
      setKnnPts(DEFAULT_KNN_PTS);
      setKnnQuery({ x: 5.2, y: 5.2 });
      setKnnK(3);
    } else if (algo.id === 'decision-tree') {
      setTreePts(DEFAULT_TREE_PTS);
      setTreeAxis('x');
      setTreeThr(4.5);
    } else if (algo.id === 'boosting') {
      setBoostRound(0);
      setBoostLr(0.5);
    } else if (algo.id === 'svm') {
      setSvmPts(DEFAULT_CLOUD_PTS);
      setSvmW1(0.42);
      setSvmW2(0.42);
      setSvmB(0);
    } else if (algo.id === 'naive-bayes') {
      setNbQuery({ x: 5.1, y: 5.1 });
    } else if (algo.id === 'kmeans') {
      setKmPts(DEFAULT_KMEANS_PTS);
      setKmStep(0);
    } else if (algo.id === 'pca') {
      setPcaAngle(20);
    } else if (algo.id === 'neural-net') {
      setNnParams(INIT_NN_PARAMS);
      setNnHistory([]);
      setNnEpoch(0);
      setNnMode('forward');
    }
  }

  function handleCanvasClick(e: React.MouseEvent<SVGSVGElement>) {
    if (!svgRef.current) return;
    const pt = fromClientToData(svgRef.current, e.clientX, e.clientY);
    if (algo.id === 'linear-reg') {
      setLinPts((prev) => (prev.length >= 16 ? [...prev.slice(1), pt] : [...prev, pt]));
    } else if (algo.id === 'logistic-reg') {
      setLogPts((prev) => {
        const next = prev.length >= 20
          ? [...prev.slice(1), { ...pt, label: logAddLabel }]
          : [...prev, { ...pt, label: logAddLabel }];
        setLogFocusIdx(next.length - 1);
        return next;
      });
    } else if (algo.id === 'knn') {
      setKnnQuery(pt);
    } else if (algo.id === 'decision-tree') {
      setTreePts((prev) => (prev.length >= 22 ? [...prev.slice(1), { ...pt, label: treeAddLabel }] : [...prev, { ...pt, label: treeAddLabel }]));
    } else if (algo.id === 'svm') {
      setSvmPts((prev) => (prev.length >= 22 ? [...prev.slice(1), { ...pt, label: svmAddLabel }] : [...prev, { ...pt, label: svmAddLabel }]));
    } else if (algo.id === 'naive-bayes') {
      setNbQuery(pt);
    } else if (algo.id === 'kmeans') {
      setKmPts((prev) => (prev.length >= 24 ? [...prev.slice(1), pt] : [...prev, pt]));
    }
  }

  function stepDelta(dir: -1 | 1) {
    setPlaying(false);
    if (algo.id === 'linear-reg') {
      setLinStep((s) => {
        const next = Math.max(0, Math.min(24, s + dir));
        onChangeStep(Math.min(3, Math.floor((next / 24) * 4)));
        return next;
      });
    } else if (algo.id === 'logistic-reg') {
      setLogStep((s) => {
        const next = Math.max(0, Math.min(24, s + dir));
        onChangeStep(Math.min(3, Math.floor((next / 24) * 4)));
        return next;
      });
    } else if (algo.id === 'knn') {
      const seq = [1, 3, 5, 7, 9];
      const nextIdx = Math.max(0, Math.min(seq.length - 1, seq.indexOf(knnK) + dir));
      setKnnK(seq[nextIdx]);
      onChangeStep(Math.min(3, nextIdx));
    } else if (algo.id === 'decision-tree') {
      const nextIdx = (activeStepIdx + dir + 4) % 4;
      onChangeStep(nextIdx);
      if (nextIdx === 0) { setTreeAxis('x'); setTreeThr(2.0); }
      else if (nextIdx === 1) { setTreeAxis('y'); setTreeThr(5.0); }
      else if (nextIdx === 2) { setTreeAxis('x'); setTreeThr(6.5); }
      else { setTreeAxis(treeBest.axis); setTreeThr(treeBest.threshold); }
    } else if (algo.id === 'boosting') {
      setBoostRound((r) => {
        const next = Math.max(0, Math.min(6, r + dir));
        onChangeStep(next === 0 ? 0 : next <= 2 ? 1 : next <= 4 ? 2 : 3);
        return next;
      });
    } else if (algo.id === 'svm') {
      const nextIdx = (activeStepIdx + dir + 4) % 4;
      onChangeStep(nextIdx);
      if (nextIdx === 0) { setSvmW1(0.95); setSvmW2(0.18); setSvmB(-0.2); }
      else if (nextIdx === 1) { setSvmW1(0.75); setSvmW2(0.75); setSvmB(0.1); }
      else if (nextIdx === 2) { setSvmW1(0.32); setSvmW2(0.32); setSvmB(0); }
      else {
        const best = findBestLinearSVM(svmPts);
        setSvmW1(best.w1); setSvmW2(best.w2); setSvmB(best.b);
      }
    } else if (algo.id === 'naive-bayes') {
      onChangeStep((activeStepIdx + dir + 4) % 4);
    } else if (algo.id === 'kmeans') {
      setKmStep((s) => {
        const next = Math.max(0, Math.min(6, s + dir));
        onChangeStep(next === 0 ? 0 : next % 2 === 1 ? 1 : next === 6 ? 3 : 2);
        return next;
      });
    } else if (algo.id === 'pca') {
      setPcaAngle((a) => {
        const next = (a + dir * 15 + 180) % 180;
        onChangeStep(Math.abs(next - pcaRes.optimalAngleDeg) < 12 ? 2 : next < 45 ? 0 : next < 135 ? 1 : 3);
        return next;
      });
    } else if (algo.id === 'neural-net') {
      if (dir === 1) {
        setNnMode('backward');
        setNnHistory((h) => [...h.slice(-19), nnParams]);
        setNnParams(nnTrace.nextParams);
        setNnEpoch((e) => e + 1);
        onChangeStep(3);
      } else if (nnHistory.length > 0) {
        const prev = nnHistory[nnHistory.length - 1];
        setNnHistory((h) => h.slice(0, -1));
        setNnParams(prev);
        setNnEpoch((e) => Math.max(0, e - 1));
        setNnMode('forward');
      } else {
        setNnMode('forward');
        onChangeStep(0);
      }
    }
  }

  const isClickable = algo.id !== 'boosting' && algo.id !== 'pca' && algo.id !== 'neural-net';
  const clickHint =
    algo.id === 'linear-reg'
      ? 'Click grid to add a data point · watch line & gradients update'
      : algo.id === 'logistic-reg'
      ? `Click grid to add a ${logAddLabel === 0 ? 'Group A (●)' : 'Group B (■)'} dot and inspect its probability`
      : algo.id === 'knn' || algo.id === 'naive-bayes'
      ? 'Click anywhere on the grid to move the mystery star'
      : algo.id === 'decision-tree'
      ? `Click grid to add a ${treeAddLabel === 0 ? 'Group A (●)' : 'Group B (■)'} dot and watch Gini recompute`
      : algo.id === 'svm'
      ? `Click grid to add a ${svmAddLabel === 0 ? 'Group A (●)' : 'Group B (■)'} dot and watch support vectors shift`
      : algo.id === 'kmeans'
      ? 'Click grid to drop a new unlabeled dot and re-run clustering'
      : 'Step through or drag controls below to inspect live executed math';

  function boundarySegment(
    w1: number,
    w2: number,
    b: number,
    offset: number,
    centeredScale = 1
  ): { x1: number; y1: number; x2: number; y2: number } | null {
    const pts: Point1D[] = [];
    const testX = (x: number) => {
      if (Math.abs(w2) < 1e-4) return;
      const y = 5 + ((offset - b - (w1 * (x - 5)) / centeredScale) * centeredScale) / w2;
      if (y >= 0 && y <= 10) pts.push({ x, y });
    };
    const testY = (y: number) => {
      if (Math.abs(w1) < 1e-4) return;
      const x = 5 + ((offset - b - (w2 * (y - 5)) / centeredScale) * centeredScale) / w1;
      if (x >= 0 && x <= 10) pts.push({ x, y });
    };
    testX(0); testX(10); testY(0); testY(10);
    if (pts.length < 2) return null;
    return { x1: tx(pts[0].x), y1: ty(pts[0].y), x2: tx(pts[1].x), y2: ty(pts[1].y) };
  }

  // Orthogonal staircase path for Boosting (zero diagonal ramps!)
  function buildStairPath(pts: Point1D[], values: number[]): string {
    if (pts.length === 0) return '';
    const d: string[] = [];
    for (let i = 0; i < pts.length; i++) {
      const prevX = i === 0 ? 0.4 : (pts[i - 1].x + pts[i].x) / 2;
      const nextX = i === pts.length - 1 ? 9.6 : (pts[i].x + pts[i + 1].x) / 2;
      const py = ty(values[i]);
      if (i === 0) d.push(`M${tx(prevX).toFixed(1)},${py.toFixed(1)}`);
      else d.push(`L${tx(prevX).toFixed(1)},${py.toFixed(1)}`);
      d.push(`L${tx(nextX).toFixed(1)},${py.toFixed(1)}`);
    }
    return d.join(' ');
  }

  return (
    <div className="p-4 sm:p-5 space-y-4">
      {/* Stage Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
            {algo.name} Interactive Lab
          </h3>
          <p className="text-xs text-[#94A3B8] mt-0.5">{clickHint}</p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => stepDelta(-1)}
            aria-label="Step backward"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#161E2E] border border-[#243249] text-[#CBD5E1] hover:text-white hover:border-[#60A5FA]/50 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
              playing
                ? 'bg-[#FBBF24]/18 border-[#FBBF24]/50 text-[#FCD34D]'
                : 'bg-[#60A5FA]/15 border-[#60A5FA]/45 text-[#93C5FD] hover:text-white'
            }`}
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {playing ? 'Pause' : 'Play Steps'}
          </button>
          <button
            type="button"
            onClick={() => stepDelta(1)}
            aria-label="Step forward"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#161E2E] border border-[#243249] text-[#CBD5E1] hover:text-white hover:border-[#60A5FA]/50 transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset lab"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#161E2E] border border-[#243249] text-[#94A3B8] hover:text-white hover:border-[#3A4C6B] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main SVG Canvas */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          data-testid={`algo-canvas-${algo.id}`}
          onClick={handleCanvasClick}
          className={`w-full h-auto block select-none ${isClickable ? 'cursor-crosshair' : ''}`}
        >
          <defs>
            <clipPath id="algo-plot-clip">
              <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={PLOT_H} />
            </clipPath>
            <marker id="algo-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#FFFFFF" fillOpacity="0.85" />
            </marker>
          </defs>

          {/* 1. LINEAR REGRESSION */}
          {algo.id === 'linear-reg' && (
            <>
              <PlotAxes xLabel="Input feature (x)" yLabel="Target value (y)" />
              <g clipPath="url(#algo-plot-clip)">
                {linPts.map((p, i) => {
                  const yHat = linCurr.m * p.x + linCurr.b;
                  return (
                    <g key={`lin-${i}`}>
                      <line x1={tx(p.x)} y1={ty(p.y)} x2={tx(p.x)} y2={ty(yHat)} stroke="#FB7185" strokeWidth="1.7" strokeDasharray="3 3" strokeOpacity="0.85" />
                      <circle cx={tx(p.x)} cy={ty(p.y)} r="5.2" fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.5" />
                    </g>
                  );
                })}
                <line x1={tx(0)} y1={ty(linCurr.b)} x2={tx(10)} y2={ty(linCurr.m * 10 + linCurr.b)} stroke="#FBBF24" strokeWidth="2.8" />
              </g>
              <rect x={PAD_L + 8} y={PAD_T + 6} width="248" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#FCD34D" fontSize="11" fontFamily="JetBrains Mono, monospace">
                ŷ = {linCurr.m.toFixed(2)}x + {linCurr.b.toFixed(2)} · MSE {linCurr.mse.toFixed(2)}
              </text>
            </>
          )}

          {/* 2. LOGISTIC REGRESSION */}
          {algo.id === 'logistic-reg' && (
            <>
              <PlotAxes xLabel="Feature 1 (x₁)" yLabel="Feature 2 (x₂)" />
              <g clipPath="url(#algo-plot-clip)">
                {Array.from({ length: 10 }, (_, gx) =>
                  Array.from({ length: 10 }, (_, gy) => {
                    const p = predictLogisticProb(logCurr, gx + 0.5, gy + 0.5);
                    const isB = p >= 0.5;
                    return (
                      <rect
                        key={`cell-${gx}-${gy}`}
                        x={tx(gx)}
                        y={ty(gy + 1)}
                        width={PLOT_W / 10 + 0.5}
                        height={PLOT_H / 10 + 0.5}
                        fill={isB ? '#FBBF24' : '#60A5FA'}
                        fillOpacity={Math.abs(p - 0.5) * 0.34}
                      />
                    );
                  })
                )}
                {(() => {
                  const seg = boundarySegment(logCurr.w1, logCurr.w2, logCurr.b, 0, 2.5);
                  return seg ? <line {...seg} stroke="#34D399" strokeWidth="2.6" strokeDasharray="6 4" /> : null;
                })()}
              </g>
              {logPts.map((p, i) => {
                const isFocus = i === Math.min(logFocusIdx, logPts.length - 1);
                return (
                  <g key={`lg-${i}`}>
                    {isFocus && (
                      <circle cx={tx(p.x)} cy={ty(p.y)} r="10.5" fill="none" stroke="#34D399" strokeWidth="2" />
                    )}
                    {p.label === 0 ? (
                      <circle cx={tx(p.x)} cy={ty(p.y)} r="5.5" fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.5" />
                    ) : (
                      <rect x={tx(p.x) - 5} y={ty(p.y) - 5} width="10" height="10" rx="1.5" fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.5" />
                    )}
                  </g>
                );
              })}
              <rect x={PAD_L + 8} y={PAD_T + 6} width="268" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">
                Loss {logCurr.logLoss.toFixed(2)} · Acc {Math.round(logCurr.accuracy * 100)}% · Focus P(B)={Math.round(focusProb * 100)}%
              </text>
            </>
          )}

          {/* 3. k-NEAREST NEIGHBORS (FIXED exact ellipse in data units!) */}
          {algo.id === 'knn' && (
            <>
              <PlotAxes xLabel="Feature 1 (x₁)" yLabel="Feature 2 (x₂)" />
              <g clipPath="url(#algo-plot-clip)">
                <ellipse
                  cx={tx(knnQuery.x)}
                  cy={ty(knnQuery.y)}
                  rx={(knnRes.radius / 10) * PLOT_W}
                  ry={(knnRes.radius / 10) * PLOT_H}
                  fill={knnRes.prediction === 1 ? 'rgba(251,191,36,0.09)' : 'rgba(96,165,250,0.09)'}
                  stroke={knnRes.prediction === 1 ? '#FBBF24' : '#60A5FA'}
                  strokeWidth="1.6"
                  strokeDasharray="5 4"
                />
              </g>
              {knnRes.neighbors.map((nb) => (
                <line
                  key={`ln-${nb.index}`}
                  x1={tx(knnQuery.x)}
                  y1={ty(knnQuery.y)}
                  x2={tx(nb.point.x)}
                  y2={ty(nb.point.y)}
                  stroke={nb.point.label === 1 ? '#FBBF24' : '#60A5FA'}
                  strokeWidth="1.9"
                  strokeOpacity="0.85"
                />
              ))}
              {knnPts.map((p, i) => {
                const nbRank = knnRes.neighbors.findIndex((n) => n.index === i);
                const isNb = nbRank >= 0;
                return (
                  <g key={`kn-${i}`}>
                    {p.label === 0 ? (
                      <circle cx={tx(p.x)} cy={ty(p.y)} r={isNb ? 6.8 : 4.8} fill="#60A5FA" stroke={isNb ? '#FFFFFF' : '#0A0E16'} strokeWidth={isNb ? 2 : 1.4} />
                    ) : (
                      <rect x={tx(p.x) - (isNb ? 6.2 : 4.5)} y={ty(p.y) - (isNb ? 6.2 : 4.5)} width={isNb ? 12.4 : 9} height={isNb ? 12.4 : 9} rx="1.5" fill="#FBBF24" stroke={isNb ? '#FFFFFF' : '#0A0E16'} strokeWidth={isNb ? 2 : 1.4} />
                    )}
                    {isNb && nbRank < 5 && (
                      <text
                        x={tx(p.x)}
                        y={ty(p.y) + (p.y >= knnQuery.y ? -11 : 18)}
                        textAnchor="middle"
                        fill="#F8FAFC"
                        fontSize="9"
                        fontWeight="600"
                        fontFamily="JetBrains Mono, monospace"
                        style={{ paintOrder: 'stroke' }}
                        stroke="#0A0E16"
                        strokeWidth="3"
                        strokeLinejoin="round"
                      >
                        #{nbRank + 1}
                      </text>
                    )}
                  </g>
                );
              })}
              <polygon
                points={`${tx(knnQuery.x)},${ty(knnQuery.y) - 9} ${tx(knnQuery.x) + 3},${ty(knnQuery.y) - 3} ${tx(knnQuery.x) + 9},${ty(knnQuery.y) - 2} ${tx(knnQuery.x) + 4},${ty(knnQuery.y) + 3} ${tx(knnQuery.x) + 6},${ty(knnQuery.y) + 9} ${tx(knnQuery.x)},${ty(knnQuery.y) + 5} ${tx(knnQuery.x) - 6},${ty(knnQuery.y) + 9} ${tx(knnQuery.x) - 4},${ty(knnQuery.y) + 3} ${tx(knnQuery.x) - 9},${ty(knnQuery.y) - 2} ${tx(knnQuery.x) - 3},${ty(knnQuery.y) - 3}`}
                fill="#34D399"
                stroke="#0A0E16"
                strokeWidth="1.5"
              />
              <rect x={PAD_L + 8} y={PAD_T + 6} width="268" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">
                k={knnK} → {knnRes.prediction === 0 ? 'Group A' : 'Group B'} ({knnRes.votes0}A vs {knnRes.votes1}B)
              </text>
            </>
          )}

          {/* 4. DECISION TREE */}
          {algo.id === 'decision-tree' && (
            <>
              <PlotAxes xLabel="Feature 1 (x)" yLabel="Feature 2 (y)" />
              {treeAxis === 'x' ? (
                <>
                  <rect x={tx(0)} y={PAD_T} width={tx(treeThr) - tx(0)} height={PLOT_H} fill={treeEval.leftMajority === 0 ? '#60A5FA' : '#FBBF24'} fillOpacity="0.1" />
                  <rect x={tx(treeThr)} y={PAD_T} width={tx(10) - tx(treeThr)} height={PLOT_H} fill={treeEval.rightMajority === 0 ? '#60A5FA' : '#FBBF24'} fillOpacity="0.1" />
                  <line x1={tx(treeThr)} y1={PAD_T} x2={tx(treeThr)} y2={PAD_T + PLOT_H} stroke="#34D399" strokeWidth="2.8" />
                  <text x={Math.max(PAD_L + 42, (tx(0) + tx(treeThr)) / 2)} y={PAD_T + PLOT_H - 10} textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    {treeCounts.left.a}A/{treeCounts.left.b}B · G={treeEval.leftGini.toFixed(2)}
                  </text>
                  <text x={Math.min(PAD_L + PLOT_W - 44, (tx(treeThr) + tx(10)) / 2)} y={PAD_T + PLOT_H - 10} textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    {treeCounts.right.a}A/{treeCounts.right.b}B · G={treeEval.rightGini.toFixed(2)}
                  </text>
                </>
              ) : (
                <>
                  <rect x={PAD_L} y={ty(treeThr)} width={PLOT_W} height={ty(0) - ty(treeThr)} fill={treeEval.leftMajority === 0 ? '#60A5FA' : '#FBBF24'} fillOpacity="0.1" />
                  <rect x={PAD_L} y={PAD_T} width={PLOT_W} height={ty(treeThr) - PAD_T} fill={treeEval.rightMajority === 0 ? '#60A5FA' : '#FBBF24'} fillOpacity="0.1" />
                  <line x1={PAD_L} y1={ty(treeThr)} x2={PAD_L + PLOT_W} y2={ty(treeThr)} stroke="#34D399" strokeWidth="2.8" />
                  <text x={PAD_L + PLOT_W - 10} y={Math.min(PAD_T + PLOT_H - 8, ty(treeThr) + 16)} textAnchor="end" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    Low: {treeCounts.left.a}A/{treeCounts.left.b}B · G={treeEval.leftGini.toFixed(2)}
                  </text>
                  <text x={PAD_L + PLOT_W - 10} y={Math.max(PAD_T + 38, ty(treeThr) - 8)} textAnchor="end" fill="#CBD5E1" fontSize="10" fontFamily="JetBrains Mono, monospace">
                    High: {treeCounts.right.a}A/{treeCounts.right.b}B · G={treeEval.rightGini.toFixed(2)}
                  </text>
                </>
              )}
              {treePts.map((p, i) =>
                p.label === 0 ? (
                  <circle key={`tr-${i}`} cx={tx(p.x)} cy={ty(p.y)} r="5.5" fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.5" />
                ) : (
                  <rect key={`tr-${i}`} x={tx(p.x) - 5} y={ty(p.y) - 5} width="10" height="10" rx="1.5" fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.5" />
                )
              )}
              <rect x={PAD_L + 8} y={PAD_T + 6} width="290" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">
                Weighted Gini {treeEval.weightedGini.toFixed(3)} · Drop +{treeEval.gain.toFixed(3)}
              </text>
            </>
          )}

          {/* 5. GRADIENT BOOSTING (FIXED orthogonal staircase + stump delta!) */}
          {algo.id === 'boosting' && (
            <>
              <PlotAxes xLabel="Input x" yLabel="Target y" />
              <g clipPath="url(#algo-plot-clip)">
                {/* Previous round ghost curve */}
                {boostCurr.round > 0 && (
                  <path
                    d={buildStairPath(DEFAULT_BOOST_PTS, boostCurr.prevPredictions)}
                    fill="none"
                    stroke="#64748B"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    strokeOpacity="0.65"
                  />
                )}
                {/* Active stump split vertical marker */}
                {boostCurr.stump && (
                  <line
                    x1={tx(boostCurr.stump.threshold)}
                    y1={PAD_T}
                    x2={tx(boostCurr.stump.threshold)}
                    y2={PAD_T + PLOT_H}
                    stroke="#34D399"
                    strokeWidth="1.4"
                    strokeDasharray="5 4"
                    strokeOpacity="0.7"
                  />
                )}
                {/* New crisp orthogonal staircase */}
                <path
                  d={buildStairPath(DEFAULT_BOOST_PTS, boostCurr.predictions)}
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="2.8"
                />
              </g>
              {DEFAULT_BOOST_PTS.map((p, i) => {
                const pred = boostCurr.predictions[i];
                return (
                  <g key={`bo-${i}`}>
                    <line x1={tx(p.x)} y1={ty(p.y)} x2={tx(p.x)} y2={ty(pred)} stroke="#FB7185" strokeWidth="1.9" strokeDasharray="3 2" />
                    <circle cx={tx(p.x)} cy={ty(p.y)} r="5.2" fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.5" />
                  </g>
                );
              })}
              <rect x={PAD_L + 8} y={PAD_T + 6} width="276" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#FCD34D" fontSize="11" fontFamily="JetBrains Mono, monospace">
                Round {boostCurr.round}/6 · MSE {boostCurr.mse.toFixed(2)} (from {boostCurr.prevMse.toFixed(2)})
              </text>
            </>
          )}

          {/* 6. SVM (shaded margin street + clipPath!) */}
          {algo.id === 'svm' && (
            <>
              <PlotAxes xLabel="Feature 1 (x₁)" yLabel="Feature 2 (x₂)" />
              <g clipPath="url(#algo-plot-clip)">
                {(() => {
                  const street = svmStreetPolygon(svmW1, svmW2, svmB);
                  const mid = boundarySegment(svmW1, svmW2, svmB, 0, 1);
                  const plus = boundarySegment(svmW1, svmW2, svmB, 1, 1);
                  const minus = boundarySegment(svmW1, svmW2, svmB, -1, 1);
                  return (
                    <>
                      {street && <polygon points={street} fill="rgba(52,211,153,0.10)" />}
                      {plus && <line {...plus} stroke="#34D399" strokeWidth="1.5" strokeDasharray="5 4" strokeOpacity="0.8" />}
                      {minus && <line {...minus} stroke="#34D399" strokeWidth="1.5" strokeDasharray="5 4" strokeOpacity="0.8" />}
                      {mid && <line {...mid} stroke="#FBBF24" strokeWidth="2.8" />}
                    </>
                  );
                })()}
              </g>
              {svmPts.map((p, i) => {
                const isSV = svmRes.supportIndices.includes(i);
                const isErr = svmRes.misclassifiedIndices.includes(i);
                return (
                  <g key={`sv-${i}`}>
                    {isSV && <circle cx={tx(p.x)} cy={ty(p.y)} r="10" fill="none" stroke={isErr ? '#FB7185' : '#34D399'} strokeWidth="2" />}
                    {p.label === 0 ? (
                      <circle cx={tx(p.x)} cy={ty(p.y)} r="5.2" fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.5" />
                    ) : (
                      <rect x={tx(p.x) - 5} y={ty(p.y) - 5} width="10" height="10" rx="1.5" fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.5" />
                    )}
                  </g>
                );
              })}
              <rect x={PAD_L + 8} y={PAD_T + 6} width="300" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">
                Width {svmRes.marginWidth.toFixed(2)} · {svmRes.supportIndices.length} SVs · Hinge {svmRes.hingeLoss.toFixed(2)}
              </text>
            </>
          )}

          {/* 7. NAIVE BAYES (1D marginal bell curves on axes + crosshair projections!) */}
          {algo.id === 'naive-bayes' && (
            <>
              <PlotAxes xLabel="Clue 1 (x₁)" yLabel="Clue 2 (x₂)" />
              <g clipPath="url(#algo-plot-clip)">
                {/* Marginal 1D bell curves along X and Y axes */}
                <path d={gaussianPath1D(nbRes.mu0.x, nbRes.var0.x, 'x', 28)} fill="none" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity={activeStepIdx === 1 ? '1' : '0.45'} />
                <path d={gaussianPath1D(nbRes.mu1.x, nbRes.var1.x, 'x', 28)} fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeOpacity={activeStepIdx === 1 ? '1' : '0.45'} />
                <path d={gaussianPath1D(nbRes.mu0.y, nbRes.var0.y, 'y', 28)} fill="none" stroke="#60A5FA" strokeWidth="1.5" strokeOpacity={activeStepIdx === 2 ? '1' : '0.45'} />
                <path d={gaussianPath1D(nbRes.mu1.y, nbRes.var1.y, 'y', 28)} fill="none" stroke="#FBBF24" strokeWidth="1.5" strokeOpacity={activeStepIdx === 2 ? '1' : '0.45'} />

                {/* Axis-aligned Gaussian ellipses */}
                <ellipse cx={tx(nbRes.mu0.x)} cy={ty(nbRes.mu0.y)} rx={(Math.sqrt(nbRes.var0.x) * 1.45 / 10) * PLOT_W} ry={(Math.sqrt(nbRes.var0.y) * 1.45 / 10) * PLOT_H} fill="rgba(96,165,250,0.09)" stroke="#60A5FA" strokeWidth="1.5" strokeDasharray="5 4" />
                <ellipse cx={tx(nbRes.mu1.x)} cy={ty(nbRes.mu1.y)} rx={(Math.sqrt(nbRes.var1.x) * 1.45 / 10) * PLOT_W} ry={(Math.sqrt(nbRes.var1.y) * 1.45 / 10) * PLOT_H} fill="rgba(251,191,36,0.09)" stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="5 4" />

                {/* Crosshair guides showing independent x1 and x2 evaluation */}
                <line x1={tx(nbQuery.x)} y1={ty(nbQuery.y)} x2={tx(nbQuery.x)} y2={PAD_T + PLOT_H} stroke="#34D399" strokeWidth="1.3" strokeDasharray="4 3" strokeOpacity={activeStepIdx === 1 || activeStepIdx === 3 ? '0.95' : '0.5'} />
                <line x1={tx(nbQuery.x)} y1={ty(nbQuery.y)} x2={PAD_L} y2={ty(nbQuery.y)} stroke="#34D399" strokeWidth="1.3" strokeDasharray="4 3" strokeOpacity={activeStepIdx === 2 || activeStepIdx === 3 ? '0.95' : '0.5'} />
              </g>
              {nbPts.map((p, i) =>
                p.label === 0 ? (
                  <circle key={`nb-${i}`} cx={tx(p.x)} cy={ty(p.y)} r="4.8" fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.4" />
                ) : (
                  <rect key={`nb-${i}`} x={tx(p.x) - 4.5} y={ty(p.y) - 4.5} width="9" height="9" rx="1.5" fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.4" />
                )
              )}
              <polygon
                points={`${tx(nbQuery.x)},${ty(nbQuery.y) - 9} ${tx(nbQuery.x) + 3},${ty(nbQuery.y) - 3} ${tx(nbQuery.x) + 9},${ty(nbQuery.y) - 2} ${tx(nbQuery.x) + 4},${ty(nbQuery.y) + 3} ${tx(nbQuery.x) + 6},${ty(nbQuery.y) + 9} ${tx(nbQuery.x)},${ty(nbQuery.y) + 5} ${tx(nbQuery.x) - 6},${ty(nbQuery.y) + 9} ${tx(nbQuery.x) - 4},${ty(nbQuery.y) + 3} ${tx(nbQuery.x) - 9},${ty(nbQuery.y) - 2} ${tx(nbQuery.x) - 3},${ty(nbQuery.y) - 3}`}
                fill="#34D399"
                stroke="#0A0E16"
                strokeWidth="1.5"
              />
              <rect x={PAD_L + 8} y={PAD_T + 6} width="268" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">
                P(A) {Math.round(nbRes.post0 * 100)}% · P(B) {Math.round(nbRes.post1 * 100)}%
              </text>
            </>
          )}

          {/* 8. K-MEANS (ghost old centroids + motion arrows!) */}
          {algo.id === 'kmeans' && (
            <>
              <PlotAxes xLabel="Feature 1 (x₁)" yLabel="Feature 2 (x₂)" />
              {kmPts.map((p, i) => {
                const cIdx = kmCurr.assignments[i];
                const c = kmCurr.centroids[cIdx];
                return (
                  <g key={`km-${i}`}>
                    <line x1={tx(p.x)} y1={ty(p.y)} x2={tx(c.x)} y2={ty(c.y)} stroke={CLUSTER_COLORS[cIdx]} strokeWidth="1.15" strokeOpacity="0.45" />
                    <circle cx={tx(p.x)} cy={ty(p.y)} r="5.2" fill={CLUSTER_COLORS[cIdx]} stroke="#0A0E16" strokeWidth="1.4" />
                  </g>
                );
              })}
              {/* Motion trails showing where centroids walked */}
              {kmPrev && kmCurr.centroids.map((c, k) => {
                const prev = kmPrev.centroids[k];
                const dist = Math.hypot(c.x - prev.x, c.y - prev.y);
                if (dist < 0.08) return null;
                return (
                  <g key={`mv-${k}`}>
                    <polygon points={`${tx(prev.x)},${ty(prev.y) - 7} ${tx(prev.x) + 7},${ty(prev.y)} ${tx(prev.x)},${ty(prev.y) + 7} ${tx(prev.x) - 7},${ty(prev.y)}`} fill="none" stroke={CLUSTER_COLORS[k]} strokeWidth="1.5" strokeDasharray="3 2" strokeOpacity="0.7" />
                    <line x1={tx(prev.x)} y1={ty(prev.y)} x2={tx(c.x)} y2={ty(c.y)} stroke="#FFFFFF" strokeWidth="1.6" strokeOpacity="0.8" markerEnd="url(#algo-arrow)" />
                  </g>
                );
              })}
              {kmCurr.centroids.map((c, k) => (
                <g key={`ct-${k}`}>
                  <polygon points={`${tx(c.x)},${ty(c.y) - 9} ${tx(c.x) + 9},${ty(c.y)} ${tx(c.x)},${ty(c.y) + 9} ${tx(c.x) - 9},${ty(c.y)}`} fill={CLUSTER_COLORS[k]} stroke="#FFFFFF" strokeWidth="2" />
                  <text
                    x={tx(c.x)}
                    y={ty(c.y) - 13}
                    textAnchor="middle"
                    fill="#F8FAFC"
                    fontSize="10"
                    fontWeight="600"
                    fontFamily="DM Sans, sans-serif"
                    style={{ paintOrder: 'stroke' }}
                    stroke="#0A0E16"
                    strokeWidth="3.5"
                    strokeLinejoin="round"
                  >
                    {CLUSTER_NAMES[k]}
                  </text>
                </g>
              ))}
              <rect x={PAD_L + 8} y={PAD_T + 6} width="265" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#E6EBF5" fontSize="11" fontFamily="JetBrains Mono, monospace">
                {kmCurr.phase.toUpperCase()} · Inertia {kmCurr.inertia.toFixed(1)}
              </text>
            </>
          )}

          {/* 9. PCA */}
          {algo.id === 'pca' && (
            <>
              <PlotAxes xLabel="Measurement 1" yLabel="Measurement 2" />
              <g clipPath="url(#algo-plot-clip)">
                {(() => {
                  const rad = (pcaAngle * Math.PI) / 180;
                  const ux = Math.cos(rad);
                  const uy = Math.sin(rad);
                  return (
                    <line x1={tx(pcaRes.mean.x - ux * 5.2)} y1={ty(pcaRes.mean.y - uy * 5.2)} x2={tx(pcaRes.mean.x + ux * 5.2)} y2={ty(pcaRes.mean.y + uy * 5.2)} stroke="#34D399" strokeWidth="2.5" />
                  );
                })()}
              </g>
              {DEFAULT_PCA_PTS.map((p, i) => {
                const proj = pcaRes.projections[i];
                return (
                  <g key={`pc-${i}`}>
                    <line x1={tx(p.x)} y1={ty(p.y)} x2={tx(proj.x)} y2={ty(proj.y)} stroke="#FB7185" strokeWidth="1.5" strokeDasharray="3 2" />
                    <circle cx={tx(proj.x)} cy={ty(proj.y)} r="3.6" fill="#34D399" />
                    <circle cx={tx(p.x)} cy={ty(p.y)} r="5" fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.4" />
                  </g>
                );
              })}
              <circle cx={tx(pcaRes.mean.x)} cy={ty(pcaRes.mean.y)} r="5.5" fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.5" />
              <rect x={PAD_L + 8} y={PAD_T + 6} width="268" height="24" rx="6" fill="rgba(17,23,36,0.92)" />
              <text x={PAD_L + 18} y={PAD_T + 22} fill="#6EE7B7" fontSize="11" fontFamily="JetBrains Mono, monospace">
                Kept: {Math.round(pcaRes.keptRatio * 100)}% (best {Math.round(pcaRes.optimalAngleDeg)}°)
              </text>
            </>
          )}

          {/* 10. TINY NEURAL NET + BACKPROP (exact border-anchored arrows & z/h inside!) */}
          {algo.id === 'neural-net' && (
            <>
              <line x1="98" y1="146" x2="218" y2="92" stroke={nnMode === 'backward' ? '#FB7185' : '#60A5FA'} strokeWidth="2.4" />
              <line x1="98" y1="170" x2="218" y2="224" stroke={nnMode === 'backward' ? '#FB7185' : '#60A5FA'} strokeWidth="2.4" />
              <line x1="306" y1="92" x2="400" y2="146" stroke={nnMode === 'backward' ? '#FB7185' : '#FBBF24'} strokeWidth="2.4" />
              <line x1="306" y1="224" x2="400" y2="170" stroke={nnMode === 'backward' ? '#FB7185' : '#FBBF24'} strokeWidth="2.4" />
              <line x1="458" y1="158" x2="486" y2="158" stroke="#FB7185" strokeWidth="2.4" />

              <text x="150" y="106" textAnchor="middle" fill={nnMode === 'backward' ? '#FDA4AF' : '#93C5FD'} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                {nnMode === 'backward' ? `∂=${nnTrace.dL_dw1.toFixed(2)}` : `w₁=${nnParams.w1.toFixed(2)}`}
              </text>
              <text x="150" y="218" textAnchor="middle" fill={nnMode === 'backward' ? '#FDA4AF' : '#93C5FD'} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                {nnMode === 'backward' ? `∂=${nnTrace.dL_dw2.toFixed(2)}` : `w₂=${nnParams.w2.toFixed(2)}`}
              </text>
              <text x="358" y="106" textAnchor="middle" fill={nnMode === 'backward' ? '#FDA4AF' : '#FCD34D'} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                {nnMode === 'backward' ? `∂=${nnTrace.dL_dv1.toFixed(2)}` : `v₁=${nnParams.v1.toFixed(2)}`}
              </text>
              <text x="358" y="218" textAnchor="middle" fill={nnMode === 'backward' ? '#FDA4AF' : '#FCD34D'} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
                {nnMode === 'backward' ? `∂=${nnTrace.dL_dv2.toFixed(2)}` : `v₂=${nnParams.v2.toFixed(2)}`}
              </text>

              <circle cx="72" cy="158" r="28" fill="#132238" stroke="#60A5FA" strokeWidth="2.2" />
              <text x="72" y="153" textAnchor="middle" fill="#93C5FD" fontSize="10" fontFamily="DM Sans, sans-serif">Input x</text>
              <text x="72" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">{nnInputX.toFixed(1)}</text>

              <rect x="218" y="60" width="88" height="64" rx="12" fill="#1A221F" stroke={nnTrace.h1 > 0 ? '#34D399' : '#475569'} strokeWidth="2" />
              <text x="262" y="79" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">z₁={nnTrace.z1.toFixed(2)}</text>
              <text x="262" y="99" textAnchor="middle" fill={nnTrace.h1 > 0 ? '#6EE7B7' : '#64748B'} fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">h₁={nnTrace.h1.toFixed(2)}</text>
              <text x="262" y="114" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="DM Sans, sans-serif">
                {nnActivation === 'relu'
                  ? `RELU ${nnTrace.dh1 === 1 ? 'ON' : 'FLAT'}`
                  : `${nnActivation.toUpperCase()} σ′=${nnTrace.dh1.toFixed(2)}`}
              </text>

              <rect x="218" y="192" width="88" height="64" rx="12" fill="#1A221F" stroke={nnTrace.h2 > 0 ? '#34D399' : '#475569'} strokeWidth="2" />
              <text x="262" y="211" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontFamily="JetBrains Mono, monospace">z₂={nnTrace.z2.toFixed(2)}</text>
              <text x="262" y="231" textAnchor="middle" fill={nnTrace.h2 > 0 ? '#6EE7B7' : '#64748B'} fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">h₂={nnTrace.h2.toFixed(2)}</text>
              <text x="262" y="246" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="DM Sans, sans-serif">
                {nnActivation === 'relu'
                  ? `RELU ${nnTrace.dh2 === 1 ? 'ON' : 'FLAT'}`
                  : `${nnActivation.toUpperCase()} σ′=${nnTrace.dh2.toFixed(2)}`}
              </text>

              <circle cx="428" cy="158" r="30" fill="#102922" stroke="#34D399" strokeWidth="2.2" />
              <text x="428" y="152" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">Guess ŷ</text>
              <text x="428" y="170" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="600" fontFamily="JetBrains Mono, monospace">{nnTrace.yHat.toFixed(2)}</text>

              <rect x="486" y="128" width="58" height="60" rx="10" fill="#2A151B" stroke="#FB7185" strokeWidth="2" />
              <text x="515" y="150" textAnchor="middle" fill="#FDA4AF" fontSize="10" fontFamily="DM Sans, sans-serif">Loss</text>
              <text x="515" y="171" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">{nnTrace.loss.toFixed(2)}</text>

              <text x="280" y="28" textAnchor="middle" fill={nnMode === 'backward' ? '#FDA4AF' : '#6EE7B7'} fontSize="11.5" fontFamily="JetBrains Mono, monospace">
                {nnMode === 'backward'
                  ? `← Backprop gradients active · Step ${nnEpoch} · Target ${nnTarget.toFixed(1)}`
                  : `→ Forward pass active · Step ${nnEpoch} · Target ${nnTarget.toFixed(1)}`}
              </text>
              <text x="280" y="295" textAnchor="middle" fill="#94A3B8" fontSize="10.5" fontFamily="DM Sans, sans-serif">
                Flat activation slopes block or shrink gradient blame from flowing backward
              </text>
            </>
          )}
        </svg>
      </div>

      {/* Contextual Interactive Controls Below Stage */}
      <div className="space-y-3">
        {algo.id === 'linear-reg' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="algo-lin-step" className="text-[#FCD34D]">Gradient descent step</label>
                <span className="font-mono text-white tabular-nums">{linStep} / 24</span>
              </div>
              <input id="algo-lin-step" type="range" min={0} max={24} step={1} value={linStep} onChange={(e) => setLinStep(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
            <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="algo-lin-lr" className="text-[#93C5FD]">Learning rate (η)</label>
                <span className="font-mono text-white tabular-nums">{linLr.toFixed(3)}</span>
              </div>
              <input id="algo-lin-lr" type="range" min={0.005} max={0.04} step={0.002} value={linLr} onChange={(e) => setLinLr(Number(e.target.value))} style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
          </div>
        )}

        {algo.id === 'logistic-reg' && (
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex-1 min-w-[210px] p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="algo-log-step" className="text-[#6EE7B7]">Training step</label>
                <span className="font-mono text-white tabular-nums">{logStep} / 24</span>
              </div>
              <input id="algo-log-step" type="range" min={0} max={24} step={1} value={logStep} onChange={(e) => setLogStep(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
            <div className="flex items-center gap-1.5 p-1 rounded-lg bg-[#0D131F] border border-[#1E293B]">
              <button type="button" onClick={() => setLogAddLabel(0)} className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap ${logAddLabel === 0 ? 'bg-[#60A5FA]/20 text-[#93C5FD]' : 'text-[#94A3B8]'}`}>
                Add Group A (●)
              </button>
              <button type="button" onClick={() => setLogAddLabel(1)} className={`px-3 py-1.5 rounded-md font-medium whitespace-nowrap ${logAddLabel === 1 ? 'bg-[#FBBF24]/20 text-[#FCD34D]' : 'text-[#94A3B8]'}`}>
                Add Group B (■)
              </button>
            </div>
          </div>
        )}

        {algo.id === 'knn' && (
          <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
            <div className="flex justify-between">
              <label htmlFor="algo-knn-k" className="text-[#6EE7B7]">Neighbors voting (k)</label>
              <span className="font-mono text-white tabular-nums">k = {knnK} · Confidence {Math.round(knnRes.confidence * 100)}%</span>
            </div>
            <input id="algo-knn-k" type="range" min={1} max={9} step={2} value={knnK} onChange={(e) => setKnnK(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
          </div>
        )}

        {algo.id === 'decision-tree' && (
          <div className="flex flex-wrap items-center gap-2.5 text-xs">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D131F] border border-[#1E293B]">
              <button type="button" onClick={() => setTreeAxis('x')} className={`px-2.5 py-1.5 rounded-md font-medium ${treeAxis === 'x' ? 'bg-[#60A5FA]/20 text-[#93C5FD]' : 'text-[#94A3B8]'}`}>Cut X</button>
              <button type="button" onClick={() => setTreeAxis('y')} className={`px-2.5 py-1.5 rounded-md font-medium ${treeAxis === 'y' ? 'bg-[#60A5FA]/20 text-[#93C5FD]' : 'text-[#94A3B8]'}`}>Cut Y</button>
            </div>
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D131F] border border-[#1E293B]">
              <button type="button" onClick={() => setTreeAddLabel(0)} className={`px-2 py-1.5 rounded-md font-medium ${treeAddLabel === 0 ? 'bg-[#60A5FA]/20 text-[#93C5FD]' : 'text-[#94A3B8]'}`}>+●</button>
              <button type="button" onClick={() => setTreeAddLabel(1)} className={`px-2 py-1.5 rounded-md font-medium ${treeAddLabel === 1 ? 'bg-[#FBBF24]/20 text-[#FCD34D]' : 'text-[#94A3B8]'}`}>+■</button>
            </div>
            <div className="flex-1 min-w-[160px] p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
              <div className="flex justify-between">
                <label htmlFor="algo-tree-thr" className="text-[#6EE7B7]">Split ({treeAxis})</label>
                <span className="font-mono text-white tabular-nums">{treeThr.toFixed(2)}</span>
              </div>
              <input id="algo-tree-thr" type="range" min={1} max={9} step={0.25} value={treeThr} onChange={(e) => setTreeThr(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
            <button
              type="button"
              onClick={() => {
                setTreeAxis(treeBest.axis);
                setTreeThr(treeBest.threshold);
                onChangeStep(3);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#34D399]/18 border border-[#34D399]/45 text-[#6EE7B7] font-medium hover:brightness-110 transition-all whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Snap to Best Split
            </button>
          </div>
        )}

        {algo.id === 'boosting' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="algo-bo-r" className="text-[#FCD34D]">Boosting round (trees added)</label>
                <span className="font-mono text-white tabular-nums">{boostRound} / 6</span>
              </div>
              <input id="algo-bo-r" type="range" min={0} max={6} step={1} value={boostRound} onChange={(e) => setBoostRound(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
            <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="algo-bo-lr" className="text-[#93C5FD]">Shrinkage / learning rate (η)</label>
                <span className="font-mono text-white tabular-nums">{boostLr.toFixed(2)}</span>
              </div>
              <input id="algo-bo-lr" type="range" min={0.1} max={1.0} step={0.1} value={boostLr} onChange={(e) => setBoostLr(Number(e.target.value))} style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
          </div>
        )}

        {algo.id === 'svm' && (
          <div className="space-y-2.5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="algo-svm-w1" className="text-[#FCD34D]">Weight w₁</label>
                  <span className="font-mono text-white tabular-nums">{svmW1.toFixed(2)}</span>
                </div>
                <input id="algo-svm-w1" type="range" min={0.1} max={1.2} step={0.04} value={svmW1} onChange={(e) => setSvmW1(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
              </div>
              <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="algo-svm-w2" className="text-[#FCD34D]">Weight w₂</label>
                  <span className="font-mono text-white tabular-nums">{svmW2.toFixed(2)}</span>
                </div>
                <input id="algo-svm-w2" type="range" min={0.1} max={1.2} step={0.04} value={svmW2} onChange={(e) => setSvmW2(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
              </div>
              <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="algo-svm-b" className="text-[#93C5FD]">Offset b</label>
                  <span className="font-mono text-white tabular-nums">{svmB.toFixed(2)}</span>
                </div>
                <input id="algo-svm-b" type="range" min={-2} max={2} step={0.1} value={svmB} onChange={(e) => setSvmB(Number(e.target.value))} style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties} className="w-full atlas-slider" />
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D131F] border border-[#1E293B]">
                <button type="button" onClick={() => setSvmAddLabel(0)} className={`px-2.5 py-1 rounded-md font-medium ${svmAddLabel === 0 ? 'bg-[#60A5FA]/20 text-[#93C5FD]' : 'text-[#94A3B8]'}`}>Add A (●)</button>
                <button type="button" onClick={() => setSvmAddLabel(1)} className={`px-2.5 py-1 rounded-md font-medium ${svmAddLabel === 1 ? 'bg-[#FBBF24]/20 text-[#FCD34D]' : 'text-[#94A3B8]'}`}>Add B (■)</button>
              </div>
              <button
                type="button"
                onClick={() => {
                  const best = findBestLinearSVM(svmPts);
                  setSvmW1(best.w1); setSvmW2(best.w2); setSvmB(best.b);
                  onChangeStep(3);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#34D399]/18 border border-[#34D399]/45 text-[#6EE7B7] font-medium hover:brightness-110 transition-all whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Snap to Max Margin
              </button>
            </div>
          </div>
        )}

        {algo.id === 'naive-bayes' && (
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] flex items-center justify-between">
              <span className="text-[#93C5FD]">Group A posterior</span>
              <span className="font-mono text-white font-semibold tabular-nums">{(nbRes.post0 * 100).toFixed(1)}%</span>
            </div>
            <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] flex items-center justify-between">
              <span className="text-[#FCD34D]">Group B posterior</span>
              <span className="font-mono text-white font-semibold tabular-nums">{(nbRes.post1 * 100).toFixed(1)}%</span>
            </div>
          </div>
        )}

        {algo.id === 'kmeans' && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex-1 min-w-[210px] p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="algo-km-step" className="text-[#6EE7B7]">Iteration step</label>
                <span className="font-mono text-white tabular-nums">Step {kmStep} / 6 ({kmCurr.phase})</span>
              </div>
              <input id="algo-km-step" type="range" min={0} max={6} step={1} value={kmStep} onChange={(e) => setKmStep(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
            <button
              type="button"
              onClick={() => {
                setKmSeedIdx((s) => (s + 1) % SEED_PRESETS.length);
                setKmStep(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#161E2E] border border-[#243249] text-[#CBD5E1] hover:text-white hover:border-[#60A5FA]/50 transition-colors whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Shuffle Seeds
            </button>
          </div>
        )}

        {algo.id === 'pca' && (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex-1 min-w-[210px] p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
              <div className="flex justify-between">
                <label htmlFor="algo-pca-ang" className="text-[#6EE7B7]">Projection camera angle</label>
                <span className="font-mono text-white tabular-nums">{pcaAngle}° · {Math.round(pcaRes.keptRatio * 100)}% kept</span>
              </div>
              <input id="algo-pca-ang" type="range" min={0} max={180} step={1} value={pcaAngle} onChange={(e) => setPcaAngle(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
            </div>
            <button
              type="button"
              onClick={() => {
                setPcaAngle(Math.round(pcaRes.optimalAngleDeg));
                onChangeStep(2);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#34D399]/18 border border-[#34D399]/45 text-[#6EE7B7] font-medium hover:brightness-110 transition-all whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Snap to Optimal PCA
            </button>
          </div>
        )}

        {algo.id === 'neural-net' && (
          <div className="space-y-2.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0D131F] border border-[#1E293B]">
                <button type="button" onClick={() => setNnMode('forward')} className={`px-3 py-1.5 rounded-md font-medium ${nnMode === 'forward' ? 'bg-[#34D399]/20 text-[#6EE7B7]' : 'text-[#94A3B8]'}`}>
                  Forward Pass →
                </button>
                <button type="button" onClick={() => setNnMode('backward')} className={`px-3 py-1.5 rounded-md font-medium ${nnMode === 'backward' ? 'bg-[#FB7185]/20 text-[#FDA4AF]' : 'text-[#94A3B8]'}`}>
                  ← Backward Blame
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setNnMode('backward');
                  setNnHistory((h) => [...h.slice(-19), nnParams]);
                  setNnParams(nnTrace.nextParams);
                  setNnEpoch((e) => e + 1);
                  onChangeStep(3);
                }}
                className="px-3.5 py-1.5 rounded-lg bg-[#FBBF24]/18 border border-[#FBBF24]/50 text-[#FCD34D] font-semibold hover:brightness-110 transition-all whitespace-nowrap"
              >
                Take 1 Training Step
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="algo-nn-x" className="text-[#93C5FD]">Input x</label>
                  <span className="font-mono text-white tabular-nums">{nnInputX.toFixed(1)}</span>
                </div>
                <input id="algo-nn-x" type="range" min={0.5} max={4} step={0.1} value={nnInputX} onChange={(e) => setNnInputX(Number(e.target.value))} style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties} className="w-full atlas-slider" />
              </div>
              <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="algo-nn-t" className="text-[#6EE7B7]">Target y</label>
                  <span className="font-mono text-white tabular-nums">{nnTarget.toFixed(1)}</span>
                </div>
                <input id="algo-nn-t" type="range" min={0.5} max={8} step={0.1} value={nnTarget} onChange={(e) => setNnTarget(Number(e.target.value))} style={{ '--slider-accent': '#34D399' } as React.CSSProperties} className="w-full atlas-slider" />
              </div>
              <div className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
                <div className="flex justify-between">
                  <label htmlFor="algo-nn-lr" className="text-[#FCD34D]">Rate η</label>
                  <span className="font-mono text-white tabular-nums">{nnLr.toFixed(2)}</span>
                </div>
                <input id="algo-nn-lr" type="range" min={0.01} max={0.1} step={0.01} value={nnLr} onChange={(e) => setNnLr(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Live Executed Math Panel */}
      <AlgorithmLiveTrace snapshot={snapshot} />
    </div>
  );
}
