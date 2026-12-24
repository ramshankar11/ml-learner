import { ReviewLinks } from '../engine/ReviewLinks';
import { getLessonById } from '../../data/curriculum';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, BookOpen, GitCompare, Layers, Sparkles } from 'lucide-react';
import {
  ALGORITHM_FAMILIES,
  ALGORITHMS_CATALOG,
  type AlgorithmFamily,
  type AlgorithmSpec,
} from '../../data/algorithmsCatalog';
import { ALGORITHMS_MASTERY } from '../../data/algorithmsMastery';
import {
  buildBoostingJourney,
  buildDecisionTreeJourney,
  buildKMeansJourney,
  buildKNNJourney,
  buildLinearJourney,
  buildLogisticJourney,
  buildNaiveBayesJourney,
  buildNeuralNetJourney,
  buildPCAJourney,
  buildSVMJourney,
  buildTransformerJourney,
  type RecordJourney,
} from '../../math/recordJourney';
import { Latex } from '../engine/Latex';
import { MathSymbol } from '../engine/MathSymbol';
import { AlgorithmCompareTable } from './AlgorithmCompareTable';
import {
  getLiveStepReadout,
  type LiveAlgorithmSnapshot,
} from './AlgorithmLiveTrace';
import {
  AlgorithmMasteryPanels,
  type MasteryDiagnosticData,
} from './AlgorithmMasteryPanels';
import { AlgorithmRecordJourney } from './AlgorithmRecordJourney';
import { AlgorithmStage } from './AlgorithmStage';
import {
  TransformerLabStage,
  type TransformerLiveSnapshot,
} from './TransformerLabStage';

interface AlgorithmsLabViewProps {
  initialAlgorithmId?: string | null;
  onOpenLesson: (lessonId: number) => void;
}

type DetailTab = 'pipeline' | 'hyper' | 'why' | 'vs' | 'ai';

