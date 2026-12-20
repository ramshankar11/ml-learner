import { useState } from 'react';
import { computeClassificationMetrics } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

// Realistic imbalanced dataset: 4 positive cases (rare fraud) + 12 negative cases (safe)
const SCORES: Array<{ score: number; label: 0 | 1 }> = [
  { score: 0.94, label: 1 },
  { score: 0.86, label: 1 },
  { score: 0.72, label: 0 },
  { score: 0.61, label: 1 },
  { score: 0.48, label: 0 },
  { score: 0.42, label: 1 },
  { score: 0.36, label: 0 },
  { score: 0.31, label: 0 },
  { score: 0.27, label: 0 },
  { score: 0.22, label: 0 },
  { score: 0.19, label: 0 },
  { score: 0.14, label: 0 },
  { score: 0.11, label: 0 },
  { score: 0.08, label: 0 },
  { score: 0.05, label: 0 },
  { score: 0.02, label: 0 },
];

export function useLesson48Content(props: Phase1LessonProps) {
  const [threshold, setThreshold] = useState(0.5);
  const m = computeClassificationMetrics(SCORES, threshold);

  // Build ROC polyline by sweeping threshold 1 -> 0
  const rocPts = Array.from({ length: 21 }, (_, i) => {
    const t = 1 - i * 0.05;
    const mt = computeClassificationMetrics(SCORES, t);
    const x = 32 + mt.fpr * 116;
    const y = 136 - mt.recall * 110;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const dotX = 32 + m.fpr * 116;
  const dotY = 136 - m.recall * 110;

  const unfoldSteps = [
    {
      label: 'Precision checks alarm purity (out of predicted YES)',
      latex: `\\text{Precision} = \\frac{TP}{TP + FP} = \\frac{${m.tp}}{${m.tp + m.fp}} = \\textcolor{#60A5FA}{${Math.round(m.precision * 100)}\\%}`,
      explanation: 'High precision means very few annoying false alarms when you flag someone.',
      symbols: ['precisionRecall'],
    },
    {
      label: 'Recall checks coverage (out of all real YES cases)',
      latex: `\\text{Recall} = \\frac{TP}{TP + FN} = \\frac{${m.tp}}{${m.tp + m.fn}} = \\textcolor{#34D399}{${Math.round(m.recall * 100)}\\%}, \\quad F_1 = \\textcolor{#FBBF24}{${Math.round(m.f1 * 100)}\\%}`,
      explanation: 'Lowering the threshold boosts Recall (catches more real cases) while trading away Precision (more false alarms)!',
      symbols: ['precisionRecall'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Suppose only 1 out of 100 card transactions is fraud. A completely broken model that rubber-stamps <strong>“SAFE!”</strong> on every single swipe brags an impressive <strong>99% accuracy</strong>—while letting 100% of thieves walk right out the door!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That’s why real ML breaks mistakes into a 2×2 <strong>Confusion Matrix</strong> and tracks <MathSymbol symbolId="precisionRecall" label="Precision & Recall" />. <strong>Precision</strong> asks “When my alarm rang, was it really a fire?” <strong>Recall</strong> asks “Of all real fires, how many did I catch?” Sweeping your cutoff across every possible threshold traces the famous <strong>ROC curve</strong> (area underneath = <strong>AUC</strong>, where 1.0 is spotless and 0.5 is a coin flip!).
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#FCD34D]">Decision threshold</strong> from <strong>0.25</strong> (paranoid alarm—100% Recall, extra False Positives!) up to <strong>0.80</strong> (strict alarm—100% Precision, missed frauds!) and watch the glowing dot travel along the ROC curve!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Cancer screening cranks threshold low to maximize <strong>Recall</strong> (never miss a real tumor), whereas spam filters guard <strong>Precision</strong> tightly (never delete an important job offer!).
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
          naiveWay="Judging every classifier solely by overall accuracy %."
          whyItBreaks="Whenever one class is rare (fraud, disease, defects), lazy always-say-NO guesses score 95–99% accuracy while solving zero percent of the actual problem!"
          laterTopics="Evaluates Logistic Regression (Lesson 43), Decision Trees (Lesson 50), and every neural classifier head (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={48}
        prompt="For a life-saving rare disease screen where missing a real sick patient is catastrophic, which metric do doctors prioritize first?"
        contextLine="Hint: Which error counts missed real positives (False Negatives)?"
        correctId="recall"
        options={[
          { id: 'recall', label: 'Recall — catch as close to 100% of real sick cases as possible', detail: 'A second lab test can later clear up harmless false alarms.' },
          { id: 'acc', label: 'Raw Accuracy — even if predicting healthy for everyone gets 99%', detail: 'Raw accuracy completely hides rare missed patients!' },
          { id: 'prec', label: 'Precision only — even if it misses 9 out of 10 sick patients', detail: 'Only flagging 1 super-obvious case gives 100% precision and terrible safety.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'recall';
          return {
            passed,
            headline: passed
              ? 'Yes — high Recall keeps False Negatives near zero so real cases aren’t missed!'
              : 'Remember: Recall catches real positives (TP / (TP + FN)), minimizing dangerous misses.',
            explanation:
              'Lower the threshold slightly in the lab to push Recall to 100% while watching Precision drop from extra follow-up checks.',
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
        Confusion Matrix & ROC Curve Lab
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* 2x2 Confusion Matrix */}
        <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3 space-y-2">
          <div className="grid grid-cols-3 gap-1.5 text-[11px] font-mono text-center">
            <div />
            <div className="text-[#94A3B8]">Pred YES</div>
            <div className="text-[#94A3B8]">Pred NO</div>

            <div className="text-[#6EE7B7] flex items-center justify-end pr-1">Real YES</div>
            <div className="rounded-lg bg-[#34D399]/22 border border-[#34D399]/45 py-3 text-white font-semibold">
              TP {m.tp}
            </div>
            <div className="rounded-lg bg-[#FB7185]/20 border border-[#FB7185]/45 py-3 text-[#FFE4E6] font-semibold">
              FN {m.fn}
            </div>

            <div className="text-[#94A3B8] flex items-center justify-end pr-1">Real NO</div>
            <div className="rounded-lg bg-[#FBBF24]/20 border border-[#FBBF24]/45 py-3 text-[#FEF3C7] font-semibold">
              FP {m.fp}
            </div>
            <div className="rounded-lg bg-[#161E2E] border border-[#243249] py-3 text-[#CBD5E1] font-semibold">
              TN {m.tn}
            </div>
          </div>
        </div>

        {/* Mini ROC curve */}
        <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-2">
          <svg viewBox="0 0 170 156" className="w-full h-[142px] block">
            <line x1="32" y1="136" x2="148" y2="136" stroke="#334155" strokeWidth="1" />
            <line x1="32" y1="26" x2="32" y2="136" stroke="#334155" strokeWidth="1" />
            <line x1="32" y1="136" x2="148" y2="26" stroke="#334155" strokeWidth="1" strokeDasharray="3 4" />
            <polyline fill="none" stroke="#60A5FA" strokeWidth="2.4" points={rocPts} />
            <circle cx={dotX} cy={dotY} r={5} fill="#FBBF24" stroke="#0A0E16" strokeWidth="1.4" />
            <text x="64" y="150" fill="#64748B" fontSize="9" fontFamily="JetBrains Mono, monospace">False Alarm Rate</text>
            <text x="36" y="18" fill="#93C5FD" fontSize="9.5" fontFamily="JetBrains Mono, monospace">ROC curve (AUC ≈ 0.94)</text>
          </svg>
        </div>
      </div>

      {/* Live metrics strip */}
      <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono">
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <div className="text-[10px] text-[#94A3B8]">Accuracy</div>
          <div className="text-white font-semibold">{Math.round(m.accuracy * 100)}%</div>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <div className="text-[10px] text-[#93C5FD]">Precision</div>
          <div className="text-white font-semibold">{Math.round(m.precision * 100)}%</div>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <div className="text-[10px] text-[#6EE7B7]">Recall</div>
          <div className="text-white font-semibold">{Math.round(m.recall * 100)}%</div>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <div className="text-[10px] text-[#FCD34D]">F1</div>
          <div className="text-white font-semibold">{Math.round(m.f1 * 100)}%</div>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l48-thr" className="text-[#FCD34D] font-medium">Decision threshold (flag YES if score ≥)</label>
          <span className="font-mono text-white">{threshold.toFixed(2)}</span>
        </div>
        <input
          id="l48-thr"
          type="range"
          min={0.15}
          max={0.95}
          step={0.05}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[{ label: 'scores', dims: [16], role: 'input' }]}
        operator={`≥ ${threshold.toFixed(2)}`}
        result={{ label: `F1 ${Math.round(m.f1 * 100)}%`, dims: [2, 2], role: 'output' }}
        caption="4 rare frauds vs. 12 safe transactions"
      />
    </div>
  );

  return { narrative, sandbox };
}
