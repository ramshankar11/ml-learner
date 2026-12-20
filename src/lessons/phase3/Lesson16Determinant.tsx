import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { applyMat2, type Mat2, type Vec2 } from '../../math/phase2Math';
import { det2 } from '../../math/phase3Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const DET_PRESETS: Array<{ label: string; iTip: Vec2; jTip: Vec2 }> = [
  { label: 'Stretch 2×1.5', iTip: { x: 2, y: 0 }, jTip: { x: 0, y: 1.5 } },
  { label: 'Shear (area 1!)', iTip: { x: 1, y: 0 }, jTip: { x: 1.5, y: 1 } },
  { label: 'Mirror flip (−)', iTip: { x: 1, y: 0 }, jTip: { x: 0, y: -1.5 } },
  { label: 'Squish flat (0)', iTip: { x: 2, y: 1 }, jTip: { x: 1, y: 0.5 } },
];

export function useLesson16Content(props: Phase1LessonProps) {
  const [iTip, setITip] = useState<Vec2>({ x: 2, y: 0.5 });
  const [jTip, setJTip] = useState<Vec2>({ x: -0.5, y: 1.5 });

  const M: Mat2 = [
    [iTip.x, jTip.x],
    [iTip.y, jTip.y],
  ];
  const det = det2(M);
  const isZero = Math.abs(det) < 0.08;
  const isNeg = det < -0.08;
  const statusColor = isZero ? '#FDA4AF' : isNeg ? '#FBBF24' : '#34D399';

  const arrows: VectorArrowDef[] = [
    {
      id: 'iTip',
      to: iTip,
      color: '#60A5FA',
      label: `î' [${formatNum(iTip.x, 1)}, ${formatNum(iTip.y, 1)}]`,
      draggable: true,
      width: 3,
    },
    {
      id: 'jTip',
      to: jTip,
      color: '#FBBF24',
      label: `ĵ' [${formatNum(jTip.x, 1)}, ${formatNum(jTip.y, 1)}]`,
      draggable: true,
      width: 3,
    },
  ];

  const unfoldSteps = [
    {
      label: 'Read matrix columns as edges of the warped square',
      latex: `M = \\begin{bmatrix}\\textcolor{#60A5FA}{${formatNum(iTip.x, 1)}} & \\textcolor{#FBBF24}{${formatNum(jTip.x, 1)}}\\\\\\textcolor{#60A5FA}{${formatNum(iTip.y, 1)}} & \\textcolor{#FBBF24}{${formatNum(jTip.y, 1)}}\\end{bmatrix}`,
      explanation: 'Before transformation, the unit square between [1, 0] and [0, 1] has area 1.',
      symbols: ['determinant', 'matrix'],
    },
    {
      label: 'Compute signed area multiplier (a·d − b·c)',
      latex: `\\det(M) = (${formatNum(iTip.x, 1)} \\times ${formatNum(jTip.y, 1)}) - (${formatNum(jTip.x, 1)} \\times ${formatNum(iTip.y, 1)}) = \\textcolor{${statusColor}}{${formatNum(det, 2)}}`,
      explanation: isZero
        ? 'Area collapsed to 0! The entire 2D plane got squished flat onto a line or dot.'
        : isNeg
        ? `Area scaled by ${formatNum(Math.abs(det), 2)}× AND flipped upside down like a sheet of paper turned over!`
        : `Every shape on the entire plane gets its area scaled by exactly ${formatNum(det, 2)}×.`,
      symbols: ['determinant'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Draw a tiny 1×1 square sticker on a rubber sheet. Now stretch, tilt, or flip the sheet using a matrix. Did the sticker grow 3× bigger? Did shearing tilt it sideways while keeping its exact same area? Did it flip onto its back like a pancake? Or did it crush completely flat into a skinny line of area 0?
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That single signed area-zoom number is called the{' '}
          <MathSymbol symbolId="determinant" label="determinant" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#93C5FD]">î′</strong> and <strong className="text-[#FCD34D]">ĵ′</strong> or tap the presets. Try <strong className="text-[#E6EBF5]">Shear (area 1!)</strong> to see a slanting parallelogram keep area = 1, and <strong className="text-[#FDA4AF]">Squish flat (0)</strong> to watch area vanish completely.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> In probability models and data fitting, a determinant near <span className="font-mono">0</span> acts like a red warning siren: features became redundant copies of each other, volume collapsed, and equations trying to invert that table will explode or return garbage.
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
          naiveWay="Memorizing a·d − b·c strictly as a cross-multiply arithmetic puzzle."
          whyItBreaks="Without seeing it as signed area, det = 0 feels like a random coincidence instead of a literal geometric collapse losing a dimension forever."
          laterTopics="Directly unlocks Inverse Matrices (Lesson 17), probability density volume corrections, and finding Eigenvalues (Lesson 19)."
        />
      </section>

      <PredictChallenge
        lessonId={16}
        prompt="Suppose you apply a Shear matrix that slides the top edge of the unit square sideways by 5 units while keeping its height fixed at 1. What is det(Shear)?"
        contextLine="Hint: A slanted parallelogram has area = base × height."
        correctId="one"
        options={[
          { id: 'five', label: '5 — grows with the sideways slide', detail: 'Assumes tilting makes the sticker larger.' },
          { id: 'one', label: '1 — exact same area (base 1 × height 1)', detail: 'Tilting sideways neither stretches nor squishes area.' },
          { id: 'zero', label: '0 — tilting ruins the square', detail: 'Only happens when base and height collapse onto one line.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'one';
          return {
            passed,
            headline: passed
              ? 'Spot on — pure shear keeps area locked at 1!'
              : 'Think of a deck of cards pushed sideways: same height, same total area.',
            explanation:
              '[[1, 5], [0, 1]] has determinant (1×1) − (5×0) = 1. Every parallelogram with base 1 and vertical height 1 keeps the exact same area 1 no matter how far it leans.',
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
          Area Stretch & Flip Lab
        </h3>
        <button
          type="button"
          onClick={() => {
            setITip({ x: 2, y: 0.5 });
            setJTip({ x: -0.5, y: 1.5 });
          }}
          aria-label="Reset determinant"
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {DET_PRESETS.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => {
              setITip(pr.iTip);
              setJTip(pr.jTip);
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
        testId="lesson16-canvas"
        onDrag={(id, next) => {
          if (id === 'iTip') setITip(next);
          if (id === 'jTip') setJTip(next);
        }}
        onDrawExtra={(ctx, { tx, ty }) => {
          // Reference grid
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

          // Transformed grid
          ctx.strokeStyle = isNeg
            ? 'rgba(251, 191, 36, 0.25)'
            : isZero
            ? 'rgba(251, 113, 133, 0.35)'
            : 'rgba(52, 211, 153, 0.26)';
          ctx.lineWidth = 1.1;
          for (let g = -3; g <= 3; g++) {
            const p1 = applyMat2(M, { x: g, y: -3 });
            const p2 = applyMat2(M, { x: g, y: 3 });
            ctx.beginPath();
            ctx.moveTo(tx(p1.x), ty(p1.y));
            ctx.lineTo(tx(p2.x), ty(p2.y));
            ctx.stroke();
            const q1 = applyMat2(M, { x: -3, y: g });
            const q2 = applyMat2(M, { x: 3, y: g });
            ctx.beginPath();
            ctx.moveTo(tx(q1.x), ty(q1.y));
            ctx.lineTo(tx(q2.x), ty(q2.y));
            ctx.stroke();
          }

          // Original unit square outline dashed
          ctx.strokeStyle = '#475569';
          ctx.lineWidth = 1.2;
          ctx.setLineDash([4, 4]);
          ctx.strokeRect(tx(0), ty(1), tx(1) - tx(0), ty(0) - ty(1));
          ctx.setLineDash([]);

          // Deformed parallelogram
          const sum = { x: iTip.x + jTip.x, y: iTip.y + jTip.y };
          ctx.fillStyle = isZero
            ? 'rgba(251, 113, 133, 0.28)'
            : isNeg
            ? 'rgba(251, 191, 36, 0.24)'
            : 'rgba(52, 211, 153, 0.22)';
          ctx.strokeStyle = statusColor;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(tx(0), ty(0));
          ctx.lineTo(tx(iTip.x), ty(iTip.y));
          ctx.lineTo(tx(sum.x), ty(sum.y));
          ctx.lineTo(tx(jTip.x), ty(jTip.y));
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Centered area badge
          const cx = tx(sum.x / 2);
          const cy = ty(sum.y / 2);
          const lbl = `Area = ${formatNum(det, 2)}`;
          ctx.font = '600 12px "JetBrains Mono", monospace';
          const tw = ctx.measureText(lbl).width;
          ctx.fillStyle = 'rgba(10,14,22,0.88)';
          ctx.fillRect(cx - tw / 2 - 5, cy - 10, tw + 10, 18);
          ctx.fillStyle = statusColor;
          ctx.textAlign = 'center';
          ctx.fillText(lbl, cx, cy + 3);
        }}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Signed determinant</span>
          <span className="font-mono text-xl font-semibold tabular-nums" style={{ color: statusColor }}>
            {formatNum(det, 2)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Space behavior</span>
          <span className="text-sm font-medium text-[#E6EBF5]">
            {isZero
              ? 'Squished flat (info lost!)'
              : isNeg
              ? 'Flipped like a mirror'
              : 'Normal orientation'}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'M', dims: [2, 2], role: 'param' }]}
        operator="det"
        result={{ label: 'area×', dims: [1], role: isZero ? 'error' : 'output' }}
        compatible={!isZero}
        caption="Compares warped parallelogram area to original 1×1 square"
      />
    </div>
  );

  return { narrative, sandbox };
}
