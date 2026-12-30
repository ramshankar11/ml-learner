import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { films } from '../../data/films';
import { Latex } from '../engine/Latex';
import { drawing } from './Motion';

function speechAvailable(){
  return typeof window!=='undefined' && !!window.speechSynthesis && !!window.SpeechSynthesisUtterance;
}
function duration(line:string, speed:number) {
  return (1700+line.split(/\s+/).length*415)/speed;
}

// One utterance per thought. A cancelled or delayed voice cannot advance a newer scene.
function useNarration(line:string, running:boolean, sound:boolean, speed:number, advance:()=>void) {
  const next=useRef(advance);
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
      after(duration(line,speed));
    }
    if(!sound || !voice || failed) after(duration(line,speed));
    else {
      try {
        const phrase=new SpeechSynthesisUtterance(line);
        const voices=voice.getVoices().filter(v=>/^en\b/i.test(v.lang));
        const choice=voices.find(v=>v.default) ?? voices.find(v=>v.localService) ?? voices[0];
        if(choice)phrase.voice=choice;
        phrase.lang=choice?.lang ?? 'en-US';
        phrase.rate=speed;
        phrase.onend=()=>{if(active)after(820/speed);};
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
  },[line,running,sound,speed,failed]);
  return {failed,retry:()=>setFailed(false)};
}

export function FilmPlayer({code,recall=false}:{code:string;recall?:boolean}) {
  const {frames}=films[code];
  const [index,setIndex]=useState(0);
  const [running,setRunning]=useState(false);
  const [ended,setEnded]=useState(false);
  const [speed,setSpeed]=useState(1);
  const [sound,setSound]=useState(()=>{
    try { return speechAvailable() && localStorage.getItem('atlas-muted')!=='true'; }
    catch { return speechAvailable(); }
  });
  const [math,line]=frames[index];
  const last=index===frames.length-1;
  const {failed,retry}=useNarration(line,running,sound,speed,()=>{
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
    setIndex(i);
    setRunning(false);
    setEnded(false);
  }
  function play(){
    if(ended)seek(0);
    setRunning(!running);
  }
  const illustration=drawing(code,index);
  const muted=!sound||failed;
  const playLabel=running?'Pause':ended?'Replay':index?'Play from here':recall?'Play answer':'Play';
  return <section className="film" ref={region} aria-label="Visual explanation">
    <div className="film-top">
      <span>{recall && index===0?'Try from memory':'Visual explanation'}</span>
      <span className="flex gap-3 items-center">{index+1} / {frames.length}
        {canExpand&&<button onClick={toggleFull} className="p-1 cursor-pointer" aria-label={full?'Exit full screen':'Full screen'}>
          {full?<Minimize2 size={17}/>:<Maximize2 size={17}/>}
        </button>}
      </span>
    </div>
    <div className="film-board">
      {illustration}
      <div className="film-expression" key={index}><Latex math={'\\displaystyle '+math}/></div>
    </div>
    <div className="film-caption" aria-live={running?'off':'polite'}>{frames.map(([,caption],i)=>
      <span key={i} aria-hidden={i!==index}>{caption}</span>)}</div>
    <div className="film-track">{frames.map(([,caption],i)=>
      <button key={i} aria-current={index===i?'step':undefined} aria-label={'Step '+(i+1)} data-past={index>i} title={recall?undefined:caption} onClick={()=>seek(i)}><span/></button>)}</div>
    <div className="film-controls">
      <button className="toggle-play" onClick={play} aria-label={playLabel}>{running?<Pause/>:ended?<RotateCcw/>:<Play/>}{running?'Pause':ended?'Replay':'Play'}</button>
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
    {(!speechAvailable()||failed)&&<div className="film-status">No voice available. Playback uses timed captions.</div>}
  </section>;
}
