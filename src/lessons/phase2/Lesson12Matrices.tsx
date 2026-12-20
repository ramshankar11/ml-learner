import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import {
  applyMat2,
  determinant2x2,
  lerpMat2,
  type Mat2,
  type Vec2,
} from '../../math/phase2Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const PRESETS: Array<{ label: string; iTip: Vec2; jTip: Vec2 }> = [
  { label: 'Identity', iTip: { x: 1, y: 0 }, jTip: { x: 0, y: 1 } },
  { label: 'Rotate 90°', iTip: { x: 0, y: 1 }, jTip: { x: -1, y: 0 } },
  { label: 'Shear', iTip: { x: 1, y: 0 }, jTip: { x: 1, y: 1 } },
  { label: 'Stretch 2×', iTip: { x: 2, y: 0 }, jTip: { x: 0, y: 1.5 } },
  { label: 'Squish flat', iTip: { x: 1, y: 0.5 }, jTip: { x: 2, y: 1 } },
];

export function useLesson12Content(props: Phase1LessonProps) {
  const [iTip, setITip] = useState<Vec2>({ x: 1, y: 0.5 });
  const [jTip, setJTip] = useState<Vec2>({ x: -0.5, y: 1 });
  const [morph, setMorph] = useState(1);

  const target: Mat2 = [
    [iTip.x, jTip.x],
    [iTip.y, jTip.y],
  ];
  const curMat = lerpMat2(morph, target);
  const sampleV: Vec2 = { x: 1.5, y: 1 };
  const sampleOut = applyMat2(curMat, sampleV);
  const area = determinant2x2(iTip, jTip);

  const arrows: VectorArrowDef[] = [
    {
      id: 'sample',
      to: sampleOut,
      color: '#34D399',
      label: `v' [${formatNum(sampleOut.x, 1)}, ${formatNum(sampleOut.y, 1)}]`,
      width: 2.6,
    },
    {
      id: 'iTip',
      to: applyMat2(curMat, { x: 1, y: 0 }),
      color: '#60A5FA',
      label: `î'`,
      draggable: morph === 1,
      width: 3,
    },
    {
      id: 'jTip',
      to: applyMat2(curMat, { x: 0, y: 1 }),
      color: '#FBBF24',
      label: `ĵ'`,
      draggable: morph === 1,
      width: 3,
    },
  ];

  const unfoldSteps = [
    {
      label: 'Record where the two starter arrows land as columns',
      latex: `\\textcolor{#FBBF24}{M} = \\begin{bmatrix} \\textcolor{#60A5FA}{${formatNum(iTip.x, 1)}} & \\textcolor{#FBBF24}{${formatNum(jTip.x, 1)}} \\\\ \\textcolor{#60A5FA}{${formatNum(iTip.y, 1)}} & \\textcolor{#FBBF24}{${formatNum(jTip.y, 1)}} \\end{bmatrix}`,
      explanation: 'Left blue column = new home of î [1, 0]. Right amber column = new home of ĵ [0, 1].',
      symbols: ['matrix', 'basis'],
    },
    {
      label: 'Follow any input point v = [1.5, 1] by mixing those columns',
      latex: `M \\cdot \\begin{bmatrix}1.5\\\\1\\end{bmatrix} = 1.5\\textcolor{#60A5FA}{\\begin{bmatrix}${formatNum(iTip.x, 1)}\\\\${formatNum(iTip.y, 1)}\\end{bmatrix}} + 1\\textcolor{#FBBF24}{\\begin{bmatrix}${formatNum(jTip.x, 1)}\\\\${formatNum(jTip.y, 1)}\\end{bmatrix}} = \\textcolor{#34D399}{\\begin{bmatrix}${formatNum(applyMat2(target, sampleV).x, 2)}\\\\${formatNum(applyMat2(target, sampleV).y, 2)}\\end{bmatrix}}`,
      explanation: 'Every line stays straight and evenly spaced—a single 2×2 table transforms millions of points simultaneously!',
      symbols: ['matrix'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Stop thinking of a grid of four numbers as a boring spreadsheet. Think of it as a <em>space-warping machine</em> that rotates, stretches, or shears the whole sheet of graph paper smoothly while keeping every grid line straight and parallel.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Because lines stay straight, you only need to track where the two unit arrows <strong className="text-[#93C5FD]">î</strong> and <strong className="text-[#FCD34D]">ĵ</strong> land. Write those two landing coordinates side by side as columns and you’ve invented a{' '}
          <MathSymbol symbolId="matrix" label="matrix" />!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#93C5FD]">î′</strong> and <strong className="text-[#FCD34D]">ĵ′</strong> tips (with Warp at 100%) or tap a preset like <strong className="text-[#E6EBF5]">Rotate 90°</strong> or <strong className="text-[#E6EBF5]">Shear</strong>. Then scrub the <strong className="text-[#6EE7B7]">Warp progress</strong> slider from 0% → 100% to watch the entire coordinate grid deform smoothly.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every computer-vision rotation/zoom augmentation and every dense layer inside a neural network uses a matrix to smoothly rotate, stretch, and re-orient feature vectors so tangled categories become cleanly separable.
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
          naiveWay="Memorizing matrix multiplication as 'multiply across rows and down columns' with zero geometry."
          whyItBreaks="Without seeing columns as landing spots for î and ĵ, rotations, projections, and squished/un-invertible matrices feel like arbitrary magic rules."
          laterTopics="Sets up Matrix Multiplication (Lesson 13), Determinants (Phase 3), Eigenvectors, PCA, and Dense Neural Layers (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={12}
        prompt="Suppose matrix M rotates the entire grid 90° counterclockwise, sending î to [0, 1] and ĵ to [−1, 0]. What is the matrix M?"
        contextLine="Hint: Column 1 is where î lands; Column 2 is where ĵ lands."
        correctId="rot90"
        options={[
          {
            id: 'rot90',
            label: '[[0, −1], [1, 0]] — columns are [0, 1] and [−1, 0]',
            detail: 'Reads î′ down column 1 and ĵ′ down column 2.',
          },
          {
            id: 'rows',
            label: '[[0, 1], [−1, 0]] — puts î′ and ĵ′ across rows',
            detail: 'Stores them horizontally instead of as columns.',
          },
          {
            id: 'id',
            label: '[[1, 0], [0, 1]] — identity matrix',
            detail: 'Leaves space unchanged.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'rot90';
          return {
            passed,
            headline: passed
              ? 'Exactly right — columns store the landing spots!'
              : 'Watch rows vs columns: put î′ vertically in column 1.',
            explanation:
              'When you multiply M · [1, 0], it selects column 1 = [0, 1]. When you multiply M · [0, 1], it selects column 2 = [−1, 0]. Putting those two vectors side-by-side vertically produces [[0, −1], [1, 0]].',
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
          Grid Warp Sandbox
        </h3>
        <button
          type="button"
          onClick={() => {
            setITip({ x: 1, y: 0.5 });
            setJTip({ x: -0.5, y: 1 });
            setMorph(1);
          }}
          aria-label="Reset matrix"
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {PRESETS.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => {
              setITip(pr.iTip);
              setJTip(pr.jTip);
              setMorph(1);
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#161E2E] border border-[#26354E] text-[#CBD5E1] hover:text-white hover:border-[#60A5FA]/60 transition-colors"
          >
            {pr.label}
          </button>
        ))}
      </div>

      <VectorCanvas2D
        range={4}
        hideDefaultGrid
        arrows={arrows}
        testId="lesson12-canvas"
        onDrag={(id, next) => {
          if (morph !== 1) return;
          if (id === 'iTip') setITip(next);
          if (id === 'jTip') setJTip(next);
        }}
        onDrawExtra={(ctx, { tx, ty }) => {
          // Faint original unwarped reference grid
          ctx.strokeStyle = '#182235';
          ctx.lineWidth = 1;
          for (let g = -4; g <= 4; g++) {
            ctx.beginPath();
            ctx.moveTo(tx(g), ty(-4));
            ctx.lineTo(tx(g), ty(4));
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(tx(-4), ty(g));
            ctx.lineTo(tx(4), ty(g));
            ctx.stroke();
          }

          // Transformed grid lines
          ctx.strokeStyle = 'rgba(96, 165, 250, 0.34)';
          ctx.lineWidth = 1.2;
          for (let g = -4; g <= 4; g++) {
            const p1 = applyMat2(curMat, { x: g, y: -4 });
            const p2 = applyMat2(curMat, { x: g, y: 4 });
            ctx.beginPath();
            ctx.moveTo(tx(p1.x), ty(p1.y));
            ctx.lineTo(tx(p2.x), ty(p2.y));
            ctx.stroke();

            const q1 = applyMat2(curMat, { x: -4, y: g });
            const q2 = applyMat2(curMat, { x: 4, y: g });
            ctx.beginPath();
            ctx.moveTo(tx(q1.x), ty(q1.y));
            ctx.lineTo(tx(q2.x), ty(q2.y));
            ctx.stroke();
          }

          // Shaded unit square patch showing area stretch
          const c00 = { x: 0, y: 0 };
          const c10 = applyMat2(curMat, { x: 1, y: 0 });
          const c11 = applyMat2(curMat, { x: 1, y: 1 });
          const c01 = applyMat2(curMat, { x: 0, y: 1 });
          ctx.fillStyle =
            determinant2x2(c10, c01) < -0.05
              ? 'rgba(251, 113, 133, 0.22)'
              : 'rgba(52, 211, 153, 0.16)';
          ctx.beginPath();
          ctx.moveTo(tx(c00.x), ty(c00.y));
          ctx.lineTo(tx(c10.x), ty(c10.y));
          ctx.lineTo(tx(c11.x), ty(c11.y));
          ctx.lineTo(tx(c01.x), ty(c01.y));
          ctx.closePath();
          ctx.fill();

          ctx.font = '600 11px "DM Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillStyle = Math.abs(area) < 0.08 ? '#FDA4AF' : '#94A3B8';
          ctx.fillText(
            Math.abs(area) < 0.08
              ? 'Unit square squished flat! (area ≈ 0)'
              : `Unit square area × ${formatNum(Math.abs(area), 2)}${area < 0 ? ' (flipped)' : ''}`,
            12,
            20
          );
        }}
      />

      <div className="space-y-1.5 p-3.5 rounded-xl bg-[#0D131F] border border-[#1E293B]">
        <div className="flex justify-between text-xs">
          <label htmlFor="l12-morph" className="text-[#6EE7B7] font-medium">
            Warp progress (0% flat grid → 100% transformed)
          </label>
          <span className="font-mono text-[#E6EBF5] tabular-nums">
            {Math.round(morph * 100)}%
          </span>
        </div>
        <input
          id="l12-morph"
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={morph}
          onChange={(e) => setMorph(Number(e.target.value))}
          style={{ '--slider-accent': '#34D399' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <ShapeBadge
        tokens={[
          { label: 'M', dims: [2, 2], role: 'param' },
          { label: 'v', dims: [2], role: 'input' },
        ]}
        operator="·"
        result={{ label: "v'", dims: [2], role: Math.abs(area) < 0.08 ? 'error' : 'output' }}
        compatible={Math.abs(area) >= 0.08}
        caption="Drag î′ / ĵ′ at 100% warp to edit columns live"
      />
    </div>
  );

  return { narrative, sandbox };
}
