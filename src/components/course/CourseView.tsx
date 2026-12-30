import { Recap } from './Recap';
import { RECAP_STORAGE, dueReadings, parseSchedule, rate } from '../../data/recap';
import { FilmPlayer } from './Film';
import { films } from '../../data/films';
import { IndependentCheck } from '../engine/IndependentCheck';
import { FinalReview } from './FinalReview';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, List, Search, X } from 'lucide-react';
import { COURSE, COURSE_STORAGE, LABELS, PHASE_GROUPS, moveCourse, parseCourse, stepAt, type CourseStep } from '../../data/course';
import type { ProgressState } from '../../store/progress';
import { useRatings } from '../engine/DepthGuide';
import { GlossaryDrawer } from '../shell/GlossaryDrawer';
import type { ActiveView } from '../shell/TopBar';
import { headingFor, adjacentReadings, isReading, matchesReading, READINGS } from '../../data/courseConnections';
import { Reading } from './Reading';
import { Activity } from './Activity';

type Open = (id:number)=>void;
interface Props {
  progress: ProgressState;
  onCalculation: (id:number)=>void;
  lesson: (id:number, open:Open)=>ReactNode;
  browse: (tab: ActiveView)=>void;
  glossary: boolean;
  setGlossary: (open:boolean)=>void;
}
const secondary = 'inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-[#c0d2e6] hover:bg-[#1d2e42]';
const primary = 'inline-flex items-center justify-center gap-2 px-5 py-3 font-semibold rounded-xl bg-[#8ddac5] text-[#09251f] hover:bg-[#adeeda]';
const references = [['lesson','Lessons'],['algorithms','Algorithms'],['foundations','Foundations'],['tree','Skill Tree']] as const;

