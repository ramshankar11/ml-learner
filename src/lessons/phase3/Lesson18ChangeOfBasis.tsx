import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import type { Mat2, Vec2 } from '../../math/phase2Math';
import { changeOfBasisMatrix, toBasisCoords } from '../../math/phase3Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const ROT90: Mat2 = [[0, -1], [1, 0]];

export function useLesson18Content(props: Phase1LessonProps) {
  const [b1, setB1] = useState<Vec2>({ x: 1.5, y: 0.5 });
  const [b2, setB2] = useState<Vec2>({ x: -0.5, y: 1.5 });
  const [target, setTarget] = useState<Vec2>({ x: 2.5, y: 2 });

  const friendCoords = toBasisCoords(b1, b2, target);
  const friendRot = changeOfBasisMatrix(b1, b2, ROT90);

  const arrows: VectorArrowDef[] = [
    {
      id: 'b1',
      to: b1,
      color: '#60A5FA',
      label: `b₁`,
      draggable: true,
      width: 2.6,
    },
    {
      id: 'b2',
      to: b2,
      color: '#FBBF24',
      label: `b₂`,
      draggable: true,
      width: 2.6,
    },
    {
      id: 'target',
      to: target,
      color: '#34D399',
      label: `v [${formatNum(target.x, 1)}, ${formatNum(target.y, 1)}]`,
      draggable: true,
      width: 3,
    },
  ];

  const unfoldSteps = [
    {
      label: 'Read the SAME arrow in two different grid languages',
      latex: friendCoords
        ? `\\textcolor{#34D399}{\\vec{v}_{\\text{you}}} = \\begin{bmatrix}${formatNum(target.x, 1)}\\\\${formatNum(target.y, 1)}\\end{bmatrix} \\quad \\Longleftrightarrow \\quad \\textcolor{#FBBF24}{\\vec{v}_{\\text{friend}}} = \\begin{bmatrix}${formatNum(friendCoords.x, 2)}\\\\${formatNum(friendCoords.y, 2)}\\end{bmatrix}`
        : `\\text{Friend’s grid collapsed — cannot translate!}`,
      explanation: friendCoords
        ? `Check it! ${formatNum(friendCoords.x, 2)} copies of b₁ + ${formatNum(friendCoords.y, 2)} copies of b₂ lands right on [${formatNum(target.x, 1)}, ${formatNum(target.y, 1)}].`
        : 'Spread b₁ and b₂ apart so they cover the 2D floor.',
      symbols: ['changeOfBasis'],
    },
    {
      label: 'Translate a 90° rotation into friend’s tilted grid (P⁻¹ M P)',
      latex: friendRot
        ? `P^{-1} M P = \\begin{bmatrix}${formatNum(friendRot[0][0], 2)} & ${formatNum(friendRot[0][1], 2)}\\\\${formatNum(friendRot[1][0], 2)} & ${formatNum(friendRot[1][1], 2)}\\end{bmatrix}`
        : `P^{-1} M P = \\text{UNDEFINED}`,
      explanation: 'Step 1 (P): switch into your grid. Step 2 (M): rotate 90°. Step 3 (P⁻¹): translate back into your friend’s grid!',
      symbols: ['changeOfBasis', 'inverse'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine two hikers pointing at the exact same mountain peak. One gives compass directions using <em>North & East</em>; the other uses a tilted street map aligned with <em>Main St & Oak Ave</em>. The peak never moved—only the numbers describing it changed!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Translating coordinates—and whole transformations—between two grids is called{' '}
          <MathSymbol symbolId="changeOfBasis" label="change of basis (P⁻¹ M P)" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#93C5FD]">b₁</strong> and <strong className="text-[#FCD34D]">b₂</strong> arrows to tilt your friend’s grid, or drag the green <strong className="text-[#6EE7B7]">v</strong> arrow around. Watch the friend’s coordinates update live for the <em>exact same arrow</em>.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Principal Component Analysis (PCA) rotates a messy tilted spreadsheet into a clean new basis aligned with the widest spread of data—so dropping noisy dimensions takes just 1 line of math instead of tangled formulas.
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
          naiveWay="Sticking forever to raw x/y axes even when data lies along a tilted diagonal."
          whyItBreaks="A simple stretch along a diagonal looks like a messy 4-number matrix on standard axes. Switch to the data’s natural grid and the transformation simplifies dramatically."
          laterTopics="Set up Eigenvectors (Lesson 19) right next door and Principal Component Analysis (PCA) in Phase 7."
        />
      </section>

      <PredictChallenge
        lessonId={18}
        prompt="Suppose your friend uses starter arrows b₁ = [2, 0] and b₂ = [0, 2] (double-sized ruler steps). You point to v = [6, 4] on your normal grid. What numbers describe that EXACT same arrow on your friend’s grid?"
        contextLine="Hint: How many double-sized steps do you take to reach 6 right and 4 up?"
        correctId="3-2"
        options={[
          { id: '12-8', label: '[12, 8] — multiplies by 2', detail: 'Confuses larger ruler units with more steps.' },
          { id: '3-2', label: '[3, 2] — takes half as many giant steps', detail: '3×[2,0] + 2×[0,2] = [6,4].' },
          { id: '6-4', label: '[6, 4] — numbers never change', detail: 'Ignores that the grid spacing doubled.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '3-2';
          return {
            passed,
            headline: passed
              ? 'Yes — giant grid steps mean smaller coordinates!'
              : 'Remember: each step of your friend’s ruler covers 2 of your units.',
            explanation:
              '3 × [2, 0] + 2 × [0, 2] = [6, 4]. Measuring in yards instead of feet gives smaller numbers for the exact same physical arrow.',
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
          Two-Grid Translator
        </h3>
        <button
          type="button"
          onClick={() => {
            setB1({ x: 1.5, y: 0.5 });
            setB2({ x: -0.5, y: 1.5 });
            setTarget({ x: 2.5, y: 2 });
          }}
          aria-label="Reset grids"
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <VectorCanvas2D
        range={4}
        hideDefaultGrid
        arrows={arrows}
        testId="lesson18-canvas"
        onDrag={(id, next) => {
          if (id === 'b1') setB1(next);
          if (id === 'b2') setB2(next);
          if (id === 'target') setTarget(next);
        }}
        onDrawExtra={(ctx, { tx, ty }) => {
          // Subtle standard grid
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

          // Friend's tilted basis grid
          if (friendCoords) {
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
            ctx.lineWidth = 1.1;
            for (let g = -3; g <= 3; g++) {
              const s1 = { x: g * b1.x - 3 * b2.x, y: g * b1.y - 3 * b2.y };
              const e1 = { x: g * b1.x + 3 * b2.x, y: g * b1.y + 3 * b2.y };
              ctx.beginPath();
              ctx.moveTo(tx(s1.x), ty(s1.y));
              ctx.lineTo(tx(e1.x), ty(e1.y));
              ctx.stroke();

              const s2 = { x: -3 * b1.x + g * b2.x, y: -3 * b1.y + g * b2.y };
              const e2 = { x: 3 * b1.x + g * b2.x, y: 3 * b1.y + g * b2.y };
              ctx.beginPath();
              ctx.moveTo(tx(s2.x), ty(s2.y));
              ctx.lineTo(tx(e2.x), ty(e2.y));
              ctx.stroke();
            }

            // Show friend's path to target
            const mid = { x: friendCoords.x * b1.x, y: friendCoords.x * b1.y };
            ctx.strokeStyle = '#60A5FA88';
            ctx.lineWidth = 2;
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(tx(0), ty(0));
            ctx.lineTo(tx(mid.x), ty(mid.y));
            ctx.stroke();
            ctx.strokeStyle = '#FBBF2488';
            ctx.beginPath();
            ctx.moveTo(tx(mid.x), ty(mid.y));
            ctx.lineTo(tx(target.x), ty(target.y));
            ctx.stroke();
            ctx.setLineDash([]);
          }
        }}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#6EE7B7]">Your standard coords</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            [{formatNum(target.x, 1)}, {formatNum(target.y, 1)}]
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#FBBF24]/30">
          <span className="block text-[11px] text-[#FCD34D]">Friend’s tilted coords</span>
          <span className="font-mono text-lg font-semibold text-[#FCD34D] tabular-nums">
            {friendCoords
              ? `[${formatNum(friendCoords.x, 2)}, ${formatNum(friendCoords.y, 2)}]`
              : 'Grid collapsed'}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'P⁻¹', dims: [2, 2], role: 'param' },
          { label: 'v', dims: [2], role: 'input' },
        ]}
        operator="·"
        result={{ label: 'v_alt', dims: [2], role: friendCoords ? 'output' : 'error' }}
        compatible={!!friendCoords}
        caption="Same arrow, translated into tilted grid units"
      />
    </div>
  );

  return { narrative, sandbox };
}
