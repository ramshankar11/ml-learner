import { useState, type ReactNode } from 'react';
import { Package, Lightbulb } from 'lucide-react';
import type { CourseStep } from '../../data/course';
import { ALGORITHMS_CATALOG } from '../../data/algorithmsCatalog';
import { INTRO, PROJECTS } from '../../data/courseActivities';
import { MODERN_AI_BRIDGES, SELF_CHECK_QUESTIONS, UNIVERSAL_AI_TRICKS } from '../../data/deepMastery';
import { ARGUMENTS } from '../../data/depth/proofs';
import { WORKSHOPS } from '../../data/depth/workshops';
import { AlgorithmsLabView } from '../algorithms/AlgorithmsLabView';
import { AlgorithmCompareTable } from '../algorithms/AlgorithmCompareTable';
import { TracePractice } from '../engine/TracePractice';
import { TrainingLoop } from '../engine/TrainingLoop';
import { MathRefreshers } from '../engine/MathRefreshers';
import { ReviewLinks } from '../engine/ReviewLinks';

const card = 'space-y-5 rounded-2xl bg-[#101b29] border border-[#283a50] p-5 sm:p-7 text-base leading-7 text-[#d4dfeb]';
const link = 'cursor-pointer font-semibold text-sm text-[#96cfff]';

function Reveal({children, label='Show the reasoning'}: {children: ReactNode; label?:string}) {
  return <details className="rounded-xl border border-[#2e455b] bg-[#0b1420] px-4 py-3 space-y-3">
    <summary className={link}>{label}</summary>
    <div className="text-[#c1f2df]">{children}</div>
  </details>;
}

function Steps({items}: {items: string[]}) {
  return <ol className="space-y-4 list-decimal pl-5 marker:text-[#83d4bd]">
    {items.map((item,i)=><li key={i} className="pl-1">{item}</li>)}
  </ol>;
}

function ShopExample() {
  const [shown,setShown] = useState(false);
  return <>
    <div className="grid grid-cols-3 gap-2 sm:gap-4" aria-label="Shop bills">
      {[1,2,3].map(n=><div key={n} className={'rounded-xl border py-4 text-center '+(n===3?'border-[#427c71] bg-[#112e2e]':'border-[#263e57] bg-[#111f31]')}>
        <div className="flex justify-center text-[#91caff] mb-2" aria-hidden="true">
          {Array.from({length:n},(_,i)=><Package key={i} size={22} strokeWidth={1.5}/>)}
        </div>
        <div className="text-xs text-[#b2c6dc]">{n} {n===1?'item':'items'}</div>
        <div className="text-2xl font-semibold tabular-nums pt-1" aria-live="polite">{n===3&&!shown?'?':'₹'+(35*n+10)}</div>
      </div>)}
    </div>
    <button className={link} aria-expanded={shown} onClick={()=>setShown(!shown)}>
      {shown?'Hide the reasoning':'Show the reasoning'}
    </button>
    {shown && <p className="border-l-2 border-[#64dabc] pl-4 text-[#bbefdc]">{INTRO[0][3]}</p>}
  </>;
}

function OralCheck({index}: {index:number}) {
  const check = SELF_CHECK_QUESTIONS[index];
  const key = 'intuition_atlas_selfcheck_v1';
  function read(): string[] {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value.filter(v=>typeof v==='string') : [];
    } catch { return []; }
  }
  const [confident,setConfident] = useState(()=>read().includes(check.id));
  return <article className={card}>
    <p className="text-[#ffdc9f]">{check.prompt}</p>
    <p>Give your own explanation aloud. Include an example before comparing your answer.</p>
    <Reveal label="Show hint">{check.hint}</Reveal>
    <Reveal label="Compare with the model answer">{check.modelAnswer}</Reveal>
    <button type="button" className={link} aria-pressed={confident} onClick={()=>{
      const others = read().filter(id=>id!==check.id);
      try { localStorage.setItem(key,JSON.stringify(confident?others:[...others,check.id])); } catch { /* available for this visit */ }
      setConfident(!confident);
    }}>{confident?'✓ Confident · undo':'Mark confident'}</button>
  </article>;
}

