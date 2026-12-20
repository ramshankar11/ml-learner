import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { applyMat2, lerpMat2, type Mat2, type Vec2 } from '../../math/phase2Math';
import { det2, inverse2, mulMat2, rank2 } from '../../math/phase3Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const INV_PRESETS: Array<{ label: string; mat: Mat2 }> = [
  { label: 'Stretch & Tilt', mat: [[2, 0.5], [0, 1.5]] },
  { label: 'Rotate 90°', mat: [[0, -1], [1, 0]] },
  { label: 'Squish Flat (No Undo!)', mat: [[1, 1], [0.5, 0.5]] },
];

export function useLesson17Content(props: Phase1LessonProps) {
  const [mat, setMat] = useState<Mat2>([[2, 0.5], [0, 1.5]]);
  const [timeline, setTimeline] = useState(0.5); // 0 = start, 0.5 = after M, 1.0 = rewind via M^-1
  const [inputV, setInputV] = useState<Vec2>({ x: 1.5, y: 1 });

  const inv = inverse2(mat);
  const rk = rank2(mat);
  const det = det2(mat);

  // Interpolate smoothly from I -> M (0..0.5), then M -> M^-1 * M = I (0.5..1)
  let activeMat: Mat2;
  if (timeline <= 0.5) {
    activeMat = lerpMat2(timeline * 2, mat);
  } else if (inv) {
    const tBack = (timeline - 0.5) * 2;
    const identity = mulMat2(inv, mat);
    activeMat = [
      [mat[0][0] + (identity[0][0] - mat[0][0]) * tBack, mat[0][1] + (identity[0][1] - mat[0][1]) * tBack],
      [mat[1][0] + (identity[1][0] - mat[1][0]) * tBack, mat[1][1] + (identity[1][1] - mat[1][1]) * tBack],
    ];
  } else {
    activeMat = mat; // stuck flat! no rewind possible
  }

  const movedV = applyMat2(activeMat, inputV);
  const arrows: VectorArrowDef[] = [
    {
      id: 'start',
      to: inputV,
      color: '#60A5FA70',
      dashed: true,
      label: 'start v',
      draggable: true,
      width: 2,
    },
    {
      id: 'moved',
      to: movedV,
      color: rk < 2 ? '#FB7185' : '#34D399',
      label: timeline > 0.8 && inv ? 'rewound!' : `now [${formatNum(movedV.x, 1)}, ${formatNum(movedV.y, 1)}]`,
      width: 3,
    },
  ];

  const unfoldSteps = [
    {
      label: 'Check if space kept all directions (rank & det)',
      latex: `\\det(M) = ${formatNum(det, 2)}, \\quad \\text{rank}(M) = \\textcolor{${rk === 2 ? '#34D399' : '#FB7185'}}{${rk}}`,
      explanation:
        rk === 2
          ? 'Rank 2 = column space fills the entire 2D plane. Every output came from ONE unique input, so undo exists!'
          : 'Rank 1 = column space squished onto a single line. Millions of inputs collided on top of each other—impossible to tell which one started there!',
      symbols: ['rank', 'determinant'],
    },
    {
      label: inv ? 'Build the exact undo matrix M⁻¹' : 'No undo matrix exists (singular)',
      latex: inv
        ? `M^{-1} = \\begin{bmatrix}${formatNum(inv[0][0], 2)} & ${formatNum(inv[0][1], 2)}\\\\${formatNum(inv[1][0], 2)} & ${formatNum(inv[1][1], 2)}\\end{bmatrix} \\;\\Rightarrow\\; M^{-1} M = \\begin{bmatrix}1 & 0\\\\0 & 1\\end{bmatrix}`
        : `M^{-1} = \\text{UNDEFINED (division by } \\det = 0\\text{!)}`,
      explanation: inv
        ? 'Multiplying by M⁻¹ unwinds every stretch and rotation right back to where the arrow started.'
        : 'You cannot divide by 0! Once a flat squish happens, the lost dimension cannot be guessed back.',
      symbols: ['inverse'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine blending a strawberry into a smoothie versus rotating a photograph 90°. You can easily rotate the photo back to normal—that undo move is the{' '}
          <MathSymbol symbolId="inverse" label="inverse matrix (M⁻¹)" />. You can’t un-blend the smoothie because different ingredients collapsed into the same mush.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Counting how many genuine directions survived the matrix warp is called{' '}
          <MathSymbol symbolId="rank" label="rank" />. Full rank (2 in 2D) means lossless and reversible. Collapsed rank (1 or 0) means squished flat with no undo button!
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Scrub the <strong className="text-[#E6EBF5]">Forward → Rewind</strong> timeline from 0% (start) → 50% (apply <span className="font-mono">M</span>) → 100% (apply <span className="font-mono">M⁻¹</span>). Then switch to <strong className="text-[#FDA4AF]">Squish Flat (No Undo!)</strong> and watch the rewind jam permanently!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> In classic Linear Regression, solving for the best weights requires inverting a feature matrix. When columns are redundant (rank too low), inversion crashes—so AI adds a tiny <span className="font-mono">Ridge</span> nudge to keep the matrix safely invertible.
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
          naiveWay="Assuming every matrix equation M · x = y can be solved by dividing by M."
          whyItBreaks="Whenever det(M) = 0, whole lines of different inputs land on the same output spot—so there is no single unique 'x' to rewind back to."
          laterTopics="Explains Linear Regression normal equations, low-rank compression (like compact model adapters), and why redundant features break models."
        />
      </section>

      <PredictChallenge
        lessonId={17}
        prompt="Suppose a matrix squishes the entire 2D plane flat onto the x-axis: [[1, 0], [0, 0]]. It sends both [3, 2] and [3, 99] to [3, 0]. Can an inverse matrix M⁻¹ recover the original input?"
        contextLine="Hint: How could one rule send [3, 0] back to BOTH 2 and 99 at the same time?"
        correctId="no-undo"
        options={[
          { id: 'yes-zero', label: 'Yes — just put zeros where zeros were', detail: 'Assumes the lost y value was always zero.' },
          { id: 'no-undo', label: 'No — the y coordinate was erased forever (rank 1, det 0)', detail: 'Infinite inputs collapsed onto the same output spot.' },
          { id: 'yes-flip', label: 'Yes — transpose the matrix to undo it', detail: 'Transpose only reverses pure rotations, not squishes.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'no-undo';
          return {
            passed,
            headline: passed
              ? 'Exact intuition — you cannot un-crush a flat shadow!'
              : 'Look at [3, 2] and [3, 99]: both output [3, 0].',
            explanation:
              'A function can only output one value per input, so no matrix can magically map [3, 0] back to both [3, 2] and [3, 99]. Because det = 0 and rank = 1, the inverse does not exist.',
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
          Forward & Rewind Matrix Lab
        </h3>
        <button
          type="button"
          onClick={() => {
            setMat(INV_PRESETS[0].mat);
            setTimeline(0.5);
            setInputV({ x: 1.5, y: 1 });
          }}
          aria-label="Reset inverse lab"
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {INV_PRESETS.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => {
              setMat(pr.mat);
              setTimeline(0.5);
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
        testId="lesson17-canvas"
        onDrag={(id, next) => {
          if (id === 'start') setInputV(next);
        }}
        onDrawExtra={(ctx, { tx, ty }) => {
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

          // Active warped grid
          ctx.strokeStyle = rk < 2 ? 'rgba(251,113,133,0.45)' : 'rgba(52,211,153,0.28)';
          ctx.lineWidth = 1.2;
          for (let g = -3; g <= 3; g++) {
            const p1 = applyMat2(activeMat, { x: g, y: -3 });
            const p2 = applyMat2(activeMat, { x: g, y: 3 });
            ctx.beginPath();
            ctx.moveTo(tx(p1.x), ty(p1.y));
            ctx.lineTo(tx(p2.x), ty(p2.y));
            ctx.stroke();
            const q1 = applyMat2(activeMat, { x: -3, y: g });
            const q2 = applyMat2(activeMat, { x: 3, y: g });
            ctx.beginPath();
            ctx.moveTo(tx(q1.x), ty(q1.y));
            ctx.lineTo(tx(q2.x), ty(q2.y));
            ctx.stroke();
          }

          ctx.font = '600 11px "DM Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillStyle = rk < 2 ? '#FDA4AF' : '#6EE7B7';
          ctx.fillText(
            rk < 2 && timeline > 0.5
              ? 'REWIND BLOCKED — space squished to 1D line (no inverse!)'
              : timeline <= 0.5
              ? 'Forward warp: Start → M · v'
              : 'Rewind active: M⁻¹ pulls space back to start!',
            12,
            20
          );
        }}
      />

      <div className="space-y-1.5 p-3.5 rounded-xl bg-[#0D131F] border border-[#1E293B]">
        <div className="flex justify-between text-xs">
          <label htmlFor="l17-tl" className="text-[#CBD5E1] font-medium">
            Timeline: 0% Start · 50% After M · 100% Rewind M⁻¹
          </label>
          <span className="font-mono text-[#E6EBF5] tabular-nums">{Math.round(timeline * 100)}%</span>
        </div>
        <input
          id="l17-tl"
          type="range"
          min={0}
          max={1}
          step={0.02}
          value={timeline}
          onChange={(e) => setTimeline(Number(e.target.value))}
          style={{ '--slider-accent': rk < 2 ? '#FB7185' : '#34D399' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Matrix rank</span>
          <span className={`font-mono text-xl font-semibold ${rk === 2 ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
            {rk} / 2 {rk === 2 ? '(Full)' : '(Collapsed)'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Undo button (M⁻¹)</span>
          <span className={`text-sm font-semibold ${inv ? 'text-[#6EE7B7]' : 'text-[#FDA4AF]'}`}>
            {inv ? 'Available' : 'None (det = 0)'}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'M⁻¹', dims: [2, 2], role: inv ? 'param' : 'error' },
          { label: 'M', dims: [2, 2], role: 'input' },
        ]}
        operator="·"
        result={inv ? { label: 'Identity', dims: [2, 2], role: 'output' } : undefined}
        compatible={!!inv}
        caption={inv ? 'M⁻¹ · M cancels out completely' : 'Collapsed rank prevents inversion'}
      />
    </div>
  );

  return { narrative, sandbox };
}
