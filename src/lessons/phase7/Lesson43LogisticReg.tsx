import { useState } from 'react';
import { binaryLogLoss, sigmoid } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const PASS_FAIL: Array<{ x: number; y: 0 | 1 }> = [
  { x: -3.2, y: 0 },
  { x: -2.4, y: 0 },
  { x: -1.5, y: 0 },
  { x: -0.6, y: 0 },
  { x: 0.4, y: 1 },
  { x: 1.2, y: 1 },
  { x: 2.3, y: 1 },
  { x: 3.1, y: 1 },
];

export function useLesson43Content(props: Phase1LessonProps) {
  const [steepness, setSteepness] = useState(1.6);
  const [shift, setShift] = useState(0.2);

  const loss = binaryLogLoss(PASS_FAIL, steepness, shift);
  const boundaryX = Math.abs(steepness) > 0.05 ? -shift / steepness : 0;

  const toX = (x: number) => 38 + ((x + 4) / 8) * 356;
  const toY = (p: number) => 204 - p * 160;

  const curvePts = Array.from({ length: 81 }, (_, i) => {
    const x = -4 + (i / 80) * 8;
    const p = sigmoid(steepness * x + shift);
    return `${toX(x).toFixed(1)},${toY(p).toFixed(1)}`;
  }).join(' ');

  const unfoldSteps = [
    {
      label: 'Compute raw log-odds score, then bend through S-curve',
      latex: `P(y=1\\mid x) = \\sigma(\\textcolor{#FBBF24}{${steepness.toFixed(1)}}x + \\textcolor{#FBBF24}{${shift.toFixed(1)}})`,
      explanation: 'Even if x = +100, σ stays cleanly under 100%; at x = −100, it stays above 0%!',
      symbols: ['logisticReg', 'logOdds'],
    },
    {
      label: 'Scored by binary Cross-Entropy (log-loss)',
      latex: `\\text{Log-Loss} = \\textcolor{#FB7185}{${loss.toFixed(3)}} \\quad (\\text{50/50 cutoff: } x = ${boundaryX.toFixed(2)})`,
      explanation: 'Push steepness up and slide the shift right onto the gap between coral (0) and emerald (1) dots!',
      symbols: ['crossEntropy'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Suppose you’re predicting <strong>pass (1) vs. fail (0)</strong> from hours studied. A plain straight line shoots straight up to 160% for a cramming student and drops to −40% for someone who barely opened the book—nonsense probabilities!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="logisticReg" label="Logistic Regression" /> fixes that by wrapping a straight line inside a smooth S-curve (<strong>sigmoid</strong>). Steepness controls how decisive the cliff feels; shift slides the 50/50 cutoff left or right. Even though "regression" sits in its name, its real job is clean <strong>yes/no probability classification</strong>.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#FCD34D]">Steepness (w)</strong> from <span className="font-mono">0.4</span> (hesitant gentle ramp) to <span className="font-mono">4.0</span> (crisp S-shaped decision wall), and slide <strong className="text-[#FCD34D]">Shift (b)</strong> to align the dashed 50% cutoff right between coral and emerald dots while minimizing log-loss!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Spam filtering, credit-card fraud scoring, and ad click-through rate prediction all rely on Logistic Regression (or stacks of logistic units inside neural networks!).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          3. Under the hood
        </h2>
        <EquationUnfolder steps={unfoldSteps} />
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          4. Why it matters
        </h2>
        <WhyAndLaterCard
          naiveWay="Fitting Linear Regression straight onto 0 and 1 labels and clipping guesses outside [0, 1]."
          whyItBreaks="A clipped line has flat zero slopes outside the range (halting learning) and wildly shifts its cutoff whenever one extreme outlier arrives."
          laterTopics="Literally equals a single sigmoid neuron in Phase 8—and scales to many classes via Softmax (Lesson 40)."
        />
      </section>

      <PredictChallenge
        lessonId={43}
        prompt="Why is Logistic Regression actually a CLASSIFICATION algorithm instead of predicting continuous numbers like house prices?"
        contextLine="Hint: Look at the vertical y-axis inside the lab!"
        correctId="prob"
        options={[
          { id: 'prob', label: 'Its S-curve outputs valid 0%–100% probabilities for yes/no classes', detail: 'Compare P(y=1) against a cutoff (like 50%) to pick Class 1 or 0.' },
          { id: 'linear', label: 'It can only draw vertical walls at x = 0', detail: 'The shift knob moves the cutoff freely anywhere!' },
          { id: 'house', label: 'It outputs prices from −∞ to +∞', detail: 'Sigmoid strictly squeezes every output inside (0, 1).' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'prob';
          return {
            passed,
            headline: passed
              ? 'Yes — it fits a linear score in log-odds space and outputs class probabilities!'
              : 'Look at the vertical axis: sigmoid traps every output cleanly between 0% and 100%.',
            explanation:
              'Historical math kept the word "regression" because the inner formula wx + b is linear log-odds—yet wrapping it in sigmoid makes it the classic yes/no classifier.',
          };
        }}
        isAlreadyPassed={props.isPassed}
        onPass={props.onPass}
        onNextLesson={props.onNextLesson}
        nextLessonTitle={props.nextLessonTitle}
      />
    </>
  );

  const sandbox = (
    <div className="p-5 space-y-4">
      <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
        Sigmoid Boundary & Log-Loss Lab
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 226" className="w-full h-[222px] block">
          {/* Guides */}
          <line x1="38" y1={toY(1)} x2="394" y2={toY(1)} stroke="#1E293B" strokeWidth="1" strokeDasharray="3 4" />
          <line x1="38" y1={toY(0.5)} x2="394" y2={toY(0.5)} stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
          <line x1="38" y1={toY(0)} x2="394" y2={toY(0)} stroke="#334155" strokeWidth="1.2" />

          {/* Decision boundary marker */}
          {boundaryX >= -3.9 && boundaryX <= 3.9 && (
            <line
              x1={toX(boundaryX)}
              y1={toY(1)}
              x2={toX(boundaryX)}
              y2={toY(0)}
              stroke="#FBBF24"
              strokeWidth="1.4"
              strokeDasharray="3 3"
              strokeOpacity="0.8"
            />
          )}

          {/* Sigmoid curve */}
          <polyline fill="none" stroke="#60A5FA" strokeWidth="3" points={curvePts} />

          {/* Samples */}
          {PASS_FAIL.map((s, idx) => (
            <circle
              key={`pf-${idx}`}
              cx={toX(s.x)}
              cy={toY(s.y)}
              r={5.5}
              fill={s.y === 1 ? '#34D399' : '#FB7185'}
              stroke="#0A0E16"
              strokeWidth="1.5"
            />
          ))}

          <text x="8" y={toY(1) + 4} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">100%</text>
          <text x="14" y={toY(0.5) + 4} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">50%</text>
          <text x="20" y={toY(0) + 4} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">0%</text>
          <rect x="44" y="8" width="212" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="52" y="23" fill="#FDA4AF" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Log-Loss: {loss.toFixed(3)} · cutoff: {boundaryX.toFixed(1)}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l43-w" className="text-[#FCD34D] font-medium">Steepness (w)</label>
            <span className="font-mono text-white">{steepness.toFixed(1)}</span>
          </div>
          <input
            id="l43-w"
            type="range"
            min={-1.0}
            max={4.5}
            step={0.1}
            value={steepness}
            onChange={(e) => setSteepness(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l43-b" className="text-[#FCD34D] font-medium">Shift (b)</label>
            <span className="font-mono text-white">{shift.toFixed(1)}</span>
          </div>
          <input
            id="l43-b"
            type="range"
            min={-3.0}
            max={3.0}
            step={0.1}
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'wx + b', dims: [1], role: 'param' }]}
        operator="σ"
        result={{ label: 'P(yes)', dims: [1], role: 'output' }}
        caption="Green = Pass (1) · Coral = Fail (0) · dashed line = 50/50 cutoff"
      />
    </div>
  );

  return { narrative, sandbox };
}
