import { useState } from 'react';
import { type CourseStep } from '../../data/course';
import { headingFor } from '../../data/courseConnections';
import { films } from '../../data/films';
import { FilmPlayer } from './Film';
import { Latex } from '../engine/Latex';

export function Recap({steps,rate,close}:{steps:CourseStep[];rate:(key:string,ok:boolean)=>void;close:()=>void}){
  const [index,setIndex]=useState(0);
  const [again,setAgain]=useState(0);
  const [answer,setAnswer]=useState(false);
  const step=steps[index];
  const secondary='px-4 py-3 text-[#a6d5ff] bg-[#15293e] rounded-xl text-sm';
  const primary='px-4 py-3 rounded-xl bg-[#8ddac5] text-[#09251f] font-semibold text-sm';
  function mark(ok:boolean){
    window.dispatchEvent(new Event('atlas-pause'));
    rate(step.key,ok);
    if(!ok)setAgain(again+1);
    setIndex(index+1);
    setAnswer(false);
  }
  if(!step)return <div className="space-y-4">
    <h3 className="text-xl font-semibold">Recap complete</h3>
    <p>You recalled {index-again} of {index} without help. {again?'The ideas you marked for another try come first next time. ':''}
      Remembered ideas return after 1, 3, 7, 14 and then 30 days.</p>
    <button className={primary} onClick={close}>Return to my place</button>
  </div>;
  return <div key={step.key} className="space-y-4">
    <div className="text-[#a6d5ff]">{index+1} of {steps.length} · {headingFor(step)}</div>
    <p>Explain the first picture in your own words, then play the steps or check the reasoning.</p>
    <FilmPlayer code={step.key} recall/>
    {!answer?<button className={secondary} onClick={()=>{window.dispatchEvent(new Event('atlas-pause'));setAnswer(true);}}>Check reasoning</button>:
    <div className="space-y-4">
      {films[step.key].frames.slice(1).map(([expr,line])=><div key={line} className="space-y-1">
        <Latex math={expr} className="atlas-token"/>
        <p>{line}</p>
      </div>)}
      <p className="text-[#b5c5da] text-sm">How much could you explain before checking?</p>
      <div className="flex flex-wrap gap-3">
        <button className={secondary} onClick={()=>mark(false)}>Try again later</button>
        <button className={primary} onClick={()=>mark(true)}>I remembered</button>
      </div>
    </div>}
  </div>;
}
