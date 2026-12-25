import { useState, useSyncExternalStore } from 'react';
import { ACTIVE_LESSONS, getLessonById } from '../../data/curriculum';
import { ARGUMENTS } from '../../data/depth/proofs';
import { WALKTHROUGHS } from '../../data/depth/walkthroughs';
import { WORKSHOPS, type MathWorkshop } from '../../data/depth/workshops';
import { ReviewLinks } from './ReviewLinks';

const key = 'intuition_atlas_explanations_v1';
const changed = 'atlas-explanations-changed';
export type Rating = 'review' | 'explained';
type Ratings = Record<number, Rating>;
let sessionFallback: string | undefined;

function snapshot() {
  if (sessionFallback !== undefined) return sessionFallback;
  try { return localStorage.getItem(key) ?? '{}'; }
  catch { return '{}'; }
}

export function parseRatings(raw: string): Ratings {
  try {
    const saved = JSON.parse(raw);
    const result: Ratings = {};
    for (const {id} of ACTIVE_LESSONS) {
      if (saved?.[id] === 'review' || saved?.[id] === 'explained') result[id] = saved[id];
    }
    return result;
  } catch { return {}; }
}

function rate(id: number, rating: Rating) {
  const next = JSON.stringify({...parseRatings(snapshot()), [id]:rating});
  try { localStorage.setItem(key, next); sessionFallback = undefined; }
  catch { sessionFallback = next; }
  window.dispatchEvent(new Event(changed));
}

function subscribe(listener: () => void) {
  window.addEventListener('storage', listener);
  window.addEventListener(changed, listener);
  return () => {
    window.removeEventListener('storage', listener);
    window.removeEventListener(changed, listener);
  };
}

export function useRatings() {
  return parseRatings(useSyncExternalStore(subscribe, snapshot, () => '{}'));
}

const panel = 'min-w-0 rounded-xl border border-[#30425b] bg-[#101a29] p-4 space-y-3 [overflow-wrap:anywhere]';
const summary = 'cursor-pointer font-semibold text-[#a9d5ff]';
const action = 'rounded-lg border border-[#42647c] text-sm px-3 py-2 text-[#bce3ff] hover:bg-[#22384c]';

function Steps({items}: {items: string[]}) {
  return <ol className="space-y-3">
    {items.map((item,i) => <li key={i} className="flex gap-2">
      <span className="font-mono text-[#82d9c0] shrink-0">{i+1}.</span>
      <p className="min-w-0">{item}</p>
    </li>)}
  </ol>;
}

type OpenLesson = (id: number) => void;

function Workshop({topic, onOpen}: {topic: MathWorkshop; onOpen?: OpenLesson}) {
  return <details className="border-t border-[#293e54] pt-3 space-y-3 text-sm leading-relaxed">
    <summary className={summary}>{topic.title}</summary>
    <p>{topic.idea}</p>
    <p className="border-l-2 border-[#70c2af] pl-3">{topic.example}</p>
    <p className="text-[#ffe0aa]">{topic.question}</p>
    <details><summary className={summary}>Check your answer</summary>
      <p className="mt-2">{topic.solution}</p>
    </details>
    {onOpen && <ReviewLinks ids={topic.lessons} onOpenLesson={onOpen}/>}
  </details>;
}

export function Derivation({id, onOpen, guided}: {id: number; onOpen: OpenLesson; guided?: boolean}) {
  const guide = WALKTHROUGHS[id];
  const extra = ARGUMENTS[id];
  const topics = WORKSHOPS.filter(w => w.lessons.includes(id));
  const later = extra?.revisit;
  return <div className="space-y-2" aria-label="Reasoning path">
    <details open={guided} className={panel}>
      <summary className={summary}>Where does this rule come from?</summary>
      <p className="text-sm text-[#a8bbcf]">Cover the next step and predict it. Say which quantity changes and which stays fixed.</p>
      <Steps items={guide.steps}/>
      {extra && !(guided && later) && <details className="border-t border-[#30425b] pt-3 space-y-3">
        <summary className={summary}>Go further · {extra.title}</summary>
        {later && <p className="text-sm">This argument uses later tools. Return after <button className="text-[#a9d5ff] underline" onClick={()=>onOpen(later)}>L{later} · {getLessonById(later)?.shortTitle}</button>.</p>}
        <Steps items={extra.steps}/>
      </details>}
    </details>
    {topics.length > 0 && <details className={panel}>
      <summary className={summary}>Math behind this lesson · {topics.length}</summary>
      {topics.map(topic => <Workshop key={topic.title} topic={topic}/>)}
    </details>}
  </div>;
}

