import { headingFor, matchesReading, READINGS } from './courseConnections';
import { lessonGuide } from './lessonGuide';
import { chapters, lessonTrack } from './lessonTrack';
import { workings } from './workings';

// Use the player's chapter boundaries, so a hit starts with the setup for
// the calculation, even if the match was halfway through an equation.
function words(s:string) {
  return s.toLowerCase().replaceAll('\\top','t').replaceAll('ᵀ','^t').replaceAll('\\%', '%').replaceAll('$','')
    .replace(/[\s_\-‐‑–—]+/g,' ').trim();
}

function indexLessons(){
  return READINGS.map(step=>{
    const frames=lessonTrack(step.key);
    const sections=chapters(frames).map(({start,title},i,all)=>{
      const lines=frames.slice(start,all[i+1]?.start).map(b=>{
        const label=b.work===undefined?'':workings[step.key].rows[b.work]?.[0];
        return words([b.text,b.equation,label].join(' '));
      });
      return {start,title,name:words(title),lines};
    });
    return {
      step, sections, title:words(headingFor(step)), aliases:words(lessonGuide[step.key].aliases),
    };
  });
}

// Build the index only if someone searches. Reading straight through never needs it.
let index:ReturnType<typeof indexLessons> | undefined;
export function searchLessons(query:string){
  const q=words(query);
  if(!q)return [];
  const number=/^(?:lesson )?(\d+)$/.exec(q);
  const matches=(s:string)=>q.length<=3?(' '+s+' ').includes(' '+q+' '):s.includes(q);
  index??=indexLessons();
  const results=[];
  for(const {step,sections,title,aliases} of index){
    if(number){
      if(step.kind==='lesson' && step.after===Number(number[1]))results.push({step,rank:0,section:undefined});
      continue;
    }
    const named=sections.find(s=>s.name===q)??sections.find(s=>matches(s.name));
    const subject=matches(title);
    const alias=(' '+aliases+' ').includes(' '+q+' ');
    const hit=named??sections.find(s=>s.lines.some(matches));
    // Older diagram titles can still find the parent lesson. Avoid
    // treating a short acronym like AI as part of an unrelated word.
    if(!subject&&!alias&&!hit&&(q.length<=3||!matchesReading(step,query)))continue;
    const rank=title===q?0:subject?1:alias?2:named?3:hit?4:5;
    // Looking up the topic itself keeps its normal resume behaviour.
    const section=!subject && hit && (!alias || named) ? {start:hit.start,title:hit.title}:undefined;
    results.push({step,rank,section});
  }
  return results.sort((a,b)=>a.rank-b.rank);
}
