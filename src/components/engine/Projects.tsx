import { getLessonById } from '../../data/curriculum';

import { PROJECTS } from '../../data/courseActivities';
export { PROJECTS };

export function Projects({onOpenLesson}: {onOpenLesson:(id:number)=>void}) {
  return <details className="rounded-xl bg-[#111724] border border-[#243249] p-4 space-y-3">
    <summary className="text-[#9dd5ff] cursor-pointer font-semibold">Before coding · {PROJECTS.length} paper projects</summary>
    <p className="text-sm text-[#bfccdf]">Solve each case before opening the walkthrough. Compare intermediate values, explain your assumptions, then answer the last question aloud. These are self-assessed.</p>
    {PROJECTS.map(([title,ids,task,steps,question,explanation])=><details className="border-t border-[#27384e] py-3 text-sm space-y-3 leading-relaxed" key={title}>
      <summary className="cursor-pointer text-base font-medium text-white">{title}</summary>
      <p>{task}</p>
      <details><summary className="cursor-pointer text-[#72dfbe]">Compare your steps</summary>
        <ol className="list-decimal pl-5 space-y-2 mt-2">{steps.map(step=><li key={step}>{step}</li>)}</ol></details>
      <p className="text-[#fbd48e]">{question}</p>
      <details><summary className="cursor-pointer text-[#72dfbe]">Check your reasoning</summary>
        <p className="mt-2">{explanation}</p>
      </details>
      <div className="flex gap-3 flex-wrap">{ids.map(id=><button key={id} type="button" onClick={()=>onOpenLesson(id)} className="text-[#98ccff]">L{id} · {getLessonById(id)?.shortTitle}</button>)}</div>
    </details>)}
  </details>
}
