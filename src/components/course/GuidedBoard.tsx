import {OpeningBoard} from './visuals/Opening';
import { shotKeys, workingTerms } from '../../data/symbolKeys';
import { useLayoutEffect, useRef } from 'react';
import { figureFor } from '../../data/courseConnections';
import { stepAt } from '../../data/course';
import { workings } from '../../data/workings';
import type { Beat } from '../../data/lessonTrack';
import { LessonVisual } from './LessonVisual';
import { Companion, sceneAt, type Scene } from './visuals/Companion';
import { DerivationBoard, ExperimentBoard } from './Derivation';
import { drawing } from './Motion';
import { Latex } from '../engine/Latex';
import { MathText } from './MathText';

function Formula({math,terms}:{math:string;terms?:[string,string][]}){
  return <>
    <Expression math={math}/>
    {!!terms?.length&&<dl className="worked-terms" aria-label="Symbols in this step">
      {terms.map(([symbol,meaning])=><div key={symbol}>
        <dt><Latex math={symbol}/></dt><dd>{meaning}</dd>
      </div>)}
    </dl>}
  </>;
}
function Expression({math}:{math:string}){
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

type BoardProps={code:string;track:Beat[];index:number;scene?:Scene;trace?:number};
export function companionScene(code:string,track:Beat[],index:number){
  const beat=track[index];
  if(beat.opening||beat.visual||beat.shot||beat.recap!==undefined||beat.experiment)return null;
  return sceneAt(code,track,index,figureFor(stepAt(code)!)!);
}

function Blackboard({code,track,index,scene,trace}:BoardProps){
  const beat=track[index];
  const example=figureFor(stepAt(code)!)!;
  if(beat.opening)return <OpeningBoard moment={beat.opening}/>;
  if(beat.visual){
    return <>
      <LessonVisual {...beat.visual} description={beat.title+' '+beat.text}/>
      <Formula math={beat.equation!}/>
    </>;
  }
  if(beat.recap!==undefined || beat.shot){
    return <>{beat.shot?<DerivationBoard state={beat.shot}/>:drawing(code,beat.recap!)}
      <Formula math={beat.equation!} terms={beat.shot?shotKeys[beat.shot]:undefined}/></>;
  }
  if(beat.experiment)return <>
    <ExperimentBoard experiment={beat.experiment} reveal={!!beat.reveal}/>
    <Formula math={beat.equation!}/>
  </>;
  const row=beat.work;
  const formula=beat.equation??(row!==undefined?workings[code].rows.at(-1)?.[1]:undefined);
  return <>
    <Companion code={code} track={track} index={index} example={example} step={scene===undefined?companionScene(code,track,index):scene} trace={trace}/>
    {row!==undefined&&beat.equation&&<div className="working-cue">
      <span>{row+1} / {workings[code].rows.length}</span>
      {workings[code].rows[row][0]}
    </div>}
    {formula&&<Formula math={formula} terms={row!==undefined?workingTerms(code,formula):undefined}/>}
  </>;
}
export function GuidedBoard({code,track,index,pause,scene,trace}:BoardProps&{pause:()=>void}){
  const beat=track[index];
  const lead=(index===0||beat.application)&&beat.recap===undefined?beat.text.match(/^(.+?[.!?]) (.+)$/):null;
  return <div className="teaching-stage" data-key={beat.visual?code+'-'+beat.visual.n:beat.shot}>
    <div className="film-board" onInput={pause}>
      <Blackboard code={code} track={track} index={index} scene={scene} trace={trace}/>
    </div>
    <div className="film-caption" key={index} aria-live="off">
      <div>{lead?<><strong>{lead[1]}</strong><span>{lead[2]}</span></>:<MathText text={beat.text}/>}</div>
    </div>
  </div>;
}
