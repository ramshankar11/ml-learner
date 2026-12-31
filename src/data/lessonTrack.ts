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
  shot?:string;
  visual?:{id:number;n:number};
  paragraph?:number;
  picture?:'ask'|'explain';
  work?:number;
  experiment?:Experiment;
  reveal?:boolean;
  lead?:boolean;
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
    const bridge:Record<number,string>={
      20:'Now move the point from two to three. How does the slope change?',
      22:'Keep the inner function, but now take its reciprocal. The inner slope will matter again.',
      29:'Now treat two and six as a complete population, then as a sample. The centre stays the same. The question about spread changes.',
      32:'Return to ten positives in a hundred. A second detector catches the same eight positives but raises nine false alarms instead of twelve.',
      42:'Set the three points aside. Carry the two inputs scaled in the last lesson into a fresh fit. We will reuse these rows in lesson forty-six.',
      46:'Return to the two scaled training rows from lesson forty-two. We had two errors, minus three and minus seven. Now we can actually update that model.',
      54:'Where did the returning slopes come from? Run the layer from lesson fifty-three again. This time, watch what happens at the negative score.',
      82:'Try a new pair of values, four and eight. Choose the scores so that one key receives exactly three times the share of the other.',
    };
    if(bridge[step.after])beats.push({title:work.title,work:0,text:bridge[step.after],equation:work.rows[0][1],lead:true});
    for(const [row,[label,equation]] of work.rows.entries()){
      if(row===0&&bridge[step.after])continue;
      const text=row===0?work.title.replace(/[.?]?$/,(p)=>p||'.')+' '+label:label;
      beats.push({title:work.title,work:row,equation,text});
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
    title=headings.get(paragraph)??title;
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
  const experiment=experiments[step.after];
  if(experiment){
    for(const reveal of [false,true]){
      const [equation,text]=reveal?experiment.explain:experiment.ask;
      beats.push({title:experiment.title,experiment,reveal,equation,text});
    }
  }
  return beats;
}

export function chapters(track:Beat[]) {
  return track.flatMap((item,i)=>i===0||track[i-1].title!==item.title?
    [{start:i,title:item.title}]:[]);
}
