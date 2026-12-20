import { useState } from 'react';
import { entropyBits, surprisalBits } from '../../math/phase6Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson37Content(props: Phase1LessonProps) {
  const [pHeadsPct, setPHeadsPct] = useState(50);
  const pH = pHeadsPct / 100;
  const pT = 1 - pH;
  const sH = surprisalBits(pH);
  const sT = surprisalBits(pT);
  const h = entropyBits([pH, pT]);

  // Build smooth binary entropy arch SVG
  const pts = Array.from({ length: 61 }, (_, i) => {
    const p = 0.01 + (i / 60) * 0.98;
    const val = entropyBits([p, 1 - p]);
    const x = 36 + p * 356;
    const y = 186 - val * 144;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const activeX = 36 + pH * 356;
  const activeY = 186 - h * 144;

  const unfoldSteps = [
    {
      label: 'Measure surprise of each outcome in bits (−log₂ p)',
      latex: `s(\\text{H}) = -\\log_2(${formatNum(pH, 2)}) = \\textcolor{#60A5FA}{${formatNum(sH, 2)}}, \\quad s(\\text{T}) = \\textcolor{#FBBF24}{${formatNum(sT, 2)}}`,
      explanation: 'Rare events (small p) pack huge surprise; sure things (p = 1) pack 0 bits of surprise!',
      symbols: ['log', 'entropy'],
    },
    {
      label: 'Entropy = expected (average) surprise per flip',
      latex: `H(p) = \\sum -p_i \\log_2(p_i) = \\textcolor{#34D399}{${formatNum(h, 3)} \\text{ bits}}`,
      explanation: 'Remember Expected Value (Lesson 33)? Literally E[surprise]! Peaks at 1.000 bit right at a fair 50/50 coin.',
      symbols: ['entropy', 'expectedValue'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          If someone texts you “the sun rose today,” how surprised are you? Zero! You already knew it with 100% certainty. If they text “it snowed in Miami,” you jump out of your chair—rare events carry huge <strong>surprise</strong>. Mathematicians measure that surprise as <span className="font-mono">−log₂(p)</span>: a <strong>1-in-2</strong> coin flip gives <span className="font-mono">1 bit</span>, a <strong>1-in-4</strong> card suit gives <span className="font-mono">2 bits</span>, and a <strong>1-in-8</strong> raffle ticket gives <span className="font-mono">3 bits</span>—literally the exact number of yes/no questions needed to narrow down the answer!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="entropy" label="Entropy H(p)" /> averages that surprise across all outcomes, weighted by how often each happens (Claude Shannon borrowed the word from physics’ measure of disorder in 1948). A two-headed trick coin has <strong>0.00 bits</strong> because nothing ever surprises you; a fair 50/50 coin peaks at <strong>1.00 bit</strong> because every single flip keeps you maximally guessing.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#6EE7B7]">coin chance P(Heads)</strong> from 50% toward either 98% or 2% and watch the emerald dot tumble straight down the arch toward <strong>0 bits</strong>. Then notice how the rare outcome’s surprise bar shoots sky-high!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Decision Trees pick the best yes/no question at every branch by choosing whichever split drops <em>entropy</em> (confusion) fastest—turning a messy 50/50 pile into pure, confident groups!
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
          naiveWay="Measuring surprise with raw percentage gap (1 − p) instead of −log₂(p)."
          whyItBreaks="Two independent coin flips (0.5 × 0.5 = 0.25) should ADD up to 2 bits of surprise—not 0.75. Only a logarithm turns multiplied probabilities into additive bits!"
          laterTopics="Directly builds Cross-Entropy & KL Divergence (Lesson 38), Mutual Information (Lesson 39), and Decision Trees (Lesson 50)."
        />
      </section>

      <PredictChallenge
        lessonId={37}
        prompt="Which coin produces the HIGHEST entropy (average confusion/surprise per flip)?"
        contextLine="Hint: When is it hardest to predict the next flip?"
        correctId="fair"
        options={[
          { id: 'heads', label: '99% Heads / 1% Tails — wild rare tails', detail: 'Tails is shocking, yet it barely ever happens—avg surprise is tiny!' },
          { id: 'fair', label: '50% Heads / 50% Tails — completely fair coin', detail: 'Zero edge to exploit → hits maximum 1.00 bit!' },
          { id: 'sure', label: '100% Heads — always heads', detail: 'Zero surprise ever → entropy is exact 0.00 bits!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'fair';
          return {
            passed,
            headline: passed
              ? 'Yes — 50/50 uncertainty hits the top of the entropy arch!'
              : 'Remember: entropy averages surprise across how often each side happens.',
            explanation:
              'On a 99/1 coin, 99% of flips are boringly predictable. On a fair 50/50 coin, you have zero clue every single time—1 full bit of uncertainty.',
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
        Surprise & Entropy Arch Lab
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 212" className="w-full h-[210px] block">
          <line x1="36" y1="186" x2="392" y2="186" stroke="#334155" strokeWidth="1.2" />
          <line x1="214" y1="36" x2="214" y2="186" stroke="#243249" strokeWidth="1.2" strokeDasharray="4 4" />
          <polyline fill="none" stroke="#34D399" strokeWidth="3" points={pts} />
          <circle cx={activeX} cy={activeY} r={7} fill="#0A0E16" stroke="#34D399" strokeWidth="3" />
          <rect x="104" y="10" width="212" height="22" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="210" y="25" textAnchor="middle" fill="#6EE7B7" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
            Entropy H = {h.toFixed(3)} bits (max 1.000)
          </text>
          <text x="34" y="202" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">0% H</text>
          <text x="196" y="202" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">50/50</text>
          <text x="364" y="202" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">100% H</text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l37-p" className="text-[#6EE7B7] font-medium">Chance of Heads P(H)</label>
          <span className="font-mono text-white">{pHeadsPct}% H · {100 - pHeadsPct}% T</span>
        </div>
        <input
          id="l37-p"
          type="range"
          min={1}
          max={99}
          step={1}
          value={pHeadsPct}
          onChange={(e) => setPHeadsPct(Number(e.target.value))}
          style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#93C5FD]">Surprise if Heads</span>
            <span className="font-mono text-white">{sH.toFixed(2)} bits</span>
          </div>
          <div className="h-2.5 rounded bg-[#182235] overflow-hidden">
            <div style={{ width: `${Math.min(100, (sH / 6.6) * 100)}%` }} className="h-full bg-[#60A5FA]" />
          </div>
        </div>
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <span className="text-[#FCD34D]">Surprise if Tails</span>
            <span className="font-mono text-white">{sT.toFixed(2)} bits</span>
          </div>
          <div className="h-2.5 rounded bg-[#182235] overflow-hidden">
            <div style={{ width: `${Math.min(100, (sT / 6.6) * 100)}%` }} className="h-full bg-[#FBBF24]" />
          </div>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'probs', dims: [2], role: 'input' }]}
        operator="H(p)"
        result={{ label: `${formatNum(h, 2)} bits`, dims: [1], role: 'output' }}
        caption="0 bits = predictable sure thing · 1 bit = maximum coin confusion"
      />
    </div>
  );

  return { narrative, sandbox };
}
