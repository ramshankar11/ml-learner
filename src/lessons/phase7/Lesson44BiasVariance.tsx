import { useState } from 'react';
import { evalPoly, fitPolynomial, type Point2D } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

// Smooth underlying arc + small deterministic noise
const TRAIN_PTS: Point2D[] = [
  { x: -1.0, y: 0.72 },
  { x: -0.72, y: 0.12 },
  { x: -0.45, y: 0.35 },
  { x: -0.15, y: -0.06 },
  { x: 0.18, y: 0.2 },
  { x: 0.5, y: 0.12 },
  { x: 0.78, y: 0.88 },
  { x: 1.0, y: 0.92 },
];

const TEST_PTS: Point2D[] = [
  { x: -0.86, y: 0.56 },
  { x: -0.3, y: 0.08 },
  { x: 0.35, y: 0.16 },
  { x: 0.9, y: 0.72 },
];

function rmse(pts: Point2D[], coeffs: number[]): number {
  const mse = pts.reduce((s, p) => s + (p.y - evalPoly(coeffs, p.x)) ** 2, 0) / pts.length;
  return Math.sqrt(mse);
}

export function useLesson44Content(props: Phase1LessonProps) {
  const [degree, setDegree] = useState(2);
  const coeffs = fitPolynomial(TRAIN_PTS, degree);
  const trainErr = rmse(TRAIN_PTS, coeffs);
  const testErr = rmse(TEST_PTS, coeffs);

  const label = degree <= 1 ? 'Underfitting (High Bias)' : degree <= 3 ? 'Balanced Fit' : 'Overfitting (High Variance)';

  const toX = (x: number) => 36 + ((x + 1.1) / 2.2) * 356;
  const toY = (y: number) => 204 - ((y + 0.35) / 1.7) * 168;

  const curvePts = Array.from({ length: 100 }, (_, i) => {
    const x = -1.06 + (i / 99) * 2.12;
    const y = Math.max(-0.55, Math.min(1.55, evalPoly(coeffs, x)));
    return `${toX(x).toFixed(1)},${toY(y).toFixed(1)}`;
  }).join(' ');

  const unfoldSteps = [
    {
      label: 'Model complexity sets curve wiggle room',
      latex: `\\text{Polynomial degree } d = \\textcolor{#FBBF24}{${degree}} \\quad (\\text{${label}})`,
      explanation: 'Degree 1 only draws a stubborn straight line; degree 7 bends wildly to pierce every noisy training dot!',
      symbols: ['biasVariance'],
    },
    {
      label: 'Compare Train error vs. unseen Test error',
      latex: `\\text{Train RMSE} = \\textcolor{#60A5FA}{${trainErr.toFixed(2)}}, \\qquad \\text{Test RMSE} = \\textcolor{#FB7185}{${testErr.toFixed(2)}}`,
      explanation: 'When Train error shrinks near zero while Test error jumps sky-high, your model memorized static noise instead of the curve!',
      symbols: ['biasVariance'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine two students preparing for a math test. Student A only remembers one rigid rule (“always guess 50”)—too simple to match real problems (<strong>high bias / underfitting</strong>). Student B memorizes every single quirk, typo, and smudge from old homework sheets—scoring 100% on practice sheets yet stumbling wildly on fresh exam questions (<strong>high variance / overfitting</strong>).
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          The <MathSymbol symbolId="biasVariance" label="Bias–Variance tradeoff" /> captures the sweet spot right between them: just enough flexibility to capture the true curve, without twisting around random noise.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#FCD34D]">Curve flexibility (degree)</strong> from <strong>1</strong> (stubborn straight line missing the U-curve) to <strong>2</strong> (smooth balanced fit) all the way up to <strong>7</strong>—watch Train error plummet toward 0 while unseen amber Test dots miss wildly!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A trading bot tuned with 100 rules on last year’s stock noise looks like a genius in backtesting (overfit)—then loses money the first week market conditions shift.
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
          naiveWay="Always picking whichever model achieves the lowest training error."
          whyItBreaks="A wildly wiggly model or lookup table hits 0.00 training error by memorizing every dot—while utterly failing to generalize to new data."
          laterTopics="Leads directly to Regularization (Lesson 45), Early Stopping, and Dropout (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={44}
        prompt="Your model achieves 99.8% accuracy on Training data, yet only 62% on unseen Test data. What is happening?"
        contextLine="Hint: Compare high bias (underfit) vs. high variance (overfit)."
        correctId="overfit"
        options={[
          { id: 'overfit', label: 'Overfitting (High Variance) — it memorized training noise', detail: 'Huge gap between amazing Train score and weak Test score!' },
          { id: 'underfit', label: 'Underfitting (High Bias) — the model is far too simple', detail: 'Underfitting hurts BOTH Train and Test scores similarly.' },
          { id: 'perfect', label: 'Perfectly balanced generalization', detail: 'Balanced models show close Train and Test scores.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'overfit';
          return {
            passed,
            headline: passed
              ? 'Yes — a massive Train-to-Test gap is the classic fingerprint of overfitting!'
              : 'Remember: underfitting scores poorly on Train too; overfitting aces Train and bombs Test.',
            explanation:
              'Fix overfitting by collecting more data, simplifying the model, or adding Regularization (next lesson!).',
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
        Underfit ↔ Overfit Curve Lab
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 226" className="w-full h-[222px] block">
          <line x1="36" y1="204" x2="392" y2="204" stroke="#334155" strokeWidth="1.2" />
          <line x1="214" y1="28" x2="214" y2="204" stroke="#1E293B" strokeWidth="1" strokeDasharray="3 4" />
          <polyline fill="none" stroke={degree >= 5 ? '#FB7185' : '#34D399'} strokeWidth="2.8" points={curvePts} />

          {/* Training points */}
          {TRAIN_PTS.map((p, idx) => (
            <circle key={`tr-${idx}`} cx={toX(p.x)} cy={toY(p.y)} r={5} fill="#60A5FA" stroke="#0A0E16" strokeWidth="1.4" />
          ))}
          {/* Unseen Test points */}
          {TEST_PTS.map((p, idx) => (
            <polygon
              key={`te-${idx}`}
              points={`${toX(p.x)},${toY(p.y) - 6} ${toX(p.x) + 6},${toY(p.y) + 4} ${toX(p.x) - 6},${toY(p.y) + 4}`}
              fill="#FBBF24"
              stroke="#0A0E16"
              strokeWidth="1.3"
            />
          ))}

          <rect x="42" y="8" width="230" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="50" y="23" fill="#E2E8F0" fontSize="11" fontFamily="JetBrains Mono, monospace">
            Degree {degree} · {degree <= 1 ? 'Underfit' : degree <= 3 ? 'Balanced' : 'Overfit!'}
          </text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l44-deg" className="text-[#FCD34D] font-medium">Curve flexibility (polynomial degree)</label>
          <span className="font-mono text-white">degree {degree}</span>
        </div>
        <input
          id="l44-deg"
          type="range"
          min={1}
          max={7}
          step={1}
          value={degree}
          onChange={(e) => setDegree(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#93C5FD]">Train error (blue dots)</span>
            <span className="font-mono text-white">{trainErr.toFixed(2)}</span>
          </div>
          <div className="h-2.5 rounded bg-[#182235] overflow-hidden">
            <div style={{ width: `${Math.min(100, (trainErr / 0.5) * 100)}%` }} className="h-full bg-[#60A5FA]" />
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#FDA4AF]">Test error (amber ▲)</span>
            <span className="font-mono text-white">{testErr.toFixed(2)}</span>
          </div>
          <div className="h-2.5 rounded bg-[#182235] overflow-hidden">
            <div style={{ width: `${Math.min(100, (testErr / 0.5) * 100)}%` }} className="h-full bg-[#FB7185]" />
          </div>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'x', dims: [1], role: 'input' }]}
        operator={`poly(${degree})`}
        result={{ label: 'ŷ', dims: [1], role: 'output' }}
        caption="Blue circles = Train · Amber triangles = unseen Test set"
      />
    </div>
  );

  return { narrative, sandbox };
}
