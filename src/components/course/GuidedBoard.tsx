import { useLayoutEffect, useRef } from 'react';
import { figureFor } from '../../data/courseConnections';
import { stepAt } from '../../data/course';
import { workings } from '../../data/workings';
import type { Beat } from '../../data/lessonTrack';
import { LessonVisual } from './LessonVisual';
import { Diagram } from './Figure';
import { Sketch } from './Sketch';
import { DerivationBoard, ExperimentBoard } from './Derivation';
import { drawing } from './Motion';
import { Latex } from '../engine/Latex';
import { MathText } from './MathText';

function Formula({math}:{math:string}){
  const ref=useRef<HTMLDivElement>(null);
  useLayoutEffect(()=>{
    const box=ref.current!;
    function measure(){
      box.style.removeProperty('font-size');
      if(box.clientWidth && box.scrollWidth>box.clientWidth+1){
        const size=parseFloat(getComputedStyle(box).fontSize);
        box.style.fontSize=Math.max(14,size*box.clientWidth/box.scrollWidth-.4)+'px';
      }
    }
    measure();
    const observer=typeof ResizeObserver==='undefined'?null:new ResizeObserver(measure);
    observer?.observe(box.parentElement!);
    return ()=>observer?.disconnect();
  },[math]);
  return <div ref={ref} className="film-expression" key={math}><Latex math={'\\displaystyle '+math}/></div>;
}

function expressions(beat?:Beat){
  if(!beat)return [];
  if(beat.equation)return [beat.equation];
  const items=beat.text.split('$').filter((s,i)=>i%2&&s.trim());
  if(items.length===1&&/^(?:[a-zA-Z]|[-+]?\d+(?:\.\d+)?|\\[a-zA-Z]+)$/.test(items[0]))return [];
  return items;
}

function priorExpression(track:Beat[],index:number){
  const beat=track[index],previous=track[index-1];
  if(beat.paragraph && previous?.paragraph && (previous.paragraph===beat.paragraph || previous.equation))
    return expressions(previous).at(-1);
}

function Blackboard({code,track,index}:{code:string;track:Beat[];index:number}){
  const beat=track[index];
  const example=figureFor(stepAt(code)!)!;
  if(beat.visual){
    return <>
      <LessonVisual {...beat.visual} description={beat.title+' '+beat.text}/>
      <Formula math={beat.equation!}/>
    </>;
  }
  if(beat.recap!==undefined || beat.shot){
    return <>{beat.shot?<DerivationBoard state={beat.shot}/>:drawing(code,beat.recap!)}
      <Formula math={beat.equation!}/></>;
  }
  if(beat.experiment)return <>
    <ExperimentBoard experiment={beat.experiment} reveal={!!beat.reveal}/>
    <Formula math={beat.equation!}/>
  </>;
  if(beat.work!==undefined){
    const work=workings[code];
    const end=Math.min(work.rows.length,beat.work+1);
    return <div className="guided-work">
      {work.rows.slice(0,end).map(([label,math],j)=>j<end-3?null:
        <div className="worked-row" key={j} data-active={j===end-1}>
          <span>{label}</span><Formula math={math}/>
        </div>)}
    </div>;
  }
  const current=expressions(beat);
  const lastMath=priorExpression(track,index);
  if(beat.picture){
    return <div className="atlas-figure teaching-diagram" data-ask={beat.picture==='ask'}>
      <div className="atlas-board">
        {example.sketch && <div className="atlas-sketch"><Sketch name={example.sketch}/></div>}
        <Diagram picture={example.picture}/>
      </div>
    </div>;
  }
  if(beat.equation||current.length){
    return <div className="equation-run">
      {lastMath && !current.includes(lastMath) && current.length<=2 && <div className="last-equation"><Formula math={lastMath}/></div>}
      {current.map((math,i)=><Formula key={i+'-'+math} math={math}/>)}
    </div>;
  }
  if(lastMath)return <Formula math={lastMath}/>;
  return null;
}
export function GuidedBoard({code,track,index,pause}:{code:string;track:Beat[];index:number;pause:()=>void}){
  const beat=track[index];
  const proseOnly=beat.paragraph!==undefined &&
    !expressions(beat).length && !priorExpression(track,index);
  const compact=beat.work!==undefined&&beat.equation&&!beat.lead;
  return <div className="teaching-stage" data-prose={proseOnly} data-key={beat.visual?code+'-'+beat.visual.n:beat.shot}>
    {!proseOnly && <div className="film-board" onInput={pause}>
      <Blackboard code={code} track={track} index={index}/>
    </div>}
    <div className="film-caption" key={index} aria-live="off">
      <div>{compact ? (beat.work===0?beat.title:'Step '+(beat.work!+1)+' of '+workings[code].rows.length) :
        <MathText text={beat.text}/>}</div>
    </div>
  </div>;
}
