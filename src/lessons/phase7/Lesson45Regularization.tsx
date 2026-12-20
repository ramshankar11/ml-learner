import { useState } from 'react';
import { lassoShrink, ridgeShrink } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const RAW_WEIGHTS = [
  { name: 'Sq Footage', val: 2.2 },
  { name: 'Location', val: 1.5 },
  { name: 'Age', val: -0.9 },
  { name: 'Paint Color', val: 0.45 },
  { name: 'Mailbox ID', val: -0.25 },
];

export function useLesson45Content(props: Phase1LessonProps) {
  const [lambda, setLambda] = useState(0.5);

  const l2Weights = RAW_WEIGHTS.map((w) => ridgeShrink(w.val, lambda));
  const l1Weights = RAW_WEIGHTS.map((w) => lassoShrink(w.val, lambda));
  const zerosL1 = l1Weights.filter((v) => v === 0).length;

  const unfoldSteps = [
    {
      label: 'Add a penalty tax (λ) to the training loss',
      latex: `\\text{Total Loss} = \\text{Error} + \\textcolor{#FBBF24}{${lambda.toFixed(2)}} \\times \\text{size}(w)`,
      explanation: 'At λ = 0, no leash exists—weights grow wildly. As λ grows, every weak feature must justify its keep!',
      symbols: ['regularization'],
    },
    {
      label: 'Ridge (L2) vs. Lasso (L1) shrinkage',
      latex: `\\text{L2: } \\frac{w}{1+\\lambda} \\quad \\text{vs.} \\quad \\text{L1: } \\textcolor{#34D399}{${zerosL1}/5 \\text{ weights zeroed!}}`,
      explanation: 'L2 smoothly shrinks every weight toward 0 without hitting exact 0; L1 chops tiny noisy features straight to 0.00!',
      symbols: ['regularization', 'norm'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          When a model overfits (Lesson 44), its weights often explode into wild balancing acts—say assigning <span className="font-mono">+400</span> to “Mailbox ID” and <span className="font-mono">−399</span> to “Door Color” just to cancel out random training noise!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="regularization" label="Regularization" /> attaches a gentle rubber-band tax (<span className="font-mono">λ</span>) pulling big weights back toward zero. <strong>Ridge (L2)</strong> squares weights so it smoothly shrinks everyone politely, while <strong>Lasso (L1)</strong> penalizes absolute size so weak noisy features snap all the way to <strong>exact 0.00</strong>—deleting useless columns automatically!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#FCD34D]">Penalty strength (λ)</strong> from <strong>0.00</strong> up to <strong>1.20</strong>. Compare the blue <strong>Ridge (L2)</strong> bars shrinking smoothly against the emerald <strong>Lasso (L1)</strong> bars knocking out “Paint Color” and “Mailbox ID” completely to exact <span className="font-mono">0.00</span>!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Nearly every modern LLM optimizer (AdamW) applies L2 <em>weight decay</em> on every single step so billions of parameters stay smooth, calm, and resistant to memorizing quirks.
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
          naiveWay="Leaving λ = 0 whenever you have dozens of noisy spreadsheet columns."
          whyItBreaks="Unchecked weights chase coincidences and create jagged, brittle predictions that shatter on slightly different new inputs."
          laterTopics="Directly mirrors L1/L2 Norms (Lesson 9) and reappears as Weight Decay & Dropout in Phase 8."
        />
      </section>

      <PredictChallenge
        lessonId={45}
        prompt="Which regularization style tends to snap weak, unhelpful feature weights all the way to EXACT 0.00?"
        contextLine="Hint: Watch Paint Color and Mailbox ID as you raise λ in the lab!"
        correctId="l1"
        options={[
          { id: 'l1', label: 'Lasso (L1) — absolute-value penalty drops weak knobs to zero', detail: 'Acts as automatic feature selection!' },
          { id: 'l2', label: 'Ridge (L2) — squared penalty deletes features completely', detail: 'L2 shrinks weights very close to 0, yet rarely hits exact 0.00.' },
          { id: 'none', label: 'Neither — penalties only make weights grow larger', detail: 'Penalties actively punish oversized weights!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'l1';
          return {
            passed,
            headline: passed
              ? 'Yes — Lasso (L1) produces sparse models with exact zeros!'
              : 'Look at the lab at λ = 0.50: Ridge stays tiny non-zero while Lasso drops weak features to 0.',
            explanation:
              'Because L1 applies a constant tug toward zero even for tiny weights (while L2’s squared tug fades to zero near zero), L1 cleanly switches off irrelevant inputs.',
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
        Ridge (L2) vs. Lasso (L1) Shrinkage Lab
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-3.5">
        <div className="flex items-center gap-4 text-[11px] font-mono text-[#94A3B8]">
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#64748B]" />Raw</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#60A5FA]" />Ridge (L2)</span>
          <span className="inline-flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm bg-[#34D399]" />Lasso (L1)</span>
        </div>

        <div className="space-y-3">
          {RAW_WEIGHTS.map((item, idx) => {
            const rawAbs = Math.abs(item.val);
            const l2Abs = Math.abs(l2Weights[idx]);
            const l1Abs = Math.abs(l1Weights[idx]);
            const maxW = 2.4;
            return (
              <div key={item.name} className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#CBD5E1] font-medium">{item.name}</span>
                  <span className="font-mono text-[11px]">
                    <span className="text-[#94A3B8]">{item.val.toFixed(2)}</span>
                    {' · '}
                    <span className="text-[#93C5FD]">{l2Weights[idx].toFixed(2)}</span>
                    {' · '}
                    <span className={l1Abs === 0 ? 'text-[#FDA4AF] font-semibold' : 'text-[#6EE7B7]'}>
                      {l1Weights[idx].toFixed(2)}{l1Abs === 0 ? ' (OFF)' : ''}
                    </span>
                  </span>
                </div>
                <div className="space-y-0.5">
                  <div className="h-1.5 rounded bg-[#161E2E] overflow-hidden">
                    <div style={{ width: `${(rawAbs / maxW) * 100}%` }} className="h-full bg-[#64748B]/70" />
                  </div>
                  <div className="h-1.5 rounded bg-[#161E2E] overflow-hidden">
                    <div style={{ width: `${(l2Abs / maxW) * 100}%` }} className="h-full bg-[#60A5FA] transition-all duration-150" />
                  </div>
                  <div className="h-1.5 rounded bg-[#161E2E] overflow-hidden">
                    <div style={{ width: `${(l1Abs / maxW) * 100}%` }} className="h-full bg-[#34D399] transition-all duration-150" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l45-lam" className="text-[#FCD34D] font-medium">Penalty strength (λ)</label>
          <span className="font-mono text-white">{lambda.toFixed(2)}</span>
        </div>
        <input
          id="l45-lam"
          type="range"
          min={0.0}
          max={1.2}
          step={0.05}
          value={lambda}
          onChange={(e) => setLambda(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[{ label: 'weights', dims: [5], role: 'param' }]}
        operator="+ λ‖w‖"
        result={{ label: `${zerosL1} pruned`, dims: [5], role: 'output' }}
        caption="At λ = 0.50, Lasso snaps Paint Color & Mailbox ID cleanly to exact 0.00"
      />
    </div>
  );

  return { narrative, sandbox };
}
