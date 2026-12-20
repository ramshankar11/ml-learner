import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  formatNum,
  naiveNormalizedExp,
  repeatedMultiplyUnderflow,
  stableNormalizedExp,
} from '../../math/phase1Math';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';
import type { Phase1LessonProps } from './Lesson1Functions';

export function useLesson6Content(props: Phase1LessonProps) {
  const [tab, setTab] = useState<'overflow' | 'underflow'>('overflow');
  const [scoreShift, setScoreShift] = useState(720);
  const [prob, setProb] = useState(0.05);
  const [steps, setSteps] = useState(260);

  const rawScores = useMemo(
    () => [scoreShift, scoreShift + 1.5, scoreShift - 1.0],
    [scoreShift]
  );
  const naive = useMemo(() => naiveNormalizedExp(rawScores), [rawScores]);
  const stable = useMemo(() => stableNormalizedExp(rawScores), [rawScores]);
  const underflowRes = useMemo(
    () => repeatedMultiplyUnderflow(prob, steps),
    [prob, steps]
  );

  const unfoldSteps =
    tab === 'overflow'
      ? [
          {
            label: 'Naive e^z explodes past ~709.78 in standard 64-bit math',
            latex: `e^{${formatNum(rawScores[1], 1)}} = ${
              naive.overflowed ? '\\textcolor{#FB7185}{\\infty}' : formatNum(naive.exps[1], 2)
            }`,
            explanation: naive.overflowed
              ? 'Dividing ∞ by ∞ cannot be resolved—the computer crashes out to NaN (Not a Number)!'
              : 'Still safe at this size. Push the slider past 708 to watch it break live.',
            symbols: ['overflow'],
          },
          {
            label: 'Subtract the largest score from every slot first',
            latex: `\\tilde{z} = [${stable.shifted.map((v) => formatNum(v, 1)).join(',\\; ')}]`,
            explanation: `Subtracting max(z) = ${formatNum(stable.maxScore, 1)} guarantees the largest score is 0, and e⁰ = 1—completely impossible to overflow!`,
            symbols: ['logsumexp'],
          },
          {
            label: 'Exponentiate and divide — exact same percentages!',
            latex: `\\text{probs} = [\\textcolor{#34D399}{${stable.probs
              .map((p) => `${(p * 100).toFixed(1)}\\%`)
              .join(',\\; ')}}]`,
            explanation:
              'Because multiplying top and bottom by a constant cancels out, shifting every score by the same amount never changes the final percentages.',
          },
        ]
      : [
          {
            label: 'Multiplying many tiny chances directly',
            latex: `\\prod_{i=1}^{${steps}} ${prob} = ${
              underflowRes.underflowedToZero
                ? '\\textcolor{#FB7185}{0\\;(\\text{underflowed!})}'
                : formatNum(underflowRes.directProduct, 3)
            }`,
            explanation: underflowRes.underflowedToZero
              ? 'It truly isn’t zero—but the result fell below 10⁻³²⁴ so the computer rounded it away completely!'
              : 'Increase the chain count to watch the product vanish straight into exact zero.',
            symbols: ['overflow', 'prod'],
          },
          {
            label: 'Switch to log space (sum of logs)',
            latex: `\\sum_{i=1}^{${steps}} \\ln(${prob}) = ${steps} \\times (${formatNum(
              Math.log(prob),
              2
            )}) = \\textcolor{#34D399}{${formatNum(underflowRes.logSum, 1)}}`,
            explanation: 'Completely finite, completely accurate, and trivially easy for computers to compare or optimize!',
            symbols: ['ln', 'sigma'],
          },
        ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Pure math lets numbers grow forever, or shrink forever toward zero. Real computers don’t—each standard number slot has a hard ceiling around <span className="font-mono text-[#FDA4AF]">10³⁰⁸</span> and a floor near <span className="font-mono text-[#FDA4AF]">10⁻³⁰⁸</span>.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Hit the ceiling and your math snaps to <MathSymbol symbolId="overflow" label="∞ or NaN" />. Fall through the floor and a chain of real odds collapses to exact <strong>0</strong>. Two tiny Phase 1 tricks fix both forever: subtracting the winner (<MathSymbol symbolId="logsumexp" label="zᵢ − max(z)" />) and adding logs instead of multiplying.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          The lab on the right runs <strong className="text-[#E6EBF5]">real JavaScript IEEE-754 floating-point math</strong>. Slide scores past <span className="font-mono text-[#FDA4AF]">708</span> to trigger a real <span className="font-mono text-[#FDA4AF]">NaN</span> crash—then watch the max-shifted version stay rock solid. Switch to the Underflow tab to watch 260 tiny multiplications evaporate to zero.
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
          naiveWay="Feeding raw scores straight into eˣ or multiplying hundreds of tiny probabilities together."
          whyItBreaks="A single training glitch or long sequence immediately produces NaN, poisoning every parameter update after it—or silently zeroes out your entire likelihood score."
          laterTopics="This exact max-subtraction and log-sum trick lives under the hood of Softmax (Phase 6), Maximum Likelihood (Phase 5), and Cross-Entropy loss (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={6}
        prompt="If you shift every score in [1000, 1001.5, 999] downward by subtracting 1001.5 (the max score), predict how the resulting percentages change."
        contextLine="Check the intuition: measuring heights from the tallest person's head vs from sea level."
        correctId="unchanged"
        options={[
          {
            id: 'unchanged',
            label: 'The percentages stay 100% identical',
            detail: 'Only the relative gaps between scores matter after dividing by the total.',
          },
          {
            id: 'smaller',
            label: 'All percentages shrink closer to 0%',
            detail: 'Subtracting a big number weakens the winner.',
          },
          {
            id: 'flipped',
            label: 'The smallest score becomes the winner',
            detail: 'Making numbers negative reverses their order.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'unchanged';
          return {
            passed,
            headline: passed
              ? 'Exact! Zero distortion, zero overflow.'
              : 'Look at the shifted scores: [−1.5, 0, −2.5]. The gaps stayed identical!',
            explanation:
              'Because e^(z − c) = e^z / e^c, the shared constant e^c appears on both top and bottom of the percentage fraction and cancels right out. You get the exact same probabilities—and the biggest exponent is safely e⁰ = 1.',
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
    <div className="p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          Real Computer Arithmetic Lab
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('overflow')}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              tab === 'overflow'
                ? 'bg-[#FB7185]/16 border-[#FB7185]/45 text-[#FDA4AF]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
            }`}
          >
            Overflow (eˣ → ∞)
          </button>
          <button
            type="button"
            onClick={() => setTab('underflow')}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              tab === 'underflow'
                ? 'bg-[#FBBF24]/16 border-[#FBBF24]/45 text-[#FCD34D]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
            }`}
          >
            Underflow (∏p → 0)
          </button>
          <button
            type="button"
            onClick={() => {
              setScoreShift(720);
              setProb(0.05);
              setSteps(260);
            }}
            aria-label="Reset numerical stability lab"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {tab === 'overflow' ? (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <label htmlFor="l6-shift" className="text-[#93C5FD] font-medium">
                Baseline raw score magnitude
              </label>
              <span className="font-mono text-[#E6EBF5] tabular-nums">
                [{rawScores.map((s) => formatNum(s, 1)).join(', ')}]
              </span>
            </div>
            <input
              id="l6-shift"
              type="range"
              min={0}
              max={1000}
              step={5}
              value={scoreShift}
              onChange={(e) => setScoreShift(Number(e.target.value))}
              style={
                {
                  '--slider-accent': naive.overflowed ? '#FB7185' : '#60A5FA',
                } as React.CSSProperties
              }
              className="w-full atlas-slider"
            />
            <div className="flex justify-between text-[10px] font-mono text-[#64748B]">
              <span>0 (safe)</span>
              <span className="text-[#FDA4AF]">~709 ceiling</span>
              <span>1000 (broken)</span>
            </div>
          </div>

          <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B] text-xs text-[#CBD5E1] leading-relaxed">
            <strong className="text-[#6EE7B7]">Real-world AI example:</strong> When a language model predicts the next word from 50,000+ options, one extreme score like <span className="font-mono text-[#FDA4AF]">721.5</span> crashes naive math to <span className="font-mono text-[#FDA4AF]">NaN</span> and ruins training. Subtracting the top score keeps every word’s bar neatly inside <span className="font-mono">0–100%</span>.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Naive Card */}
            <div
              className={`rounded-xl p-4 border ${
                naive.overflowed
                  ? 'bg-[#FB7185]/10 border-[#FB7185]/45'
                  : 'bg-[#0D131F] border-[#1E293B]'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#F1F5F9]">Naive exp(z)</span>
                {naive.overflowed ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#FDA4AF]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    Overflow crash
                  </span>
                ) : (
                  <span className="text-[11px] text-[#94A3B8]">Within ceiling</span>
                )}
              </div>

              <div className="space-y-2 text-xs font-mono tabular-nums">
                {rawScores.map((s, idx) => (
                  <div key={`n-${idx}`} className="flex items-center justify-between gap-2">
                    <span className="text-[#94A3B8]">exp({formatNum(s, 1)})</span>
                    <span className={naive.overflowed ? 'text-[#FDA4AF]' : 'text-[#E6EBF5]'}>
                      {formatNum(naive.exps[idx], 2)} →{' '}
                      {Number.isNaN(naive.probs[idx])
                        ? 'NaN'
                        : `${(naive.probs[idx] * 100).toFixed(1)}%`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stable Card */}
            <div className="rounded-xl p-4 bg-[#34D399]/8 border border-[#34D399]/40">
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-xs font-semibold text-[#F1F5F9]">
                  Shifted exp(z − max)
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6EE7B7]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Always safe
                </span>
              </div>

              <div className="space-y-2.5 text-xs font-mono tabular-nums">
                {stable.shifted.map((sh, idx) => {
                  const pct = stable.probs[idx] * 100;
                  return (
                    <div key={`s-${idx}`} className="space-y-1">
                      <div className="flex justify-between">
                        <span className="text-[#94A3B8]">exp({formatNum(sh, 1)})</span>
                        <span className="text-[#6EE7B7] font-semibold">
                          {pct.toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-[#0A0E16] overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full bg-[#34D399] transition-all duration-150"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="l6-p" className="text-[#93C5FD] font-medium">
                  Single event probability (p)
                </label>
                <span className="font-mono text-[#E6EBF5] tabular-nums">
                  {formatNum(prob, 2)}
                </span>
              </div>
              <input
                id="l6-p"
                type="range"
                min={0.01}
                max={0.5}
                step={0.01}
                value={prob}
                onChange={(e) => setProb(Number(e.target.value))}
                style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
                className="w-full atlas-slider"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <label htmlFor="l6-n" className="text-[#FCD34D] font-medium">
                  Repeated events multiplied (N)
                </label>
                <span className="font-mono text-[#E6EBF5] tabular-nums">{steps}</span>
              </div>
              <input
                id="l6-n"
                type="range"
                min={10}
                max={400}
                step={10}
                value={steps}
                onChange={(e) => setSteps(Number(e.target.value))}
                style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
                className="w-full atlas-slider"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div
              className={`rounded-xl p-4 border ${
                underflowRes.underflowedToZero
                  ? 'bg-[#FB7185]/10 border-[#FB7185]/45'
                  : 'bg-[#0D131F] border-[#1E293B]'
              }`}
            >
              <p className="text-xs font-semibold text-[#F1F5F9] mb-2">
                Naive direct product (pᴺ)
              </p>
              <p
                className={`font-mono text-2xl font-semibold tabular-nums ${
                  underflowRes.underflowedToZero ? 'text-[#FDA4AF]' : 'text-[#E6EBF5]'
                }`}
              >
                {underflowRes.underflowedToZero
                  ? '0.0 (wiped out!)'
                  : formatNum(underflowRes.directProduct, 3)}
              </p>
              <p className="text-xs text-[#94A3B8] mt-2">
                {underflowRes.underflowedToZero
                  ? 'Computer lost all precision below ~10⁻³²⁴.'
                  : 'Still barely visible in 64-bit floating point.'}
              </p>
            </div>

            <div className="rounded-xl p-4 bg-[#34D399]/8 border border-[#34D399]/40">
              <p className="text-xs font-semibold text-[#F1F5F9] mb-2">
                Safe log sum (N · ln p)
              </p>
              <p className="font-mono text-2xl font-semibold text-[#6EE7B7] tabular-nums">
                {formatNum(underflowRes.logSum, 2)}
              </p>
              <p className="text-xs text-[#94A3B8] mt-2">
                Zero lost precision — effortlessly compare chains of millions of events.
              </p>
            </div>
          </div>
        </div>
      )}

      <ShapeBadge
        tokens={[{ label: tab === 'overflow' ? 'scores' : 'probs', dims: [tab === 'overflow' ? 3 : steps], role: 'input' }]}
        result={{
          label: tab === 'overflow' ? 'safe %' : 'log score',
          dims: [tab === 'overflow' ? 3 : 1],
          role: 'output',
        }}
        caption={
          tab === 'overflow'
            ? 'Max-subtraction prevents NaN without changing shape'
            : 'Turns long products into one clean number'
        }
      />
    </div>
  );

  return { narrative, sandbox };
}
