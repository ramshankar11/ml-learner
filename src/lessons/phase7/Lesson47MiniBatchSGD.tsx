import { useState } from 'react';
import { traceSgdPath } from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson47Content(props: Phase1LessonProps) {
  const [batchSize, setBatchSize] = useState(4);
  const fullPath = traceSgdPath(8, 22, 0.14);
  const batchPath = traceSgdPath(batchSize, 22, 0.14);

  const toX = (step: number) => 38 + (step / 22) * 356;
  const toY = (w: number) => 114 - w * 22;

  const fullPts = fullPath.map((w, t) => `${toX(t).toFixed(1)},${toY(w).toFixed(1)}`).join(' ');
  const batchPts = batchPath.map((w, t) => `${toX(t).toFixed(1)},${toY(w).toFixed(1)}`).join(' ');

  const modeName = batchSize === 1 ? 'Pure SGD (noisy & ultra-fast)' : batchSize === 8 ? 'Full Batch (smooth & slow)' : `Mini-Batch (B = ${batchSize})`;

  const unfoldSteps = [
    {
      label: 'Estimate the true slope using a shuffled handful B',
      latex: `\\hat{g} = \\frac{1}{\\textcolor{#FBBF24}{${batchSize}}} \\sum_{i \\in \\text{batch}} \\nabla L_i \\qquad (\\text{total } N = 8)`,
      explanation: 'At B = 1 you take lightning-fast yet bouncy guesses; at B = 8 you wait for all examples for a smooth exact slope.',
      symbols: ['miniBatch', 'expectedValue'],
    },
    {
      label: 'Tradeoff: memory speed & escape wobble vs. clean precision',
      latex: `\\text{Mode: } \\text{${modeName}} \\quad \\Rightarrow \\quad w_{22} = \\textcolor{#34D399}{${batchPath[22].toFixed(2)}}`,
      explanation: 'Notice how the average direction still points straight downhill toward w = 0 even with B = 1!',
      symbols: ['miniBatch'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine checking whether a giant 50-gallon pot of soup needs salt. You could drain and taste all 50 gallons before adding one pinch (<strong>Full-Batch Gradient Descent</strong>)—super accurate, hopelessly slow! Or you could taste 1 single drop (<strong>pure SGD, B = 1</strong>)—instant, yet wildly noisy if that drop happened to be pure pepper!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="miniBatch" label="Mini-Batch SGD" /> finds the genius middle ground: stir well, grab one clean spoonful (like 32, 64, or 256 shuffled examples), and take a fast, mostly accurate downhill step immediately. You run <em>thousands</em> of updates in the time Full-Batch takes just one!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#FCD34D]">Batch size (B)</strong> down to <strong>1</strong> to watch the emerald path bounce wildly around the smooth blue Full-Batch curve—then slide it up to <strong>4</strong> and <strong>8</strong> to see the jitter fade completely!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every modern LLM pre-training run slices trillions of text tokens into parallel GPU mini-batches—impossible to fit into memory all at once, and blazingly fast per step!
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
          naiveWay="Computing the exact gradient over all 10 million rows before changing weights once."
          whyItBreaks="A single step can take hours or crash GPU RAM—while Mini-Batch SGD updates weights thousands of times per minute."
          laterTopics="Combines with Momentum & Adam in Phase 8 neural training loops across multi-dimensional tensor batches."
        />
      </section>

      <PredictChallenge
        lessonId={47}
        prompt="Compared to Full-Batch Gradient Descent, what happens when you switch to a small Mini-Batch (e.g., B = 16 out of 1,000,000 rows)?"
        contextLine="Hint: Think about the emerald curve vs. the blue curve in the lab."
        correctId="fast"
        options={[
          { id: 'fast', label: 'Each step is dramatically faster and slightly noisier, yet averages downhill', detail: 'Healthy wobble can even nudge weights out of shallow traps!' },
          { id: 'never', label: 'The model stops moving downhill completely', detail: 'Because batches are shuffled, the expected slope still points straight downhill.' },
          { id: 'ram', label: 'It requires 100× MORE GPU memory per step', detail: 'Small batches slash GPU memory use dramatically!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'fast';
          return {
            passed,
            headline: passed
              ? 'Yes — fast noisy spoonfuls beat waiting forever for the entire pot!'
              : 'Slide B down to 1 in the lab: notice it bounces yet still dives toward target w = 0.',
            explanation:
              'Shuffling makes each mini-batch an unbiased estimate of the true gradient, unlocking both GPU speed and natural regularization noise.',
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
        Full-Batch vs. Mini-Batch Wobble Lab
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 218" className="w-full h-[214px] block">
          {/* Optimal w = 0 target */}
          <line x1="38" y1={toY(0)} x2="394" y2={toY(0)} stroke="#334155" strokeWidth="1.2" strokeDasharray="4 4" />
          <text x="42" y={toY(0) + 14} fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">target w = 0</text>

          {/* Full batch smooth blue */}
          <polyline fill="none" stroke="#60A5FA" strokeWidth="2.4" strokeOpacity="0.85" points={fullPts} />
          {/* Selected batch emerald */}
          <polyline fill="none" stroke="#34D399" strokeWidth="2.6" points={batchPts} />
          {batchPath.map((w, t) => (
            <circle key={`mb-${t}`} cx={toX(t)} cy={toY(w)} r={2.8} fill="#34D399" />
          ))}

          <rect x="44" y="8" width="280" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="52" y="23" fill="#CBD5E1" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            <tspan fill="#93C5FD">━ Full (B=8)</tspan> · <tspan fill="#6EE7B7">━ Current (B={batchSize})</tspan>
          </text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l47-b" className="text-[#FCD34D] font-medium">Mini-batch size (B out of 8 samples)</label>
          <span className="font-mono text-white">B = {batchSize}</span>
        </div>
        <input
          id="l47-b"
          type="range"
          min={1}
          max={8}
          step={1}
          value={batchSize}
          onChange={(e) => setBatchSize(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[{ label: 'batch', dims: [batchSize, 'd'], role: 'input' }]}
        operator="mean ∇L"
        result={{ label: 'step Δw', dims: ['d'], role: 'output' }}
        caption="B = 1 (pure SGD) bounces wildly · B = 8 (full batch) glides smooth"
      />
    </div>
  );

  return { narrative, sandbox };
}
