import { useMemo, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { chapters, lessonTrack, recapTrack, visualLessons } from '../../data/lessonTrack';
import { GuidedBoard, companionScene } from './GuidedBoard';
import { spoken } from './Speech';
function speechAvailable(){
  return typeof window!=='undefined' && !!window.speechSynthesis && !!window.SpeechSynthesisUtterance;
}
function duration(line:string, speed:number) {
  return (1700+line.split(/\s+/).length*415)/speed;
}

// One utterance per thought. A cancelled or delayed voice cannot advance a newer scene.
function useNarration(index:number,line:string, running:boolean, sound:boolean, speed:number, advance:()=>void) {
  const next=useRef(advance);
  const timeToThink=line.endsWith("?")?3100:820;
  useEffect(()=>{next.current=advance;});
  const [failed,setFailed]=useState(false);
  useEffect(()=>{
    if(!running)return;
    let active=true, timer:number, speaking=false;
    const voice=speechAvailable() ? window.speechSynthesis : undefined;
    function after(ms:number) {
      window.clearTimeout(timer);
      timer=window.setTimeout(()=>{if(active)next.current();},ms);
    }
    function fallback(){
      if(!active)return;
      setFailed(true);
      after(duration(line,speed)+(timeToThink-820)/speed);
    }
    if(!sound || !voice || failed) after(duration(line,speed)+(timeToThink-820)/speed);
    else {
      try {
        const phrase=new SpeechSynthesisUtterance(line);
        const voices=voice.getVoices().filter(v=>/^en\b/i.test(v.lang));
        const choice=voices.find(v=>v.default) ?? voices.find(v=>v.localService) ?? voices[0];
        if(choice)phrase.voice=choice;
        phrase.lang=choice?.lang ?? 'en-US';
        phrase.rate=speed;
        phrase.onend=()=>{if(active)after(timeToThink/speed);};
        phrase.onerror=fallback;
        // A few mobile browsers expose the API but never start a voice.
        timer=window.setTimeout(fallback,3200);
        phrase.onstart=()=>{
          if(!active)return;
          window.clearTimeout(timer);
          timer=window.setTimeout(fallback,4000+2*duration(line,speed));
        };
        speaking=true;
        voice.speak(phrase);
      } catch {fallback();}
    }
    return ()=>{
      active=false;
      window.clearTimeout(timer);
      if(speaking)voice?.cancel();
    };
  },[index,line,running,sound,speed,failed,timeToThink]);
  return {failed,retry:()=>setFailed(false)};
}

const directions=['lower','the same','higher'];
function comparison(first:number,second:number){
  return directions[1+Math.sign(second-first)];
}

export function FilmPlayer({code,recall=false,practice=false}:{code:string;recall?:boolean;practice?:boolean}) {
  const frames=useMemo(()=>recall?recapTrack(code,practice):lessonTrack(code),[code,recall,practice]);
  const parts=useMemo(()=>chapters(frames),[frames]);
  const bookmark='atlas-lesson-playback-v2-'+code;
  const [index,setIndex]=useState(0);
  const [running,setRunning]=useState(false);
  const [ended,setEnded]=useState(false);
  const [speed,setSpeed]=useState(1);
  const [sound,setSound]=useState(()=>{
    try { return speechAvailable() && localStorage.getItem('atlas-muted')!=='true'; }
    catch { return speechAvailable(); }
  });
  const [think,setThink]=useState(()=>{
    try{return localStorage.getItem('atlas-think')==='true';}catch{return false;}
  });
  const [waiting,setWaiting]=useState(false);
  const [guess,setGuess]=useState<string>();
  const [trace,setTrace]=useState<number>();
  const scene=useMemo(()=>companionScene(code,frames,index),[code,frames,index]);
  const end=scene&&!Array.isArray(scene.seq)?scene.n:0;
  useEffect(()=>{
    if(trace===undefined)return;
    const timer=window.setTimeout(()=>setTrace(trace+1<end?trace+1:undefined),980);
    return ()=>window.clearTimeout(timer);
  },[trace,end]);
  const beat=frames[index];
  const pairs=beat.experiment?.pairs;
  const result=pairs&&pairs.every(p=>p[2]===undefined)?comparison(pairs[0][1],pairs[1][1]):undefined;
  const line=useMemo(()=>spoken(beat),[beat]);
  const part=parts.filter(p=>p.start<=index).at(-1)!;
  useEffect(()=>{
    if(recall)return;
    try{
      // Keep old bookmarks at the same worked step when the new opening is added.
      const id=Number(code.split('-')[1]);
      const saved=localStorage.getItem(bookmark);
      const old=saved===null?Number(localStorage.getItem('atlas-lesson-playback-'+code)):0;
      const value=old>0?old+(code.startsWith('lesson-')?visualLessons[id]?.frames.length??0:0):Number(saved);
      if(Number.isInteger(value)&&value>0&&value<frames.length)setIndex(value);
    }catch{/* private mode */}
  },[bookmark,code,recall,frames.length]);
  useEffect(()=>{
    if(!recall && index>0){
      try{localStorage.setItem(bookmark,ended?'0':String(index));}catch{/* private mode */}
    }
  },[index,bookmark,recall,ended]);
  const last=index===frames.length-1;
  const {failed,retry}=useNarration(index,line,running,sound,speed,()=>{
    if(last){setRunning(false);setEnded(true);}
    else if(!recall&&think&&(beat.text.trim().endsWith('?')||beat.picture==='ask'||beat.reveal===false)){
      setWaiting(true);
      setRunning(false);
    }else setIndex(index+1);
  });
  const region=useRef<HTMLElement>(null);
  const [full,setFull]=useState(false);
  const [canExpand,setCanExpand]=useState(false);
  useEffect(()=>{
    setCanExpand(!!document.fullscreenEnabled);
    function changed(){setFull(document.fullscreenElement===region.current);}
    document.addEventListener('fullscreenchange',changed);
    return ()=>document.removeEventListener('fullscreenchange',changed);
  },[]);
  async function toggleFull(){
    try {
      if(full)await document.exitFullscreen();
      else await region.current?.requestFullscreen();
    } catch {setCanExpand(false);}
  }
  useEffect(()=>{
    const pause=()=>setRunning(false);
    const observe=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
      if(!entries[0].isIntersecting)pause();
    });
    observe?.observe(region.current!);
    document.addEventListener('visibilitychange',pause);
    window.addEventListener('atlas-pause',pause);
    return ()=>{
      observe?.disconnect();
      document.removeEventListener('visibilitychange',pause);
      window.removeEventListener('atlas-pause',pause);
    };
  },[]);
  function seek(i:number){
    if(!recall&&i===0){try{localStorage.setItem(bookmark,'0');}catch{/* private mode */}}
    setTrace(undefined);
    setGuess(undefined);
    setWaiting(false);
    setIndex(i);
    setRunning(false);
    setEnded(false);
  }
  function play(){
    setTrace(undefined);
    if(ended)seek(0);
    else if(waiting)seek(index+1);
    setRunning(!running);
  }

  const muted=!sound||failed;
  const playLabel=running?'Pause':ended?'Replay':waiting?'Continue to next step':index?'Play from here':recall?'Play answer':'Play';
  return <section className="film guided-film" ref={region} aria-label="Visual explanation">
    <div className="film-top">
      <span>{recall||parts.length<2 ? part.title :
        <span className="part-name"><span>{part.title}</span><ChevronDown size={15} aria-hidden/>
        <select title={part.title} className="guided-chapters" aria-label="Jump to part" value={part.start} onChange={e=>seek(Number(e.target.value))}>
          {parts.map(p=><option key={p.start} value={p.start}>{p.title}</option>)}
        </select></span>}</span>
      <span className="flex gap-3 items-center">{index+1} / {frames.length}
        {canExpand&&<button onClick={toggleFull} className="p-1 cursor-pointer" aria-label={full?'Exit full screen':'Full screen'}>
          {full?<Minimize2 size={17}/>:<Maximize2 size={17}/>}
        </button>}
      </span>
    </div>
    <GuidedBoard code={code} track={frames} index={index} scene={scene} trace={trace} pause={()=>setRunning(false)}/>
    {result&&!beat.reveal&&<div className="prediction" role="group" aria-label="Predict the second value">
      <span>How will the second value compare?</span>
      <div>{directions.map(value=><button key={value} onClick={()=>{
        seek(index+1);
        setGuess(value);
      }}>{value}</button>)}</div>
    </div>}
    {result&&beat.reveal&&guess&&<div className="prediction" role="status">
      {guess===result?'You called it. The second value is '+result+'.':'You predicted “'+guess+'”. The second value is '+result+'.'}
    </div>}
    {recall && frames.length<=9 ? <div className="film-track">{frames.map((_,i)=>
      <button key={i} aria-current={index===i?'step':undefined} aria-label={'Step '+(i+1)} data-past={index>i} onClick={()=>seek(i)}><span/></button>)}</div> :
    <div className="lesson-seek">
      <input type="range" min={0} max={frames.length-1} value={index} aria-label="Lesson position"
        aria-valuetext={'Step '+(index+1)+' of '+frames.length} onChange={e=>seek(e.currentTarget.valueAsNumber)}/>
      {parts.slice(1).map(p=><i key={p.start} style={{left:(p.start/(frames.length-1)*100)+'%'}}/>)}
    </div>}
    <div className="film-controls">
      <button className="toggle-play" onClick={play} aria-label={playLabel}>{running?<Pause/>:ended?<RotateCcw/>:<Play/>}{running?'Pause':ended?'Replay':waiting?'Next':recall||index?'Play':'Play lesson'}</button>
      <button disabled={!index} aria-label="Previous step" onClick={()=>seek(index-1)}><ChevronLeft/></button>
      <button disabled={last} aria-label="Next step" onClick={()=>seek(index+1)}><ChevronRight/></button>
      <select value={speed} onChange={e=>setSpeed(Number(e.target.value))} aria-label="Playback speed">
        {[.75,1,1.25,1.5].map(s=><option key={s} value={s}>{s}×</option>)}
      </select>
      {speechAvailable()&&<button aria-label={muted?'Enable narration':'Mute narration'} onClick={()=>{
        retry();setSound(muted);
        try{localStorage.setItem('atlas-muted',String(!muted));}catch{/* preferences are optional */}
      }}>{muted?<VolumeX/>:<Volume2/>}</button>}
    </div>
    {!recall&&<div className="film-options">
      <label><input type="checkbox" checked={think} onChange={e=>{
        setThink(e.target.checked);
        try{localStorage.setItem('atlas-think',String(e.target.checked));}catch{/* private mode */}
      }}/>Pause at questions</label>
      {beat.application&&<button type="button" className="retrace" onClick={()=>seek(frames.findIndex(b=>b.work===0))}>See steps</button>}
      {!beat.application&&end>0&&<button className="retrace" aria-label={trace===undefined?'Trace this diagram again':'Return to current diagram'}
        title="Replay the changes in the diagram" onClick={()=>{
          setRunning(false);
          setTrace(trace===undefined?0:undefined);
        }}>{trace===undefined?'↺ Trace':'End trace'}</button>}
    </div>}
    {(!speechAvailable()||failed)&&<div className="film-status">No voice available. Playback uses timed captions.</div>}
  </section>;
}
