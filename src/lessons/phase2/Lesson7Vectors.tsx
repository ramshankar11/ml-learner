import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { addVec2, scaleVec2, type Vec2 } from '../../math/phase2Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson7Content(props: Phase1LessonProps) {
  const [v, setV] = useState<Vec2>({ x: 2.5, y: 1.5 });
  const [w, setW] = useState<Vec2>({ x: -1, y: 2 });
  const [scalar, setScalar] = useState(1.5);
  const [mode, setMode] = useState<'add' | 'scale'>('add');

  const sumVec = addVec2(v, w);
  const scaledV = scaleVec2(v, scalar);

  const arrows: VectorArrowDef[] =
    mode === 'add'
      ? [
          {
            id: 'v',
            to: v,
            color: '#60A5FA',
            label: `v [${formatNum(v.x, 1)}, ${formatNum(v.y, 1)}]`,
            draggable: true,
          },
          {
            id: 'w-origin',
            to: w,
            color: '#FBBF2480',
            dashed: true,
            width: 2,
          },
          {
            id: 'w',
            from: v,
            to: sumVec,
            color: '#FBBF24',
            label: `w [${formatNum(w.x, 1)}, ${formatNum(w.y, 1)}]`,
          },
          {
            id: 'w-handle',
            to: w,
            color: '#FBBF24',
            draggable: true,
            width: 0.1,
          },
          {
            id: 'sum',
            to: sumVec,
            color: '#34D399',
            label: `v + w [${formatNum(sumVec.x, 1)}, ${formatNum(sumVec.y, 1)}]`,
            width: 3.2,
          },
        ]
      : [
          {
            id: 'v-scaled',
            to: scaledV,
            color: '#34D399',
            label: `${formatNum(scalar, 1)}·v [${formatNum(scaledV.x, 1)}, ${formatNum(scaledV.y, 1)}]`,
            width: 3.2,
          },
          {
            id: 'v',
            to: v,
            color: '#60A5FA',
            label: `v [${formatNum(v.x, 1)}, ${formatNum(v.y, 1)}]`,
            draggable: true,
          },
        ];

  const unfoldSteps =
    mode === 'add'
      ? [
          {
            label: 'Read both arrows as ordered lists',
            latex: `\\textcolor{#60A5FA}{\\vec{v}} = \\begin{bmatrix}${formatNum(v.x, 1)}\\\\${formatNum(v.y, 1)}\\end{bmatrix}, \\quad \\textcolor{#FBBF24}{\\vec{w}} = \\begin{bmatrix}${formatNum(w.x, 1)}\\\\${formatNum(w.y, 1)}\\end{bmatrix}`,
            explanation: 'Top number = steps east/west. Bottom number = steps north/south. Same object, two views.',
            symbols: ['vector'],
          },
          {
            label: 'Place w’s tail on v’s tip (add matching slots)',
            latex: `\\textcolor{#60A5FA}{\\vec{v}} + \\textcolor{#FBBF24}{\\vec{w}} = \\begin{bmatrix}${formatNum(v.x, 1)} + (${formatNum(w.x, 1)})\\\\${formatNum(v.y, 1)} + (${formatNum(w.y, 1)})\\end{bmatrix} = \\textcolor{#34D399}{\\begin{bmatrix}${formatNum(sumVec.x, 1)}\\\\${formatNum(sumVec.y, 1)}\\end{bmatrix}}`,
            explanation: 'Walking v then walking w lands at the exact same spot as adding slot 1 with slot 1 and slot 2 with slot 2.',
            symbols: ['vector'],
          },
        ]
      : [
          {
            label: 'Start with arrow v and stretch knob c',
            latex: `\\textcolor{#FBBF24}{c} = ${formatNum(scalar, 1)}, \\quad \\textcolor{#60A5FA}{\\vec{v}} = \\begin{bmatrix}${formatNum(v.x, 1)}\\\\${formatNum(v.y, 1)}\\end{bmatrix}`,
            explanation: 'A single plain number that stretches or flips an arrow is called a scalar.',
            symbols: ['vector'],
          },
          {
            label: 'Multiply every slot by c',
            latex: `\\textcolor{#FBBF24}{${formatNum(scalar, 1)}} \\cdot \\begin{bmatrix}${formatNum(v.x, 1)}\\\\${formatNum(v.y, 1)}\\end{bmatrix} = \\begin{bmatrix}${formatNum(scalar, 1)} \\times ${formatNum(v.x, 1)}\\\\${formatNum(scalar, 1)} \\times ${formatNum(v.y, 1)}\\end{bmatrix} = \\textcolor{#34D399}{\\begin{bmatrix}${formatNum(scaledV.x, 1)}\\\\${formatNum(scaledV.y, 1)}\\end{bmatrix}}`,
            explanation: scalar < 0
              ? 'Because c is negative, the arrow flips straight backward along the same line!'
              : scalar === 0
              ? 'Scaling by zero shrinks the arrow all the way back to the origin [0, 0].'
              : 'Scaling multiplies both slots by the same factor, keeping the exact same direction.',
            symbols: ['vector'],
          },
        ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine giving someone walking instructions: <em className="text-[#E6EBF5]">“2.5 blocks east, 1.5 blocks north.”</em> Draw a straight arrow from where you stand to the destination. That single arrow and that tidy pair of numbers are the exact same idea—mathematicians call it a{' '}
          <MathSymbol symbolId="vector" label="vector" />.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          To combine two moves, drop the tail of the second arrow onto the tip of the first—matching slots simply add. To stretch, shrink, or flip an arrow in place, multiply every slot by one plain number (called a <strong className="text-[#FCD34D]">scalar</strong>).
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the hollow tips of <strong className="text-[#93C5FD]">v</strong> and <strong className="text-[#FCD34D]">w</strong> right on the grid. Switch between <strong className="text-[#E6EBF5]">Add tip-to-tail</strong> and <strong className="text-[#E6EBF5]">Scale arrow</strong> and slide <span className="font-mono text-[#FCD34D]">c</span> into negative values to watch the arrow flip around.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A movie recommender stores every viewer as a taste vector like <span className="font-mono">[action, comedy]</span>. Averaging two friends’ taste vectors (<span className="font-mono">0.5·v + 0.5·w</span>) finds a movie night arrow right between what both enjoy—and real AI models do this with thousands of slots for photos, houses, and words.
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
          naiveWay="Keeping separate loose variables (houseSize, houseRooms, houseAge...) with no unified arithmetic."
          whyItBreaks="You can’t compare, combine, or transform thousands of loosely named variables cleanly. Packing numbers into a vector unlocks one universal set of rules for 2 features or 2,000 features."
          laterTopics="Every pixel patch, user profile, word meaning, and neural layer output is a vector you add, scale, and compare."
        />
      </section>

      <PredictChallenge
        lessonId={7}
        prompt="Suppose a viewer’s movie-taste arrow is v = [3, −1] (loves action, dislikes comedy). If you scale it by c = −2, where does −2 · v point?"
        contextLine="Hint: Scaling multiplies every slot inside the list by −2."
        correctId="neg-6-2"
        options={[
          {
            id: 'pos-6-2',
            label: '[6, 2] — stretches both slots positive',
            detail: 'Turns negative slots positive without flipping the first slot.',
          },
          {
            id: 'neg-6-2',
            label: '[−6, 2] — flips straight opposite and doubles length',
            detail: 'Each slot flips sign and doubles in magnitude.',
          },
          {
            id: 'neg-6-neg-2',
            label: '[−6, −2] — only flips the first slot',
            detail: 'Leaves the vertical direction unchanged.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'neg-6-2';
          return {
            passed,
            headline: passed
              ? 'Exact match — negative scalars flip every slot!'
              : 'Close, check both slots individually.',
            explanation:
              '−2 × 3 = −6 and −2 × (−1) = +2, giving [−6, 2]. Visually, the arrow spins 180° to point directly opposite and doubles in length—representing someone with the exact opposite movie taste.',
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
          Vector Arrow Sandbox
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setMode('add')}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              mode === 'add'
                ? 'bg-[#34D399]/14 border-[#34D399]/45 text-[#6EE7B7]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
            }`}
          >
            Add tip-to-tail
          </button>
          <button
            type="button"
            onClick={() => setMode('scale')}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              mode === 'scale'
                ? 'bg-[#FBBF24]/14 border-[#FBBF24]/45 text-[#FCD34D]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
            }`}
          >
            Scale arrow
          </button>
          <button
            type="button"
            onClick={() => {
              setV({ x: 2.5, y: 1.5 });
              setW({ x: -1, y: 2 });
              setScalar(1.5);
              setMode('add');
            }}
            aria-label="Reset vectors"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <VectorCanvas2D
        range={5}
        arrows={arrows}
        testId="lesson7-canvas"
        onDrag={(id, next) => {
          if (id === 'v') setV(next);
          if (id === 'w-handle') setW(next);
        }}
        onDrawExtra={
          mode === 'add'
            ? (ctx, { tx, ty }) => {
                // Draw subtle tip-to-tail guide triangle label
                ctx.strokeStyle = '#334155';
                ctx.lineWidth = 1;
                ctx.setLineDash([4, 4]);
                ctx.beginPath();
                ctx.moveTo(tx(w.x), ty(w.y));
                ctx.lineTo(tx(sumVec.x), ty(sumVec.y));
                ctx.stroke();
                ctx.setLineDash([]);
              }
            : undefined
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-medium text-[#93C5FD]">Vector v (action, comedy)</span>
            <span className="font-mono text-[#E6EBF5] tabular-nums">
              [{formatNum(v.x, 1)}, {formatNum(v.y, 1)}]
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="space-y-1 text-[#94A3B8]">
              <span>x: {formatNum(v.x, 1)}</span>
              <input
                type="range"
                min={-4}
                max={4}
                step={0.5}
                value={v.x}
                onChange={(e) => setV((p) => ({ ...p, x: Number(e.target.value) }))}
                style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
                className="w-full atlas-slider"
              />
            </label>
            <label className="space-y-1 text-[#94A3B8]">
              <span>y: {formatNum(v.y, 1)}</span>
              <input
                type="range"
                min={-4}
                max={4}
                step={0.5}
                value={v.y}
                onChange={(e) => setV((p) => ({ ...p, y: Number(e.target.value) }))}
                style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
                className="w-full atlas-slider"
              />
            </label>
          </div>
        </div>

        {mode === 'add' ? (
          <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-medium text-[#FCD34D]">Vector w (drag hollow dot)</span>
              <span className="font-mono text-[#E6EBF5] tabular-nums">
                [{formatNum(w.x, 1)}, {formatNum(w.y, 1)}]
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1 text-[#94A3B8]">
                <span>x: {formatNum(w.x, 1)}</span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={w.x}
                  onChange={(e) => setW((p) => ({ ...p, x: Number(e.target.value) }))}
                  style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
                  className="w-full atlas-slider"
                />
              </label>
              <label className="space-y-1 text-[#94A3B8]">
                <span>y: {formatNum(w.y, 1)}</span>
                <input
                  type="range"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={w.y}
                  onChange={(e) => setW((p) => ({ ...p, y: Number(e.target.value) }))}
                  style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
                  className="w-full atlas-slider"
                />
              </label>
            </div>
          </div>
        ) : (
          <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-medium text-[#FCD34D]">Scalar stretch knob (c)</span>
              <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(scalar, 1)}</span>
            </div>
            <input
              id="l7-scalar"
              type="range"
              min={-2.5}
              max={2.5}
              step={0.25}
              value={scalar}
              onChange={(e) => setScalar(Number(e.target.value))}
              style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
            <p className="text-[11px] text-[#94A3B8]">
              {scalar < 0
                ? 'Negative scalar reverses the arrow direction.'
                : scalar === 0
                ? 'Zero collapses the arrow to [0, 0].'
                : 'Positive scalar scales length while preserving direction.'}
            </p>
          </div>
        )}
      </div>

      <ShapeBadge
        tokens={
          mode === 'add'
            ? [
                { label: 'v', dims: [2], role: 'input' },
                { label: 'w', dims: [2], role: 'param' },
              ]
            : [
                { label: 'c', dims: [1], role: 'param' },
                { label: 'v', dims: [2], role: 'input' },
              ]
        }
        operator={mode === 'add' ? '+' : '·'}
        result={{ label: mode === 'add' ? 'v+w' : 'c·v', dims: [2], role: 'output' }}
        caption="Drag tips or use sliders — 2 slots in, 2 slots out"
      />
    </div>
  );

  return { narrative, sandbox };
}
