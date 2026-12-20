import type { ReactNode } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Map as MapIcon } from 'lucide-react';
import { getLessonById, getLessonsForPhase, PHASES } from '../../data/curriculum';
import { ConceptDeepDiveCard } from '../engine/ConceptDeepDiveCard';

const MAX_ACTIVE_LESSON = 56;
const ACTIVE_PHASES = [1, 2, 3, 4, 5, 6, 7, 8];

interface LessonWorkspaceLayoutProps {
  lessonId: number;
  completedLessons: number[];
  onSelectLesson: (id: number) => void;
  onOpenTree: () => void;
  narrative: ReactNode;
  sandbox: ReactNode;
}

export function LessonWorkspaceLayout({
  lessonId,
  completedLessons,
  onSelectLesson,
  onOpenTree,
  narrative,
  sandbox,
}: LessonWorkspaceLayoutProps) {
  const current = getLessonById(lessonId) ?? getLessonsForPhase(1)[0];
  const currentPhase = current.phase;
  const phaseLessons = getLessonsForPhase(currentPhase);
  const phaseMeta = PHASES.find((p) => p.id === currentPhase) ?? PHASES[0];
  const prevId = lessonId > 1 ? lessonId - 1 : null;
  const nextId = lessonId < MAX_ACTIVE_LESSON ? lessonId + 1 : null;
  const doneCount = phaseLessons.filter((l) => completedLessons.includes(l.id)).length;

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pb-10">
      {/* Phase Switcher (row 1) + Lesson Strip (row 2) */}
      <div className="space-y-2.5 py-3.5 border-b border-[#1A2334] mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center p-0.5 rounded-lg bg-[#0D131F] border border-[#1E293B] overflow-x-auto max-w-full">
            {ACTIVE_PHASES.map((pid) => {
              const pMeta = PHASES.find((x) => x.id === pid)!;
              const isCurr = currentPhase === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => {
                    const first = getLessonsForPhase(pid)[0];
                    if (first) onSelectLesson(first.id);
                  }}
                  className={`px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isCurr
                      ? 'bg-[#1E2B42] text-white'
                      : 'text-[#94A3B8] hover:text-[#E6EBF5]'
                  }`}
                >
                  P{pid}: {pMeta.shortTitle}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#94A3B8] shrink-0">
            <span className="tabular-nums">
              Phase {currentPhase} · {doneCount}/{phaseLessons.length} completed
            </span>
            <button
              type="button"
              onClick={onOpenTree}
              className="inline-flex items-center gap-1.5 text-[#60A5FA] hover:text-[#93C5FD] transition-colors whitespace-nowrap"
            >
              <MapIcon className="w-3.5 h-3.5" />
              All 56 lessons
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 max-w-full">
          {phaseLessons.map((lesson) => {
            const active = lesson.id === lessonId;
            const done = completedLessons.includes(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => onSelectLesson(lesson.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                  active
                    ? 'bg-[#60A5FA]/15 border-[#60A5FA]/50 text-white'
                    : 'bg-[#111724] border-[#1E293B] text-[#94A3B8] hover:text-[#E6EBF5] hover:border-[#334666]'
                }`}
              >
                <span className="font-mono text-[11px] opacity-75 tabular-nums">
                  {lesson.id}
                </span>
                <span>{lesson.shortTitle}</span>
                {done && <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Split-Screen Interactive Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Scrollable Plain-English Narrative, Unfolding Math & Challenge */}
        <article className="lg:col-span-5 xl:col-span-5 order-2 lg:order-1 space-y-7 min-w-0">
          <header className="space-y-2.5">
            <p className="text-xs text-[#94A3B8] tabular-nums">
              Phase {currentPhase} ({phaseMeta.shortTitle}) · Lesson {current.id} · {current.origin} · {current.sourceRef}
            </p>
            <h1 className="font-display text-3xl sm:text-[34px] leading-[1.12] font-semibold tracking-tight text-[#F8FAFC]">
              {current.title}
            </h1>
            <p className="text-[15px] leading-relaxed text-[#CBD5E1] max-w-[64ch]">
              {current.summary}
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-[11px] text-[#94A3B8]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#60A5FA]" />
                Inputs / Vectors
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FBBF24]" />
                Knobs / Weights
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#FB7185]" />
                Errors / Slopes
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-sm bg-[#34D399]" />
                Outputs / Match
              </span>
            </div>
          </header>

          <ConceptDeepDiveCard lessonId={current.id} />

          {narrative}

          {/* Bottom Lesson Navigation */}
          <footer className="flex items-center justify-between gap-4 pt-6 border-t border-[#1E293B]">
            {prevId ? (
              <button
                type="button"
                onClick={() => {
                  onSelectLesson(prevId);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                Lesson {prevId}: {getLessonById(prevId)?.shortTitle}
              </button>
            ) : (
              <span />
            )}

            {nextId ? (
              <button
                type="button"
                onClick={() => {
                  onSelectLesson(nextId);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
              >
                Lesson {nextId}: {getLessonById(nextId)?.shortTitle}
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenTree}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#34D399] hover:text-[#6EE7B7] transition-colors"
              >
                View full roadmap →
              </button>
            )}
          </footer>
        </article>

        {/* Right: Sticky Full-Height Interactive Visualization Canvas */}
        <aside className="lg:col-span-7 xl:col-span-7 order-1 lg:order-2 lg:sticky lg:top-[76px] min-w-0">
          <div className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden">
            {sandbox}
          </div>
        </aside>
      </div>
    </div>
  );
}
