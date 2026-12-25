import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, List, Search, X } from 'lucide-react';
import { COURSE, COURSE_STORAGE, COURSE_TOTAL, LABELS, PHASE_GROUPS, moveCourse, parseCourse, stepAt, type CourseStep } from '../../data/course';
import { ORIGINAL_LESSON_COUNT } from '../../data/curriculum';
import type { ProgressState } from '../../store/progress';
import { useRatings } from '../engine/DepthGuide';
import { GlossaryDrawer } from '../shell/GlossaryDrawer';
import type { ActiveView } from '../shell/TopBar';
import { CHAPTERS } from '../../data/chapters';
import { CONNECTIONS, HANDOFFS } from '../../data/courseConnections';
import { Activity } from './Activity';

type Open = (id:number)=>void;
interface Props {
  progress: ProgressState;
  lesson: (id:number, open:Open)=>ReactNode;
  browse: (tab: ActiveView)=>void;
  glossary: boolean;
  setGlossary: (open:boolean)=>void;
}
const secondary = 'inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm text-[#c0d2e6] hover:bg-[#1d2e42]';
const primary = 'inline-flex items-center justify-center gap-2 px-5 py-3 font-semibold rounded-xl bg-[#8ddac5] text-[#09251f] hover:bg-[#adeeda]';
const references = [['lesson','Lessons'],['algorithms','Algorithms'],['foundations','Foundations'],['tree','Skill Tree']] as const;

function readingTitle(step: CourseStep) {
  return step.kind === 'lesson' ? CHAPTERS[step.after][0] : step.title;
}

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

