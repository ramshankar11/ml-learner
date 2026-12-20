import { useMemo, useState } from 'react';
import { correlation, covariance, deterministicRand } from '../../math/phase5Math';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

type PatternMode = 'positive' | 'negative' | 'curve' | 'noise';

export function useLesson31Content(props: Phase1LessonProps) {
  const [mode, setMode] = useState<PatternMode>('positive');
  const [noise, setNoise] = useState(0.4);

  const pts = useMemo(() => {
    const rand = deterministicRand(77);
    return Array.from({ length: 24 }, (_, i) => {
      const x = -2.4 + (i / 23) * 4.8;
      const jitter = (rand() - 0.5) * 2.8 * noise;
      let y = 0;
      if (mode === 'positive') y = 0.85 * x + jitter;
      else if (mode === 'negative') y = -0.85 * x + jitter;
      else if (mode === 'curve') y = 0.45 * x * x - 1.2 + jitter * 0.4;
      else y = (rand() - 0.5) * 4.2;
      return { x, y };
    });
  }, [mode, noise]);

  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const cov = covariance(xs, ys);
  const r = correlation(xs, ys);

  const unfoldSteps = [
    {
      label: 'Covariance checks if x and y move together',
      latex: `\\text{cov}(x, y) = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{N-1} = \\textcolor{#FBBF24}{${formatNum(cov, 2)}}`,
      explanation: 'Works like a centered Dot Product (Lesson 10)! Yet its raw size depends on units (dollars vs. cents).',
      symbols: ['dot', 'correlation'],
    },
    {
      label: 'Divide by both spreads to get clean Correlation r',
      latex: `r = \\frac{\\text{cov}(x, y)}{s_x \\cdot s_y} = \\textcolor{#34D399}{${formatNum(r, 2)}} \\in [-1, +1]`,
      explanation: 'Literally Cosine Similarity (Lesson 11) on centered columns—always locked cleanly between −1 and +1!',
      symbols: ['correlation', 'cosine'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Does studying more raise test scores? Do taller people weigh more? <MathSymbol symbolId="correlation" label="Correlation (r)" /> scores how tightly two lists rise and fall along a straight line: <strong>+1</strong> moves in lockstep, <strong>0</strong> shows no straight line, and <strong>−1</strong> drops cleanly opposite.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Two huge traps catch beginners: first, correlation only sees <em>straight</em> lines (click <strong>U-curve</strong> to see a perfect pattern score <span className="font-mono">r ≈ 0</span>!). Second, moving together never proves cause-and-effect—ice cream sales and sunburns both spike in July simply because of hot weather!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Click between <strong>Positive</strong>, <strong>Negative</strong>, <strong>U-curve</strong>, and <strong>Random</strong>. On Positive/Negative, drag the <strong className="text-[#FCD34D]">noise slider</strong> up and watch <span className="font-mono text-[#6EE7B7]">r</span> fade toward 0!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Before training a predictor, data scientists check feature correlations to drop duplicate columns (e.g., height in inches AND centimeters) and catch sneaky “data leakage” where an input accidentally reveals the answer.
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
          naiveWay="Assuming correlation r = 0 means two columns have zero relationship—or r = 0.9 proves X causes Y."
          whyItBreaks="A crisp U-shaped relationship has near-zero straight correlation yet huge predictive power, while hidden third causes create fake correlations everywhere."
          laterTopics="Directly builds PCA covariance matrices (Phase 7) and Mutual Information for nonlinear clues (Lesson 39)."
        />
      </section>

      <PredictChallenge
        lessonId={31}
        prompt="Suppose a plot of dots forms a PERFECT smooth U-shape (y = x²). What will its correlation coefficient r be?"
        contextLine="Hint: Correlation only measures straight-line tilt—left half tilts down, right half tilts up!"
        correctId="zero"
        options={[
          { id: 'one', label: '+1.0 — because it is a perfect smooth formula', detail: 'Actually correlation only detects straight lines, not curves!' },
          { id: 'zero', label: 'Near 0.0 — left drop cancels right climb', detail: 'Huge nonlinear pattern, zero linear slope!' },
          { id: 'neg', label: '−1.0 — because it drops near zero', detail: 'The right half climbs right back up!' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'zero';
          return {
            passed,
            headline: passed
              ? 'Yes — click U-curve in the lab to see r sit right near 0!'
              : 'Remember: straight-line correlation cannot bend around a parabola.',
            explanation:
              'Never throw away a feature based purely on r ≈ 0! Always plot the scatter points first—nonlinear curves carry tons of signal.',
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
          Scatter & Correlation Explorer
        </h3>
        <div className="flex flex-wrap gap-1.5">
          {([
            ['positive', 'Positive'],
            ['negative', 'Negative'],
            ['curve', 'U-curve'],
            ['noise', 'Random'],
          ] as Array<[PatternMode, string]>).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMode(id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                mode === id
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 260" className="w-full h-[250px] block">
          {/* Axes */}
          <line x1="28" y1="130" x2="396" y2="130" stroke="#243249" strokeWidth="1.2" />
          <line x1="210" y1="18" x2="210" y2="242" stroke="#243249" strokeWidth="1.2" />
          {/* Trend line for linear modes */}
          {mode !== 'curve' && (
            <line
              x1={40}
              y1={130 - r * -2.2 * 38}
              x2={380}
              y2={130 - r * 2.2 * 38}
              stroke="#34D399"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
          )}
          {/* Dots */}
          {pts.map((p, i) => (
            <circle
              key={i}
              cx={210 + p.x * 66}
              cy={130 - p.y * 38}
              r={5}
              fill="#60A5FA"
              fillOpacity={0.9}
              stroke="#0A0E16"
              strokeWidth="1.5"
            />
          ))}
          <rect x="34" y="20" width="160" height="24" rx="5" fill="rgba(10,14,22,0.85)" />
          <text x="42" y="36" fill="#6EE7B7" fontSize="12" fontFamily="JetBrains Mono, monospace">
            r = {formatNum(r, 2)} · cov = {formatNum(cov, 2)}
          </text>
        </svg>
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5 text-xs">
        <div className="flex justify-between">
          <label htmlFor="l31-noise" className="text-[#FCD34D] font-medium">Random scatter noise</label>
          <span className="font-mono text-white tabular-nums">{formatNum(noise, 1)}</span>
        </div>
        <input
          id="l31-noise"
          type="range"
          min={0}
          max={1.6}
          step={0.1}
          value={noise}
          onChange={(e) => setNoise(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[{ label: '(x, y)', dims: [24, 2], role: 'input' }]}
        operator="corr"
        result={{ label: `r=${formatNum(r, 2)}`, dims: [1], role: 'output' }}
        caption={mode === 'curve' ? 'Strong pattern, yet straight-line r ≈ 0!' : 'Unit-free straight-line lockstep score'}
      />
    </div>
  );

  return { narrative, sandbox };
}
