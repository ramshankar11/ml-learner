import { useState } from 'react';
import { formatNum } from '../../math/phase1Math';
import { logOdds, sigmoid } from '../../math/phase5Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson34Content(props: Phase1LessonProps) {
  const [pPct, setPPct] = useState(75);
  const p = pPct / 100;
  const odds = p / (1 - p);
  const lo = logOdds(p);
  const backP = sigmoid(lo);

  // Build smooth sigmoid curve SVG path
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const z = -6 + (i / 80) * 12;
    const x = 36 + ((z + 6) / 12) * 356;
    const y = 196 - sigmoid(z) * 162;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const activeX = 36 + ((Math.max(-6, Math.min(6, lo)) + 6) / 12) * 356;
  const activeY = 196 - p * 162;

  const unfoldSteps = [
    {
      label: 'Probability → Odds (yes vs. no ratio)',
      latex: `\\text{odds} = \\frac{${formatNum(p, 2)}}{1 - ${formatNum(p, 2)}} = \\textcolor{#FBBF24}{${formatNum(odds, 2)}} : 1`,
      explanation: 'At 50/50 odds equal 1:1. At 80% odds are 4:1. Notice unfavorable odds squash tightly between 0 and 1!',
      symbols: ['logOdds'],
    },
    {
      label: 'Take ln(odds) to stretch symmetrically (−∞ to +∞)',
      latex: `z = \\ln(${formatNum(odds, 2)}) = \\textcolor{#60A5FA}{${formatNum(lo, 2)}} \\quad \\Longleftrightarrow \\quad \\sigma(z) = \\textcolor{#34D399}{${formatNum(backP * 100, 0)}\\%}`,
      explanation: 'Notice 25% maps to −1.10 and 75% maps to +1.10—perfect mirror symmetry around zero!',
      symbols: ['logOdds', 'ln'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Probabilities live trapped inside a tiny box between 0 and 1. A straight line (<span className="font-mono">w·x + b</span>) doesn’t respect boxes—it shoots straight past 100% or below 0%!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Taking <MathSymbol symbolId="logOdds" label="log-odds ln(p/(1−p))" /> stretches that cramped 0-to-1 box symmetrically from −∞ to +∞ (50/50 = <strong>exact 0</strong>). And the S-shaped <strong>sigmoid curve</strong> bends any raw score right back inside 0%–100%!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#6EE7B7]">probability p</strong> to <span className="font-mono">20%</span>, note the log-odds value, then slide to <span className="font-mono">80%</span>—watch the exact same number flip sign! Also notice the vital StatQuest distinction: <strong>probability</strong> holds the rule fixed and predicts future data; <strong>likelihood</strong> holds the observed data fixed and scores different rules!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every binary classifier (spam vs. inbox, tumor vs. healthy) outputs raw unconstrained scores called <em>logits</em> (= log-odds), then passes them through the S-curve sigmoid to report honest 0%–100% probabilities.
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
          naiveWay="Fitting a straight unbounded line y = mx + b directly to 0/1 yes-or-no probabilities."
          whyItBreaks="A straight line proudly predicts nonsensical probabilities like 140% chance of rain or −25% chance of clicking an ad."
          laterTopics="Directly builds Maximum Likelihood (Lesson 35), Softmax (Lesson 40), and Logistic Regression (Lesson 43)."
        />
      </section>

      <PredictChallenge
        lessonId={34}
        prompt="If an 80% probability corresponds to a log-odds of +1.39, what is the log-odds of a 20% probability?"
        contextLine="Hint: Log-odds are perfectly mirror-symmetric around 50% (which equals 0)."
        correctId="neg"
        options={[
          { id: 'neg', label: '−1.39 — exact opposite sign!', detail: '1/4 is the reciprocal of 4, and ln(1/4) = −ln(4).' },
          { id: 'zero', label: '0.00 — halfway to negative infinity', detail: '0.00 is always exactly 50/50.' },
          { id: 'pos', label: '+0.25 — simply 1 divided by 4', detail: 'That is plain odds (0.25:1), before taking the log!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'neg';
          return {
            passed,
            headline: passed
              ? 'Yes — perfect symmetry around 50/50 (0)!'
              : 'Remember: logs turn reciprocals (4 vs 1/4) into opposite signs (+1.39 vs −1.39).',
            explanation:
              'That mirror symmetry is exactly why raw neural logits are so clean for optimization—positive votes push right, negative votes push left equally!',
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
        Log-Odds ⇄ Sigmoid Bridge
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 220" className="w-full h-[220px] block">
          {/* Grid */}
          <line x1="214" y1="22" x2="214" y2="196" stroke="#2B3B55" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="36" y1="115" x2="392" y2="115" stroke="#2B3B55" strokeWidth="1.2" strokeDasharray="4 4" />
          <line x1="36" y1="196" x2="392" y2="196" stroke="#334155" strokeWidth="1.2" />
          <line x1="36" y1="34" x2="392" y2="34" stroke="#334155" strokeWidth="1.2" strokeDasharray="3 4" />
          {/* Curve */}
          <polyline fill="none" stroke="#60A5FA" strokeWidth="3" points={pts.join(' ')} />
          {/* Guide lines */}
          <line x1={activeX} y1={196} x2={activeX} y2={activeY} stroke="#FBBF24" strokeWidth="1.5" strokeDasharray="4 3" />
          <line x1={36} y1={activeY} x2={activeX} y2={activeY} stroke="#34D399" strokeWidth="1.5" strokeDasharray="4 3" />
          <circle cx={activeX} cy={activeY} r={6.5} fill="#0A0E16" stroke="#FBBF24" strokeWidth="2.8" />
          <text x="10" y="38" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">100%</text>
          <text x="14" y="119" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">50%</text>
          <text x="20" y="199" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">0%</text>
          <text x="34" y="212" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">−6</text>
          <text x="210" y="212" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">0</text>
          <text x="382" y="212" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">+6</text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-2 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l34-p" className="text-[#6EE7B7] font-medium">Probability (p)</label>
          <span className="font-mono text-white tabular-nums">{pPct}%</span>
        </div>
        <input
          id="l34-p"
          type="range"
          min={2}
          max={98}
          step={1}
          value={pPct}
          onChange={(e) => setPPct(Number(e.target.value))}
          style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="text-[#94A3B8] block">Probability</span>
          <span className="font-mono text-[#6EE7B7] text-sm">{pPct}%</span>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="text-[#94A3B8] block">Odds (p / 1−p)</span>
          <span className="font-mono text-[#FCD34D] text-sm">{formatNum(odds, 2)}:1</span>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="text-[#94A3B8] block">Log-odds (logit)</span>
          <span className="font-mono text-[#93C5FD] text-sm">{lo >= 0 ? '+' : ''}{formatNum(lo, 2)}</span>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'logit z', dims: [1], role: 'input' }]}
        operator="σ(z)"
        result={{ label: `${pPct}%`, dims: [1], role: 'output' }}
        caption="Probability fixes rules; Likelihood tests rules against fixed data"
      />
    </div>
  );

  return { narrative, sandbox };
}