export function CourseView({progress,lesson,browse,glossary,setGlossary}: Props) {
  const [course,setCourse] = useState(initialCourse);
  const [saved,setSaved] = useState(true);
  const [outline,setOutline] = useState(false);
  const [filter,setFilter] = useState('');
  const [review,setReview] = useState<CourseStep>();
  const ratings = useRatings();
  const step = stepAt(course.current)!;
  const position = COURSE.indexOf(step);
  const previous = COURSE[position-1];
  const next = COURSE[position+1];
  const phase = PHASE_GROUPS[step.phase];
  const within = phase.steps.indexOf(step);
  const isEnd = step.kind==='finish';
  const isLesson = step.kind==='lesson';
  const firstUnread = COURSE.find(s=>s.kind!=='finish' && !course.studied.includes(s.key));
  const reviewNeeded = (s:CourseStep) => {
    if (s.kind==='lesson') return !progress.completedLessons.includes(s.after) ||
      !progress.passedCalculations.includes(s.after) || ratings[s.after]==='review';
    return s.kind==='trace' && !course.python.includes(s.key);
  };
  const remaining = COURSE.filter(s=>s.kind!=='finish' && (!course.studied.includes(s.key) || reviewNeeded(s)));
  const heading = useRef<HTMLDivElement>(null);
  const legacy = stepAt('lesson-'+progress.activeLessonId);
  const wide = step.kind==='lab' || step.kind==='compare';

  useEffect(()=>{
    try {localStorage.setItem(COURSE_STORAGE,JSON.stringify(course)); setSaved(true);}
    catch {setSaved(false);}
  },[course]);

  useEffect(()=>{
    function restore() {
      const linked = stepAt(new URLSearchParams(location.search).get('step'));
      if (linked) setCourse(c=>moveCourse(c,linked));
      setOutline(false);
      setReview(undefined);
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
    setReview(undefined);
  }

  function openLesson(id:number) {
    setGlossary(false);
    setReview(stepAt('lesson-'+id));
  }
  function openLab(id:string) { setReview(stepAt('lab-'+id)); }
  function content(s:CourseStep) {
    if (s.kind==='lesson') return lesson(s.after,openLesson);
    return <Activity step={s} openLesson={openLesson} openLab={openLab}
      onSolve={()=>setCourse(c=>c.python.includes(s.key)?c:{...c,python:[...c.python,s.key]})}/>;
  }
  function contents() { setFilter(''); setOutline(true); }
  const query = filter.trim().toLowerCase();
  const matches = (s: CourseStep) => !query || (isNaN(Number(query))
    ? [s.title, LABELS[s.kind], s.key, CONNECTIONS[s.key], ...(s.kind==='lesson' ? CHAPTERS[s.after] : [])]
        .join(' ').toLowerCase().includes(query)
    : s.kind==='lesson' && s.after===Number(query));

  return <div className="min-h-[100dvh] flex flex-col">
    <header className="sticky top-0 z-40 bg-[#0a0e16]/95 backdrop-blur border-b border-[#243248]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-2 py-3 px-4 sm:px-7">
        <div className="flex items-center gap-2 font-display font-semibold tracking-tight text-sm min-[370px]:text-base sm:text-lg">
          <BookOpen className="text-[#8ddac5] hidden min-[370px]:block" size={21}/>Intuition Atlas
        </div>
        <div className="flex gap-1">
          <button type="button" onClick={contents} aria-label="Course outline" className={secondary}><List size={17}/> <span><span className="hidden min-[365px]:inline">Course </span>outline</span></button>
          <button type="button" aria-label="Open glossary" className={secondary} onClick={()=>setGlossary(true)}>
            <Search size={17}/><span className="hidden sm:inline">Glossary</span>
          </button>
        </div>
      </div>
    </header>

    <main data-step={step.key} className={'flex-1 mx-auto w-full space-y-5 py-5 sm:py-9 [overflow-wrap:anywhere] '+(wide?'max-w-[1440px] px-3':'max-w-[820px] px-5 sm:px-8')}>
      <div ref={heading} tabIndex={-1} className="outline-none space-y-3">
        {!isEnd && <div className="space-y-2.5">
          <div className="flex justify-between items-center gap-3 text-sm text-[#aebed2]">
            <span>Phase {step.phase} · {phase.title}</span>
            <span className="shrink-0 tabular-nums">{within+1} of {phase.steps.length}</span>
          </div>
          <div className="flex gap-1" aria-hidden="true">
            {phase.steps.map((s,i)=><div key={s.key} className={'h-1.5 rounded-full flex-1 '+(i===within?'bg-[#96c7ff]':course.studied.includes(s.key)?'bg-[#57b59e]':'bg-[#243347]')}/>)}
          </div>
        </div>}
        {!saved && <p className="text-sm text-amber-200">Browser storage is unavailable. Your place is saved only during this visit.</p>}
        <div className="text-[#8ddac5] font-semibold text-xs tracking-widest uppercase pt-2">
          {LABELS[step.kind]}{isLesson?' '+step.after:''}{course.studied.includes(step.key)?' · Revisit':''}
        </div>
        {step.kind!=='lab' && <h1 className="font-display text-3xl sm:text-[40px] font-semibold leading-[1.12] tracking-tight text-white">{readingTitle(step)}</h1>}
        {position===0 && !course.studied.length && legacy && (progress.activeLessonId>1 || progress.completedLessons.length>0) &&
          <button className={secondary+' border border-[#2c4255]'} onClick={()=>go(legacy)}>Already studying? Go to L{legacy.after} · {legacy.title} <ArrowRight size={16}/></button>}
      </div>
      {CONNECTIONS[step.key] && <p className="max-w-[66ch] text-[17px] leading-8 text-[#d2e1f2]">{CONNECTIONS[step.key]}</p>}
      {!isEnd ? <div key={step.key} className="space-y-5">{content(step)}</div> :
        <section className="space-y-5">
          <details className="text-[#cce3f6] space-y-3">
            <summary className="cursor-pointer text-[#96cfff]">Compare your reply with Meera’s</summary>
            <p>“Two for pickup, ₹70 for the same dish. What time will you collect them?” Confirm the current menu and kitchen availability. Drop the address, fee and travel forecast. A pickup time still depends on preparation. If a delivery was already booked, check its status before changing anything.</p>
          </details>
          <p className="text-lg">{remaining.length ? 'Here’s what to revisit before your first implementation.' : 'You’ve worked through the full path. Now try a new example without the walkthrough.'}</p>
          <ul className="space-y-3 p-5 rounded-xl bg-[#101b29] text-[#c5d6e8]">
            <li>Course steps studied · {course.studied.length}/{COURSE_TOTAL}</li>
            <li>Lesson quizzes passed or worksheets reviewed · {progress.completedLessons.length}/132</li>
            <li>Independent calculations passed · {progress.passedCalculations.length}/132</li>
            <li>Python phases solved · {course.python.length}/18</li>
            <li>Explanations marked for review · {Object.values(ratings).filter(r=>r==='review').length}</li>
          </ul>
          {remaining.length>0 && <div className="space-y-4">
            <button className={primary} onClick={()=>go(remaining[0])}>Revisit · {remaining[0].title}<ArrowRight size={18}/></button>
            <details className="space-y-3">
              <summary className="cursor-pointer text-[#9fcfff]">Review list · {remaining.length} steps</summary>
              {remaining.map(s=><button key={s.key} className="block w-full text-left text-sm text-[#c0d9ee] py-2 border-b border-[#243347]" onClick={()=>go(s)}>
                {s.title} · {!course.studied.includes(s.key)?'Unstudied':s.kind==='trace'?'Try a Python prediction':[
                  !progress.completedLessons.includes(s.after) && (s.after<=ORIGINAL_LESSON_COUNT?'Quiz':'Worksheet'),
                  !progress.passedCalculations.includes(s.after) && 'Calculation',
                  ratings[s.after]==='review' && 'Explanation',
                ].filter(Boolean).join(' · ')}
              </button>)}
            </details>
          </div>}

          <button className={secondary} onClick={()=>go(stepAt('training-1')!)}>Revisit the full training loop</button>
        </section>}

      {isLesson && <div className="flex flex-wrap gap-4 text-sm text-[#b9cce2]">
        <span>{step.after<=ORIGINAL_LESSON_COUNT
          ? (progress.completedLessons.includes(step.after)?'✓ Quiz passed':'○ Quiz pending')
          : (progress.completedLessons.includes(step.after)?'✓ Worksheet reviewed':'○ Worksheet pending')}</span>
        <span>{progress.passedCalculations.includes(step.after)?'✓ Calculation passed':'○ Calculation pending'}</span>
        {ratings[step.after]==='review' && <span>Saved for review</span>}
      </div>}
      {step.kind==='trace' && course.python.includes(step.key) && <p className="text-[#8ddac5]">✓ Phase prediction passed</p>}
      {next && reviewNeeded(step) && <p className="text-sm text-[#b3c6db]">You can continue. Unfinished checks will stay on your review list.</p>}
      {next && next.phase!==step.phase && <p className="max-w-[65ch] border-l-2 border-[#8ddac5] pl-4 leading-7 text-[#d5e5f5]">{HANDOFFS[step.phase]}</p>}
      {next && <p className="text-sm text-[#afc1d8]">Up next · {next.phase!==step.phase?'Phase '+next.phase+' · ':''}{LABELS[next.kind]}{next.kind==='lesson'?' '+next.after:''} · {readingTitle(next)}</p>}
    </main>
    <footer className="sticky bottom-0 z-30 border-t border-[#253249] bg-[#0e1520] pb-[env(safe-area-inset-bottom)]">
      <div className="max-w-[820px] mx-auto px-4 sm:px-8 py-2.5 flex gap-2 items-center justify-between">
        {previous?<button className={secondary} onClick={()=>go(previous)}><ArrowLeft size={16}/> Previous</button>:<span className="text-xs text-[#98afc5]">{saved?'Saves in this browser':'This visit only'}</span>}
        {next ? <button className={primary} onClick={()=>go(next,true)}>Continue <ArrowRight size={18}/></button> :
          <button className={primary} onClick={contents}>Course outline</button>}
      </div>
    </footer>
    {outline && <Overlay title="Course outline" close={()=>setOutline(false)}>
      <p className="text-sm text-[#b5c7dd]">{course.studied.length} of {COURSE_TOTAL} steps studied. Continue records a study step. Quiz answers and calculations are checked separately.</p>
      <div className="flex flex-wrap gap-2">
        <button className={secondary} onClick={()=>go(COURSE[0])}>Go to the beginning</button>
        {firstUnread && <button className={secondary} onClick={()=>go(firstUnread)}>First unstudied step</button>}
        <button className={secondary} onClick={()=>go(COURSE[COURSE_TOTAL])}>Course review</button>
      </div>
      <input type="search" aria-label="Find a course step" placeholder="Lesson number, concept or story" value={filter} onChange={e=>setFilter(e.target.value)}
        className="w-full p-3 bg-[#09111d] border border-[#304860] rounded-lg"/>
      {PHASE_GROUPS.map(group=>{
        const steps = group.steps.filter(matches);
        if (!steps.length) return null;
        return <details className="border-b border-[#233649] pb-3" key={group.id} open={!!query || group.id===step.phase}>
          <summary className="cursor-pointer text-[#b7d9ff] font-medium">Phase {group.id} · {group.title}</summary>
          {steps.map(s=><button key={s.key} aria-current={s===step?'step':undefined} onClick={()=>go(s)}
            className={'w-full p-3 rounded-lg text-left flex gap-3 items-center text-sm hover:bg-[#17273b] '+(s===step?'bg-[#192e44]':'')}>
            {course.studied.includes(s.key)?<Check size={16} className="shrink-0 text-[#8ddac5]"/>:<ChevronRight size={16} className="shrink-0"/>}
            <span>{LABELS[s.kind]}{s.kind==='lesson'?' '+s.after:''} · {s.title}{s.kind==='lesson' && <span className="block text-[#afc6d9]">{readingTitle(s)}</span>}{course.studied.includes(s.key)&&reviewNeeded(s)?' · Review':''}</span>
          </button>)}
        </details>;
      })}
      {!COURSE.slice(0,-1).some(matches) && <p>No matching course steps.</p>}
      <details><summary className="cursor-pointer text-[#94acc6]">Browse the original reference views</summary>
        {references.map(([tab,label])=><button key={tab} className={secondary} onClick={()=>browse(tab)}>{label}</button>)}
      </details>
    </Overlay>}
    {review && <Overlay key={review.key} title={review.kind==='lesson'?'Lesson '+review.after:'Review'} close={()=>setReview(undefined)}>
      {review.kind==='lesson' && <h2 className="font-display text-xl">{readingTitle(review)}</h2>}
      {content(review)}
    </Overlay>}
    <GlossaryDrawer guided open={glossary} onClose={()=>setGlossary(false)} onOpenLesson={openLesson} onOpenFoundations={()=>{setGlossary(false); contents();}}/>
  </div>;
}
