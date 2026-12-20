import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { mean, median } from '../../math/phase5Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const BASE_SALARIES = [44, 52, 54, 56, 57, 58, 59, 60, 62, 65, 72];

export function useLesson28Content(props: Phase1LessonProps) {
  const [outlier, setOutlier] = useState(75);
  const [bins, setBins] = useState(6);

  const data = [...BASE_SALARIES, outlier];
  const mu = mean(data);
  const med = median(data);
  const minV = Math.min(...data);
  const maxV = Math.max(...data);
  const span = Math.max(10, maxV - minV);
  const binWidth = span / bins;

  const counts = Array.from({ length: bins }, (_, i) => {
    const lo = minV + i * binWidth;
    const hi = i === bins - 1 ? maxV + 0.01 : lo + binWidth;
    return {
      label: `${Math.round(lo)}–${Math.round(hi)}k`,
      count: data.filter((v) => v >= lo && v < hi).length,
      lo,
      hi,
    };
  });
  const maxCount = Math.max(1, ...counts.map((c) => c.count));

  const unfoldSteps = [
    {
      label: 'Mean: balance point (add all, divide by count)',
      latex: `\\mu = \\frac{\\sum x_i}{${data.length}} = \\textcolor{#FB7185}{\\$${formatNum(mu, 1)}\\text{k}}`,
      explanation: `Dragging one person up to $${outlier}k yanks the average upward dramatically!`,
      symbols: ['meanMedian', 'sigma'],
    },
    {
      label: 'Median: exact middle person when sorted',
      latex: `\\tilde{x} = \\text{middle of sorted list} = \\textcolor{#34D399}{\\$${formatNum(med, 1)}\\text{k}}`,
      explanation: `Even if one billionaire sits at the right edge, 11 of 12 people barely moved—so the median barely budges!`,
      symbols: ['meanMedian'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Before feeding a messy spreadsheet of numbers into an AI model, you need to <em>see</em> its shape. A <strong>histogram</strong> sorts raw measurements into buckets (bins) and stacks bars so you can immediately spot where values pile up—and whether a weird lone outlier sits miles away from the crowd.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Why learn both <MathSymbol symbolId="meanMedian" label="mean vs. median" />? Imagine 11 coworkers earning ~$58k and one CEO earning $450k walking into the room. The <strong>mean</strong> jumps to ~$91k (nobody actually earns that!), while the <strong>median</strong> calmly stays at ~$59k.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#FDA4AF]">12th salary (outlier)</strong> slider all the way up to <span className="font-mono">$450k</span> and watch the coral mean arrow race across the histogram while the emerald median stays anchored inside the main cluster. Try changing the <strong>bin count</strong> too—too few hides details, too many adds noise!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Before training a house-price predictor or filling missing table values, engineers inspect histograms first. Filling missing skewed incomes with the <em>median</em> keeps one mansion from corrupting thousands of normal apartments.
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
          naiveWay="Staring at a single 'average' number without plotting the distribution first."
          whyItBreaks="Two completely different datasets (tight cluster vs. wild extremes, or two separate peaks) can share the exact same mean—leading to awful baselines and broken predictions."
          laterTopics="Sets up spread & z-scores (Lesson 29), Bell Curves & CLT (Lesson 30), and smart missing-data cleanup in real ML pipelines (Phase 7)."
        />
      </section>

      <PredictChallenge
        lessonId={28}
        prompt="A neighborhood has 9 regular homes priced around $300k and 1 mega-mansion priced at $10 million. Which summary number best describes a typical home?"
        contextLine="Hint: Ask which number moves least when one extreme mansion is added."
        correctId="median"
        options={[
          { id: 'mean', label: 'The mean (~$1.27M) — balances total dollars', detail: 'Over 4× higher than almost every home on the street!' },
          { id: 'median', label: 'The median (~$300k) — ignores extreme magnitude', detail: 'Reflects what 9 out of 10 families actually pay.' },
          { id: 'max', label: 'The maximum ($10M) — captures the full range', detail: 'Describes only one unusual house.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'median';
          return {
            passed,
            headline: passed
              ? 'Yes — the median refuses to be hijacked by one mansion!'
              : 'Watch how dramatically the coral mean jumps when you slide the outlier right.',
            explanation:
              'When data is heavily skewed with extreme outliers (incomes, house prices, page load times), the median reports the typical real-world case accurately.',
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
          Histogram & Outlier Tug-of-War
        </h3>
        <button
          type="button"
          onClick={() => {
            setOutlier(75);
            setBins(6);
          }}
          aria-label="Reset histogram"
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Histogram bars */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#FDA4AF] font-mono">Mean μ = ${formatNum(mu, 1)}k</span>
          <span className="text-[#6EE7B7] font-mono">Median x̃ = ${formatNum(med, 1)}k</span>
          <span className="text-[#94A3B8] font-mono">Gap: ${formatNum(Math.abs(mu - med), 1)}k</span>
        </div>

        <div className="h-[190px] flex items-end gap-2 pt-4 pb-1 border-b border-[#243249]">
          {counts.map((b, i) => {
            const pct = (b.count / maxCount) * 100;
            const hasOutlier = outlier >= b.lo && outlier < b.hi && outlier > 120;
            return (
              <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1">
                <span className="text-[10px] font-mono text-[#94A3B8] tabular-nums">
                  {b.count > 0 ? b.count : ''}
                </span>
                <div
                  style={{ height: `${Math.max(b.count > 0 ? 10 : 2, pct)}%` }}
                  className={`w-full rounded-t-md transition-all duration-200 ${
                    hasOutlier
                      ? 'bg-[#FB7185]/70 border border-[#FB7185]'
                      : b.count > 0
                      ? 'bg-[#60A5FA]/55 border border-[#60A5FA]/80'
                      : 'bg-[#182235]'
                  }`}
                />
              </div>
            );
          })}
        </div>

        <div className="flex gap-2">
          {counts.map((b, i) => (
            <div key={i} className="flex-1 text-center text-[10px] font-mono text-[#64748B] truncate">
              {b.label}
            </div>
          ))}
        </div>

        {/* Mean vs median visual ruler */}
        <div className="relative h-7 mt-2 rounded bg-[#111724] border border-[#1E293B]">
          <div
            style={{ left: `${Math.max(2, Math.min(98, ((med - minV) / span) * 100))}%` }}
            className="absolute top-0 bottom-0 w-1 bg-[#34D399] -translate-x-1/2 transition-all duration-200"
            title="Median"
          />
          <div
            style={{ left: `${Math.max(2, Math.min(98, ((mu - minV) / span) * 100))}%` }}
            className="absolute top-0 bottom-0 w-1 bg-[#FB7185] -translate-x-1/2 transition-all duration-200"
            title="Mean"
          />
        </div>
        <div className="flex justify-between text-[10px] text-[#64748B] font-mono">
          <span>${minV}k</span>
          <span>Emerald marker: Median · Coral marker: Mean</span>
          <span>${maxV}k</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l28-outlier" className="text-[#FDA4AF] font-medium">
              12th person’s salary (outlier)
            </label>
            <span className="font-mono text-white tabular-nums">${outlier}k</span>
          </div>
          <input
            id="l28-outlier"
            type="range"
            min={45}
            max={450}
            step={5}
            value={outlier}
            onChange={(e) => setOutlier(Number(e.target.value))}
            style={{ '--slider-accent': '#FB7185' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l28-bins" className="text-[#93C5FD] font-medium">
              Histogram bucket count
            </label>
            <span className="font-mono text-white tabular-nums">{bins} bins</span>
          </div>
          <input
            id="l28-bins"
            type="range"
            min={3}
            max={10}
            step={1}
            value={bins}
            onChange={(e) => setBins(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'salaries', dims: [12], role: 'input' }]}
        operator="summary"
        result={{ label: 'μ / x̃', dims: [1], role: 'output' }}
        caption={`Skew gap (mean − median) = $${formatNum(mu - med, 1)}k`}
      />
    </div>
  );

  return { narrative, sandbox };
}
