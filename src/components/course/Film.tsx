import { useMemo, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { chapters, lessonTrack, restoreV3, restorePosition, recapTrack, visualLessons } from '../../data/lessonTrack';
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

type PlayerProps={
  code:string; recall?:boolean; practice?:boolean;
  startAt?:number; positionRef?:{current:number};
  previous?:()=>void; onNext?:()=>void; finish?:boolean;
};

export function FilmPlayer({code,recall=false,practice=false,startAt,positionRef,previous,onNext,finish}:PlayerProps) {
  const frames=useMemo(()=>recall?recapTrack(code,practice):lessonTrack(code),[code,recall,practice]);
  const parts=useMemo(()=>chapters(frames),[frames]);
  const bookmark='atlas-lesson-playback-v4-'+code;
  const [index,setIndex]=useState(0);
  const [restored,setRestored]=useState(false);
  const [running,setRunning]=useState(false);
  const [ended,setEnded]=useState(false);
  const [speed,setSpeed]=useState(()=>{
    try{
      const value=Number(localStorage.getItem('atlas-speed'));
      return [.75,1,1.25,1.5].includes(value)?value:1;
    }catch{return 1;}
  });
  const [sound,setSound]=useState(()=>{
    try { return speechAvailable() && localStorage.getItem('atlas-muted')!=='true'; }
    catch { return speechAvailable(); }
  });
  const scene=useMemo(()=>companionScene(code,frames,index),[code,frames,index]);
  const beat=frames[index];
  const line=useMemo(()=>spoken(beat),[beat]);
  const part=parts.filter(p=>p.start<=index).at(-1)!;
  useEffect(()=>{
    if(recall)return;
    if(startAt!==undefined && Number.isInteger(startAt) && startAt>=0 && startAt<frames.length){
      setIndex(startAt);
      setRestored(true);
      return;
    }
    try{
      const saved=localStorage.getItem(bookmark);
      let value=Number(saved);
      const v3=localStorage.getItem('atlas-lesson-playback-v3-'+code);
      if(saved===null && v3!==null){
        value=restoreV3(code,frames,Number(v3));
      }else if(saved===null){
        const previous=localStorage.getItem('atlas-lesson-playback-v2-'+code);
        const old=Number(previous??localStorage.getItem('atlas-lesson-playback-'+code));
        const opening=code.startsWith('lesson-')?visualLessons[Number(code.split('-')[1])]:undefined;
        const position=old+(previous===null&&old>0?(opening?.frames.length??0):0);
        value=restorePosition(frames,position);
      }
      if(Number.isInteger(value)&&value>0&&value<frames.length)setIndex(value);
    }catch{/* private mode */}
    setRestored(true);
  },[bookmark,code,recall,frames,startAt]);
  useEffect(()=>{
    if(!recall && restored){
      if(positionRef)positionRef.current=index;
      try{localStorage.setItem(bookmark,String(index));}catch{/* private mode */}
    }
  },[index,bookmark,recall,restored,positionRef]);
  const last=index===frames.length-1;
  const {failed,retry}=useNarration(index,line,running,sound,speed,()=>{
    if(last){setRunning(false);setEnded(true);}
    else setIndex(index+1);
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
    setIndex(i);
    setRunning(false);
    setEnded(false);
  }
  function play(){
    if(ended)seek(0);
    setRunning(!running);
  }

  const muted=!sound||failed;
  const playLabel=running?'Pause':ended?'Replay':index?'Resume':recall?'Play answer':'Play';
  return <section className="film guided-film" ref={region} aria-label="Visual explanation">
    <div className="film-top">
      <span className="part-name">{part.title}</span>
      <span className="flex gap-3 items-center">{index+1} / {frames.length}
        {canExpand&&<button onClick={toggleFull} className="p-1 cursor-pointer" aria-label={full?'Exit full screen':'Full screen'}>
          {full?<Minimize2 size={17}/>:<Maximize2 size={17}/>}
        </button>}
      </span>
    </div>
    <GuidedBoard code={code} track={frames} index={index} scene={scene} pause={()=>setRunning(false)}/>
    {recall && frames.length<=9 ? <div className="film-track">{frames.map((_,i)=>
      <button key={i} aria-current={index===i?'step':undefined} aria-label={'Step '+(i+1)} data-past={index>i} onClick={()=>seek(i)}><span/></button>)}</div> :
    <div className="lesson-seek">
      <input type="range" min={0} max={frames.length-1} value={index} aria-label="Lesson position"
        aria-valuetext={'Step '+(index+1)+' of '+frames.length+' · '+part.title} onChange={e=>seek(e.currentTarget.valueAsNumber)}/>
      {parts.slice(1).map(p=><i key={p.start} style={{left:(p.start/(frames.length-1)*100)+'%'}}/>)}
    </div>}
    <div className="film-controls">
      <button className="toggle-play" data-resume={!running&&index>0&&!ended} onClick={play} aria-label={playLabel}>
        {running?<Pause/>:ended?<RotateCcw/>:<Play/>}<span>{playLabel}</span>
      </button>
      <button className="speed" aria-label={'Playback speed '+speed+'×'} title="Change playback speed" onClick={()=>{
        const rates=[.75,1,1.25,1.5];
        const rate=rates[(rates.indexOf(speed)+1)%rates.length];
        setSpeed(rate);
        try{localStorage.setItem('atlas-speed',String(rate));}catch{/* private mode */}
      }}>{speed}×</button>
      {speechAvailable()&&<button aria-label={muted?'Enable narration':'Mute narration'} onClick={()=>{
        retry();setSound(muted);
        try{localStorage.setItem('atlas-muted',String(!muted));}catch{/* preferences are optional */}
      }}>{muted?<VolumeX/>:<Volume2/>}</button>}
      <button className="step-back" aria-label={index?'Previous step':'Previous lesson'}
        disabled={!index&&!previous} onClick={()=>index?seek(index-1):previous?.()}><ChevronLeft/></button>
      {last&&onNext?<button className="advance" onClick={()=>{
        try{localStorage.setItem(bookmark,'0');}catch{/* private mode */}
        onNext();
      }}>{finish?'Finish':'Next lesson'}<ChevronRight/></button>:
        <button className="advance" disabled={last} aria-label="Next step" onClick={()=>seek(index+1)}>Next<ChevronRight/></button>}
    </div>
    {running&&(!speechAvailable()||failed)&&<div className="film-status">No voice available. Playback uses timed captions.</div>}
  </section>;
}
