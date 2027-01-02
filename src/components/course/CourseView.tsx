import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight, Check, List, X } from 'lucide-react';
import { COURSE_STORAGE, PHASE_GROUPS, moveCourse, parseCourse, stepAt, type CourseStep } from '../../data/course';
import { headingFor, adjacentReadings, isReading, linkedLesson, playerDestination, READINGS } from '../../data/courseConnections';
import { searchLessons } from '../../data/lessonSearch';
import { FilmPlayer } from './Film';

const secondary = 'inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-[#c0d2e6] hover:bg-[#1d2e42]';
const primary = 'inline-flex items-center gap-2 px-4 py-3 font-semibold rounded-xl bg-[#8ddac5] text-[#09251f]';

const intros=READINGS.filter(s=>s.kind==='intro').length;

function initialCourse() {
  let saved: string | null = null;
  try { saved = localStorage.getItem(COURSE_STORAGE); } catch { /* private browsing */ }
  const course = parseCourse(saved);
  const linked = typeof window === 'undefined' ? undefined : linkedLesson(new URLSearchParams(location.search));
  return moveCourse(course,linked ?? playerDestination(course.current) ?? READINGS[0]);
}
function Overlay({title, close, children}: {title:string;close:()=>void;children:ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const el = ref.current!;
    window.dispatchEvent(new Event('atlas-pause'));
    el.showModal();
    const old = document.body.style.overflow;
    document.body.style.overflow='hidden';
    return ()=>{el.close(); document.body.style.overflow=old;};
  },[]);
  return <dialog ref={ref} aria-label={title} onCancel={close}
    className="m-auto max-h-[90dvh] w-[min(96vw,840px)] rounded-2xl bg-[#0d1521] text-[#e6ebf5] border border-[#334861] backdrop:bg-black/75 overscroll-contain">
    <div className="sticky top-0 z-30 bg-[#101b2a] border-b border-[#26384d] px-4 py-2 flex items-center justify-between gap-3">
      <h2 className="font-display font-semibold">{title}</h2>
      <button onClick={close} className={secondary}><X size={17}/> Back to course</button>
    </div>
    <div className="p-4 sm:p-6 space-y-5 [overflow-wrap:anywhere]">{children}</div>
  </dialog>;
}

