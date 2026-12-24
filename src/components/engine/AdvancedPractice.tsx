import { useState } from 'react';
import { FIRST_PRINCIPLES } from '../../data/firstPrinciples';
import { ADVANCED_EXPERIMENTS } from '../../math/advancedExperiments';

interface Props {
  lessonId: number;
  isReviewed: boolean;
  onReview: () => void;
  onNext?: () => void;
  nextTitle?: string;
}

function formatValue(n: number) {
  if (Math.abs(n) > 0 && Math.abs(n) < .0001) return n.toExponential(4);
  return new Intl.NumberFormat('en-US', { maximumFractionDigits: 5 }).format(n);
}

export function AdvancedPractice({lessonId, isReviewed, onReview, onNext, nextTitle}: Props) {
  const guide = FIRST_PRINCIPLES[lessonId];
  const experiment = ADVANCED_EXPERIMENTS[lessonId];
  const [value, setValue] = useState(experiment?.initial ?? 0);
  const [notes, setNotes] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [compared, setCompared] = useState(false);
  if (!guide) return null;
  return (
    <div className="space-y-5 p-4 sm:p-5 text-[#CBD5E1]">
      {experiment && <section className="space-y-3" aria-label="Numerical experiment">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">Change one variable</h2>
        <p className="text-sm leading-relaxed">{experiment.context}</p>
        <p className="text-sm text-[#94A3B8]">Predict what changes, then move the slider. These are small, exact or explicitly simplified numerical experiments, not full model training.</p>
        <div className="flex justify-between gap-2 text-sm">
          <label htmlFor="exp-value" className="font-medium text-[#FCD34D]">{experiment.label}</label>
          <output htmlFor="exp-value" className="font-mono text-[#F1F5F9]">{formatValue(value)}</output>
        </div>
        <input id="exp-value" type="range" min={experiment.min} max={experiment.max} step={experiment.step}
          value={value} onChange={e => setValue(Number(e.target.value))} className="w-full atlas-slider" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2" aria-live="polite">
          {experiment.calculate(value).map(([label,result]) => <div key={label} className="rounded-lg border border-[#26354E] bg-[#0D131F] p-3 min-w-0">
            <p className="text-xs text-[#94A3B8]">{label}</p>
            <p className="font-mono text-lg font-semibold text-[#6EE7B7] break-words">{formatValue(result)}</p>
          </div>)}
        </div>
        <button className="text-sm text-[#93C5FD] hover:underline" type="button" onClick={() => setValue(experiment.initial)}>Reset values</button>
      </section>}
      <section aria-label="Independent practice" className="border-t border-[#243249] pt-4 space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">Solve it yourself</h2>
        <p>{guide.check.question}</p>
        <label htmlFor="reasoning-notes" className="block text-sm text-[#94A3B8]">Write your calculation here or work on paper. Notes are temporary.</label>
        <textarea id="reasoning-notes" value={notes} onChange={e => setNotes(e.target.value)} rows={4} placeholder="My steps…"
          className="w-full rounded-lg border border-[#26354E] bg-[#0D131F] p-3 text-sm text-[#F1F5F9]" />
        {!revealed ? <button type="button" onClick={() => setRevealed(true)} className="rounded-lg bg-[#60A5FA] px-4 py-2 font-semibold text-sm text-[#08101C]">Reveal worked answer</button> :
          <div className="space-y-3">
            <div className="rounded-lg border border-[#32664F] bg-[#10241D] p-3">
              <h3 className="font-semibold text-[#6EE7B7]">Compare your reasoning</h3>
              <p className="mt-1">{guide.check.answer}</p>
            </div>
            <label className="flex gap-2 items-start text-sm"><input className="mt-1" type="checkbox" checked={compared} onChange={e => setCompared(e.target.checked)} />
              I checked my calculation and can explain why the formula or procedure works. </label>
            <button disabled={!compared || isReviewed} type="button" onClick={onReview}
              className="rounded-lg bg-[#34D399] px-4 py-2 font-semibold text-sm text-[#08101C] disabled:opacity-50">
              {isReviewed ? 'Reviewed' : 'Mark practice reviewed'}
            </button>
          </div>}
        {isReviewed && <p className="text-sm text-[#6EE7B7]">Practice reviewed (self-assessment, not an automatically graded test).</p>}
        {isReviewed && onNext && <button type="button" onClick={onNext} className="text-sm font-medium text-[#93C5FD] hover:underline">Next: {nextTitle} →</button>}
      </section>
    </div>
  );
}
