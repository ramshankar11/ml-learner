import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import {
  determinant2x2,
  isDependent2D,
  linearCombination,
  scaleVec2,
  type Vec2,
} from '../../math/phase2Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson8Content(props: Phase1LessonProps) {
  const [b1, setB1] = useState<Vec2>({ x: 1, y: 0 });
  const [b2, setB2] = useState<Vec2>({ x: 0, y: 1 });
  const [c1, setC1] = useState(2);
  const [c2, setC2] = useState(1.5);

  const dependent = isDependent2D(b1, b2, 0.15);
  const det = determinant2x2(b1, b2);
  const combined = linearCombination(c1, b1, c2, b2);
  const s1 = scaleVec2(b1, c1);

  const arrows: VectorArrowDef[] = [
    {
      id: 'b1-scaled',
      to: s1,
      color: '#60A5FA70',
      dashed: true,
      width: 2,
    },
    {
      id: 'b2-scaled',
      from: s1,
      to: combined,
      color: '#FBBF2470',
      dashed: true,
      width: 2,
    },
    {
      id: 'combined',
      to: combined,
      color: '#34D399',
      label: `target [${formatNum(combined.x, 1)}, ${formatNum(combined.y, 1)}]`,
      width: 3,
    },
    {
      id: 'b1',
      to: b1,
      color: '#60A5FA',
      label: `î [${formatNum(b1.x, 1)}, ${formatNum(b1.y, 1)}]`,
      draggable: true,
      width: 2.8,
    },
    {
      id: 'b2',
      to: b2,
      color: '#FBBF24',
      label: `ĵ [${formatNum(b2.x, 1)}, ${formatNum(b2.y, 1)}]`,
      draggable: true,
      width: 2.8,
    },
  ];

  const unfoldSteps = [
    {
      label: 'Pick your two starter arrows (basis)',
      latex: `\\textcolor{#60A5FA}{\\vec{b}_1} = \\begin{bmatrix}${formatNum(b1.x, 1)}\\\\${formatNum(b1.y, 1)}\\end{bmatrix}, \\quad \\textcolor{#FBBF24}{\\vec{b}_2} = \\begin{bmatrix}${formatNum(b2.x, 1)}\\\\${formatNum(b2.y, 1)}\\end{bmatrix}`,
      explanation: dependent
        ? 'Warning: these two arrows point along the exact same line—you lost a whole direction!'
        : 'They point in genuinely different directions, so together they unlock the entire 2D floor.',
      symbols: ['basis'],
    },
    {
      label: 'Scale and add to hit your target point',
      latex: `${formatNum(c1, 1)}\\textcolor{#60A5FA}{\\begin{bmatrix}${formatNum(b1.x, 1)}\\\\${formatNum(b1.y, 1)}\\end{bmatrix}} + ${formatNum(c2, 1)}\\textcolor{#FBBF24}{\\begin{bmatrix}${formatNum(b2.x, 1)}\\\\${formatNum(b2.y, 1)}\\end{bmatrix}} = \\textcolor{#34D399}{\\begin{bmatrix}${formatNum(combined.x, 1)}\\\\${formatNum(combined.y, 1)}\\end{bmatrix}}`,
      explanation: `This recipe is called a linear combination. Every reachable point belongs to the span (area = ${formatNum(Math.abs(det), 2)}).`,
      symbols: ['span'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Any coordinate pair like <span className="font-mono text-[#E6EBF5]">[2, 1.5]</span> is secretly a cooking recipe: <em>“take 2 copies of the right-step arrow, plus 1.5 copies of the up-step arrow.”</em> Those two starter arrows are called{' '}
          <MathSymbol symbolId="basis" label="basis vectors (î, ĵ)" />.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          The entire map of spots you can reach by stretching and adding those two arrows is called their{' '}
          <MathSymbol symbolId="span" label="span" />. Normally that’s the whole 2D floor—unless both arrows accidentally line up on the same track, trapping you on a single hallway line!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the tips of <strong className="text-[#93C5FD]">î</strong> and <strong className="text-[#FCD34D]">ĵ</strong>, or click <strong className="text-[#FDA4AF]">Collapse onto one line</strong>. Watch the translucent emerald span shrink from the entire plane down to a single line!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> If a house dataset stores both <em>“size in sq ft”</em> and <em>“size in sq meters”</em>, the second feature is just a stretched copy of the first—redundant! That collapsed span wastes parameters and makes linear models unstable because both knobs fight over the same hallway line.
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
          naiveWay="Assuming adding more feature columns always adds fresh information."
          whyItBreaks="When a new column is just a rescaled mix of existing columns, the span never grows—it’s redundant information that confuses model weights."
          laterTopics="Understanding span unlocks matrix rank, feature redundancy checks, PCA compression, and why some matrices can’t be undone."
        />
      </section>

      <PredictChallenge
        lessonId={8}
        prompt="Suppose your two starter arrows are b₁ = [1, 2] and b₂ = [2, 4]. Which points on the 2D plane can you reach by stretching and adding them?"
        contextLine="Hint: Compare b₂ against 2 × b₁ before picking."
        correctId="single-line"
        options={[
          {
            id: 'whole-plane',
            label: 'Every single point on the entire 2D plane',
            detail: 'Two non-zero arrows always cover the whole floor.',
          },
          {
            id: 'single-line',
            label: 'Only points lying along one straight line through the origin',
            detail: 'Because b₂ is just 2× b₁, they share the same hallway.',
          },
          {
            id: 'only-first-quad',
            label: 'Only points where both x and y are positive',
            detail: 'Positive arrows cannot produce negative combinations.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'single-line';
          return {
            passed,
            headline: passed
              ? 'Yes — redundant arrows collapse your span to a line!'
              : 'Look closely: b₂ = 2 · b₁.',
            explanation:
              'Since b₂ is simply twice b₁, adding any mix of them only slides you forward and backward along the line y = 2x. Even with negative scalars you stay trapped on that one line—mathematicians call them linearly dependent.',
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
          Span & Basis Explorer
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setB1({ x: 1, y: 2 });
              setB2({ x: 2, y: 4 });
            }}
            className="px-3 py-1 rounded-lg text-xs font-medium bg-[#FB7185]/14 border border-[#FB7185]/45 text-[#FDA4AF] hover:bg-[#FB7185]/24 transition-colors"
          >
            Collapse onto one line
          </button>
          <button
            type="button"
            onClick={() => {
              setB1({ x: 1, y: 0 });
              setB2({ x: 0, y: 1 });
              setC1(2);
              setC2(1.5);
            }}
            aria-label="Reset basis"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <VectorCanvas2D
        range={5}
        arrows={arrows}
        testId="lesson8-canvas"
        onDrag={(id, next) => {
          if (id === 'b1') setB1(next);
          if (id === 'b2') setB2(next);
        }}
        onDrawExtra={(ctx, { tx, ty, w, h }) => {
          if (dependent) {
            // Draw single collapsed span line
            const ref = Math.hypot(b1.x, b1.y) > 0.1 ? b1 : b2;
            const len = Math.hypot(ref.x, ref.y);
            if (len > 0.05) {
              const ux = ref.x / len;
              const uy = ref.y / len;
              ctx.strokeStyle = 'rgba(251, 113, 133, 0.55)';
              ctx.lineWidth = 8;
              ctx.beginPath();
              ctx.moveTo(tx(-ux * 10), ty(-uy * 10));
              ctx.lineTo(tx(ux * 10), ty(uy * 10));
              ctx.stroke();
            }
          } else {
            // Light emerald wash indicating the whole 2D plane is reachable
            ctx.fillStyle = 'rgba(52, 211, 153, 0.05)';
            ctx.fillRect(0, 0, w, h);

            // Faint tilted basis parallelogram
            ctx.fillStyle = 'rgba(52, 211, 153, 0.12)';
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(tx(0), ty(0));
            ctx.lineTo(tx(b1.x), ty(b1.y));
            ctx.lineTo(tx(b1.x + b2.x), ty(b1.y + b2.y));
            ctx.lineTo(tx(b2.x), ty(b2.y));
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
          }

          ctx.font = '600 11px "DM Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillStyle = dependent ? '#FDA4AF' : '#6EE7B7';
          ctx.fillText(
            dependent
              ? 'Span collapsed: 1D line only (redundant arrows!)'
              : 'Span covers the entire 2D plane (independent)',
            12,
            20
          );
        }}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l8-c1" className="text-[#93C5FD] font-medium">
              Stretch knob c₁ (for î)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(c1, 1)}</span>
          </div>
          <input
            id="l8-c1"
            type="range"
            min={-3}
            max={3}
            step={0.5}
            value={c1}
            onChange={(e) => setC1(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>

        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l8-c2" className="text-[#FCD34D] font-medium">
              Stretch knob c₂ (for ĵ)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(c2, 1)}</span>
          </div>
          <input
            id="l8-c2"
            type="range"
            min={-3}
            max={3}
            step={0.5}
            value={c2}
            onChange={(e) => setC2(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'c₁', dims: [1], role: 'param' },
          { label: 'b₁', dims: [2], role: 'input' },
          { label: 'c₂', dims: [1], role: 'param' },
          { label: 'b₂', dims: [2], role: 'input' },
        ]}
        operator="·"
        result={{ label: 'target', dims: [2], role: dependent ? 'error' : 'output' }}
        compatible={!dependent}
        caption={
          dependent
            ? 'Collinear! 1D line only'
            : `Full 2D reach · patch area ${formatNum(Math.abs(det), 2)}`
        }
      />
    </div>
  );

  return { narrative, sandbox };
}