export function CodeTrace({id}: {id: number}) {
  const item = WALKTHROUGHS[id];
  const ratings = useRatings();
  const [revealed, setRevealed] = useState(false);
  const [draft, setDraft] = useState('');
  return <section className={panel} aria-label="Before coding">
    <h3 className="font-display text-xl font-semibold text-[#bcf5df]">Before coding</h3>
    <p className="text-sm">Read this as instructions on paper. Trace the values from the worked example.</p>
    <div className="bg-[#09121c] rounded-lg px-3 py-2 font-mono text-sm text-[#b0ead9]">
      {item.trace.split(' → ').map((line,i)=><p key={i} className="py-1">{i>0 && '→ '}{line}</p>)}
    </div>
    <details className="text-sm">
      <summary className={summary}>How to read these instructions</summary>
      <p className="mt-2">Read the right of ← first, then store its result under the name on the left. → means continue. Parentheses supply inputs to an operation. Brackets select entries. × multiplies numbers or matching entries. @ multiplies matrices. A superscript T flips rows and columns. The notation is shorthand, so no programming language is required.</p>
    </details>
    <p className="font-medium text-[#ffdda5]">{item.question}</p>
    {!revealed && <label className="block text-sm text-[#b4c6da]">Explain aloud or jot down your prediction. Notes clear when you leave.
      <textarea rows={2} value={draft} onChange={e=>setDraft(e.target.value)}
        className="block w-full rounded-lg bg-[#09121c] border border-[#34465c] p-2 mt-2 text-[#e0ebf8]" />
    </label>}
    {revealed && draft && <p className="whitespace-pre-wrap border-l-2 border-[#cca875] pl-3">{draft}</p>}
    {revealed ? <>
      <p className="border-l-2 border-[#70c2af] pl-3">{item.explanation}</p>
      <p className="text-sm text-[#b4c6da]">Self-check only. Could you explain the cause and how to test it before revealing this?</p>
      <div className="flex flex-wrap gap-2">
        <button className={action} aria-pressed={ratings[id]==='review'} onClick={()=>rate(id,'review')}>Review again</button>
        <button className={action} aria-pressed={ratings[id]==='explained'} onClick={()=>rate(id,'explained')}>I explained it</button>
        <button className={action} onClick={()=>{setDraft(''); setRevealed(false);}}>Try again</button>
      </div>
    </> : <button className={action} onClick={()=>setRevealed(true)}>Compare my reasoning</button>}
    <div aria-live="polite" className="text-sm text-[#96d9cd]">
      {ratings[id] && (ratings[id]==='review' ? 'Saved for review' : 'Self-rated · explained')}
      {ratings[id] && sessionFallback && ' · This session only'}
    </div>
  </section>;
}

export function DepthRoadmap({onOpen}: {onOpen: OpenLesson}) {
  const ratings = useRatings();
  const flagged = ACTIVE_LESSONS.filter(l=>ratings[l.id]==='review').map(l=>l.id);
  const next = ACTIVE_LESSONS.find(l=>!ratings[l.id]);
  const done = ACTIVE_LESSONS.filter(l=>ratings[l.id]==='explained').length;
  return <div className="space-y-3 text-sm leading-relaxed text-[#d1dfed]">
    <section className={panel} aria-label="Explanation review">
      <h3 className="font-display font-semibold text-lg text-[#b6eddc]">Can you explain it without notes?</h3>
      <p>In each lesson, open “Where does this rule come from?” and work through “Before coding”. Save any question you want to revisit. These ratings are separate from checked calculations.</p>
      <p>Self-rated explanations · {done}/{ACTIVE_LESSONS.length}　 Review again · {flagged.length}</p>
      {flagged.length>0 && <ReviewLinks ids={flagged} onOpenLesson={onOpen}/>}
      {next && <button className={action} onClick={()=>onOpen(next.id)}>Next unrated explanation · L{next.id}</button>}
      {done===ACTIVE_LESSONS.length && <p>Now repeat a paper project with a changed input. Explain the effect before calculating it.</p>}
    </section>
    <details className={panel}>
      <summary className={summary}>Math workshops · {WORKSHOPS.length} topics</summary>
      <p>Use these alongside the linked lessons. Each workshop includes a worked example and a question. The last topics introduce more advanced mathematical tools.</p>
      {WORKSHOPS.map(w=><Workshop key={w.title} topic={w} onOpen={onOpen}/>)}
    </details>
  </div>;
}
