import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import { PredictChallenge } from '../engine/PredictChallenge';
import { CheckCircle2, ChevronLeft, ChevronRight, Map as MapIcon } from 'lucide-react';
import { getAdjacentLesson, getLessonById, getLessonsForPhase, PHASES, ACTIVE_LESSONS, ORIGINAL_LESSON_COUNT } from '../../data/curriculum';
import { ConceptDeepDiveCard } from '../engine/ConceptDeepDiveCard';
import { IndependentCheck } from '../engine/IndependentCheck';
import { FirstPrinciplesCard } from '../engine/FirstPrinciplesCard';

const ACTIVE_PHASES = PHASES.filter(phase => ACTIVE_LESSONS.some(lesson => lesson.phase === phase.id));

// The original labs return their own walkthrough followed by a scored challenge.
// Keep the challenge visible and the live walkthrough accessible alongside the lab.
function LabReading({children}: {children:ReactNode}) {
  if (!isValidElement<{children: ReactNode}>(children) || children.type !== Fragment) return children;
  const parts = Children.toArray(children.props.children);
  const challenge = parts.findIndex(part => isValidElement(part) && part.type === PredictChallenge);
  if (challenge < 1) return children;
  return <>
    <details className="rounded-xl border border-[#243249] bg-[#0D131F] p-4 space-y-5">
      <summary className="cursor-pointer font-medium text-[#93C5FD]">Lab instructions and live calculations</summary>
      {parts.slice(0, challenge)}
    </details>
    {parts.slice(challenge)}
  </>;
}

interface LessonWorkspaceLayoutProps {
  lessonId: number;
  guided?: boolean;
  completedLessons: number[];
  onSelectLesson: (id: number) => void;
  onOpenTree: () => void;
  solved: boolean;
  onSolve: () => void;
  narrative: ReactNode;
  sandbox: ReactNode;
}

export function LessonWorkspaceLayout({
  lessonId, guided,
  completedLessons,
  onSelectLesson,
  onOpenTree,
  solved, onSolve,
  narrative,
  sandbox,
}: LessonWorkspaceLayoutProps) {
  const current = getLessonById(lessonId) ?? getLessonsForPhase(1)[0];
  const currentPhase = current.phase;
  const phaseLessons = getLessonsForPhase(currentPhase);
  const phaseMeta = PHASES.find((p) => p.id === currentPhase) ?? PHASES[0];
  const prevId = getAdjacentLesson(lessonId, -1)?.id;
  const nextId = getAdjacentLesson(lessonId, 1)?.id;
  const isOriginal = current.id <= ORIGINAL_LESSON_COUNT;
  const doneCount = phaseLessons.filter((l) => completedLessons.includes(l.id)).length;

  function selectLesson(id: number) {
    onSelectLesson(id);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  if (guided) return <div className="space-y-7">
    <FirstPrinciplesCard guided lessonId={lessonId} onSelectLesson={onSelectLesson} practiceInSidebar={!isOriginal}/>
    {isOriginal && <details className="rounded-xl border border-[#243249] bg-[#0D131F] p-4">
      <summary className="cursor-pointer font-medium text-[#93C5FD]">More examples and common mistakes</summary>
      <ConceptDeepDiveCard guided lessonId={lessonId}/>
    </details>}
    <section id="lesson-lab" className="space-y-3">
      <h2 className="font-display text-2xl font-semibold">{isOriginal?'Try the interactive lab':'Experiment and practise'}</h2>
      <div className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden">{sandbox}</div>
    </section>
    {isOriginal && <LabReading>{narrative}</LabReading>}
    <IndependentCheck lessonId={lessonId} solved={solved} onSolve={onSolve}/>
  </div>;

  return (
    <div className="max-w-[1600px] mx-auto px-4 sm:px-6 pb-10">
      {/* Phase Switcher (row 1) + Lesson Strip (row 2) */}
      <div className="space-y-2.5 py-3.5 border-b border-[#1A2334] mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-sm text-[#CBD5E1] min-w-0 max-w-full">
            Phase
            <select aria-label="Select phase" value={currentPhase}
              onChange={e => { const first = getLessonsForPhase(Number(e.target.value))[0]; if (first) selectLesson(first.id); }}
              className="min-w-0 max-w-full rounded-lg bg-[#111724] border border-[#26354E] px-3 py-2 text-[#F1F5F9]">
              {ACTIVE_PHASES.map(p => <option key={p.id} value={p.id}>{p.id}. {p.shortTitle}</option>)}
            </select>
          </label>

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
              All {ACTIVE_LESSONS.length} lessons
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
                onClick={() => selectLesson(lesson.id)}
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
        {/* Read the foundation before the lab on small screens. */}
        <article className="lg:col-span-5 lg:col-start-1 lg:row-start-1 space-y-6 min-w-0">
          <header className="space-y-2.5">
            <p className="text-xs text-[#94A3B8] tabular-nums">
              Phase {currentPhase} ({phaseMeta.shortTitle}) · Lesson {current.id} · {current.origin} · {current.sourceRef}
            </p>
            <h1 className="font-display text-3xl sm:text-[34px] leading-[1.12] font-semibold tracking-tight text-[#F8FAFC]">
              {current.title}
            </h1>
          </header>
          <FirstPrinciplesCard key={current.id} lessonId={current.id} onSelectLesson={selectLesson} practiceInSidebar={!isOriginal} />
        </article>

        {/* On desktop the lab remains visible while reading; on mobile it follows the foundation. */}
        <aside id="lesson-lab" className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-2 lg:sticky lg:top-[76px] min-w-0 scroll-mt-32 lg:max-h-[calc(100dvh-100px)] lg:overflow-y-auto">
          <div className="rounded-2xl bg-[#111724] border border-[#1E293B] overflow-hidden">
            {sandbox}
          </div>
        </aside>

        <article className="lg:col-span-5 lg:col-start-1 lg:row-start-2 space-y-7 min-w-0">
          {isOriginal && <details className="rounded-xl border border-[#243249] bg-[#0D131F] p-4">
            <summary className="cursor-pointer font-medium text-[#93C5FD]">Go deeper: formula anatomy, alternative examples &amp; misconceptions</summary>
            <ConceptDeepDiveCard lessonId={current.id} />
          </details>}

          {narrative}
          <IndependentCheck key={lessonId} lessonId={lessonId} solved={solved} onSolve={onSolve} />

          {/* Bottom Lesson Navigation */}
          <footer className="flex items-center justify-between gap-4 pt-6 border-t border-[#1E293B]">
            {prevId ? (
              <button
                type="button"
                onClick={() => {
                  selectLesson(prevId);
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
                  selectLesson(nextId);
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

      </div>
    </div>
  );
}
