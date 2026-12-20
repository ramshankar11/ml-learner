import { useMemo, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { computeArrayStats, formatNum } from '../../math/phase1Math';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';
import type { Phase1LessonProps } from './Lesson1Functions';

type Mode = 'sum' | 'prod' | 'argmax';
const SLOT_LABELS = ['Cat', 'Dog', 'Bird', 'Car', 'Boat'];

export function useLesson5Content(props: Phase1LessonProps) {
  const [values, setValues] = useState<number[]>([2, 5, 3, 8, 4]);
  const [mode, setMode] = useState<Mode>('sum');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const stats = useMemo(() => computeArrayStats(values), [values]);
  const maxBar = Math.max(10, ...values);

  function updateValue(index: number, nextVal: number) {
    setValues((prev) => prev.map((v, i) => (i === index ? nextVal : v)));
  }

  const unfoldSteps =
    mode === 'sum'
      ? [
          {
            label: 'Compact sum instruction',
            latex: `\\sum_{i=0}^{${values.length - 1}} \\textcolor{#60A5FA}{x_i}`,
            explanation: `Start counter i at 0, walk through slot ${values.length - 1}, and add every height into one running basket.`,
            symbols: ['sigma', 'index'],
          },
          {
            label: 'Unroll the loop across every slot',
            latex: values.map((v) => `\\textcolor{#60A5FA}{${v}}`).join(' + '),
            explanation: 'Sigma is literally just a compact shortcut for writing this addition chain.',
          },
          {
            label: 'Combine into one total',
            latex: `\\textcolor{#34D399}{${formatNum(stats.sum, 0)}}`,
            explanation: `Total sum across all ${values.length} slots (and dividing by ${values.length} gives the average: ${formatNum(stats.mean, 2)}).`,
          },
        ]
      : mode === 'prod'
      ? [
          {
            label: 'Compact product instruction',
            latex: `\\prod_{i=0}^{${values.length - 1}} \\textcolor{#60A5FA}{x_i}`,
            explanation: 'Same looping counter as Sigma—except instead of adding, multiply every slot together.',
            symbols: ['prod', 'index'],
          },
          {
            label: 'Unroll the multiplication chain',
            latex: values.map((v) => `\\textcolor{#60A5FA}{${v}}`).join(' \\times '),
            explanation: 'Watch how fast multiplying even five modest numbers explodes—and if ANY single slot becomes 0, the whole product turns into 0!',
          },
          {
            label: 'Final product',
            latex: `\\textcolor{#34D399}{${formatNum(stats.product, 0)}}`,
            explanation: 'That explosive behavior is why AI math often takes log of a product to turn it into a sum.',
          },
        ]
      : [
          {
            label: 'Ask for the winning slot index, not the height',
            latex: `\\operatorname*{argmax}_{i}\\; \\textcolor{#60A5FA}{x_i}`,
            explanation: 'First scan every bar to find the tallest height. Then report which slot position achieved it.',
            symbols: ['argmax', 'index'],
          },
          {
            label: 'Compare max vs argmax side by side',
            latex: `\\max(x) = \\textcolor{#FBBF24}{${stats.maxValue}} \\quad \\text{vs.} \\quad \\operatorname*{argmax}(x) = \\textcolor{#34D399}{${stats.argmaxIndex}\\;(\\text{slot ${SLOT_LABELS[stats.argmaxIndex]}})}`,
            explanation: 'max gives the tallest score value. argmax gives the winning address so you know WHICH label or choice won.',
            symbols: ['argmax'],
          },
        ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine a row of five lockers holding scores: <span className="font-mono text-[#93C5FD]">x₀, x₁, x₂, x₃, x₄</span>. The little lowered letter in <MathSymbol symbolId="index" label="xᵢ" /> simply says “open locker number <em>i</em>.”
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Instead of scribbling a mile-long chain like <span className="font-mono">x₀ + x₁ + … + x₉₉₉</span>, scientists use <MathSymbol symbolId="sigma" label="∑ (add them all)" /> and <MathSymbol symbolId="prod" label="∏ (multiply them all)" />. And when picking a winner, <MathSymbol symbolId="argmax" label="argmax" /> tells you <em>which locker won</em>—not how tall the pile inside was.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the slider under any bar to change its value (try setting one bar to <span className="font-mono text-[#FDA4AF]">0</span> in <span className="font-mono">∏</span> mode!). Flip between <strong className="text-[#E6EBF5]">Sum (∑)</strong>, <strong className="text-[#E6EBF5]">Product (∏)</strong>, and <strong className="text-[#E6EBF5]">Winner (argmax)</strong>.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> When a photo classifier scores 5 categories (<span className="font-mono">Cat, Dog, Bird, Car, Boat</span>), <span className="font-mono">∑</span> adds all raw percentages to verify they total 100%, <span className="font-mono">∏</span> combines odds across multiple frames, and <span className="font-mono">argmax</span> returns the winning label (e.g., slot 3 → Car!).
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
          naiveWay="Writing out x₁ + x₂ + x₃ + ... by hand for every dataset."
          whyItBreaks="Real datasets and models hold thousands or millions of numbers. Looping shorthand lets one crisp formula work identically whether a list has 5 bars or 5 million."
          laterTopics="You’ll see ∑ in averages, dot products, and loss functions; ∏ in combined probabilities; and argmax whenever a classifier chooses the winning category."
        />
      </section>

      <PredictChallenge
        lessonId={5}
        prompt="A model gives three candidate choices the scores [1.2, 7.9, 3.4] stored at indices [0, 1, 2]. Predict what argmax(scores) returns."
        contextLine="Careful! Don't confuse the winning height with the winning slot address."
        correctId="idx1"
        options={[
          { id: '7.9', label: '7.9', detail: 'The highest score value.' },
          { id: 'idx1', label: '1 (the second slot)', detail: 'The index position where 7.9 sits.' },
          { id: '3', label: '3', detail: 'The total number of scores in the list.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'idx1';
          return {
            passed,
            headline: passed
              ? 'Nailed it — argmax returns index 1!'
              : 'Watch the difference between max and argmax.',
            explanation:
              'max([1.2, 7.9, 3.4]) returns 7.9 (the score). argmax([1.2, 7.9, 3.4]) returns 1 (the winning slot position, starting at 0). That is how code knows which label won!',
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
          Compact Loop Visualizer
        </h3>
        <div className="flex items-center gap-1.5">
          {(
            [
              { id: 'sum', label: '∑ Sum' },
              { id: 'prod', label: '∏ Product' },
              { id: 'argmax', label: 'argmax' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setMode(item.id)}
              className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
                mode === item.id
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setValues([2, 5, 3, 8, 4]);
              setMode('sum');
              setActiveIdx(null);
            }}
            aria-label="Reset array values"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Result Strip */}
      <div className="grid grid-cols-3 gap-3">
        <div
          className={`p-3 rounded-lg border ${
            mode === 'sum'
              ? 'bg-[#34D399]/10 border-[#34D399]/40'
              : 'bg-[#0D131F] border-[#1E293B]'
          }`}
        >
          <span className="block text-[11px] text-[#94A3B8]">∑ Sum</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(stats.sum, 0)}
          </span>
        </div>
        <div
          className={`p-3 rounded-lg border ${
            mode === 'prod'
              ? 'bg-[#34D399]/10 border-[#34D399]/40'
              : 'bg-[#0D131F] border-[#1E293B]'
          }`}
        >
          <span className="block text-[11px] text-[#94A3B8]">∏ Product</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(stats.product, 0)}
          </span>
        </div>
        <div
          className={`p-3 rounded-lg border ${
            mode === 'argmax'
              ? 'bg-[#34D399]/10 border-[#34D399]/40'
              : 'bg-[#0D131F] border-[#1E293B]'
          }`}
        >
          <span className="block text-[11px] text-[#94A3B8]">argmax (index)</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {stats.argmaxIndex}{' '}
            <span className="text-xs font-normal text-[#94A3B8]">
              (max {stats.maxValue})
            </span>
          </span>
        </div>
      </div>

      {/* Interactive Slot Bars */}
      <div className="p-5 rounded-xl bg-[#0A0E16] border border-[#1E293B]">
        <div className="grid grid-cols-5 gap-3 sm:gap-4 items-end h-[210px] mb-3">
          {values.map((val, idx) => {
            const isWinner = mode === 'argmax' && idx === stats.argmaxIndex;
            const isZeroInProd = mode === 'prod' && val === 0;
            const isHovered = activeIdx === idx;
            const pct = Math.max(4, (val / maxBar) * 100);

            let barTone = 'bg-[#60A5FA]/80';
            if (isWinner) barTone = 'bg-[#34D399]';
            else if (isZeroInProd) barTone = 'bg-[#FB7185]';
            else if (isHovered) barTone = 'bg-[#93C5FD]';

            return (
              <div
                key={`bar-${idx}`}
                onMouseEnter={() => setActiveIdx(idx)}
                onMouseLeave={() => setActiveIdx(null)}
                className="flex flex-col items-center justify-end h-full"
              >
                <span
                  className={`font-mono text-xs font-semibold mb-1.5 tabular-nums ${
                    isWinner
                      ? 'text-[#6EE7B7]'
                      : isZeroInProd
                      ? 'text-[#FDA4AF]'
                      : 'text-[#E6EBF5]'
                  }`}
                >
                  {isWinner ? `★ ${val}` : val}
                </span>
                <div className="w-full h-[165px] rounded-t-lg bg-[#141C2B]/60 flex items-end overflow-hidden border border-[#1E293B]/60">
                  <div
                    style={{ height: `${pct}%` }}
                    className={`w-full rounded-t-md transition-all duration-150 ${barTone}`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Sliders & Index Labels */}
        <div className="grid grid-cols-5 gap-3 sm:gap-4 pt-2 border-t border-[#1A2334]">
          {values.map((val, idx) => (
            <div key={`ctrl-${idx}`} className="flex flex-col items-center gap-1.5">
              <label
                htmlFor={`l5-s${idx}`}
                className="font-mono text-xs text-[#94A3B8] tabular-nums"
              >
                x<sub>{idx}</sub> ({SLOT_LABELS[idx]})
              </label>
              <input
                id={`l5-s${idx}`}
                type="range"
                min={0}
                max={10}
                step={1}
                value={val}
                onChange={(e) => updateValue(idx, Number(e.target.value))}
                style={
                  {
                    '--slider-accent':
                      mode === 'argmax' && idx === stats.argmaxIndex
                        ? '#34D399'
                        : '#60A5FA',
                  } as React.CSSProperties
                }
                className="w-full atlas-slider"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Live Expanded Expression */}
      <div className="px-4 py-3 rounded-lg bg-[#0D131F] border border-[#1E293B] font-mono text-xs text-[#CBD5E1] overflow-x-auto tabular-nums">
        {mode === 'sum' && (
          <span>
            {values.join(' + ')} = <strong className="text-[#6EE7B7]">{stats.sum}</strong>
          </span>
        )}
        {mode === 'prod' && (
          <span>
            {values.join(' × ')} ={' '}
            <strong className={stats.product === 0 ? 'text-[#FDA4AF]' : 'text-[#6EE7B7]'}>
              {formatNum(stats.product, 0)}
            </strong>
          </span>
        )}
        {mode === 'argmax' && (
          <span>
            Winner sits at <strong className="text-[#6EE7B7]">index {stats.argmaxIndex}</strong>{' '}
            (slot {SLOT_LABELS[stats.argmaxIndex]}) with height{' '}
            <strong className="text-[#FCD34D]">{stats.maxValue}</strong>
          </span>
        )}
      </div>

      <ShapeBadge
        tokens={[{ label: 'x list', dims: [values.length], role: 'input' }]}
        result={{
          label: mode === 'argmax' ? 'winner idx' : mode,
          dims: [1],
          role: 'output',
        }}
        caption="Collapses a list down to one summary number"
      />
    </div>
  );

  return { narrative, sandbox };
}