export function AlgorithmsLabView({
  initialAlgorithmId,
  onOpenLesson,
}: AlgorithmsLabViewProps) {
  const [familyFilter, setFamilyFilter] = useState<'All' | AlgorithmFamily>('All');
  const [showCompareAll, setShowCompareAll] = useState(false);
  const [selectedId, setSelectedId] = useState<AlgorithmSpec['id']>(() => {
    const found = ALGORITHMS_CATALOG.find((a) => a.id === initialAlgorithmId);
    return found ? found.id : 'linear-reg';
  });
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [requestedStep, setRequestedStep] = useState<{ idx: number; seq: number } | null>(null);
  const [liveSnapshot, setLiveSnapshot] = useState<LiveAlgorithmSnapshot | null>(null);
  const [masteryData, setMasteryData] = useState<MasteryDiagnosticData | null>(null);
  const [transformerSnap, setTransformerSnap] = useState<TransformerLiveSnapshot | null>(null);
  const [selectedRowIdx, setSelectedRowIdx] = useState<number>(0);
  const [detailTab, setDetailTab] = useState<DetailTab>('pipeline');

  const handleLiveSnapshot = useCallback((snap: LiveAlgorithmSnapshot) => {
    setLiveSnapshot(snap);
  }, []);

  const handleMasteryData = useCallback((data: MasteryDiagnosticData) => {
    setMasteryData(data);
  }, []);

  const handleTransformerSnapshot = useCallback((snap: TransformerLiveSnapshot) => {
    setTransformerSnap(snap);
  }, []);

  useEffect(() => {
    if (!initialAlgorithmId) return;
    const found = ALGORITHMS_CATALOG.find((a) => a.id === initialAlgorithmId);
    if (found) {
      setSelectedId(found.id);
      setShowCompareAll(false);
      setActiveStepIdx(0);
      setRequestedStep(null);
      setLiveSnapshot(null);
      setMasteryData(null);
      setTransformerSnap(null);
      setSelectedRowIdx(found.id === 'transformer' ? 4 : 0);
    }
  }, [initialAlgorithmId]);

  const visibleAlgos =
    familyFilter === 'All'
      ? ALGORITHMS_CATALOG
      : ALGORITHMS_CATALOG.filter((a) => a.family === familyFilter);

  const activeAlgo =
    ALGORITHMS_CATALOG.find((a) => a.id === selectedId) ?? ALGORITHMS_CATALOG[0];
  const masterySpec = ALGORITHMS_MASTERY[activeAlgo.id];
  const matchedSnapshot = liveSnapshot?.id === activeAlgo.id ? liveSnapshot : null;
  const matchedMastery = masteryData?.id === activeAlgo.id ? masteryData : null;

  const activeJourney: RecordJourney | null = useMemo(() => {
    if (activeAlgo.id === 'transformer') {
      if (!transformerSnap) return null;
      return buildTransformerJourney(
        transformerSnap.trace,
        transformerSnap.headIdx,
        transformerSnap.causalMask,
        selectedRowIdx,
        transformerSnap.trainStepCount
      );
    }
    if (!matchedMastery) return null;
    switch (activeAlgo.id) {
      case 'linear-reg': {
        const pts = matchedMastery.linPts;
        const fr = matchedMastery.linFrames?.[matchedMastery.linStep ?? 0];
        if (!pts || !fr) return null;
        return buildLinearJourney(pts, fr, matchedMastery.linLr ?? 0.025, selectedRowIdx);
      }
      case 'logistic-reg': {
        const pts = matchedMastery.logPts;
        const fr = matchedMastery.logFrames?.[matchedMastery.logStep ?? 0];
        if (!pts || !fr) return null;
        return buildLogisticJourney(pts, fr, 0.7, selectedRowIdx);
      }
      case 'knn': {
        if (!matchedMastery.knnPts || !matchedMastery.knnQuery) return null;
        return buildKNNJourney(
          matchedMastery.knnPts,
          matchedMastery.knnQuery,
          matchedMastery.knnK ?? 3,
          selectedRowIdx
        );
      }
      case 'decision-tree': {
        if (!matchedMastery.treePts || !matchedMastery.treeBest) return null;
        return buildDecisionTreeJourney(
          matchedMastery.treePts,
          matchedMastery.treeAxis ?? 'x',
          matchedMastery.treeThr ?? 4.5,
          matchedMastery.treeBest,
          selectedRowIdx
        );
      }
      case 'boosting': {
        const pts = matchedMastery.boostPts;
        const fr = matchedMastery.boostFrames?.[matchedMastery.boostRound ?? 0];
        if (!pts || !fr) return null;
        return buildBoostingJourney(pts, fr, matchedMastery.boostLr ?? 0.5, selectedRowIdx);
      }
      case 'svm': {
        if (!matchedMastery.svmPts) return null;
        return buildSVMJourney(
          matchedMastery.svmPts,
          matchedMastery.svmW1 ?? 0.42,
          matchedMastery.svmW2 ?? 0.42,
          matchedMastery.svmB ?? 0,
          selectedRowIdx
        );
      }
      case 'naive-bayes': {
        if (!matchedMastery.nbQuery || !matchedMastery.nbStats) return null;
        return buildNaiveBayesJourney(matchedMastery.nbQuery, matchedMastery.nbStats);
      }
      case 'kmeans': {
        const pts = matchedMastery.kmPts;
        const step = matchedMastery.kmStep ?? 0;
        const fr = matchedMastery.kmFrames?.[step];
        const prev = step > 0 ? matchedMastery.kmFrames?.[step - 1] ?? null : null;
        if (!pts || !fr) return null;
        return buildKMeansJourney(pts, fr, prev, selectedRowIdx);
      }
      case 'pca': {
        if (!matchedMastery.pcaPts || !matchedMastery.pcaRes) return null;
        return buildPCAJourney(
          matchedMastery.pcaPts,
          matchedMastery.pcaAngle ?? 20,
          matchedMastery.pcaRes,
          selectedRowIdx
        );
      }
      case 'neural-net': {
        if (!matchedMastery.nnParams || !matchedMastery.nnTrace) return null;
        return buildNeuralNetJourney(
          matchedMastery.nnParams,
          matchedMastery.nnTrace,
          matchedMastery.nnLr ?? 0.08,
          matchedMastery.nnEpoch ?? 0,
          matchedMastery.nnActivation ?? 'relu'
        );
      }
      default:
        return null;
    }
  }, [activeAlgo.id, matchedMastery, transformerSnap, selectedRowIdx]);

  function handleSelectAlgo(id: AlgorithmSpec['id']) {
    setSelectedId(id);
    setShowCompareAll(false);
    setActiveStepIdx(id === 'transformer' ? 2 : 0);
    setRequestedStep(null);
    setLiveSnapshot(null);
    setMasteryData(null);
    setTransformerSnap(null);
    setSelectedRowIdx(id === 'transformer' ? 4 : 0);
    setDetailTab('pipeline');
  }

  function handleJumpToStep(idx: number) {
    setActiveStepIdx(idx);
    setRequestedStep((prev) => ({ idx, seq: (prev?.seq ?? 0) + 1 }));
  }

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pb-14">
      {/* Row 1: Family filter + Compare All toggle | Row 2: Algorithm switcher (1..11) */}
      <div className="space-y-2.5 py-3.5 border-b border-[#1A2334] mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#0D131F] border border-[#1E293B] overflow-x-auto max-w-full">
            <button
              type="button"
              onClick={() => {
                setFamilyFilter('All');
                setShowCompareAll(false);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                familyFilter === 'All' && !showCompareAll
                  ? 'bg-[#1E2B42] text-white'
                  : 'text-[#94A3B8] hover:text-[#E6EBF5]'
              }`}
            >
              All 11
            </button>
            {ALGORITHM_FAMILIES.map((fam) => {
              const active = familyFilter === fam && !showCompareAll;
              return (
                <button
                  key={fam}
                  type="button"
                  onClick={() => {
                    setFamilyFilter(fam);
                    setShowCompareAll(false);
                    const first = ALGORITHMS_CATALOG.find((a) => a.family === fam);
                    if (first && first.family !== activeAlgo.family) {
                      setSelectedId(first.id);
                      setActiveStepIdx(first.id === 'transformer' ? 2 : 0);
                      setLiveSnapshot(null);
                      setMasteryData(null);
                    }
                  }}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    active
                      ? 'bg-[#1E2B42] text-white'
                      : 'text-[#94A3B8] hover:text-[#E6EBF5]'
                  }`}
                >
                  {fam}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs shrink-0">
            <span className="hidden md:inline text-[#94A3B8]">
              Click any dashed term for plain-English popup
            </span>
            <button
              type="button"
              onClick={() => setShowCompareAll((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium whitespace-nowrap transition-colors ${
                showCompareAll
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]'
                  : 'bg-[#111724] border-[#1E293B] text-[#CBD5E1] hover:text-white hover:border-[#334666]'
              }`}
            >
              <GitCompare className="w-3.5 h-3.5" />
              {showCompareAll ? 'Back to Interactive Lab' : 'Compare All 11'}
            </button>
          </div>
        </div>

        {!showCompareAll && (
          <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 max-w-full">
            {visibleAlgos.map((algo, idx) => {
              const isCurr = algo.id === activeAlgo.id;
              return (
                <button
                  key={algo.id}
                  type="button"
                  onClick={() => handleSelectAlgo(algo.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                    isCurr
                      ? 'bg-[#60A5FA]/15 border-[#60A5FA]/50 text-white'
                      : 'bg-[#111724] border-[#1E293B] text-[#94A3B8] hover:text-[#E6EBF5] hover:border-[#334666]'
                  }`}
                >
                  <span className="font-mono text-[10.5px] opacity-75 tabular-nums">
                    {idx + 1}
                  </span>
                  <span>{algo.shortName}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {showCompareAll ? (
        <AlgorithmCompareTable
          algorithms={ALGORITHMS_CATALOG}
          onPickAlgorithm={handleSelectAlgo}
        />
      ) : (
        <div className="space-y-6">
          {/* Header Block */}
          <header className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <p className="text-xs text-[#94A3B8]">
                ML & LLM Mastery Studio · {activeAlgo.family} · Explainable: {activeAlgo.compare.explainability} · Needs scaling: {activeAlgo.compare.needsScaling}
              </p>
              <h1 className="font-display text-3xl sm:text-[36px] leading-[1.12] font-semibold tracking-tight text-[#F8FAFC]">
                {activeAlgo.name}
              </h1>
              <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
                {activeAlgo.tagline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-foundations'))}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0E1A16] border border-[#1E4638] text-xs font-medium text-[#6EE7B7] hover:text-[#A7F3D0] hover:border-[#34D399]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Foundations Map
              </button>
              <button
                type="button"
                onClick={() => onOpenLesson(activeAlgo.linkedLessonId)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111724] border border-[#243249] text-xs font-medium text-[#93C5FD] hover:text-white hover:border-[#60A5FA]/60 transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                Open Lesson {activeAlgo.linkedLessonId}: {getLessonById(activeAlgo.linkedLessonId)?.shortTitle}
              </button>
            </div>
          </header>
          <ReviewLinks ids={activeAlgo.relatedLessons} onOpenLesson={onOpenLesson} />

          {/* First-Glance Data Introduction & Record-by-Record Formula Pipeline */}
          {activeJourney && (
            <AlgorithmRecordJourney
              journey={activeJourney}
              onSelectRow={(rowIdx) => setSelectedRowIdx(rowIdx)}
            />
          )}

          {/* Two-Zone Sandbox Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            <section className="lg:col-span-7 rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden min-w-0">
              {activeAlgo.id === 'transformer' ? (
                <TransformerLabStage
                  key="transformer"
                  activeStepIdx={activeStepIdx}
                  requestedStep={requestedStep}
                  requestedTokenIdx={selectedRowIdx}
                  onChangeStep={setActiveStepIdx}
                  onSnapshot={handleTransformerSnapshot}
                />
              ) : (
                <AlgorithmStage
                  key={activeAlgo.id}
                  algo={activeAlgo}
                  activeStepIdx={activeStepIdx}
                  requestedStep={requestedStep}
                  onChangeStep={setActiveStepIdx}
                  onLiveSnapshot={handleLiveSnapshot}
                  onMasteryData={handleMasteryData}
                />
              )}
            </section>

            <aside className="lg:col-span-5 space-y-5 min-w-0">
              {/* Clickable Plain-English Terms */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-[#94A3B8]">
                  Tap any term below to decode it in plain English
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeAlgo.coreTerms.map((t) => (
                    <MathSymbol
                      key={t.symbolId}
                      symbolId={t.symbolId}
                      label={t.label}
                      placement="bottom"
                    />
                  ))}
                </div>
              </div>

              {/* Interactive Step-by-Step Walkthrough */}
              <section className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden">
                <div className="px-4 py-3 border-b border-[#1E293B] flex items-center justify-between gap-2">
                  <h2 className="font-display text-sm font-semibold text-[#F1F5F9]">
                    Interactive Step Guide
                  </h2>
                  <span className="text-xs font-mono text-[#94A3B8] tabular-nums">
                    Step {activeStepIdx + 1} of {activeAlgo.steps.length}
                  </span>
                </div>

                <ol className="divide-y divide-[#1A2334]">
                  {activeAlgo.steps.map((step, i) => {
                    const isCurr = i === activeStepIdx;
                    const liveLine =
                      isCurr && matchedSnapshot
                        ? getLiveStepReadout(matchedSnapshot, i)
                        : null;
                    return (
                      <li key={step.title}>
                        <button
                          type="button"
                          onClick={() => handleJumpToStep(i)}
                          className={`w-full text-left px-4 py-3 transition-colors ${
                            isCurr
                              ? 'bg-[#162238]'
                              : 'hover:bg-[#141D2E]/80'
                          }`}
                        >
                          <div className="flex items-baseline gap-2.5">
                            <span
                              className={`font-mono text-xs tabular-nums shrink-0 ${
                                isCurr ? 'text-[#60A5FA] font-semibold' : 'text-[#64748B]'
                              }`}
                            >
                              0{i + 1}.
                            </span>
                            <span
                              className={`text-sm font-medium ${
                                isCurr ? 'text-white' : 'text-[#CBD5E1]'
                              }`}
                            >
                              {step.title}
                            </span>
                          </div>
                          {isCurr && (
                            <div className="pl-7 pt-2 space-y-2">
                              <p className="text-[13px] leading-relaxed text-[#CBD5E1]">
                                {step.plain}
                              </p>
                              {liveLine && (
                                <div className="rounded-lg bg-[#0A0E16] border border-[#243249] px-2.5 py-2 space-y-1">
                                  <div className="text-[10.5px] font-medium text-[#93C5FD]">
                                    Live: {liveLine.label}
                                  </div>
                                  <div className="font-mono text-[11.5px] text-[#FCD34D] break-words">
                                    {liveLine.formula}
                                  </div>
                                  <div className="text-[11px] leading-snug text-[#94A3B8]">
                                    {liveLine.note}
                                  </div>
                                </div>
                              )}
                              <p className="text-xs leading-relaxed text-[#6EE7B7]">
                                Try this: {step.tip}
                              </p>
                            </div>
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </section>

              {/* Core Formula Decoded */}
              <section className="rounded-2xl bg-[#111724] border border-[#1E293B] p-4 space-y-3">
                <h2 className="font-display text-sm font-semibold text-[#F1F5F9]">
                  Core Math Equation (Decoded)
                </h2>
                <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] px-3 py-3 overflow-x-auto">
                  <Latex math={activeAlgo.mathSummaryLatex} display />
                </div>
                <ul className="space-y-2 text-xs leading-relaxed">
                  {activeAlgo.mathPlainBreakdown.map((item) => (
                    <li
                      key={`${item.symbolId}-${item.symbol}`}
                      className="flex items-baseline gap-2.5 text-[#CBD5E1]"
                    >
                      <span className="shrink-0">
                        <MathSymbol
                          symbolId={item.symbolId}
                          label={item.symbol}
                        />
                      </span>
                      <span>{item.meaning}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>

          {/* Full-Width Secondary Diagnostic Curves, Flowcharts & Iteration Logs */}
          {activeAlgo.id !== 'transformer' && matchedMastery && (
            <AlgorithmMasteryPanels data={matchedMastery} />
          )}

          {/* Below-the-Fold Deep Mastery Tabs */}
          <section className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden">
            <div className="flex items-center gap-1 px-4 pt-3 border-b border-[#1E293B] overflow-x-auto">
              {(
                [
                  { id: 'pipeline', label: 'End-to-End Mechanics' },
                  { id: 'hyper', label: 'Hyperparameters & Traps' },
                  { id: 'why', label: 'Why It Exists & Meaning' },
                  { id: 'vs', label: 'Why This Over Others?' },
                  { id: 'ai', label: 'Modern AI & Variants' },
                ] as const
              ).map((tab) => {
                const active = detailTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDetailTab(tab.id)}
                    className={`relative px-4 py-2.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active ? 'text-white' : 'text-[#94A3B8] hover:text-[#E6EBF5]'
                    }`}
                  >
                    {tab.label}
                    {active && (
                      <span className="absolute left-2 right-2 bottom-0 h-[2px] bg-[#60A5FA]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="p-5 sm:p-6">
              {detailTab === 'pipeline' && masterySpec && (
                <div className="space-y-4">
                  <div className="text-sm text-[#94A3B8]">
                    Complete end-to-end execution lifecycle from raw input data to final fitted predictions:
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {masterySpec.pipelinePhases.map((p) => (
                      <article
                        key={p.phase}
                        className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-4 space-y-2"
                      >
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-sm font-semibold text-[#F1F5F9]">
                            {p.phase}: {p.stage}
                          </h3>
                        </div>
                        <p className="text-xs leading-relaxed text-[#CBD5E1]">
                          {p.whatHappens}
                        </p>
                        <div className="font-mono text-[11px] text-[#FCD34D] bg-[#0A0E16] border border-[#1A2334] rounded-lg px-2.5 py-1.5">
                          {p.formulaNote}
                        </div>
                        <p className="text-[11.5px] text-[#6EE7B7]">
                          State change: {p.whatChanges}
                        </p>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {detailTab === 'hyper' && masterySpec && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#F1F5F9] mb-3">
                      Key Hyperparameters & How Each Knob Changes Behavior
                    </h3>
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs border-collapse">
                        <thead className="text-[#94A3B8] border-b border-[#1E293B]">
                          <tr>
                            <th className="py-2 pr-4 font-medium">Knob</th>
                            <th className="py-2 pr-4 font-medium">Typical Starting Value</th>
                            <th className="py-2 pr-4 font-medium">If Too Low</th>
                            <th className="py-2 font-medium">If Too High</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1A2334]">
                          {masterySpec.hyperparameters.map((h) => (
                            <tr key={h.name}>
                              <td className="py-2.5 pr-4 font-medium text-white whitespace-nowrap">{h.name}</td>
                              <td className="py-2.5 pr-4 font-mono text-[#93C5FD]">{h.defaultHint}</td>
                              <td className="py-2.5 pr-4 text-[#CBD5E1]">{h.tooLow}</td>
                              <td className="py-2.5 text-[#FDA4AF]">{h.tooHigh}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-[#1E293B]">
                    <div className="space-y-3">
                      <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
                        Common Failure Modes & Exact Fixes
                      </h3>
                      <div className="space-y-2.5">
                        {masterySpec.failureModes.map((fm) => (
                          <div key={fm.trap} className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-3.5 space-y-1 text-xs">
                            <div className="font-semibold text-[#FDA4AF]">{fm.trap}</div>
                            <div className="text-[#94A3B8]">Symptom: {fm.symptom}</div>
                            <div className="text-[#6EE7B7]">Fix: {fm.fix}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
                        Self-Check: Have You Truly Mastered This?
                      </h3>
                      <ul className="space-y-2.5 text-xs text-[#CBD5E1]">
                        {masterySpec.masteryChecklist.map((q) => (
                          <li key={q} className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-3.5 leading-relaxed">
                            • {q}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'why' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F1F5F9] mb-1.5">
                        Why this was invented in the first place
                      </h3>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">
                        {activeAlgo.whyFirstPlace}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F1F5F9] mb-1.5">
                        Why it’s called “{activeAlgo.name}”
                      </h3>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">
                        {activeAlgo.whyCalledThat}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h3 className="font-display text-base font-semibold text-[#F1F5F9] mb-1.5">
                        What it actually means in plain English
                      </h3>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">
                        {activeAlgo.plainMeaning}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-4">
                      <div className="text-xs font-medium text-[#6EE7B7] mb-1">
                        Explain it to a friend
                      </div>
                      <p className="text-sm leading-relaxed text-[#E6EBF5]">
                        {activeAlgo.friendAnalogy}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-[#F1F5F9] mb-2">
                        Exact problems it solves
                      </h3>
                      <ul className="space-y-1.5 text-sm text-[#CBD5E1] list-disc pl-5">
                        {activeAlgo.whatItSolves.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {detailTab === 'vs' && (
                <div className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {activeAlgo.whyNotOthers.map((vs) => (
                      <article
                        key={vs.rival}
                        className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-4 space-y-3"
                      >
                        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
                          {activeAlgo.shortName} vs. {vs.rival}
                        </h3>
                        <div className="space-y-1">
                          <div className="text-xs font-medium text-[#6EE7B7]">
                            When {activeAlgo.shortName} wins
                          </div>
                          <p className="text-sm leading-relaxed text-[#CBD5E1]">
                            {vs.whenThisWins}
                          </p>
                        </div>
                        <div className="space-y-1 pt-2 border-t border-[#1E293B]">
                          <div className="text-xs font-medium text-[#FCD34D]">
                            When {vs.rival} wins instead
                          </div>
                          <p className="text-sm leading-relaxed text-[#CBD5E1]">
                            {vs.whenRivalWins}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#1E293B]">
                    <p className="text-sm text-[#94A3B8]">
                      Want to see all 11 algorithms lined up side by side?
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowCompareAll(true)}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
                    >
                      <Layers className="w-4 h-4" />
                      Open Compare All 11 Matrix
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {detailTab === 'ai' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
                        How this powers modern AI, DL & LLMs
                      </h3>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">
                        {activeAlgo.aiUsage}
                      </p>
                    </div>
                    {masterySpec && (
                      <div className="space-y-2">
                        <h4 className="font-display text-sm font-semibold text-[#F1F5F9]">
                          Modern Descendants & Upgrades
                        </h4>
                        <div className="space-y-2">
                          {masterySpec.variants.map((v) => (
                            <div key={v.name} className="rounded-lg bg-[#0D131F] border border-[#1E293B] px-3 py-2 text-xs">
                              <span className="font-semibold text-[#93C5FD]">{v.name}: </span>
                              <span className="text-[#CBD5E1]">{v.upgrade}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenLesson(activeAlgo.linkedLessonId)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
                      >
                        Study the math foundation in Lesson {activeAlgo.linkedLessonId}: {getLessonById(activeAlgo.linkedLessonId)?.shortTitle}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
                      Real-world applications today
                    </h3>
                    <ul className="space-y-2 text-sm text-[#CBD5E1] list-disc pl-5">
                      {activeAlgo.applications.map((app) => (
                        <li key={app}>{app}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
