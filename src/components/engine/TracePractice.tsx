import { useState } from 'react';
import { PHASES } from '../../data/curriculum';
import { phaseTrace, TRACE_VARIANTS } from '../../data/depth/traces';
import { answerMatches, readNumber } from './IndependentCheck';
import { ReviewLinks } from './ReviewLinks';

const button = 'rounded-lg border border-[#3a5870] px-3 py-2 text-sm text-[#b6dfff] hover:bg-[#243654]';

export function TracePractice({onOpen, guidedPhase, onSolve}: {
  onOpen: (id:number)=>void;
  guidedPhase?: number;
  onSolve?: () => void;
}) {
  const [phase, setPhase] = useState(guidedPhase ?? 1);
  const [variant, setVariant] = useState(0);
  const [raw, setRaw] = useState('');
  const [result, setResult] = useState<'waiting'|'invalid'|'wrong'|'shown'|'correct'>('waiting');
  const [solved, setSolved] = useState<number[]>([]);
  const task = phaseTrace(phase, variant);
  const finished = result==='correct' || result==='shown';

  function choose(next: number, version: number) {
    setPhase(next);
    setVariant(version);
    setRaw('');
    setResult('waiting');
  }

  return <details open={!!guidedPhase} className="rounded-xl border border-[#30514f] bg-[#101e26] p-4 space-y-4 text-sm leading-relaxed text-[#d1dfed]">
    <summary className="cursor-pointer text-[#a3ead4] font-semibold text-base">Predict the Python output{!guidedPhase && ' · 18 phases'}</summary>
    <p>Read each line, write the new value beside its name, then predict the number printed. You can change the numbers and try again. No installation needed.</p>
    <details className="space-y-2">
      <summary className="cursor-pointer text-[#a9d5ff]">First time reading Python? Start here</summary>
      <p><code>x = 3</code> stores 3 under x. <code>x = x + 2</code> reads the old value, adds 2 and stores 5. <code>x += 2</code> is shorthand. <code>-=</code> subtracts instead. <code>print(x)</code> displays the value.</p>
      <p><code>*</code> multiplies, <code>/</code> divides and <code>**</code> raises to a power. Parentheses group operations. A decimal like 2.0 has the same value as 2.</p>
      <p><code>[3, 8]</code> is a list. Positions begin at 0. <code>x[1]</code> reads the second entry, <code>x[:2]</code> keeps the first two. <code>len</code> counts, <code>sum</code> adds and <code>max</code> picks the largest. <code>append</code> adds an entry at the end.</p>
      <p><code>for v in x:</code> repeats the indented lines for each value. <code>[v**2 for v in x]</code> builds a new list of squares. <code>range(3)</code> supplies 0, 1, 2. <code>zip</code> pairs corresponding entries. <code>a, b = [2, 4]</code> assigns 2 to a and 4 to b.</p>
      <p><code>set</code> keeps distinct items and <code>&amp;</code> finds shared members of two sets. <code>from math import</code> makes named operations available. <code>exp</code> computes a power of e and <code>log</code> here means natural log.</p>
    </details>
    {!guidedPhase && <><p className="text-[#9dddc8]">Phases solved this visit · {solved.length}/{PHASES.length}. This practice count resets when you leave the roadmap.</p>
    <label className="block">Choose a phase
      <select value={phase} className="w-full rounded-lg p-2 mt-1 bg-[#0b1522] border border-[#34536d]" onChange={e=>choose(Number(e.target.value),0)}>
        {PHASES.map(p=><option key={p.id} value={p.id}>{p.id}. {p.shortTitle}{solved.includes(p.id)?' ✓':''}</option>)}
      </select>
    </label></>}
    <section aria-label="Python prediction" className="space-y-3">
      <p>{task.task} <span className="text-[#99acc3]">Example {variant+1}/{TRACE_VARIANTS}</span></p>
      <pre className="rounded-lg bg-[#08121d] text-[#c4e8fb] p-3 whitespace-pre-wrap [overflow-wrap:anywhere] text-[13px] leading-6"><code>{task.python}</code></pre>
      <form className="space-y-2" onSubmit={e=>{
        e.preventDefault();
        if (finished) return;
        if (readNumber(raw) === null) return setResult('invalid');
        if (!answerMatches(raw,task.answer)) return setResult('wrong');
        setResult('correct');
        onSolve?.();
        setSolved(old=>old.includes(phase)?old:[...old,phase]);
      }}>
        <label className="block">What number will print? Round to three decimal places if needed.
          <input aria-label="Predicted output" type="text" autoComplete="off" value={raw} disabled={finished}
            onChange={e=>{setRaw(e.target.value);setResult('waiting');}}
            className="block mt-1 w-full rounded-lg bg-[#0b1522] border border-[#34536d] p-2"/>
        </label>
        {!finished && <div className="flex flex-wrap gap-2">
          <button type="submit" className={button}>Check prediction</button>
          <button type="button" className={button} onClick={()=>setResult('shown')}>Show without scoring</button>
        </div>}
      </form>
      <div aria-live="polite">
        {result==='wrong' && <p className="text-[#ffdda5]">Try again. Write each intermediate value on a separate line and check which one reaches print.</p>}
        {result==='invalid' && <p>Enter a number with a decimal point if needed.</p>}
        {finished && <p><strong className="text-[#9dddc8]">{result==='correct'?'Correct':'Worked output'} · {Number(task.answer.toFixed(6))}</strong> {task.reason}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} onClick={()=>choose(phase,(variant+1)%TRACE_VARIANTS)}>Change the numbers</button>
        {!guidedPhase && <button type="button" className={button} onClick={()=>choose(phase===PHASES.length?1:phase+1,0)}>{phase===PHASES.length?'Return to first phase':'Next phase'}</button>}
      </div>
      <ReviewLinks ids={[task.lesson]} onOpenLesson={onOpen}/>
    </section>
  </details>;
}
