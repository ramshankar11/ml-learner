import { useState } from 'react';
import { bernoulliLogLikelihood } from '../../math/phase5Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson35Content(props: Phase1LessonProps) {
  const [heads, setHeads] = useState(7);
  const totalFlips = 10;
  const [guessP, setGuessP] = useState(0.5);

  const bestP = heads / totalFlips;
  const currentLL = bernoulliLogLikelihood(heads, totalFlips, guessP);
  const bestLL = bernoulliLogLikelihood(heads, totalFlips, Math.max(0.02, Math.min(0.98, bestP)));

  // Build log-likelihood curve across p in [0.05, 0.95]
  const samples = Array.from({ length: 65 }, (_, i) => {
    const p = 0.04 + (i / 64) * 0.92;
    return { p, ll: bernoulliLogLikelihood(heads, totalFlips, p) };
  });
  const minLL = Math.min(...samples.map((s) => s.ll), -22);
  const maxLL = Math.max(...samples.map((s) => s.ll), -1) + 0.8;

  const tx = (p: number) => 38 + p * 356;
  const ty = (ll: number) => 198 - ((ll - minLL) / (maxLL - minLL)) * 164;
  const polyline = samples.map((s) => `${tx(s.p).toFixed(1)},${ty(s.ll).toFixed(1)}`).join(' ');

  const unfoldSteps = [
    {
      label: 'Log turns multiplied coin flips into clean addition',
      latex: `\\ln L(p) = ${heads}\\ln(p) + ${totalFlips - heads}\\ln(1-p) = \\textcolor{#60A5FA}{${formatNum(currentLL, 2)}}`,
      explanation: 'Remember Phase 1 (Overflow & Logs)? Adding log-probabilities avoids underflow to zero while keeping the EXACT same peak!',
      symbols: ['mle', 'log'],
    },
    {
      label: 'Slide knob p until the curve hits its peak',
      latex: `\\hat{p}_{\\text{MLE}} = \\arg\\max_p \\ln L(p) = \\frac{${heads}}{${totalFlips}} = \\textcolor{#34D399}{${formatNum(bestP, 2)}}`,
      explanation: `At your current guess p = ${formatNum(guessP, 2)}, log-likelihood is ${formatNum(currentLL, 2)} (gap from peak: ${formatNum(Math.abs(bestLL - currentLL), 2)}).`,
      symbols: ['mle', 'argmax'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          You flip a mystery coin 10 times and get <strong>7 heads and 3 tails</strong>. Could it be a fair coin (50/50)? Sure, maybe. What knob setting makes your <em>actual observed flips</em> look the least surprising?
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="mle" label="Maximum Likelihood (MLE)" /> defines the best knob value as the one that maximizes the likelihood; here calculus finds the peak—here, <span className="font-mono text-[#6EE7B7]">p = 0.70</span>!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#FCD34D]">coin bias knob (p)</strong> left and right until the amber dot sits right on the emerald peak! Then change how many heads you observed (1–9) and watch the entire likelihood mountain slide to match your evidence.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Logistic regression and next-token prediction commonly use MLE; least-squares regression is MLE under independent Gaussian errors of constant variance (flipped upside down as <em>minimizing</em> negative log-likelihood)!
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
          naiveWay="Multiplying raw probabilities directly (0.7 × 0.7 × 0.3 × …) across thousands of training examples."
          whyItBreaks="Multiplying 1,000 numbers smaller than 1 collapses to exact 0.0 inside computer memory (underflow). Taking the log keeps numbers clean AND preserves the exact same peak!"
          laterTopics="Directly unlocks Cross-Entropy Loss (Lesson 38), Logistic Regression (Lesson 43), and every neural training loop (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={35}
        prompt="If you flip a coin 10 times and observe 8 heads and 2 tails, which parameter p maximizes the likelihood of that data?"
        contextLine="Hint: What coin bias makes 8/10 heads feel least surprising?"
        correctId="0.8"
        options={[
          { id: '0.5', label: 'p = 0.50 — assume fair until proven otherwise', detail: 'Actually gives a lower likelihood score than 0.80!' },
          { id: '0.8', label: 'p = 0.80 — matches the observed 8/10 proportion', detail: 'Sits right at the peak where derivative = 0!' },
          { id: '1.0', label: 'p = 1.00 — always heads', detail: 'Seeing 2 tails becomes completely IMPOSSIBLE (likelihood = 0)!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '0.8';
          return {
            passed,
            headline: passed
              ? 'Yes — MLE picks the parameter matching the observed data best!'
              : 'Remember: p = 1.0 makes those 2 tails impossible (−∞ log-likelihood).',
            explanation:
              'Setting the derivative of log-likelihood to 0 gives p = k / n = 0.80—the single highest point on the hill!',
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
        Peak-Finder Likelihood Lab
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 220" className="w-full h-[220px] block">
          {/* Curve */}
          <polyline fill="none" stroke="#60A5FA" strokeWidth="3" points={polyline} />
          {/* Optimal vertical line */}
          <line x1={tx(bestP)} y1="24" x2={tx(bestP)} y2="198" stroke="#34D399" strokeWidth="1.6" strokeDasharray="5 4" />
          <circle cx={tx(bestP)} cy={ty(bestLL)} r={5} fill="#34D399" />
          {/* User's current guess dot */}
          <circle cx={tx(guessP)} cy={ty(currentLL)} r={7} fill="#0A0E16" stroke="#FBBF24" strokeWidth="3" />
          <rect x="44" y="14" width="222" height="24" rx="5" fill="rgba(10,14,22,0.85)" />
          <text x="52" y="30" fill="#E6EBF5" fontSize="11" fontFamily="JetBrains Mono, monospace">
            ln L({formatNum(guessP, 2)}) = {formatNum(currentLL, 2)} · peak: {formatNum(bestP, 2)}
          </text>
          <text x="38" y="213" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">p=0</text>
          <text x="202" y="213" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">p=0.5</text>
          <text x="374" y="213" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">p=1</text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l35-guess" className="text-[#FCD34D] font-medium">Your coin guess (p)</label>
            <span className="font-mono text-white">{formatNum(guessP, 2)}</span>
          </div>
          <input
            id="l35-guess"
            type="range"
            min={0.05}
            max={0.95}
            step={0.05}
            value={guessP}
            onChange={(e) => setGuessP(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l35-heads" className="text-[#6EE7B7] font-medium">Observed heads (of 10)</label>
            <span className="font-mono text-white">{heads} / 10</span>
          </div>
          <input
            id="l35-heads"
            type="range"
            min={1}
            max={9}
            step={1}
            value={heads}
            onChange={(e) => setHeads(Number(e.target.value))}
            style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: `${heads}H ${10 - heads}T`, dims: [10], role: 'input' }]}
        operator="argmax ln L"
        result={{ label: `p=${formatNum(bestP, 2)}`, dims: [1], role: 'output' }}
        caption="Maximizing log-likelihood = minimizing negative log-loss"
      />
    </div>
  );

  return { narrative, sandbox };
}
