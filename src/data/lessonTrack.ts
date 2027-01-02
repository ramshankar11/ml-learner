import { lessonGuide } from './lessonGuide';
import { openings, type Moment } from './openings';
import { examples, type ExampleID } from './inlineLessons';
import { explanations } from './explanations';
import { stepAt } from './course';
import { figureFor, headingFor, readingText } from './courseConnections';
import { derivations } from './derivations';
import { equationNotes } from './equationNotes';
import { workings } from './workings';
import { experiments, type Experiment } from './experiments';
import { films } from './films';
import { mathScenes } from './mathScenes';
import { modelScenes } from './modelScenes';
import { neuralScenes } from './neuralScenes';
import { modernScenes } from './modernScenes';
import type { LessonScene } from './sceneTypes';

export const visualLessons:Record<number,LessonScene> = {
  ...mathScenes,...modelScenes,...neuralScenes,...modernScenes
};

export type Beat = {
  title:string;
  text:string;
  equation?:string;
  opening?:Moment;
  shot?:string;
  visual?:{id:number;n:number};
  paragraph?:number;
  example?:{id:ExampleID;n:number};
  picture?:'ask'|'explain';
  work?:number;
  experiment?:Experiment;
  reveal?:boolean;
  application?:boolean;
  recap?:number;
};
// Keep review on the same example through its conclusion. The separate
// practice question uses its own numbers and never overwrites a bookmark.
export function recapTrack(key:string,practice=false):Beat[] {
  if(!practice)return lessonTrack(key).filter(b=>b.shot||b.visual);
  return films[key].frames.map(([equation,text],i)=>({title:i?'Check the idea':'Try from memory',equation,text,recap:i}));
}

// Keep formulas and decimal numbers intact. Give a new assertion its own beat
// without separating a short introductory clause from what follows.
export function breaths(input:string):string[] {
  const math:string[]=[];
  const marked=input.replace(/\$[^$]+\$/g,m=>'\u0001'+(math.push(m)-1)+'\u0002');
  const chunks=marked.split(/(?<=[?!.])\s+(?=[A-Z0-9“‘\u0001])/);
  const result:string[]=[];
  for(const sentence of chunks){
    const text=sentence.replace(/\u0001(\d+)\u0002/g,(_,i)=>math[Number(i)]);
    const previous=result.at(-1);
    if(previous && !previous.endsWith('?') && (previous+' '+text).length<=162)
      result[result.length-1]+=' '+text;
    else result.push(text);
  }
  return result;
}

export function lessonTrack(key:string):Beat[]{
  const step=stepAt(key)!;
  const chapter=readingText(step);
  const example=figureFor(step)!;
  const work=workings[key];
  const explanation=explanations[key];
  const guide=derivations[key];
  const covered=guide?.covered??0;
  const opening=visualLessons[step.after];
  const beats:Beat[]=opening?opening.frames.map(([equation,text],n)=>({
    title:opening.title,visual:{id:step.after,n},equation,text,
  })):[];
  let equationIndex=0;
  let title=headingFor(step);
  const headings=new Map(example.headings);
  function addWork(){
    for(const [row,[,equation]] of work.rows.entries()){
      beats.push({title:work.title,work:row,equation,text:explanation.steps[row]});
    }
    for(const text of breaths(work.conclusion))
      beats.push({title:work.title,work:work.rows.length,text});
  }
  for(const scene of guide?.scenes??[]){
    title=scene.title;
    for(const [shot,equation,text] of scene.shots)beats.push({title,shot,equation,text});
  }
  const workAt=work.after??chapter.length;
  if(workAt<=covered)addWork();
  for(let p=covered;p<chapter.length;p++){
    const paragraph=p+1;
    const raw=chapter[p];
    if(p===covered&&guide)title=headingFor(step);
    title=headings.get(paragraph)??lessonGuide[key].headings?.[paragraph]??title;
    if(/^\$[^$]+\$$/.test(raw)){
      const text=equationNotes[step.after]?.[equationIndex++];
      if(!text)throw Error('Missing explanation for '+key+' paragraph '+paragraph);
      beats.push({title,paragraph,equation:raw.slice(1,-1),text});
    }else{
      for(const text of breaths(raw))beats.push({title,paragraph,text});
    }
    if(paragraph===example.after){
      beats.push({title:example.question,picture:'ask',text:example.question});
      for(const text of breaths(example.insight))beats.push({title:example.question,picture:'explain',text});
    }
    if(paragraph===workAt)addWork();
  }
  // Extend the explanation once the prerequisite paragraphs have played.
  // Keep the original worked calculation, its variation and conclusion together.
  const insertAt=workAt===chapter.length?beats.findIndex(b=>b.work===0):beats.length;
  const extra:Beat[]=[];
  for(const {lesson,id,title,frames} of examples){
    if(lesson!==step.after)continue;
    for(const [n,[equation,text]] of frames.entries()){
      extra.push({title,text,equation,example:{id,n}});
    }
  }
  // Input restrictions explain why the next function may reject a result.
  // Show that handoff before tracing the two possible orders.
  if(key==='lesson-1'){
    beats.splice(beats.findIndex(b=>b.shot==='order0'),0,...extra);
  }else beats.splice(insertAt,0,...extra);
  const experiment=experiments[step.after];
  if(experiment){
    for(const reveal of [false,true]){
      const [equation,text]=reveal?experiment.explain:experiment.ask;
      beats.push({title:experiment.title,experiment,reveal,equation,text});
    }
  }
  beats.push({
    title:explanation.question,text:explanation.application,application:true,
    equation:explanation.result??work.rows.at(-1)![1],
  });
  const {title:topic,question,answer}=openings[key];
  const start=[question,answer].map(opening=>({title:topic,text:opening.text,opening}));
  return [...start,...beats];
}

export function chapters(track:Beat[]) {
  return track.flatMap((item,i)=>i===0||track[i-1].title!==item.title?
    [{start:i,title:item.title}]:[]);
}

// Translate pre-integration slide numbers by counting only the original frames.
export function restorePosition(track:Beat[],old:number) {
  if(!Number.isInteger(old)||old<=0)return 0;
  let position=0;
  const index=track.findIndex(b=>!b.opening && !b.example && position++===old);
  return index<0?0:index;
}

// The v3 player kept a numeric position. The examples below changed location.
// For a moved topic, continue at the surrounding lesson rather than jumping
// across the course. Other positions follow the same original calculation.
const moved:Record<string,[number,number]>={
  'lesson-29':[37,3], 'lesson-39':[19,10], 'lesson-79':[38,4], 'lesson-85':[22,3],
};
export function restoreV3(key:string,track:Beat[],old:number){
  if(!Number.isInteger(old)||old<=0)return 0;
  const first=track.findIndex(b=>!b.opening);
  if(key==='lesson-1'){
    if(old>=24&&old<28)return track.findIndex(b=>b.example?.n===old-24);
    return restorePosition(track,old>=28?old-4:old);
  }
  if(key in moved){
    const [start,count]=moved[key];
    return restorePosition(track,old<start?old:Math.max(start,old-count));
  }
  if(['lesson-32','lesson-33','lesson-80','lesson-132'].includes(key))
    return restorePosition(track,old);
  return old+first<track.length?old+first:0;
}