interface Props {
  step: CourseStep;
  openLesson: (id:number)=>void;
  openLab: (id:string)=>void;
  onSolve: ()=>void;
}

export function Activity({step,openLesson,openLab,onSolve}:Props) {
  const i = step.index;
  switch (step.kind) {
    case 'intro': {
      const [,idea,prompt,answer] = INTRO[i];
      return <>
        <p className="text-base sm:text-xl leading-relaxed text-[#d3dfed]">{idea}</p>
        <div className={card}>
          <p className="flex gap-2 items-center font-medium text-sm text-[#ffdb99]"><Lightbulb size={18}/> Think it through</p>
          <p>{i===0 ? "Both bills include delivery. What would you expect to pay for three items?" : prompt}</p>
          {i===0?<ShopExample/>:<Reveal>{answer}</Reveal>}
        </div>
        {i===INTRO.length-1 && <MathRefreshers/>}
      </>;
    }
    case 'math': {
      const topic = WORKSHOPS[i];
      return <article className={card}>
        <p>{topic.idea}</p>
        <p className="border-l-2 border-[#70c2af] pl-4">{topic.example}</p>
        <p className="text-[#ffdda5]">{topic.question}</p>
        <Reveal>{topic.solution}</Reveal>
      </article>;
    }
    case 'proof':
      return <article className={card}>
        <p>Return to Lesson {i} with the tools you just learned.</p>
        <Steps items={ARGUMENTS[i].steps}/>
        <ReviewLinks ids={[i]} onOpenLesson={openLesson}/>
      </article>;
    case 'project': {
      const [,ids,task,steps,question,answer] = PROJECTS[i];
      return <article className={card}>
        <p className="text-sm text-[#afc7dd]">Solve on paper first. Check each intermediate value, then explain the result.</p>
        <p>{task}</p>
        <Reveal label="Compare your steps"><Steps items={steps}/></Reveal>
        <p className="text-[#ffdda5]">{question}</p>
        <Reveal label="Check your explanation">{answer}</Reveal>
        <ReviewLinks ids={ids} onOpenLesson={openLesson}/>
      </article>;
    }
    case 'lab':
      return <AlgorithmsLabView guided initialAlgorithmId={ALGORITHMS_CATALOG[i].id} onOpenLesson={openLesson}/>;
    case 'block': {
      const block = UNIVERSAL_AI_TRICKS[i];
      return <article className={card}>
        <p className="font-mono text-[#94d3ff]">{block.symbol}</p>
        <p>{block.oneLiner} {block.coreProblemSolved}</p>
        <p className="border-l-2 border-[#70c2af] pl-4">{block.mentalModel}</p>
        <p>{block.whatBreaksWithoutIt}</p>
        {block.examples.map((ex,index)=><section key={index} className="border-t border-[#293d55] pt-4">
          <h2 className="font-semibold text-white">{ex.where}{ex.lessonId && ex.lessonId>step.after?' · preview':''}</h2>
          <p className="text-[#ffda98] font-mono text-sm my-2">{ex.formula}</p>
          <p>{ex.plainReason}</p>
        </section>)}
        <Reveal label="Preview the modern AI connection">{block.modernAIUsage}</Reveal>
      </article>;
    }
    case 'bridge': {
      const bridge = MODERN_AI_BRIDGES[i];
      return <article className={card}>
        <p className="text-lg text-[#a9d5ff]">{bridge.tagline}</p>
        <p>{bridge.problemItSolved}</p><p>{bridge.howItWorksPlain}</p>
        <Steps items={bridge.mathPipeline}/>
        <Reveal label="Explain it aloud, then compare">{bridge.sayOutLoud}</Reveal>
      </article>;
    }
    case 'compare':
      return <AlgorithmCompareTable algorithms={ALGORITHMS_CATALOG} onPickAlgorithm={openLab}/>;
    case 'training':
      return <TrainingLoop expanded onOpen={openLesson}/>;
    case 'trace':
      return <TracePractice guidedPhase={step.phase} onOpen={openLesson} onSolve={onSolve}/>;
    case 'oral':
      return <OralCheck index={i}/>;
    default:
      return null;
  }
}
