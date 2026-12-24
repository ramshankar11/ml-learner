import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Compass,
  Eye,
  Lightbulb,
  Sparkles,
} from 'lucide-react';
import { getLessonById } from '../../data/curriculum';
import { ReviewLinks } from '../engine/ReviewLinks';
import { BLOCK_ROUTES, CHECK_ROUTES, MODERN_ROUTES } from '../../data/studyRoutes';
import { CurriculumRoadmap } from './CurriculumRoadmap';
import {
  type FoundationPillar,
  MODERN_AI_BRIDGES,
  type ModernAIBridgeSpec,
  SELF_CHECK_QUESTIONS,
  type SelfCheckQuestion,
  UNIVERSAL_AI_TRICKS,
} from '../../data/deepMastery';

export type FoundationsTab = 'roadmap' | 'blocks' | 'modern' | 'check';

interface FoundationsMapViewProps {
  passedCalculations: number[];
  completedLessons: number[];
  onOpenLesson: (lessonId: number) => void;
  onOpenAlgorithm: (algoId: string) => void;
}

const STORAGE_KEY = 'intuition_atlas_selfcheck_v1';

type PillarFilter = 'All' | FoundationPillar;
type ModernFilter = 'All' | ModernAIBridgeSpec['category'];
type CheckFilter = 'All' | SelfCheckQuestion['pillar'];

