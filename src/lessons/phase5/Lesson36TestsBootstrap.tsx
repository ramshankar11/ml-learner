import { useMemo, useState } from 'react';
import { bootstrapMeans, mean, quantile } from '../../math/phase5Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const SAMPLE_SPEEDUPS = [12, 14, 15, 16, 17, 19, 21, 24, 26, 30];

export function useLesson36Content(props: Phase1LessonProps) {
  const [resamples, setResamples] = useState(400);
  const [seed, setSeed] = useState(42);
  const [flips, setFlips] = useState(6);

  const boot = useMemo(
    () => bootstrapMeans(SAMPLE_SPEEDUPS, resamples, seed),
    [resamples, seed]
  );
  const sorted = useMemo(() => [...boot].sort((a, b) => a - b), [boot]);
  const lo = quantile(sorted, 0.025);
  const hi = quantile(sorted, 0.975);
  const origMean = mean(SAMPLE_SPEEDUPS);

  // Two-sided fair-coin exact p-value for getting at least `flips` out of 10
  const comb = (n: number, k: number) => {
    let res = 1;
    for (let i = 1; i <= k; i++) res = (res * (n - i + 1)) / i;
    return res;
  };
  const extremeCount = Array.from({ length: 11 }, (_, k) => k)
    .filter((k) => Math.abs(k - 5) >= Math.abs(flips - 5))
    .reduce((acc, k) => acc + comb(10, k), 0);
  const pValue = extremeCount / Math.pow(2, 10);

  // Build 12 histogram bins over bootstrap means
  const minB = 13;
  const maxB = 26;
  const numBins = 12;
  const counts = Array.from({ length: numBins }, (_, i) => {
    const bLo = minB + (i / numBins) * (maxB - minB);
    const bHi = minB + ((i + 1) / numBins) * (maxB - minB);
    const count = boot.filter((v) => v >= bLo && v < bHi).length;
    const inCI = bHi > lo && bLo < hi;
    return { count, inCI };
  });
  const maxCount = Math.max(1, ...counts.map((c) => c.count));

  const unfoldSteps = [
    {
      label: 'p-value checks how rare pure luck would look',
      latex: `P(\\text{luck} \\ge ${flips}\\text{ of }10) = \\textcolor{${pValue < 0.05 ? '#34D399' : '#FB7185'}}{${formatNum(pValue, 3)}} \\quad (${pValue < 0.05 ? '< 0.05 unusual!' : '≥ 0.05 plausible luck'})`,
      explanation: 'Always computed assuming NOTHING special is happening (a completely fair coin).',
      symbols: ['pValue'],
    },
    {
      label: 'Bootstrap 95% confidence band from your own data',
      latex: `\\text{95\\% CI} = [\\textcolor{#60A5FA}{${formatNum(lo, 1)}},\\; \\textcolor{#60A5FA}{${formatNum(hi, 1)}}] \\quad (\\text{avg } ${formatNum(origMean, 1)})`,
      explanation: `Drawn by resampling your 10 scores with replacement ${resamples} times—zero bell-curve assumptions needed!`,
      symbols: ['bootstrap'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Your new AI model scores 2% higher on 50 test photos. Did you actually invent a smarter model—or did you just get a lucky shuffle? Two everyday safety checks answer that question:
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          The <MathSymbol symbolId="pValue" label="p-value" /> asks: <em>“If pure luck were running the show, how often would we see a streak this wild?”</em> Watch out for the #1 trap: <span className="font-mono">p = 0.03</span> does <strong>NOT</strong> mean “a 3% chance my idea is wrong”—it only measures how bizarre the data looks under pure chance! And <MathSymbol symbolId="bootstrap" label="bootstrapping" /> puts your own sample numbers into a virtual hat and redraws hundreds of fresh datasets to show how shaky your average really is.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          First slide <strong className="text-[#FDA4AF]">coin streak (out of 10)</strong> up to 9 or 10 and watch the exact p-value plunge below <span className="font-mono">0.05</span>. Then drag <strong className="text-[#93C5FD]">bootstrap resamples</strong> and hit <strong>Redraw</strong> to watch the 95% emerald band stay rock solid!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A/B tests and ML leaderboards rely on confidence intervals and p-values before shipping updates. And Random Forests (Phase 7) literally train hundreds of trees on <em>bootstrapped</em> copies of your dataset!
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
          naiveWay="Celebrating a +1.2% accuracy bump on a tiny test set without checking uncertainty."
          whyItBreaks="Test 20 random tweaks and pure luck alone will happily hand you one fake 'p < 0.05 winner' (p-hacking / multiple testing)!"
          laterTopics="Completes Phase 5! Sets up Information Theory & Loss Functions (Phase 6), Train/Val/Test splits (Lesson 41), and Random Forests (Lesson 50)."
        />
      </section>

      <PredictChallenge
        lessonId={36}
        prompt="If you test 20 completely useless model tweaks using p < 0.05 as your cutoff, roughly how many fake 'winners' will pure luck hand you?"
        contextLine="Hint: 0.05 means 1 in 20 experiments looks extreme purely by chance!"
        correctId="one"
        options={[
          { id: 'zero', label: 'Zero — p < 0.05 prevents all false discoveries', detail: 'Actually 5% false alarms still happen every time!' },
          { id: 'one', label: 'About 1 fake winner (5% of 20 = 1)', detail: 'That is why peeking and cherry-picking fool people constantly.' },
          { id: 'ten', label: 'About 10 fake winners', detail: 'Half would only happen with p < 0.50.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'one';
          return {
            passed,
            headline: passed
              ? 'Yes — 1 in 20 random checks crosses p < 0.05 automatically!'
              : 'Remember: a 5% threshold lets 1 out of every 20 flukes slip through.',
            explanation:
              'That is why real ML engineers hold out an untouched final test set and track confidence bands before claiming victory!',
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
          Luck Check & Bootstrap CI Lab
        </h3>
        <button
          type="button"
          onClick={() => setSeed((s) => s + 11)}
          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#161E2E] border border-[#26354E] text-[#CBD5E1] hover:text-white transition-colors"
        >
          Redraw hats
        </button>
      </div>

      {/* p-value strip */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-2.5 text-xs">
        <div className="flex justify-between items-center">
          <label htmlFor="l36-flips" className="text-[#CBD5E1] font-medium">
            Fair coin check: <span className="font-mono text-white">{flips}/10</span> heads
          </label>
          <span className={`font-mono font-semibold ${pValue < 0.05 ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
            p = {formatNum(pValue, 3)} {pValue < 0.05 ? '(unusual!)' : '(could be luck)'}
          </span>
        </div>
        <input
          id="l36-flips"
          type="range"
          min={5}
          max={10}
          step={1}
          value={flips}
          onChange={(e) => setFlips(Number(e.target.value))}
          style={{ '--slider-accent': pValue < 0.05 ? '#34D399' : '#FB7185' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      {/* Bootstrap histogram */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-3">
        <div className="flex justify-between text-xs font-mono">
          <span className="text-[#93C5FD]">95% Bootstrap CI: [{formatNum(lo, 1)}, {formatNum(hi, 1)}]</span>
          <span className="text-[#94A3B8]">{resamples} resamples</span>
        </div>
        <div className="h-[135px] flex items-end gap-1.5 border-b border-[#243249] pb-1">
          {counts.map((b, i) => (
            <div
              key={i}
              style={{ height: `${Math.max(4, (b.count / maxCount) * 100)}%` }}
              className={`flex-1 rounded-t transition-all duration-200 ${
                b.inCI
                  ? 'bg-[#34D399]/65 border border-[#34D399]'
                  : 'bg-[#334155]/60 border border-[#475569]'
              }`}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
          <span>13</span>
          <span>Emerald bars: middle 95% of resampled averages</span>
          <span>26</span>
        </div>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l36-boot" className="text-[#93C5FD] font-medium">Bootstrap hat redraws</label>
          <span className="font-mono text-white">{resamples}×</span>
        </div>
        <input
          id="l36-boot"
          type="range"
          min={50}
          max={800}
          step={50}
          value={resamples}
          onChange={(e) => setResamples(Number(e.target.value))}
          style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[{ label: 'sample', dims: [10], role: 'input' }]}
        operator="bootstrap"
        result={{ label: `${formatNum(lo, 1)}–${formatNum(hi, 1)}`, dims: [2], role: 'output' }}
        caption="Measures uncertainty honestly without assuming a bell curve"
      />
    </div>
  );

  return { narrative, sandbox };
}
