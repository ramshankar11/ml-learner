import type { ReactNode } from 'react';
import { CHAPTERS } from '../../data/chapters';
import { TrainingLoop } from './TrainingLoop';
import { CodeTrace, Derivation } from './DepthGuide';
import { FIRST_PRINCIPLES } from '../../data/firstPrinciples';
import { getLessonById } from '../../data/curriculum';
import { GuideEquation } from './GuideEquation';
import { BeforeYouStart } from './BeforeYouStart';
import { ReviewLinks } from './ReviewLinks';
import { DESIGN_ROUTES } from '../../data/studyRoutes';
import { REASONING } from '../../data/lessonReasoning';

function Extra({guided, label, children}: {guided:boolean; label:string; children:ReactNode}) {
  if (!guided) return <>{children}</>;
  return <details className="space-y-4 border-t border-[#293d55] pt-3">
    <summary className="cursor-pointer font-medium text-[#a9d5ff]">{label}</summary>
    {children}
  </details>;
}

interface Props {
  lessonId: number;
  guided?: boolean;
  practiceInSidebar?: boolean;
  onSelectLesson: (id: number) => void;
}

export function FirstPrinciplesCard({ lessonId, onSelectLesson, guided = false, practiceInSidebar = false }: Props) {
  const lesson = getLessonById(lessonId);
  const guide = FIRST_PRINCIPLES[lessonId];
  if (!lesson || !guide) return null;

  return (
    <section aria-label="First principles" className="space-y-5 text-[15px] leading-relaxed text-[#CBD5E1]">
      {!guided && lessonId === 1 && <BeforeYouStart expanded />}
      {guided && <article className="max-w-[65ch] text-[17px] leading-[1.8] space-y-4 text-[#dbe6f2]" aria-label="Meera’s lunch shop">
        {CHAPTERS[lessonId].slice(1).map((paragraph,i)=>
          <p key={i} className={paragraph.length < 150 && paragraph.endsWith('?') ? 'text-[#ffe1ad]' : undefined}>{paragraph}</p>)}
      </article>}
      {guided && <h2 className="pt-3 font-display text-2xl font-semibold text-white">{lesson.title}</h2>}
      <div className="space-y-2">
        {!guided && <>
          <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">Start with the problem</h2>
          <p className="font-medium text-[#F1F5F9]">{guide.problem}</p>
        </>}
        <p>{!guided && <strong className="text-[#93C5FD]">What the name means: </strong>}{guide.name}</p>
        {lesson.prerequisites.length > 0 && (
          <Extra guided={guided} label="Revisit an earlier idea">
            <div className="space-y-1.5 text-sm">
              <p className="text-[#94A3B8]">Review these first if any terms are unfamiliar:</p>
              <div className="flex flex-wrap gap-2">
                {lesson.prerequisites.map(id => (
                  <button key={id} type="button" onClick={() => onSelectLesson(id)}
                    className="rounded-lg border border-[#26354E] px-3 py-1.5 text-[#93C5FD] hover:bg-[#1E2B42]">
                    {id}. {getLessonById(id)?.shortTitle}
                  </button>
                ))}
              </div>
            </div>
          </Extra>
        )}
      </div>

      {lessonId===132 && Object.entries(DESIGN_ROUTES).map(([name,ids])=><div key={name} className="space-y-2">
        <h3 className="text-sm text-[#9dceff]">{name}</h3><ReviewLinks ids={ids} onOpenLesson={onSelectLesson}/>
      </div>)}
      {!guided && <div className="border-l-2 border-[#79bafa] pl-4 space-y-1">
        <h2 className="font-semibold text-[#9dceff]">Why this works</h2>
        <p>{REASONING[lessonId].why}</p>
      </div>}
      <div className="space-y-3">
        {!guided && <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">Read the mathematics</h2>}
        {guide.formulas.map((formula, index) => (
          <div key={index} className="rounded-xl bg-[#111724] border border-[#243249] p-4 space-y-2 min-w-0">
            <GuideEquation math={formula.latex} />
            <p className="text-sm">{formula.read}</p>
          </div>
        ))}
      </div>

      <Derivation guided={guided} id={lessonId} onOpen={onSelectLesson} />

      <Extra guided={guided} label="Work through the arithmetic on paper">
        <div className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">Calculate it by hand</h2>
          <p className="text-sm text-[#94A3B8]">Use these fixed numbers first. {practiceInSidebar ? 'Then try the independent worksheet.' : 'The live lab may start with different values.'}</p>
          <ol className="space-y-2">
            {guide.steps.map((step, index) => (
              <li key={index} className="flex items-start gap-3 rounded-lg bg-[#0D131F] border border-[#1E293B] p-3">
                <span className="shrink-0 text-[#93C5FD] font-mono text-sm mt-0.5">{index + 1}.</span>
                <span className="min-w-0">{step}</span>
              </li>
            ))}
          </ol>
          <div className="border-l-2 border-[#34D399] pl-3">
            <h3 className="font-semibold text-[#6EE7B7]">What the result tells you</h3>
            <p>{guide.meaning}</p>
          </div>
        </div>

        {guided && <p>{REASONING[lessonId].why}</p>}
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">Where AI uses it · preview</h2>
          <p>{guide.application}</p>
        </div>
      </Extra>
      <CodeTrace key={lessonId} id={lessonId} />

      {!guided && (lessonId === 46 || lessonId === 132) && <TrainingLoop onOpen={onSelectLesson} />}

      <Extra guided={guided && !practiceInSidebar} label="One more practice question">
        {!practiceInSidebar && <div className="space-y-2 rounded-xl border border-[#243249] bg-[#111724] p-4">
          <h2 className="font-display text-lg font-semibold text-[#F1F5F9]">Can you do it on your own?</h2>
          <p>{guide.check.question}</p>
          <p className="text-sm text-[#94A3B8]">Try on paper before revealing the answer. Explain how you got it, not just the result.</p>
          <details className="border-t border-[#26354E] pt-2">
            <summary className="cursor-pointer font-medium text-[#93C5FD]">Reveal worked answer</summary>
            <p className="mt-2 text-[#E2E8F0]">{guide.check.answer}</p>
          </details>
        </div>}
      </Extra>
      {!guided && <button type="button" onClick={() => document.getElementById('lesson-lab')?.scrollIntoView({ block: 'start', behavior: 'smooth' })}
        className="rounded-lg bg-[#60A5FA] px-4 py-2 text-sm font-semibold text-[#08101C] hover:bg-[#93C5FD]">
        {practiceInSidebar ? 'Try the practice worksheet ↓' : 'Try the interactive lab ↓'}
      </button>}
    </section>
  );
}
