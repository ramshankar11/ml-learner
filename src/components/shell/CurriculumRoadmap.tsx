import { useState } from 'react';
import { ACTIVE_LESSONS, PHASES, getLessonsForPhase, ORIGINAL_LESSON_COUNT } from '../../data/curriculum';
import { MathRefreshers } from '../engine/MathRefreshers';

interface Props {
  onOpenLesson: (id: number) => void;
  completedLessons: number[];
}
const milestones = [
  [2,'Model a straight line and explain its two learned knobs.'],
  [29,'Scale an input and explain variance, standard deviation and units.'],
  [42,'Calculate one regression forward pass, loss and weight update.'],
  [54,'Trace backward gradients through a computational graph.'],
  [82,'Calculate attention weights and their value-weighted output.'],
  [93,'Distinguish noise corruption from learned denoising.'],
  [102,'Calculate return, advantage and a policy-learning signal.'],
  [113,'Explain the differences among pretraining, adaptation and inference.'],
  [131,'Reproduce the complete toy next-token weight update.'],
  [132,'Choose a model and honest evaluation plan for a new problem.'],
] as const;

export function CurriculumRoadmap({onOpenLesson,completedLessons}: Props) {
  const [query,setQuery] = useState('');
  const [phase,setPhase] = useState('all');
  const done = ACTIVE_LESSONS.filter(l=>completedLessons.includes(l.id)).length;
  const q = query.trim().toLowerCase();
  const phases = PHASES.filter(p=>phase==='all'||String(p.id)===phase);
  return <section aria-label="Study roadmap" className="space-y-5">
    <div className="rounded-xl bg-[#111724] border border-[#243249] p-4 space-y-3">
      <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">Start here — learn before coding</h2>
      <p className="text-sm text-[#CBD5E1] leading-relaxed">Study in order, or follow prerequisite links whenever a symbol is unfamiliar. Read the complete rule, reproduce the example on paper, predict what the experiment will do, then solve the independent question without looking at the answer.</p>
      <div className="text-sm text-[#94A3B8] flex justify-between"><span>Lessons reviewed or quizzes passed</span><strong className="text-[#6EE7B7]">{done}/{ACTIVE_LESSONS.length}</strong></div>
      <progress value={done} max={ACTIVE_LESSONS.length} aria-label="Lessons reviewed" className="w-full h-2 accent-[#34D399]" />
      <p className="text-xs text-[#94A3B8]">Completion is a study record, not a proof of mastery. The curriculum targets major foundations, not every possible research specialization.</p>
      <button type="button" onClick={()=>onOpenLesson(ACTIVE_LESSONS.find(l=>!completedLessons.includes(l.id))?.id ?? ACTIVE_LESSONS[0].id)}
        className="rounded-lg bg-[#60A5FA] px-4 py-2 text-sm font-semibold text-[#08101C]">Continue next unfinished lesson</button>
    </div>
    <MathRefreshers />
    <details className="rounded-xl bg-[#111724] border border-[#243249] p-4">
      <summary className="cursor-pointer font-semibold text-[#93C5FD]">Mastery checkpoints — can you explain these without notes?</summary>
      <ul className="mt-3 space-y-2 text-sm leading-relaxed">
        {milestones.map(([id,text])=><li key={id} className="flex gap-2 items-start">
          <button type="button" onClick={()=>onOpenLesson(id)} className="text-[#93C5FD] hover:underline shrink-0">L{id}</button><span className="text-[#CBD5E1]">{text}</span>
        </li>)}
      </ul>
    </details>
    <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-3">
      <label className="space-y-1 text-sm text-[#CBD5E1]">Find a concept
        <input value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. gradient, attention, diffusion"
          className="block rounded-lg bg-[#111724] border border-[#26354E] p-2.5 w-full text-[#F1F5F9]" />
      </label>
      <label className="space-y-1 text-sm text-[#CBD5E1]">Filter phase
        <select value={phase} onChange={e=>setPhase(e.target.value)} className="block rounded-lg bg-[#111724] border border-[#26354E] p-2.5 w-full text-[#F1F5F9]">
          <option value="all">All phases</option>
          {PHASES.map(p=><option key={p.id} value={p.id}>{p.id}. {p.shortTitle}</option>)}
        </select>
      </label>
    </div>
    {phases.map(p=>{
      const lessons = getLessonsForPhase(p.id).filter(l=>!q||[l.title,l.shortTitle,l.summary,String(l.id)].some(t=>t.toLowerCase().includes(q)));
      if (!lessons.length) return null;
      const all=getLessonsForPhase(p.id);
      const count=all.filter(l=>completedLessons.includes(l.id)).length;
      return <section key={p.id} className="rounded-xl bg-[#111724] border border-[#243249] p-4 space-y-3">
        <div className="flex justify-between gap-3 items-start"><h3 className="font-display text-lg font-semibold text-[#F1F5F9]">{p.id}. {p.title}</h3><span className="text-xs text-[#6EE7B7] shrink-0">{count}/{all.length}</span></div>
        <p className="text-sm text-[#94A3B8]">{p.subtitle}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {lessons.map(l=><button type="button" onClick={()=>onOpenLesson(l.id)} key={l.id}
            className="text-left rounded-lg bg-[#0D131F] border border-[#26354E] p-3 hover:border-[#60A5FA] min-w-0">
            <p className="text-xs text-[#94A3B8]">L{l.id} · {completedLessons.includes(l.id)?'Reviewed':l.id<=ORIGINAL_LESSON_COUNT?'Interactive lab':'Numerical experiment'}</p>
            <p className="font-medium text-[#E2E8F0]">{l.title}</p>
          </button>)}
        </div>
      </section>;
    })}
    {!phases.some(p=>getLessonsForPhase(p.id).some(l=>!q||[l.title,l.shortTitle,l.summary,String(l.id)].some(t=>t.toLowerCase().includes(q)))) && <p className="text-sm text-[#94A3B8]">No matching lessons. Try another term or select all phases.</p>}
  </section>;
}
