import { useState } from 'react';
import {
  argmaxIndex,
  logSumExpStable,
  softmaxStable,
} from '../../math/phase6Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const LABELS = ['Cat', 'Dog', 'Fox'];

export function useLesson40Content(props: Phase1LessonProps) {
  const [logits, setLogits] = useState<[number, number, number]>([3.2, 1.5, 0.4]);
  const [temperature, setTemperature] = useState(1.0);
  const [hugeOffset, setHugeOffset] = useState(false);

  const displayLogits = hugeOffset ? logits.map((v) => v + 1000) : logits;
  const maxL = Math.max(...displayLogits);
  const probs = softmaxStable(displayLogits, temperature);
  const winnerIdx = argmaxIndex(probs);
  const lse = logSumExpStable(displayLogits.map((v) => v / temperature));
  const naiveOverflows = hugeOffset;

  const unfoldSteps = [
    {
      label: 'Stabilize first (subtract max), then divide by Temperature T',
      latex: `s_i = \\frac{z_i - \\max(z)}{\\textcolor{#FBBF24}{${formatNum(temperature, 2)}}} \\quad \\text{(biggest score becomes exact 0!)}`,
      explanation: hugeOffset
        ? 'Without subtracting max(z), e¹⁰⁰³ explodes to ∞ (NaN)! Max-shift guarantees identical percentages with zero overflow.'
        : 'Dividing by low T (<1) magnifies gaps; high T (>1) flattens gaps toward even.',
      symbols: ['softmax', 'temperature', 'logsumexp'],
    },
    {
      label: 'Exponentiate & normalize so shares add to 100%',
      latex: `p_i = \\frac{e^{s_i}}{\\sum e^{s_j}} \\Rightarrow [\\textcolor{#34D399}{${probs.map((p) => `${Math.round(p * 100)}%`).join(',\\;')}}]`,
      explanation: `Winner by argmax is #${winnerIdx} (${LABELS[winnerIdx]}), while Softmax keeps smooth shares for training!`,
      symbols: ['softmax', 'argmax'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine a model outputting raw messy scores (called <em>logits</em>) like <span className="font-mono">[3.2, 1.5, 0.4]</span> or negative values like <span className="font-mono">[−1, 2, 5]</span>. Picking only the winning slot index is hard <strong>argmax</strong>—great for declaring a final winner, yet useless for training because small score nudges produce zero smooth slope.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="softmax" label="Softmax" /> is the <em>soft, smooth cousin</em> of argmax: it raises <span className="font-mono">e</span> to each score (making every number safely positive and rewarding leaders), then divides by the sum so all slices total exactly <strong>100%</strong>. Crucially, subtracting the largest score <span className="font-mono">max(z)</span> first multiplies numerator and denominator by the exact same tiny constant—leaving probabilities <strong>100% unchanged</strong> while preventing <span className="font-mono">e¹⁰⁰⁰</span> overflow. Finally, dividing by <MathSymbol symbolId="temperature" label="temperature (T)" /> acts like heat in physics: cold (<span className="font-mono">T &lt; 1</span>) freezes odds onto the winner; hot (<span className="font-mono">T &gt; 1</span>) spreads odds evenly across creative runner-ups!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#FCD34D]">Temperature (T)</strong> down to <span className="font-mono">0.2</span> (winner steals ~100%!) and up to <span className="font-mono">4.0</span> (almost 33/33/33!). Then click <strong className="text-[#FDA4AF]">Test +1000 overflow</strong>—watch naive <span className="font-mono">eᶻ</span> crash into <span className="font-mono">NaN</span> while max-shifted Softmax stays identical and exact!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every LLM's "creativity / temperature" slider and every multi-class image classifier's final output head uses this exact max-shifted Softmax + temperature formula to choose probabilities cleanly.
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
          naiveWay="Using plain argmax directly during training—or exponentiating raw scores without subtracting max(z)."
          whyItBreaks="Argmax has zero slope almost everywhere (so gradients vanish!), and raw e¹⁰⁰⁰ overflows straight to ∞ / NaN in 64-bit math."
          laterTopics="Completes Phase 6! Launches straight into Classical ML (Phase 7) and Neural Output Heads (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={40}
        prompt="What happens to Softmax probabilities when you crank Temperature T very LOW (e.g., T = 0.1)?"
        contextLine="Hint: Dividing scores by 0.1 multiplies every gap between them by 10×!"
        correctId="sharp"
        options={[
          { id: 'flat', label: 'Flattens everyone toward equal 33% / 33% / 33%', detail: 'That happens at HIGH temperature (T → ∞), not low T!' },
          { id: 'sharp', label: 'Sharpens sharply onto the highest score (~100% winner)', detail: 'Acts almost identically to hard argmax!' },
          { id: 'neg', label: 'Turns probabilities negative', detail: 'eˣ is always strictly positive regardless of T!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'sharp';
          return {
            passed,
            headline: passed
              ? 'Yes — cold temperature freezes nearly 100% on the leader!'
              : 'Try sliding Temperature down to 0.25 in the lab to watch Cat spike!',
            explanation:
              'Low T amplifies score gaps so predictions become deterministic (greedy). High T shrinks score gaps so runner-up options stay in the running!',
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
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          Softmax, Temperature & Stability Lab
        </h3>
        <button
          type="button"
          onClick={() => setHugeOffset((v) => !v)}
          className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
            hugeOffset
              ? 'bg-[#FB7185]/18 border-[#FB7185]/50 text-[#FDA4AF]'
              : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1] hover:text-white'
          }`}
        >
          {hugeOffset ? '+1000 stress ON' : 'Test +1000 overflow'}
        </button>
      </div>

      {/* Live Output Probability Bars */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-3">
        {LABELS.map((label, i) => (
          <div key={label} className="space-y-1 text-xs">
            <div className="flex justify-between font-mono">
              <span className={i === winnerIdx ? 'text-[#6EE7B7] font-semibold' : 'text-[#CBD5E1]'}>
                {label} (raw z = {formatNum(displayLogits[i], 1)}) {i === winnerIdx ? '· argmax' : ''}
              </span>
              <span className="text-white tabular-nums">{formatNum(probs[i] * 100, 1)}%</span>
            </div>
            <div className="h-5 rounded-md bg-[#161E2E] overflow-hidden border border-[#243249]">
              <div
                style={{ width: `${probs[i] * 100}%` }}
                className={`h-full transition-all duration-150 ${
                  i === winnerIdx ? 'bg-[#34D399]/80' : 'bg-[#60A5FA]/65'
                }`}
              />
            </div>
          </div>
        ))}

        <div className="pt-2 border-t border-[#1E293B] flex flex-wrap justify-between gap-2 text-[11px] font-mono">
          <span className={naiveOverflows ? 'text-[#FDA4AF]' : 'text-[#94A3B8]'}>
            Naive exp(max): {naiveOverflows ? '∞ → NaN!' : formatNum(Math.exp(maxL), 1)}
          </span>
          <span className="text-[#6EE7B7]">
            Shifted LogSumExp: {formatNum(lse, 2)} (exact!)
          </span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l40-temp" className="text-[#FCD34D] font-medium">
            Temperature (T) — {temperature < 0.6 ? 'sharp / decisive' : temperature > 1.8 ? 'flat / playful' : 'balanced'}
          </label>
          <span className="font-mono text-white">{temperature.toFixed(2)}</span>
        </div>
        <input
          id="l40-temp"
          type="range"
          min={0.2}
          max={4.0}
          step={0.1}
          value={temperature}
          onChange={(e) => setTemperature(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        {LABELS.map((label, i) => (
          <div key={label} className="p-2.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1">
            <div className="flex justify-between">
              <label htmlFor={`l40-z${i}`} className="text-[#93C5FD]">{label}</label>
              <span className="font-mono text-white">{formatNum(logits[i], 1)}</span>
            </div>
            <input
              id={`l40-z${i}`}
              type="range"
              min={-2}
              max={5}
              step={0.2}
              value={logits[i]}
              onChange={(e) => {
                const next = [...logits] as [number, number, number];
                next[i] = Number(e.target.value);
                setLogits(next);
              }}
              style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        ))}
      </div>

      <ShapeBadge
        tokens={[{ label: 'logits', dims: [3], role: 'input' }]}
        operator="softmax"
        result={{ label: 'probs', dims: [3], role: 'output' }}
        caption="Always positive · sums cleanly to 100%"
      />
    </div>
  );

  return { narrative, sandbox };
}
