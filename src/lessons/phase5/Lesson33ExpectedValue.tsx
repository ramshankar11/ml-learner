import { useMemo, useState } from 'react';
import { deterministicRand, expectedValue } from '../../math/phase5Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson33Content(props: Phase1LessonProps) {
  const [winProbPct, setWinProbPct] = useState(25);
  const [winPayoff, setWinPayoff] = useState(10);
  const [trials, setTrials] = useState(200);

  const pWin = winProbPct / 100;
  const pLose = 1 - pWin;
  const losePayoff = -2;
  const ev = expectedValue([winPayoff, losePayoff], [pWin, pLose]);

  // Deterministic running average curve illustrating Law of Large Numbers
  const path = useMemo(() => {
    const rand = deterministicRand(901 + winProbPct * 7 + winPayoff * 13);
    const out: Array<{ step: number; avg: number }> = [];
    let runningSum = 0;
    const stride = Math.max(1, Math.floor(trials / 60));
    for (let i = 1; i <= trials; i++) {
      runningSum += rand() < pWin ? winPayoff : losePayoff;
      if (i % stride === 0 || i === trials || i === 1) {
        out.push({ step: i, avg: runningSum / i });
      }
    }
    return out;
  }, [trials, pWin, winPayoff, winProbPct]);

  const finalAvg = path[path.length - 1]?.avg ?? ev;
  const yMin = Math.min(-4, ev - 4);
  const yMax = Math.max(winPayoff + 1, ev + 4);
  const tx = (s: number) => 36 + ((s - 1) / Math.max(1, trials - 1)) * 366;
  const ty = (v: number) => 210 - ((v - yMin) / (yMax - yMin)) * 184;

  const polyline = path.map((pt) => `${tx(pt.step).toFixed(1)},${ty(pt.avg).toFixed(1)}`).join(' ');

  const unfoldSteps = [
    {
      label: 'Weight each payoff by its exact chance',
      latex: `E[X] = (\\textcolor{#34D399}{${formatNum(pWin, 2)}} \\cdot \\$${winPayoff}) + (\\textcolor{#FB7185}{${formatNum(pLose, 2)}} \\cdot (-\\$2)) = \\textcolor{#FBBF24}{${ev >= 0 ? '+' : ''}\\$${formatNum(ev, 2)}}`,
      explanation: 'Even if you can never win literally $1.00 on a single spin, that is your average gain per round over the long run!',
      symbols: ['expectedValue'],
    },
    {
      label: 'Law of Large Numbers (LLN)',
      latex: `\\text{avg after } ${trials} \\text{ plays} = \\textcolor{#60A5FA}{${finalAvg >= 0 ? '+' : ''}\\$${formatNum(finalAvg, 2)}} \\to E[X]`,
      explanation: 'Early luck swings wildly—yet the more trials you average, the tighter the blue line hugs the amber expected value!',
      symbols: ['expectedValue'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Suppose a carnival wheel pays <strong>+${winPayoff}</strong> if it lands on emerald ({winProbPct}% chance) and costs you <strong>−$2</strong> otherwise ({100 - winProbPct}% chance). Should you play? You don’t need to guess—just compute its{' '}
          <MathSymbol symbolId="expectedValue" label="expected value (E[X])" />!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Early rounds jump wildly with luck (winning twice in a row makes it look amazing). Yet the <strong>Law of Large Numbers</strong> guarantees that after hundreds of rounds, your running average settles relentlessly onto the true amber line.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#FCD34D]">trial count</strong> from <span className="font-mono">20</span> up to <span className="font-mono">600</span> and watch the jagged blue running average flatten calmly onto the dashed amber expected-value line!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every average loss function in ML—including MSE, Entropy (expected surprise), and mini-batch gradient estimates—is literally an expected value computed over samples. Larger batches calm down noisy gradients thanks to the Law of Large Numbers!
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
          naiveWay="Judging a model or strategy after just 3 or 5 noisy trials."
          whyItBreaks="Small samples are dominated by random streaks. Without enough trials (or expected-value weighting), you mistake short-term luck for true skill."
          laterTopics="Directly unlocks Entropy & Cross-Entropy (Phase 6) and Mini-Batch SGD stability (Lesson 47)."
        />
      </section>

      <PredictChallenge
        lessonId={33}
        prompt="A game pays +$100 with a 10% chance and costs −$10 with a 90% chance. What is its expected value E[X] per play?"
        contextLine="Hint: (0.10 × 100) + (0.90 × −10)."
        correctId="plus1"
        options={[
          { id: 'plus1', label: '+$1 per play — barely profitable over many rounds!', detail: '10 − 9 = +1. One big win covers ten small losses.' },
          { id: 'minus10', label: '−$10 — because you lose 90% of the time', detail: 'Ignores how huge the rare +$100 win is!' },
          { id: 'plus45', label: '+$45 — halfway between −10 and +100', detail: 'Halfway assumes 50/50 odds, not 10/90!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'plus1';
          return {
            passed,
            headline: passed
              ? 'Yes — rare big payoffs balance frequent small losses!'
              : 'Weight each payoff by its exact probability: 0.10 × 100 + 0.90 × (−10).',
            explanation:
              'Expected value multiplies BOTH probability AND payoff size. That exact weighted-sum pattern builds Entropy (expected surprise) right in Phase 6!',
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
        Running Average & LLN Simulator
      </h3>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 235" className="w-full h-[230px] block">
          {/* Zero line */}
          {yMin <= 0 && yMax >= 0 && (
            <line x1="36" y1={ty(0)} x2="402" y2={ty(0)} stroke="#2B3B55" strokeWidth="1.2" />
          )}
          {/* True expected value dashed amber line */}
          <line x1="36" y1={ty(ev)} x2="402" y2={ty(ev)} stroke="#FBBF24" strokeWidth="2.2" strokeDasharray="6 4" />
          {/* Running average blue path */}
          <polyline fill="none" stroke="#60A5FA" strokeWidth="2.6" points={polyline} />
          <rect x="42" y="14" width="246" height="24" rx="5" fill="rgba(10,14,22,0.86)" />
          <text x="50" y="30" fill="#FCD34D" fontSize="11" fontFamily="JetBrains Mono, monospace">
            True E[X]: {ev >= 0 ? '+' : ''}${formatNum(ev, 2)} · Avg: {finalAvg >= 0 ? '+' : ''}${formatNum(finalAvg, 2)}
          </text>
          <text x="36" y="228" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Play 1
          </text>
          <text x="355" y="228" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Play {trials}
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l33-p" className="text-[#6EE7B7] font-medium">Win %</label>
            <span className="font-mono text-white">{winProbPct}%</span>
          </div>
          <input
            id="l33-p"
            type="range"
            min={5}
            max={60}
            step={5}
            value={winProbPct}
            onChange={(e) => setWinProbPct(Number(e.target.value))}
            style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l33-pay" className="text-[#FCD34D] font-medium">Win $</label>
            <span className="font-mono text-white">+${winPayoff}</span>
          </div>
          <input
            id="l33-pay"
            type="range"
            min={2}
            max={20}
            step={1}
            value={winPayoff}
            onChange={(e) => setWinPayoff(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l33-n" className="text-[#93C5FD] font-medium">Trials</label>
            <span className="font-mono text-white">{trials}</span>
          </div>
          <input
            id="l33-n"
            type="range"
            min={20}
            max={600}
            step={20}
            value={trials}
            onChange={(e) => setTrials(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'payoffs', dims: [2], role: 'input' }]}
        operator="E[X]"
        result={{ label: `${ev >= 0 ? '+' : ''}$${formatNum(ev, 2)}`, dims: [1], role: ev >= 0 ? 'output' : 'error' }}
        caption={`Gap between lucky sample and true average: $${formatNum(Math.abs(finalAvg - ev), 2)}`}
      />
    </div>
  );

  return { narrative, sandbox };
}
