import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { mean, stdDev, variance, zScore } from '../../math/phase5Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const BASE = [-3, -1, 0, 1, 3];

export function useLesson29Content(props: Phase1LessonProps) {
  const [spread, setSpread] = useState(1.2);
  const [probe, setProbe] = useState(2.5);
  const [useBessel, setUseBessel] = useState(false);

  const values = BASE.map((v) => Number((50 + v * spread * 5).toFixed(1)));
  const mu = mean(values);
  const v = variance(values, useBessel);
  const sd = stdDev(values, useBessel);
  const sdN = stdDev(values, false);
  const sdN1 = stdDev(values, true);
  const probeVal = Number((50 + probe * 5).toFixed(1));
  const z = zScore(probeVal, values, useBessel);

  const minX = 20;
  const maxX = 80;
  const toPct = (x: number) => Math.max(2, Math.min(98, ((x - minX) / (maxX - minX)) * 100));

  const unfoldSteps = [
    {
      label: `Measure average squared distance (${useBessel ? 'sample N−1' : 'population N'})`,
      latex: `${useBessel ? 's' : '\\sigma'}^2 = \\frac{\\sum (x_i - \\mu)^2}{${useBessel ? 'N - 1' : 'N'}} = \\textcolor{#FBBF24}{${formatNum(v, 1)}}, \\quad ${useBessel ? 's' : '\\sigma'} = \\sqrt{${formatNum(v,3)}} = \\textcolor{#FBBF24}{${formatNum(sd, 2)}}`,
      explanation: `The same five points give standard deviation ${formatNum(sdN, 2)} with N and ${formatNum(sdN1, 2)} with N−1. The latter corrects bias in estimated variance under independent, identical sampling.`,
      symbols: ['varianceStd', 'sigma'],
    },
    {
      label: 'Standardize any point onto the universal z-score ruler',
      latex: `z = \\frac{${formatNum(probeVal, 1)} - ${formatNum(mu, 1)}}{${formatNum(sd, 2)}} = \\textcolor{#60A5FA}{${formatNum(z, 2)}}`,
      explanation: 'Tells you how many typical spread-steps away from average this reading sits—unit-free!',
      symbols: ['zScore'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Two basketball players both average 20 points a game. Player A scores 19–21 every single night; Player B swings wildly between 4 points and 36 points. Knowing only the average hides who you can trust!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="varianceStd" label="Variance & std dev (σ)" /> measure that wobble around average. And dividing by <span className="font-mono">σ</span> turns any raw number into a fair <MathSymbol symbolId="zScore" label="z-score" />—so comparing house price ($500,000) with bedroom count (3) puts both on one clean ruler!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#FCD34D]">spread multiplier</strong> wider and watch the glowing ±1σ band expand around the center. Toggle between <strong>N−1 (sample)</strong> and <strong>N (population)</strong> to compare estimating variance from a sample with describing this list.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Gradient descent struggles miserably on unscaled tables where salary ranges 0–200,000 and age ranges 18–80. Standardizing nonconstant features often helps optimization, but correlations can still make the loss landscape narrow.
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
          naiveWay="Feeding raw mixed-unit columns (dollars, inches, percentages) straight into ML distance or gradient models."
          whyItBreaks="A column with huge raw numbers ($100,000) dominates Euclidean distance and gradients, silencing small-number columns (0–1) completely."
          laterTopics="Directly powers Bell Curves (Lesson 30), Correlation (Lesson 31), k-NN/SVMs, PCA (Phase 7), and LayerNorm/BatchNorm (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={29}
        prompt="Why do statistics libraries divide sample variance by (N − 1) instead of N?"
        contextLine="Hint: A small sample's own average sits closer to its own dots than the true population average does."
        correctId="underest"
        options={[
          { id: 'underest', label: 'Dividing by N slightly underestimates the true spread', detail: 'Using N−1 corrects that downward bias on small samples!' },
          { id: 'zero', label: 'Because dividing by N always gives zero', detail: 'Only when every dot is identical.' },
          { id: 'biggerMean', label: 'To make the average (mean) bigger', detail: 'Mean still divides by plain N, never N−1.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'underest';
          return {
            passed,
            headline: passed
              ? 'Exactly — Bessel’s correction (N−1) fixes the downward bias!'
              : 'Compare the two denominators over repeated samples.',
            explanation:
              'Since your sample mean is chosen specifically to minimize squared distance to your sampled points, dividing by N tends to understate population variance on average. Dividing by N−1 removes that bias under independent, identically distributed sampling.',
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
          Spread & z-Score Ruler Lab
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setUseBessel(true)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              useBessel
                ? 'bg-[#FBBF24]/18 border-[#FBBF24]/50 text-[#FCD34D]'
                : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            Sample (N−1)
          </button>
          <button
            type="button"
            onClick={() => setUseBessel(false)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              !useBessel
                ? 'bg-[#FBBF24]/18 border-[#FBBF24]/50 text-[#FCD34D]'
                : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
            }`}
          >
            Pop (N)
          </button>
          <button
            type="button"
            onClick={() => {
              setSpread(1.2);
              setProbe(2.5);
              setUseBessel(false);
            }}
            aria-label="Reset spread lab"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-5 space-y-6">
        <p className="text-sm text-[#c7daf0]">Lab values [{values.join(', ')}]. Both modes use these same five values. The hand example uses three different values.</p>
        <div className="flex flex-wrap gap-2 justify-between text-xs font-mono">
          <span className="text-[#FCD34D]">std dev {useBessel ? 's' : 'σ'} = {formatNum(sd, 2)}</span>
          <span className="text-[#94A3B8]">
            N−1: {formatNum(sdN1, 2)} vs N: {formatNum(sdN, 2)}
          </span>
        </div>

        {/* Visual number line with ±1σ band and probe dot */}
        <div className="relative h-24 flex items-center">
          <div className="w-full h-0.5 bg-[#334155]" />
          {/* ±1σ shaded band */}
          <div
            style={{
              left: `${toPct(mu - sd)}%`,
              width: `${Math.max(2, toPct(mu + sd) - toPct(mu - sd))}%`,
            }}
            className="absolute h-10 rounded-lg bg-[#FBBF24]/16 border border-[#FBBF24]/45 transition-all duration-150"
          />
          {/* Mean center line */}
          <div
            style={{ left: `${toPct(mu)}%` }}
            className="absolute h-14 w-0.5 bg-[#34D399] -translate-x-1/2"
          />
          {/* Data dots */}
          {values.map((val, i) => (
            <div
              key={i}
              style={{ left: `${toPct(val)}%` }}
              className="absolute w-3.5 h-3.5 rounded-full bg-[#E6EBF5] border-2 border-[#0A0E16] -translate-x-1/2 transition-all duration-150"
              title={`x = ${val}`}
            />
          ))}
          {/* Probe dot */}
          <div
            style={{ left: `${toPct(probeVal)}%` }}
            className="absolute -top-1 flex flex-col items-center -translate-x-1/2 transition-all duration-150"
          >
            <span className="px-1.5 py-0.5 rounded bg-[#60A5FA]/20 border border-[#60A5FA]/50 text-[10px] font-mono text-[#93C5FD] whitespace-nowrap">
              z = {formatNum(z, 2)}
            </span>
            <div className="w-3.5 h-3.5 mt-2 rounded-full bg-[#60A5FA] border-2 border-white" />
          </div>
        </div>

        <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
          <span>20</span>
          <span>Mean 50 · Amber band extends one standard deviation each way</span>
          <span>80</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l29-spread" className="text-[#FCD34D] font-medium">Data spread</label>
            <span className="font-mono text-white tabular-nums">{formatNum(spread, 1)}×</span>
          </div>
          <input
            id="l29-spread"
            type="range"
            min={0.4}
            max={1.8}
            step={0.1}
            value={spread}
            onChange={(e) => setSpread(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l29-probe" className="text-[#93C5FD] font-medium">Probe reading (blue dot)</label>
            <span className="font-mono text-white tabular-nums">{formatNum(probeVal, 1)}</span>
          </div>
          <input
            id="l29-probe"
            type="range"
            min={-5}
            max={5}
            step={0.5}
            value={probe}
            onChange={(e) => setProbe(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'x', dims: [5], role: 'input' }]}
        operator="(x−μ)/s"
        result={{ label: 'z', dims: [5], role: 'output' }}
        caption={`Same shape, fair ruler: centered at 0 with spread 1`}
      />
    </div>
  );

  return { narrative, sandbox };
}
