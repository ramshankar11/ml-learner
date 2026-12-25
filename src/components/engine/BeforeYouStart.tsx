import { useState } from 'react';
import { MathRefreshers } from './MathRefreshers';

import { INTRO as pages } from '../../data/courseActivities';

export function BeforeYouStart({expanded = false}: {expanded?:boolean}) {
  const [step,setStep] = useState(0);
  const [open,setOpen] = useState(expanded);
  const [title,idea,prompt,answer] = pages[step];
  const [reveal,setReveal] = useState(false);
  function move(index:number) { setStep(index); setReveal(false); }
  return <section className="bg-[#101c26] border border-[#26475a] rounded-xl p-4 text-[15px] leading-relaxed text-[#cfdeeb]">
    <button type="button" aria-expanded={open} className="flex justify-between w-full gap-3 items-center text-left font-semibold text-[#9ad9fc]" onClick={()=>setOpen(!open)}>
      Phase 0 · Before your first formula <span aria-hidden="true">{open?'−':'+'}</span>
    </button>
    {open && <div className="space-y-3 mt-3">
      <h2 className="font-display text-xl text-white">{title}</h2>
      <p>{idea}</p><p className="text-[#f9d69b]">{prompt}</p>
      {reveal ? <p className="border-l-2 border-[#67d7b5] pl-3">{answer}</p> :
      <button type="button" onClick={()=>setReveal(true)} className="text-sm text-[#92caff]">Show the reasoning</button>}
      <div className="flex gap-2 items-center justify-between text-sm">
        <button type="button" disabled={step===0} className="text-[#92caff] disabled:opacity-40" onClick={()=>move(step-1)}>Previous</button>
        <span>{step+1} of {pages.length}</span>
        <button type="button" className="rounded-md bg-[#a4dafb] text-[#102433] px-3 py-1.5 font-semibold"
          onClick={()=>step+1<pages.length?move(step+1):setOpen(false)}>{step+1<pages.length?'Next idea':'Finish introduction'}</button>
      </div>
      <MathRefreshers />
    </div>}
  </section>;
}
