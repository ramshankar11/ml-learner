import { useState } from 'react';
import {
  fitLinearRegression,
  mseForLine,
  r2ForLine,
  type Point2D,
} from '../../math/phase7Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const HOUSE_DATA: Point2D[] = [
  { x: 1.0, y: 2.1 },
  { x: 1.6, y: 3.1 },
  { x: 2.2, y: 3.4 },
  { x: 2.9, y: 4.9 },
  { x: 3.5, y: 5.2 },
  { x: 4.1, y: 6.7 },
  { x: 4.8, y: 6.9 },
];

export function useLesson42Content(props: Phase1LessonProps) {
  const best = fitLinearRegression(HOUSE_DATA);
  const [slope, setSlope] = useState(0.6);
  const [intercept, setIntercept] = useState(2.2);

  const mse = mseForLine(HOUSE_DATA, slope, intercept);
  const r2 = r2ForLine(HOUSE_DATA, slope, intercept);

  const toX = (x: number) => 42 + (x / 5.5) * 356;
  const toY = (y: number) => 222 - (y / 8.5) * 194;

  const unfoldSteps = [
    {
      label: 'Line prediction in matrix/vector form',
      latex: `\\hat{y} = \\textcolor{#FBBF24}{${slope.toFixed(2)}}x + \\textcolor{#FBBF24}{${intercept.toFixed(2)}} \\quad (\\text{optimal: } ${best.slope.toFixed(2)}x + ${best.intercept.toFixed(2)})`,
      explanation: 'Every dot produces a vertical error gap (residual) yᵢ − ŷᵢ between reality and the line.',
      symbols: ['leastSquares'],
    },
    {
      label: 'Average squared box area (MSE) & explained variance (R²)',
      latex: `\\text{MSE} = \\textcolor{#FB7185}{${mse.toFixed(2)}}, \\qquad R^2 = \\textcolor{#34D399}{${r2.toFixed(2)}}`,
      explanation: `R² compares your line against a lazy flat average line. Best possible fit here gives MSE = ${best.mse.toFixed(2)}, R² = ${best.r2.toFixed(2)}!`,
      symbols: ['leastSquares'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Plot house sizes against prices and you’ll see a messy diagonal cloud—bigger homes cost more, yet not identically. To draw the <em>single fairest straight line</em> through those dots, we attach a tiny coral square box between every dot and our line representing the squared vertical gap: <span className="font-mono">(actual − predicted)²</span>.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          <MathSymbol symbolId="leastSquares" label="Least Squares" /> simply chooses the tilt and starting height that shrink the <strong>total area of all squared boxes</strong> as small as mathematically possible. Then <strong>R²</strong> acts as a 0-to-1 report card measuring how much wobble your line successfully explained compared to blindly guessing the flat average!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#FCD34D]">Slope (w)</strong> and <strong className="text-[#FCD34D]">Intercept (b)</strong> to shrink those coral residual squares manually—then hit <strong>Snap to Optimal Fit</strong> to watch Ordinary Least Squares jump straight to the exact minimum MSE!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Forecasting retail demand, estimating delivery times, and running A/B ad-spend attribution all begin with Linear Regression as the fast, explainable baseline before trying heavier models.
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
          naiveWay="Adding up raw positive and negative gaps (yᵢ − ŷᵢ) without squaring them."
          whyItBreaks="A wildly wrong line high on the left (+50) and low on the right (−50) cancels out to exact 0 error! Squaring keeps every error positive and penalizes big misses harshly."
          laterTopics="Feeds straight into Logistic Regression (Lesson 43), Regularization (Lesson 45), and Gradient Descent (Lesson 46)."
        />
      </section>

      <PredictChallenge
        lessonId={42}
        prompt="What does R² = 0.00 mean for a fitted regression line?"
        contextLine="Hint: R² = 1 − (your error / lazy flat average error)."
        correctId="avg"
        options={[
          { id: 'avg', label: 'No better than ignoring x and guessing the flat average y every time', detail: 'Your line explains 0% of the ups and downs in y.' },
          { id: 'perfect', label: 'Perfect fit with zero error on every point', detail: 'That would be R² = 1.00, not 0.00!' },
          { id: 'slope0', label: 'All dots must lie on a vertical wall', detail: 'R² measures improvement over the flat mean baseline.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'avg';
          return {
            passed,
            headline: passed
              ? 'Exact! R² = 0 means your model ties the boring flat mean baseline.'
              : 'Remember: R² compares your squared error against always predicting average y.',
            explanation:
              'When your line fits every dot dead-on, R² = 1.00. When it predicts no better than a flat horizontal average, R² = 0.00 (and a terrible line can even go negative!).',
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
          Least Squares & Error Boxes Lab
        </h3>
        <button
          type="button"
          onClick={() => {
            setSlope(Number(best.slope.toFixed(2)));
            setIntercept(Number(best.intercept.toFixed(2)));
          }}
          className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#34D399]/18 border border-[#34D399]/50 text-[#6EE7B7] hover:bg-[#34D399]/28 transition-colors"
        >
          Snap to Optimal Fit
        </button>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] p-3">
        <svg viewBox="0 0 420 250" className="w-full h-[242px] block">
          <line x1="42" y1="222" x2="398" y2="222" stroke="#334155" strokeWidth="1.2" />
          <line x1="42" y1="28" x2="42" y2="222" stroke="#334155" strokeWidth="1.2" />

          {/* Residual error squares */}
          {HOUSE_DATA.map((p, idx) => {
            const predY = slope * p.x + intercept;
            const px = toX(p.x);
            const py = toY(p.y);
            const predPy = toY(predY);
            const side = Math.min(85, Math.abs(py - predPy));
            const topY = Math.min(py, predPy);
            return (
              <rect
                key={`sq-${idx}`}
                x={px}
                y={topY}
                width={side}
                height={side}
                fill="#FB7185"
                fillOpacity="0.16"
                stroke="#FB7185"
                strokeOpacity="0.55"
                strokeWidth="1"
              />
            );
          })}

          {/* Regression line */}
          <line
            x1={toX(0)}
            y1={toY(intercept)}
            x2={toX(5.4)}
            y2={toY(slope * 5.4 + intercept)}
            stroke="#FBBF24"
            strokeWidth="2.8"
          />

          {/* Data points */}
          {HOUSE_DATA.map((p, idx) => (
            <circle
              key={`pt-${idx}`}
              cx={toX(p.x)}
              cy={toY(p.y)}
              r={5.5}
              fill="#60A5FA"
              stroke="#0A0E16"
              strokeWidth="1.5"
            />
          ))}

          <rect x="48" y="8" width="232" height="24" rx="5" fill="rgba(10,14,22,0.88)" />
          <text x="56" y="24" fill="#E2E8F0" fontSize="11.5" fontFamily="JetBrains Mono, monospace">
            MSE: <tspan fill="#FDA4AF">{mse.toFixed(2)}</tspan> · R²: <tspan fill="#6EE7B7">{r2.toFixed(2)}</tspan>
          </text>
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l42-w" className="text-[#FCD34D] font-medium">Slope (w)</label>
            <span className="font-mono text-white">{slope.toFixed(2)}</span>
          </div>
          <input
            id="l42-w"
            type="range"
            min={0.0}
            max={2.4}
            step={0.05}
            value={slope}
            onChange={(e) => setSlope(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l42-b" className="text-[#FCD34D] font-medium">Intercept (b)</label>
            <span className="font-mono text-white">{intercept.toFixed(2)}</span>
          </div>
          <input
            id="l42-b"
            type="range"
            min={-1.0}
            max={4.0}
            step={0.05}
            value={intercept}
            onChange={(e) => setIntercept(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'X', dims: [7, 2], role: 'input' },
          { label: 'w', dims: [2, 1], role: 'param' },
        ]}
        operator="·"
        result={{ label: 'ŷ', dims: [7, 1], role: 'output' }}
        caption="Minimizes sum of coral squared areas · optimal R² = 0.96"
      />
    </div>
  );

  return { narrative, sandbox };
}
