import { useState } from 'react';
import { PracticeText } from '../course/MathText';
import { REASONING } from '../../data/lessonReasoning';

export function readNumber(raw: string): number | null {
  const text = raw.trim().replaceAll('−', '-');
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text)) return null;
  const n = Number(text);
  return Number.isFinite(n) ? n : null;
}

export function answerMatches(raw: string, target: number) {
  const n = readNumber(raw);
  return n !== null && Math.abs(n - target) < 0.000500001;
}

interface Props {
  lessonId: number;
  solved: boolean;
  onSolve: () => void;
}

export function IndependentCheck({lessonId, solved, onSolve}: Props) {
  const {question, solution, answer} = REASONING[lessonId];
  const [raw, setRaw] = useState('');
  const [result, setResult] = useState<'empty' | 'invalid' | 'again' | 'right' | 'shown'>('empty');
  const finished = result === 'right' || result === 'shown';
  return <section className="rounded-xl border border-[#315049] bg-[#0e1c20] p-4 space-y-3" aria-label="Independent calculation">
    <h2 className="font-display text-xl font-semibold text-[#b7f6df]">Try a different example</h2>
    <p><PracticeText text={question}/></p>
    <form className="flex flex-wrap gap-2" onSubmit={e=>{
      e.preventDefault();
      if (finished) return;
      if (readNumber(raw) === null) return setResult('invalid');
      if (!answerMatches(raw,answer)) return setResult('again');
      setResult('right');
      onSolve();
    }}>
      <input type="text" aria-label="Numeric answer" disabled={finished} placeholder="Number only" value={raw}
        onChange={e=>{setRaw(e.target.value); setResult('empty')}}
        className="rounded-lg px-3 py-2 min-w-0 flex-1 basis-32 bg-[#0a111b] border border-[#385150] text-white" />
      <button className="rounded-lg px-4 py-2 bg-[#76e1bf] text-sm font-semibold text-[#081715] disabled:opacity-50" disabled={finished}>Check answer</button>
    </form>
    <div aria-live="polite" className="text-sm">
      {result==='invalid' && <p>Enter a number using a decimal point if needed. Leave out units and percent signs.</p>}
      {result==='again' && <p className="text-amber-200">Try again. Check the signs, units and order of operations against the worked example.</p>}
      {finished && <div className="space-y-1"><strong>{result==='right' ? 'Correct' : 'Worked solution'} · {answer}</strong><p><PracticeText text={solution}/></p></div>}
      {solved && <p className="text-[#76e1bf] mt-2">Calculation passed · {lessonId}</p>}
    </div>
    {!finished ? <button type="button" className="text-sm text-[#99caff]" onClick={()=>setResult('shown')}>Show solution without recording a pass</button> :
      <button type="button" className="text-sm text-[#99caff]" onClick={()=>{setRaw('');setResult('empty')}}>Practise again</button>}
  </section>;
}
