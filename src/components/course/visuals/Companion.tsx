import { exampleArt } from './inline';
import type { Beat } from '../../../data/lessonTrack';
import { workings } from '../../../data/workings';
import type { Illustration } from '../../../data/visualLessons';
import { Diagram } from '../Figure';
import { LessonVisual } from '../LessonVisual';
import { DerivationBoard } from '../Derivation';
import { white } from '../Stage';
import { bars, fit, type Plan, type Sequence, type Study } from './instruments';
import { foundations } from './foundations';
import { models } from './models';
import { networks } from './networks';
import { systems } from './systems';

export const plans:Record<number,Plan>={...foundations,...models,...networks,...systems};
export const planId=(code:string)=>Number(code.split('-')[1])*(code.startsWith('intro-')?-1:1);

export function state(seq:Sequence,position:number,length:number){
  const frames=Array.isArray(seq)?seq:seq.cues;
  const last=(frames?.length??(seq as Study).count)-1;
  const n=length===1?last:Math.round(position*last/(length-1));
  return frames?frames[n]:n;
}

// Section starts refer to the original chapter paragraphs. Inserted figures
// and calculations do not advance the illustration underneath the narration.
export function sceneAt(code:string,track:Beat[],index:number,example:Illustration){
  const beat=track[index];
  const plan=plans[planId(code)];
  if(beat.example){
    const {id,n}=beat.example;
    return {seq:exampleArt[id],n,section:id};
  }
  if(beat.work!==undefined||beat.application){
    const rows=workings[code].rows.length;
    const n=state(plan.work,Math.min(beat.work??rows,rows-1),rows);
    return {seq:plan.work,n,section:'work'};
  }
  if(beat.picture){
    const p=example.picture;
    const seq=plan.figure??(p.kind==='bars'?bars(p.unit,...p.values):null);
    if(!seq)return null;
    const group=track.filter(b=>b.picture);
    return {seq,n:state(seq,group.indexOf(beat),group.length),section:'figure'};
  }
  const para=beat.paragraph!;
  const starts=Object.keys(plan.sections).map(Number);
  const from=starts.filter(v=>v<=para).at(-1)!;
  const to=starts.find(v=>v>para)??Infinity;
  const seq=plan.sections[from];
  if(!seq)throw new Error('Missing visual in '+code+' at paragraph '+para);
  const group=track.filter(b=>b.paragraph!==undefined&&b.paragraph>=from&&b.paragraph<to);
  return {seq,n:state(seq,group.indexOf(beat),group.length),section:'p'+from};
}

export type Scene=ReturnType<typeof sceneAt>;
export function Drawing({seq,n,caption}:{seq:Study;n:number;caption:string}){
  return <div className="guided-drawing">
    <svg viewBox="0 0 340 198" role="img" aria-label={seq.title+'. '+caption}
      className="film-art derivation lesson-visual">
      {fit(170,20,seq.title,white,317,15)}
      {seq.render(n)}
    </svg>
  </div>;
}
export function Companion({code,track,index,example,step,trace}:{
  code:string;track:Beat[];index:number;example:Illustration;step:Scene;trace?:number;
}){
  const beat=track[index];
  if(!step)return <div className="atlas-figure teaching-diagram" data-ask={beat.picture==='ask'}>
    <div className="atlas-board"><Diagram picture={example.picture}/></div>
  </div>;
  if(Array.isArray(step.seq)){
    const opening=track.filter(b=>b.shot||b.visual)[step.n];
    if(opening?.shot)return <DerivationBoard state={opening.shot}/>;
    if(!opening?.visual)throw new Error('Invalid visual reference '+code+' '+step.n);
    return <LessonVisual {...opening.visual} description={beat.title+'. '+beat.text}/>;
  }
  return <Drawing key={code+step.section} seq={step.seq} n={trace??step.n} caption={beat.text}/>;
}