function initialCourse() {
  let saved: string | null = null;
  try { saved = localStorage.getItem(COURSE_STORAGE); } catch { /* private browsing */ }
  const course = parseCourse(saved);
  const linked = typeof window !== 'undefined' && stepAt(new URLSearchParams(location.search).get('step'));
  return linked ? {...course,current:linked.key} : course;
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

export function CourseView({progress,onCalculation,lesson,browse,glossary,setGlossary}: Props) {
  const [course,setCourse] = useState(initialCourse);
  const [saved,setSaved] = useState(true);
  const [practice,setPractice] = useState(false);
  const [outline,setOutline] = useState(false);
  const [filter,setFilter] = useState('');
  const [review,setReview] = useState<CourseStep>();
  const [recap,setRecap]=useState<CourseStep[]>();
  const [schedule,setSchedule]=useState(()=>{
    try{return parseSchedule(localStorage.getItem(RECAP_STORAGE));}
    catch{return parseSchedule(null);}
  });
  const [recapSaved,setRecapSaved]=useState(true);
  const due=dueReadings(course.studied,schedule);
  const ratings = useRatings();
  const step = stepAt(course.current)!;
  const {previous, next} = adjacentReadings(step);
  const earlier=stepAt(films[step.key]?.earlier);
  const available=READINGS.filter(s=>s===step || course.studied.includes(s.key) || schedule[s.key]);
  const phase = PHASE_GROUPS[step.phase];
  const phaseReadings = phase.steps.filter(isReading);
  const within = phaseReadings.indexOf(step);
  const isEnd = step.kind==='finish';
  const isLesson = step.kind==='lesson';
  const unread = READINGS.filter(s=>!course.studied.includes(s.key));
  const firstUnread = unread[0];
  const unchecked = READINGS.filter(s=>s.kind==="lesson" && !progress.passedCalculations.includes(s.after));
  const flagged = READINGS.filter(s=>s.kind==='lesson' && ratings[s.after]==='review');
  const remaining = READINGS.filter(s=>unread.includes(s) || flagged.includes(s));
  const heading = useRef<HTMLDivElement>(null);
  const legacy = stepAt('lesson-'+progress.activeLessonId);
  const wide = step.kind==='lab' || step.kind==='compare';

  useEffect(()=>{
    try {localStorage.setItem(COURSE_STORAGE,JSON.stringify(course)); setSaved(true);}
    catch {setSaved(false);}
  },[course]);

  useEffect(()=>{
    try {localStorage.setItem(RECAP_STORAGE,JSON.stringify(schedule));}
    catch {setRecapSaved(false);}
  },[schedule]);
  useEffect(()=>{
    if(glossary)window.dispatchEvent(new Event('atlas-pause'));
  },[glossary]);
  useEffect(()=>{
    function restore() {
      const linked = stepAt(new URLSearchParams(location.search).get('step'));
      if (linked) setCourse(c=>moveCourse(c,linked));
      setOutline(false);
      setPractice(false);
      setReview(undefined);
      setRecap(undefined);
    }
    window.addEventListener('popstate',restore);
    return ()=>window.removeEventListener('popstate',restore);
  },[]);

  useEffect(()=>{
    window.scrollTo({top:0,behavior:'instant'});
    heading.current?.focus({preventScroll:true});
  },[step.key]);

  function go(to:CourseStep,record=false) {
    const url = new URL(location.href);
    if (!url.searchParams.has('step')) {
      url.searchParams.set('step',step.key);
      history.replaceState(null,'',url);
    }
    url.searchParams.set('step',to.key);
    if (url.href!==location.href) history.pushState(null,'',url);
    setCourse(c=>moveCourse(c,to,record?step:undefined));
    setOutline(false);
    setPractice(false);
    setReview(undefined);
    setRecap(undefined);
  }

  function openLesson(id:number) {
    setGlossary(false);
    setReview(stepAt('lesson-'+id));
  }
  function openLab(id:string) { setReview(stepAt('lab-'+id)); }
  function content(s:CourseStep) {
    if (isReading(s)) return <Reading step={s}/>;
    return <Activity step={s} openLesson={openLesson} openLab={openLab}
      onSolve={()=>setCourse(c=>c.python.includes(s.key)?c:{...c,python:[...c.python,s.key]})}/>;
  }
  function contents() { setFilter(''); setOutline(true); }
  const query = filter.trim().toLowerCase();
  const matches = (s: CourseStep) => matchesReading(s, query) || LABELS[s.kind].toLowerCase().includes(query);
  const renderEntry = (s: CourseStep) => <button key={s.key} aria-current={s===step?'step':undefined} onClick={()=>go(s)}
    className={'w-full p-3 rounded-lg text-left flex gap-3 items-center text-sm hover:bg-[#17273b] '+(s===step?'bg-[#192e44]':'')}>
    {course.studied.includes(s.key)?<Check size={16} className="shrink-0 text-[#8ddac5]"/>:<ChevronRight size={16} className="shrink-0"/>}
    <span>{LABELS[s.kind]}{s.kind==='lesson'?' '+s.after:''} · {headingFor(s)}{flagged.includes(s)?' · Review':''}</span>
  </button>;

  return <div className="min-h-[100dvh] flex flex-col">
    <header className="sticky top-0 z-40 bg-[#0a0e16]/95 backdrop-blur border-b border-[#243248]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 py-3 px-4 sm:px-7">
        <div className="flex items-center gap-2 font-display font-semibold tracking-tight text-sm min-[370px]:text-base sm:text-lg">
          <BookOpen className="text-[#8ddac5] hidden min-[370px]:block" size={21}/>Intuition Atlas
        </div>
        <div className="flex gap-1">
          {available.length>0 && <button className={secondary} aria-label="Recap" onClick={()=>
            setRecap(due.length?due.slice(0,5):available.slice(-5).reverse())}>
            <span className="text-[#8ddac5]">Recap{due.length?' · '+due.length:''}</span>
          </button>}
          <button type="button" onClick={contents} aria-label="Course outline" className={secondary}><List size={17}/> <span className="hidden sm:inline">Course outline</span></button>
          <button type="button" aria-label="Open glossary" className={secondary} onClick={()=>setGlossary(true)}>
            <Search size={17}/><span className="hidden sm:inline">Glossary</span>
          </button>
        </div>
      </div>
    </header>

    <main data-step={step.key} className={'flex-1 mx-auto w-full space-y-5 py-5 sm:py-9 [overflow-wrap:anywhere] '+(wide?'max-w-[1440px] px-3':'max-w-[760px] px-5 sm:px-8')}>
      <div ref={heading} tabIndex={-1} className="outline-none space-y-3">
        {!isEnd && <div className="flex justify-between items-center gap-3 text-sm text-[#aebed2]">
          <span>{phase.title === headingFor(step) ? 'Phase '+phase.id : phase.title}</span>
          <span className="shrink-0 tabular-nums">{within>=0 ? (within+1)+' of '+phaseReadings.length : 'Optional'}</span>
        </div>}
        {!saved && <p className="text-sm text-amber-200">Browser storage is unavailable. Your place is saved only during this visit.</p>}
        {isLesson && <p className="text-sm font-medium text-[#8ddac5]">Lesson {step.after}</p>}
        {step.kind!=='lab' && <h1 className="font-display text-3xl sm:text-[36px] font-semibold leading-[1.12] tracking-tight text-white">{headingFor(step)}</h1>}
        {step===COURSE[0] && !course.studied.length && legacy && (progress.activeLessonId>1 || progress.completedLessons.length>0) &&
          <button className={secondary+' border border-[#2c4255]'} onClick={()=>go(legacy)}>Already studying? Go to L{legacy.after} · {headingFor(legacy)} <ArrowRight size={16}/></button>}
      </div>
      {!isEnd ? <div key={step.key} className="space-y-6">
        {films[step.key] && <FilmPlayer code={step.key}/>}
        {earlier && <button className="text-left text-sm text-[#9fcfff] underline-offset-4 hover:underline"
          onClick={()=>setRecap([earlier])}>Builds on · {headingFor(earlier)}</button>}
        {content(step)}
        {isLesson && COURSE.filter(s=>s.kind==='lab' && s.after===step.after).map(lab=>
          <button key={lab.key} className={secondary+' border border-[#304860] mr-2'} onClick={()=>setReview(lab)}>
            Try {headingFor(lab)} <ChevronRight size={15}/>
          </button>)}
        {isLesson && <IndependentCheck lessonId={step.after}
          solved={progress.passedCalculations.includes(step.after)} onSolve={()=>onCalculation(step.after)}/>}
      </div> :
        <section className="space-y-5 leading-7 text-[#dbe6f2]">
          <p>You’ve read {READINGS.length-unread.length} of {READINGS.length} pages.
            {unread.length ? ' You can return to the readings you skipped.' : ' Try applying the ideas to a fresh set of numbers.'}</p>
          <FinalReview openLesson={openLesson}/>
          <p className="text-[#b9d4ed]">Independent calculations passed · {progress.passedCalculations.length}/132</p>
          {unchecked.length>0 && <details>
            <summary className="cursor-pointer text-[#9fcfff]">Calculations to revisit ({unchecked.length})</summary>
            {unchecked.map(renderEntry)}
          </details>}
          {remaining.length>0 && <details>
            <summary className="cursor-pointer text-[#9fcfff]">Unread or marked for review ({remaining.length})</summary>
            {remaining.map(renderEntry)}
          </details>}
          <details className="text-sm text-[#b9cce2] space-y-2">
            <summary className="cursor-pointer">Optional practice record</summary>
            <p>Lesson quizzes passed or worksheets reviewed · {progress.completedLessons.length}/132</p>

            <p>Python predictions passed · {course.python.length}/18</p>
            <button className={secondary} onClick={()=>go(stepAt('training-1')!)}>Revisit the training loop</button>
          </details>
        </section>}
      {isReading(step)&&<div className="flex flex-wrap items-center gap-2">
        <button className={secondary+' border border-[#304860]'} onClick={()=>setRecap([step])}>Recall this idea</button>
        {within===phaseReadings.length-1 && <button className={secondary} onClick={()=>setRecap(phaseReadings.filter(s=>available.includes(s)))}>Recap this section</button>}
      </div>}
      {next && <div className="flex flex-wrap items-center gap-3 justify-between pt-3 border-t border-[#243248]">
        <p className="text-sm text-[#afc1d8]">Next · {headingFor(next)}</p>
        {isLesson && <button className={secondary} onClick={()=>setPractice(true)}>More practice</button>}
      </div>}
    </main>
    <footer className="border-t border-[#253249] bg-[#0e1520] pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[760px] mx-auto px-4 sm:px-8 py-2.5 flex gap-2 items-center justify-between">
        {previous?<button className={secondary} onClick={()=>go(previous)}><ArrowLeft size={16}/> Previous</button>:<span className="text-xs text-[#98afc5]">{saved?'Saves in this browser':'This visit only'}</span>}
        {next ? <button className={primary} onClick={()=>go(next,true)}>Continue <ArrowRight size={18}/></button> :
          <button className={primary} onClick={contents}>Course outline</button>}
      </div>
    </footer>
    {recap && <Overlay title="Recap" close={()=>setRecap(undefined)}>
      {!recapSaved && <p>Recap progress lasts for this visit only.</p>}
      <Recap steps={recap} rate={(key,ok)=>setSchedule(s=>rate(s,key,ok))} close={()=>setRecap(undefined)}/>
    </Overlay>}
    {practice && isLesson && <Overlay title={'Practice · Lesson '+step.after} close={()=>setPractice(false)}>
      {lesson(step.after,openLesson)}
    </Overlay>}
    {outline && <Overlay title="Course outline" close={()=>setOutline(false)}>
      <p className="text-sm text-[#b5c7dd]">{READINGS.length-unread.length} of {READINGS.length} readings completed. {progress.passedCalculations.length} of 132 independent calculations passed.
        Continue follows the readings in order. Find related exercises and reference material below each group.</p>
      <div className="flex flex-wrap gap-2">
        <button className={secondary} onClick={()=>go(COURSE[0])}>Go to the beginning</button>
        {firstUnread && <button className={secondary} onClick={()=>go(firstUnread)}>First unstudied step</button>}
        <button className={secondary} onClick={()=>go(stepAt('finish-1')!)}>Course review</button>
      </div>
      <input type="search" aria-label="Find a course step" placeholder="Lesson number, concept or exercise" value={filter} onChange={e=>setFilter(e.target.value)}
        className="w-full p-3 bg-[#09111d] border border-[#304860] rounded-lg"/>
      {PHASE_GROUPS.map(group=>{
        const steps = group.steps.filter(isReading).filter(matches);
        const extra = group.steps.filter(s=>!isReading(s)).filter(matches);
        if (!steps.length && !extra.length) return null;
        return <details className="border-b border-[#233649] pb-3" key={group.id} open={!!query || group.id===step.phase}>
          <summary className="cursor-pointer text-[#b7d9ff] font-medium">{group.title}</summary>
          {steps.map(renderEntry)}
          {!!extra.length && <details open={!!query} className="pt-2 pl-4">
            <summary className="cursor-pointer text-sm text-[#afc6d9]">Optional material ({extra.length})</summary>
            {extra.map(renderEntry)}
          </details>}
        </details>;
      })}
      {!COURSE.slice(0,-1).some(matches) && <p>No matching course steps.</p>}
      <details><summary className="cursor-pointer text-[#94acc6]">Browse the original reference views</summary>
        {references.map(([tab,label])=><button key={tab} className={secondary} onClick={()=>browse(tab)}>{label}</button>)}
      </details>
    </Overlay>}
    {review && <Overlay key={review.key} title={review.kind==='lesson'?'Lesson '+review.after:'Review'} close={()=>setReview(undefined)}>
      {review.kind==='lesson' && <h2 className="font-display text-xl">{headingFor(review)}</h2>}
      {isReading(review) && <FilmPlayer code={review.key}/>}
      {content(review)}
    </Overlay>}
    <GlossaryDrawer guided open={glossary} onClose={()=>setGlossary(false)} onOpenLesson={openLesson} onOpenFoundations={()=>{setGlossary(false); contents();}}/>
  </div>;
}