export function CourseView() {
  const [course,setCourse] = useState(initialCourse);
  const [saved,setSaved] = useState(true);
  const [outline,setOutline] = useState(false);
  const [filter,setFilter] = useState('');
  const position = useRef(0);
  const [jump,setJump] = useState<{at:number;id:number}>();
  const heading = useRef<HTMLHeadingElement>(null);
  const step = stepAt(course.current)!;
  const {previous,next} = adjacentReadings(step);
  const phase = PHASE_GROUPS[step.phase];
  const unread = READINGS.filter(s=>!course.studied.includes(s.key));
  const count = READINGS.length-unread.length;

  useEffect(()=>{
    try {localStorage.setItem(COURSE_STORAGE,JSON.stringify(course)); setSaved(true);}
    catch {setSaved(false);}
  },[course]);

  useEffect(()=>{
    function restore(event:PopStateEvent) {
      const at=event.state?.slide;
      setJump(prior=>Number.isInteger(at)?{at,id:(prior?.id??0)+1}:undefined);
      const linked=linkedLesson(new URLSearchParams(location.search));
      if(linked)setCourse(c=>moveCourse(c,linked));
      setOutline(false);
    }
    window.addEventListener('popstate',restore);
    return ()=>window.removeEventListener('popstate',restore);
  },[]);

  useEffect(()=>{
    window.scrollTo({top:0,behavior:'instant'});
    heading.current?.focus({preventScroll:true});
  },[step.key,jump]);

  function go(to:CourseStep,record=false,at?:number) {
    const url = new URL(location.href);
    for(const key of ['lesson','view','algo'])url.searchParams.delete(key);
    url.searchParams.set('step',step.key);
    // Back from a specific calculation returns to the exact slide we left,
    // including when both sections belong to the same lesson.
    history.replaceState(at===undefined?null:{slide:position.current},'',url);
    url.searchParams.set('step',to.key);
    if (url.href!==location.href || at!==undefined)
      history.pushState(at===undefined?null:{slide:at},'',url);
    setJump(prior=>at===undefined?undefined:{at,id:(prior?.id??0)+1});
    setCourse(c=>moveCourse(c,to,record?step:undefined));
    setOutline(false);
  }

  const query=filter.trim();
  const results=outline&&query?searchLessons(query):[];
  function lessonLink(s:CourseStep, section?:{start:number;title:string}) {
    return <button key={s.key} aria-current={s===step?'step':undefined} onClick={()=>go(s,false,section?.start)}
      className="w-full p-3 rounded-lg text-left flex gap-3 items-center text-sm hover:bg-[#17273b] aria-current:bg-[#192e44]">
      <span className="text-[#97b3cc] tabular-nums shrink-0">{s.kind==='intro'?'Intro '+(s.index+1):s.after}</span>
      <span>{headingFor(s)}
        {section&&<span className="block text-[#8ddac5] mt-1">Step {section.start+1} · {section.title}</span>}
      </span>
      {course.studied.includes(s.key)&&<Check aria-label="Completed" size={16} className="shrink-0 ml-auto text-[#8ddac5]"/>}
    </button>;
  }
  return <div className="player-page">
    <header className="flex items-center justify-between gap-2 border-b border-[#233549] py-2">
      <span className="font-display text-lg font-semibold tracking-tight">Intuition Atlas</span>
      <button className={secondary} aria-label="Course outline" onClick={()=>{setFilter('');setOutline(true);}}>
        <List size={18}/> <span className="hidden sm:inline">Course outline</span><span className="sm:hidden">Outline</span>
      </button>
    </header>
    <main data-step={step.key}>
      <div className="flex justify-between items-center gap-3 text-sm text-[#adbed3] mt-4 mb-1">
        <span>{next?phase.title:'Course progress'}</span>
        <span className="text-[#90e0ca] tabular-nums shrink-0">{!next?count+' / '+READINGS.length:step.kind==='intro'?'Intro '+(step.index+1)+' / '+intros:'Lesson '+step.after+' / '+(READINGS.length-intros)}</span>
      </div>
      <h1 ref={heading} tabIndex={-1} className="outline-none font-display text-[clamp(1.45rem,4vw,2rem)] font-semibold leading-[1.16] tracking-tight text-white mb-4">
        {next?headingFor(step):unread.length?'You’ve reached the last lesson':'You’ve finished the course'}
      </h1>
      {!saved&&<p role="status" className="mb-2 text-sm text-amber-200">Browser storage is unavailable. Your place is saved only during this visit.</p>}
      {next?<FilmPlayer key={step.key+'-'+(jump?.id??0)} code={step.key}
        startAt={jump?.at} positionRef={position} previous={previous?()=>go(previous):undefined}
        finish={next.kind==='finish'} onNext={()=>go(next,true)}/>:
        <div className="space-y-5">
          <p>{unread.length?'You have '+unread.length+' unfinished '+(unread.length===1?'lesson.':'lessons.'):'You’ve completed all '+count+' visual lessons.'}</p>
          <button className={primary} onClick={()=>go(unread[0]??READINGS[0])}>
            {unread.length?'Continue with '+headingFor(unread[0]):'Return to the beginning'} <ArrowRight size={17}/>
          </button>
        </div>}
    </main>
    {outline&&<Overlay title="Course outline" close={()=>setOutline(false)}>
      <div className="flex gap-2 justify-between items-center text-sm text-[#b5c7dd]">
        {count} of {READINGS.length} complete
        {unread.length>0&&<button className={secondary} onClick={()=>go(unread[0])}>First unfinished <ArrowRight size={15}/></button>}
      </div>
      <input type="search" aria-label="Find a lesson" placeholder="Topic, formula or lesson number" value={filter} onChange={e=>setFilter(e.target.value)}
        className="w-full p-3 bg-[#09111d] border border-[#304860] rounded-lg"/>
      {query?<section aria-label="Search results">
        {results.length?results.map(({step,section})=>lessonLink(step,section)):<p>No matching lessons.</p>}
      </section>:PHASE_GROUPS.map(group=>{
        const steps=group.steps.filter(isReading);
        if(!steps.length)return null;
        return <section key={group.id} className="border-b border-[#233649] pb-3">
          <h3 className="text-[#b7d9ff] font-medium">{group.title}</h3>
          {steps.map(s=>lessonLink(s))}
        </section>;
      })}
    </Overlay>}
  </div>;
}