export function FoundationsMapView({
  onOpenLesson,
  onOpenAlgorithm,
  completedLessons, passedCalculations,
}: FoundationsMapViewProps) {
  const [tab, setTab] = useState<FoundationsTab>('roadmap');

  // Tab 1: Core Building Blocks
  const [pillarFilter, setPillarFilter] = useState<PillarFilter>('All');
  const [selectedBlockId, setSelectedBlockId] = useState<string>('dot');

  // Tab 2: Modern AI Bridges
  const [modernFilter, setModernFilter] = useState<ModernFilter>('All');
  const [selectedBridgeId, setSelectedBridgeId] = useState<string>('attention-flash');

  // Tab 3: Self-Check
  const [checkFilter, setCheckFilter] = useState<CheckFilter>('All');
  const [hintsOpen, setHintsOpen] = useState<Record<string, boolean>>({});
  const [answersOpen, setAnswersOpen] = useState<Record<string, boolean>>({});
  const [mastered, setMastered] = useState<string[]>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(mastered));
    } catch {
      // ignore storage errors
    }
  }, [mastered]);

  const visibleBlocks = useMemo(
    () =>
      pillarFilter === 'All'
        ? UNIVERSAL_AI_TRICKS
        : UNIVERSAL_AI_TRICKS.filter((t) => t.pillar === pillarFilter),
    [pillarFilter]
  );

  const activeBlock =
    visibleBlocks.find((b) => b.id === selectedBlockId) ?? visibleBlocks[0];

  const visibleBridges = useMemo(
    () =>
      modernFilter === 'All'
        ? MODERN_AI_BRIDGES
        : MODERN_AI_BRIDGES.filter((b) => b.category === modernFilter),
    [modernFilter]
  );

  const activeBridge =
    visibleBridges.find((b) => b.id === selectedBridgeId) ?? visibleBridges[0];

  const visibleChecks = useMemo(
    () =>
      checkFilter === 'All'
        ? SELF_CHECK_QUESTIONS
        : SELF_CHECK_QUESTIONS.filter((q) => q.pillar === checkFilter),
    [checkFilter]
  );

  function toggleMastered(id: string) {
    setMastered((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      <header className="space-y-2 max-w-3xl">
        <div className="flex items-center gap-2 text-xs font-medium text-[#6EE7B7]">
          <Compass className="w-3.5 h-3.5 shrink-0" />
          <span>ML, Deep Learning &amp; Modern AI Foundations</span>
        </div>
        <h1 className="font-display text-3xl sm:text-[36px] leading-[1.12] font-semibold tracking-tight text-[#F8FAFC]">
          AI Foundations, Connected End to End
        </h1>
        <p className="text-[14.5px] leading-relaxed text-[#CBD5E1]">
          See how algebra, geometry, calculus, probability, optimization, and neural architecture
          fit together—and trace them directly into modern AI systems like FlashAttention, RoPE,
          LoRA, MoE, Diffusion, RAG, and RLHF/DPO/GRPO.
        </p>
      </header>

      {/* Primary underline tabs */}
      <div
        role="tablist"
        aria-label="Foundations map sections"
        className="flex flex-wrap items-center gap-6 border-b border-[#1E293B]"
      >
        {(
          [
            { id: 'roadmap', label: 'Study roadmap' },
            { id: 'blocks', label: '12 Core Building Blocks' },
            { id: 'modern', label: 'Foundations → Modern AI (8)' },
            {
              id: 'check',
              label: `Explain Out Loud Check (${mastered.length}/${SELF_CHECK_QUESTIONS.length})`,
            },
          ] as const
        ).map((item) => {
          const isActive = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setTab(item.id)}
              className={`relative pb-3 text-sm font-medium transition-colors whitespace-nowrap tabular-nums ${
                isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#E2E8F0]'
              }`}
            >
              {item.label}
              {isActive && (
                <span className="absolute left-0 right-0 -bottom-[1px] h-[2px] bg-[#60A5FA]" />
              )}
            </button>
          );
        })}
      </div>

      {/* TAB 1: 12 Balanced Core Building Blocks */}
      {tab === 'roadmap' && <CurriculumRoadmap passedCalculations={passedCalculations} completedLessons={completedLessons} onOpenLesson={onOpenLesson} />}

      {tab === 'blocks' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                'All',
                'Math & Algebra',
                'Geometry & Calculus',
                'Probability & Learning',
              ] as PillarFilter[]
            ).map((p) => {
              const active = pillarFilter === p;
              return (
                <button
                  key={p}
                  type="button"
                  onClick={() => {
                    setPillarFilter(p);
                    const next =
                      p === 'All'
                        ? UNIVERSAL_AI_TRICKS[0]
                        : UNIVERSAL_AI_TRICKS.find((x) => x.pillar === p);
                    if (next) setSelectedBlockId(next.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#131C2B] border-[#60A5FA]/70 text-white'
                      : 'bg-[#0D131F] border-[#1E293B] text-[#94A3B8] hover:text-[#E2E8F0] hover:border-[#334155]'
                  }`}
                >
                  {p === 'All' ? 'All 12 Blocks' : p}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
              {visibleBlocks.map((block) => {
                const selected = block.id === activeBlock?.id;
                return (
                  <button
                    key={block.id}
                    type="button"
                    onClick={() => setSelectedBlockId(block.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl border transition-colors ${
                      selected
                        ? 'bg-[#131C2B] border-[#60A5FA]/70'
                        : 'bg-[#0D131F] border-[#1E293B] hover:border-[#334155]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span
                        className={`font-mono text-sm font-semibold tabular-nums ${
                          selected ? 'text-[#93C5FD]' : 'text-[#6EE7B7]'
                        }`}
                      >
                        {block.symbol}
                      </span>
                      <span className="text-[11px] text-[#64748B] whitespace-nowrap">
                        {block.pillar}
                      </span>
                    </div>
                    <div className="mt-1 text-[13px] font-medium text-[#F1F5F9]">
                      {block.title}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeBlock && (
              <article className="lg:col-span-7 rounded-2xl bg-[#111724] border border-[#1E293B] p-5 sm:p-6 space-y-5 lg:sticky lg:top-20">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-mono text-lg font-semibold text-[#93C5FD] tabular-nums">
                      {activeBlock.symbol}
                    </span>
                    <span className="text-xs text-[#94A3B8]">{activeBlock.pillar}</span>
                  </div>
                  <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                    {activeBlock.title}
                  </h2>
                  <p className="text-[14.5px] leading-relaxed text-[#E2E8F0]">
                    {activeBlock.oneLiner}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[13px] leading-relaxed">
                  <div className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-3.5 space-y-1">
                    <div className="text-xs font-semibold text-[#93C5FD]">Problem it solves</div>
                    <p className="text-[#CBD5E1]">{activeBlock.coreProblemSolved}</p>
                  </div>
                  <div className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-3.5 space-y-1">
                    <div className="text-xs font-semibold text-[#FCD34D]">
                      What breaks without it
                    </div>
                    <p className="text-[#CBD5E1]">{activeBlock.whatBreaksWithoutIt}</p>
                  </div>
                </div>

                <div className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-3.5 text-[13px] leading-relaxed">
                  <span className="font-semibold text-[#F8FAFC]">Everyday mental picture: </span>
                  <span className="text-[#CBD5E1]">{activeBlock.mentalModel}</span>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold text-[#94A3B8]">
                    Where this exact idea appears across lessons &amp; algorithms
                  </div>
                  <div className="divide-y divide-[#1A2334] rounded-xl border border-[#1E293B] bg-[#0A0E16]">
                    {activeBlock.examples.map((ex, idx) => (
                      <div
                        key={`${activeBlock.id}-ex-${idx}`}
                        className="p-3.5 flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4 text-[13px]"
                      >
                        <div className="sm:w-56 shrink-0 space-y-0.5">
                          <div className="font-medium text-[#F1F5F9]">{ex.where}</div>
                          <div className="font-mono text-xs text-[#93C5FD] tabular-nums">
                            {ex.formula}
                          </div>
                        </div>
                        <p className="text-[#94A3B8] leading-relaxed flex-1">{ex.plainReason}</p>
                        {ex.lessonId && (
                          <button
                            type="button"
                            onClick={() => onOpenLesson(ex.lessonId!)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#60A5FA] hover:text-[#93C5FD] whitespace-nowrap shrink-0 self-start"
                          >
                            L{ex.lessonId}
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E293B] text-[13px] leading-relaxed">
                  <span className="font-semibold text-[#6EE7B7]">In modern AI today: </span>
                  <span className="text-[#CBD5E1]">{activeBlock.modernAIUsage}</span>
                  <ReviewLinks ids={BLOCK_ROUTES[activeBlock.id]} onOpenLesson={onOpenLesson}/>
                </div>
              </article>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: Foundations -> Modern AI Innovations */}
      {tab === 'modern' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                'All',
                'Architecture',
                'Efficiency',
                'Generation',
                'Alignment & Agents',
              ] as ModernFilter[]
            ).map((cat) => {
              const active = modernFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setModernFilter(cat);
                    const next =
                      cat === 'All'
                        ? MODERN_AI_BRIDGES[0]
                        : MODERN_AI_BRIDGES.find((x) => x.category === cat);
                    if (next) setSelectedBridgeId(next.id);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#131C2B] border-[#6EE7B7]/60 text-white'
                      : 'bg-[#0D131F] border-[#1E293B] text-[#94A3B8] hover:text-[#E2E8F0] hover:border-[#334155]'
                  }`}
                >
                  {cat === 'All' ? 'All 8 Innovations' : cat}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              {visibleBridges.map((bridge) => {
                const selected = bridge.id === activeBridge?.id;
                return (
                  <button
                    key={bridge.id}
                    type="button"
                    onClick={() => setSelectedBridgeId(bridge.id)}
                    className={`w-full text-left px-3.5 py-3 rounded-xl border transition-colors ${
                      selected
                        ? 'bg-[#131C2B] border-[#6EE7B7]/60'
                        : 'bg-[#0D131F] border-[#1E293B] hover:border-[#334155]'
                    }`}
                  >
                    <div className="text-[11px] font-medium text-[#6EE7B7]">
                      {bridge.category}
                    </div>
                    <div className="mt-0.5 text-[13.5px] font-semibold text-[#F8FAFC]">
                      {bridge.name}
                    </div>
                    <div className="mt-1 text-xs text-[#94A3B8] leading-snug">
                      {bridge.tagline}
                    </div>
                  </button>
                );
              })}
            </div>

            {activeBridge && (
              <article className="lg:col-span-7 rounded-2xl bg-[#111724] border border-[#1E293B] p-5 sm:p-6 space-y-5 lg:sticky lg:top-20">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1 max-w-xl">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6EE7B7]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{activeBridge.category}</span>
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#F8FAFC]">
                      {activeBridge.name}
                    </h2>
                    <p className="text-[14px] text-[#CBD5E1]">{activeBridge.tagline}</p>
                  </div>
                  {activeBridge.linkedAlgorithmId && (
                    <button
                      type="button"
                      onClick={() => onOpenAlgorithm(activeBridge.linkedAlgorithmId!)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0D131F] border border-[#243249] text-xs font-medium text-[#93C5FD] hover:text-white hover:border-[#60A5FA]/60 transition-colors whitespace-nowrap shrink-0"
                    >
                      Open Algorithm Lab
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                <div className="rounded-xl bg-[#0D131F] border border-[#1E293B] p-4 space-y-2.5">
                  <div className="text-xs font-semibold text-[#94A3B8]">
                    End-to-end foundation chain
                  </div>
                  <ol className="space-y-2">
                    {activeBridge.mathPipeline.map((step, idx) => (
                      <li
                        key={`${activeBridge.id}-step-${idx}`}
                        className="flex items-start gap-3 text-[13px] leading-relaxed text-[#E2E8F0]"
                      >
                        <span className="font-mono text-xs font-semibold text-[#60A5FA] tabular-nums mt-0.5 shrink-0">
                          {idx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="space-y-3 text-[13.5px] leading-relaxed">
                  <div>
                    <div className="text-xs font-semibold text-[#FCD34D] mb-1">
                      What problem it solved
                    </div>
                    <p className="text-[#CBD5E1]">{activeBridge.problemItSolved}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-[#93C5FD] mb-1">
                      How it works in plain English
                    </div>
                    <p className="text-[#CBD5E1]">{activeBridge.howItWorksPlain}</p>
                  </div>
                  <div className="rounded-xl bg-[#0E1A16] border border-[#1E4638] p-3.5">
                    <div className="text-xs font-semibold text-[#6EE7B7] mb-1">
                      Explain it out loud (30 seconds)
                    </div>
                    <p className="text-[#E2E8F0] text-[13px]">{activeBridge.sayOutLoud}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E293B] space-y-2">
                  <div className="text-xs font-medium text-[#94A3B8]">
                    Study the topic
                  </div>
                  <ReviewLinks ids={MODERN_ROUTES[activeBridge.id]} onOpenLesson={onOpenLesson}/>
                  <div className="text-xs font-medium text-[#94A3B8]">
                    Review the underlying math
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeBridge.prerequisiteLessons.map((lid) => {
                      const node = getLessonById(lid);
                      return (
                        <button
                          key={`${activeBridge.id}-l-${lid}`}
                          type="button"
                          onClick={() => onOpenLesson(lid)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0D131F] border border-[#1E293B] text-xs text-[#CBD5E1] hover:text-white hover:border-[#60A5FA]/60 transition-colors tabular-nums"
                        >
                          <BookOpen className="w-3 h-3 text-[#60A5FA]" />
                          <span>
                            L{lid} · {node?.shortTitle ?? `Lesson ${lid}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Interactive Explain-Out-Loud Self-Check */}
      {tab === 'check' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(
                [
                  'All',
                  'Math & Linear Algebra',
                  'Calculus & Optimization',
                  'Probability & Info Theory',
                  'ML, Deep Learning & AI',
                ] as CheckFilter[]
              ).map((pf) => {
                const active = checkFilter === pf;
                return (
                  <button
                    key={pf}
                    type="button"
                    onClick={() => setCheckFilter(pf)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#131C2B] border-[#60A5FA]/70 text-white'
                        : 'bg-[#0D131F] border-[#1E293B] text-[#94A3B8] hover:text-[#E2E8F0] hover:border-[#334155]'
                    }`}
                  >
                    {pf === 'All' ? 'All 12 Questions' : pf}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-[#6EE7B7] tabular-nums">
              {mastered.length} / {SELF_CHECK_QUESTIONS.length} marked confident
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {visibleChecks.map((item) => {
              const isMastered = mastered.includes(item.id);
              const showHint = !!hintsOpen[item.id];
              const showAnswer = !!answersOpen[item.id];
              return (
                <article
                  key={item.id}
                  className={`rounded-2xl border p-5 space-y-3.5 transition-colors ${
                    isMastered
                      ? 'bg-[#0E1815] border-[#1E4638]'
                      : 'bg-[#111724] border-[#1E293B]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[11px] font-medium text-[#93C5FD]">
                      {item.pillar}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleMastered(item.id)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border transition-colors whitespace-nowrap ${
                        isMastered
                          ? 'bg-[#123328] border-[#34D399]/50 text-[#6EE7B7]'
                          : 'bg-[#0D131F] border-[#243249] text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      <Check className="w-3 h-3" />
                      {isMastered ? 'Confident' : 'Mark confident'}
                    </button>
                  </div>

                  <h3 className="text-[15px] font-medium leading-snug text-[#F8FAFC]">
                    {item.prompt}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setHintsOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0D131F] border border-[#1E293B] text-xs font-medium text-[#FCD34D] hover:border-[#FCD34D]/50 transition-colors"
                    >
                      <Lightbulb className="w-3 h-3" />
                      {showHint ? 'Hide hint' : 'Show hint'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        setAnswersOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[#0D131F] border border-[#1E293B] text-xs font-medium text-[#93C5FD] hover:border-[#60A5FA]/60 transition-colors"
                    >
                      <Eye className="w-3 h-3" />
                      {showAnswer ? 'Hide answer' : 'Reveal model answer'}
                    </button>
                  </div>

                  {showHint && (
                    <p className="rounded-lg bg-[#1A160D] border border-[#423314] px-3 py-2 text-[12.5px] leading-relaxed text-[#FDE68A]">
                      {item.hint}
                    </p>
                  )}

                  {showAnswer && (
                    <p className="rounded-lg bg-[#0D131F] border border-[#1E293B] px-3.5 py-2.5 text-[13px] leading-relaxed text-[#E2E8F0]">
                      {item.modelAnswer}
                    </p>
                  )}

                  <ReviewLinks ids={CHECK_ROUTES[item.id].filter(id=>id!==item.linkedLessonId)} onOpenLesson={onOpenLesson}/>
                  <div className="pt-2 border-t border-[#1A2334] flex flex-wrap items-center gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(item.linkedLessonId)}
                      className="inline-flex items-center gap-1 text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
                    >
                      Review Lesson {item.linkedLessonId}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    {item.linkedAlgorithmId && (
                      <button
                        type="button"
                        onClick={() => onOpenAlgorithm(item.linkedAlgorithmId!)}
                        className="inline-flex items-center gap-1 text-[#6EE7B7] hover:text-[#A7F3D0] transition-colors"
                      >
                        Practice in Algorithms Lab
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
