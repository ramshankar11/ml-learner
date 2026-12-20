import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { l1Norm, l2Norm, normalizeVec2, type Vec2 } from '../../math/phase2Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson9Content(props: Phase1LessonProps) {
  const [p, setP] = useState<Vec2>({ x: 3, y: 2.5 });
  const [showUnit, setShowUnit] = useState(true);

  const l1 = l1Norm(p);
  const l2 = l2Norm(p);
  const unit = normalizeVec2(p);

  const arrows: VectorArrowDef[] = [
    ...(showUnit && l2 > 0.05
      ? [
          {
            id: 'unit',
            to: unit,
            color: '#34D399',
            label: `unit [${formatNum(unit.x, 2)}, ${formatNum(unit.y, 2)}]`,
            width: 3,
          },
        ]
      : []),
    {
      id: 'p',
      to: p,
      color: '#60A5FA',
      label: `p [${formatNum(p.x, 1)}, ${formatNum(p.y, 1)}]`,
      draggable: true,
      width: 2.6,
    },
  ];

  const unfoldSteps = [
    {
      label: 'L1 Manhattan norm (walk along grid streets)',
      latex: `\\textcolor{#FBBF24}{\\|\\vec{p}\\|_1} = |${formatNum(p.x, 1)}| + |${formatNum(p.y, 1)}| = ${formatNum(Math.abs(p.x), 1)} + ${formatNum(Math.abs(p.y), 1)} = \\textcolor{#FBBF24}{${formatNum(l1, 2)}}`,
      explanation: 'Adds absolute block steps with no squares—penalizes every nonzero slot equally and steadily.',
      symbols: ['l1l2'],
    },
    {
      label: 'L2 Euclidean norm (straight crow-flies ruler)',
      latex: `\\textcolor{#60A5FA}{\\|\\vec{p}\\|_2} = \\sqrt{(${formatNum(p.x, 1)})^2 + (${formatNum(p.y, 1)})^2} = \\sqrt{${formatNum(p.x * p.x + p.y * p.y, 2)}} = \\textcolor{#60A5FA}{${formatNum(l2, 2)}}`,
      explanation: 'The classic right-triangle hypotenuse—always shorter than (or equal to) the stepped L1 path.',
      symbols: ['l1l2'],
    },
    {
      label: 'Normalize to a length-1 unit arrow',
      latex: `\\textcolor{#34D399}{\\hat{p}} = \\frac{\\vec{p}}{\\|\\vec{p}\\|_2} = \\frac{1}{${formatNum(Math.max(l2, 0.01), 2)}}\\begin{bmatrix}${formatNum(p.x, 1)}\\\\${formatNum(p.y, 1)}\\end{bmatrix} = \\textcolor{#34D399}{\\begin{bmatrix}${formatNum(unit.x, 2)}\\\\${formatNum(unit.y, 2)}\\end{bmatrix}}`,
      explanation: 'Dividing by its own length shrinks or stretches any arrow right onto the radius-1 circle, keeping pure direction.',
      symbols: ['l1l2'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Suppose you want to measure how far a taxi drove from the corner <span className="font-mono text-[#E6EBF5]">[0, 0]</span> to <span className="font-mono text-[#E6EBF5]">[3, 2.5]</span>. You have two natural rulers: walk right-then-up along city blocks (nicknamed the{' '}
          <MathSymbol symbolId="l1l2" label="L1 norm" />), or stretch a straight diagonal tape measure (<strong className="text-[#93C5FD]">L2 norm</strong>).
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          When you only care about <em>which way</em> an arrow points (not how huge it is), divide every slot by its L2 length. That snaps the arrow right onto the glowing emerald circle of length 1.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#93C5FD]">p</strong> around the grid. Notice the amber L1 block path is always ≥ the blue straight L2 ruler—only matching when <strong className="text-[#E6EBF5]">p</strong> sits flat on an axis. Toggle <strong className="text-[#6EE7B7]">Unit circle</strong> to watch normalization snap onto radius 1.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Models use norms to prevent giant runaway weights during training (regularization). An <strong>L1 penalty</strong> (<span className="font-mono">Lasso</span>) pushes unimportant feature weights all the way to exact zero—automatically pruning noisy inputs—while an <strong>L2 penalty</strong> (<span className="font-mono">Ridge</span>) gently shrinks huge weights down smoothly.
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
          naiveWay="Leaving arrows unscaled when comparing two items of wildly different sizes."
          whyItBreaks="A noisy document with 1,000 words dwarfs a crisp 10-word query just because its numbers are bigger. Norms measure magnitude explicitly and let you strip size out cleanly."
          laterTopics="Powers customer distance search, Cosine Similarity (Lesson 11), feature scaling, and Lasso/Ridge regularization in Phase 7."
        />
      </section>

      <PredictChallenge
        lessonId={9}
        prompt="Compare the L1 (city-block) length and L2 (straight ruler) length of p = [3, 4]. Which statement is true?"
        contextLine="Hint: Compute |3| + |4| versus √(3² + 4²)."
        correctId="l1-7-l2-5"
        options={[
          {
            id: 'both-5',
            label: 'Both L1 and L2 equal 5',
            detail: 'Both rulers always agree on the same diagonal arrow.',
          },
          {
            id: 'l1-7-l2-5',
            label: 'L1 = 7 blocks, while L2 = 5 straight units',
            detail: 'Walking along corners is longer than flying straight.',
          },
          {
            id: 'l1-5-l2-7',
            label: 'L1 = 5 blocks, while L2 = 7 straight units',
            detail: 'Squaring makes L2 larger than L1.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'l1-7-l2-5';
          return {
            passed,
            headline: passed
              ? 'Right on — 3-4-5 triangle vs 7 city blocks!'
              : 'Double check: straight diagonal beats walking the corner.',
            explanation:
              'L1 adds |3| + |4| = 7 blocks. L2 computes √(9 + 16) = √25 = 5. For any point off the axes, the straight diagonal is strictly shorter than turning a 90° corner.',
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
          L1 vs L2 Ruler & Unit Circle
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowUnit((u) => !u)}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              showUnit
                ? 'bg-[#34D399]/14 border-[#34D399]/45 text-[#6EE7B7]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
            }`}
          >
            {showUnit ? 'Unit circle on' : 'Show unit circle'}
          </button>
          <button
            type="button"
            onClick={() => setP({ x: 3, y: 2.5 })}
            aria-label="Reset vector"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <VectorCanvas2D
        range={5}
        arrows={arrows}
        testId="lesson9-canvas"
        onDrag={(id, next) => {
          if (id === 'p') setP(next);
        }}
        onDrawExtra={(ctx, { tx, ty, scale }) => {
          // Draw L1 stepped Manhattan path in amber
          ctx.strokeStyle = '#FBBF24';
          ctx.lineWidth = 2.2;
          ctx.setLineDash([6, 4]);
          ctx.beginPath();
          ctx.moveTo(tx(0), ty(0));
          ctx.lineTo(tx(p.x), ty(0));
          ctx.lineTo(tx(p.x), ty(p.y));
          ctx.stroke();
          ctx.setLineDash([]);

          // Right angle square marker
          const sq = 0.28;
          const sx = p.x >= 0 ? -sq : sq;
          const sy = p.y >= 0 ? sq : -sq;
          if (Math.abs(p.x) > 0.5 && Math.abs(p.y) > 0.5) {
            ctx.strokeStyle = '#FBBF2499';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(tx(p.x + sx), ty(0));
            ctx.lineTo(tx(p.x + sx), ty(sy));
            ctx.lineTo(tx(p.x), ty(sy));
            ctx.stroke();
          }

          // Radius-1 unit circle
          if (showUnit) {
            ctx.strokeStyle = 'rgba(52, 211, 153, 0.45)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.arc(tx(0), ty(0), scale, 0, Math.PI * 2);
            ctx.stroke();
          }

          // L1 leg labels with dark halo
          ctx.font = '600 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'center';
          const xLbl = `|x|=${formatNum(Math.abs(p.x), 1)}`;
          const xw = ctx.measureText(xLbl).width;
          ctx.fillStyle = 'rgba(10,14,22,0.88)';
          ctx.fillRect(tx(p.x / 2) - xw / 2 - 3, ty(0) + (p.y >= 0 ? 5 : -19), xw + 6, 14);
          ctx.fillStyle = '#FCD34D';
          ctx.fillText(xLbl, tx(p.x / 2), ty(0) + (p.y >= 0 ? 15 : -8));

          if (Math.abs(p.y) >= 0.5) {
            const yLbl = `|y|=${formatNum(Math.abs(p.y), 1)}`;
            const yw = ctx.measureText(yLbl).width;
            const yx = tx(p.x) + (p.x >= 0 ? 8 : -yw - 8);
            const yy = ty(p.y * 0.72);
            ctx.fillStyle = 'rgba(10,14,22,0.88)';
            ctx.fillRect(yx - 3, yy - 8, yw + 6, 14);
            ctx.fillStyle = '#FCD34D';
            ctx.textAlign = 'left';
            ctx.fillText(yLbl, yx, yy + 3);
          }
        }}
      />

      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#FCD34D]">L1 Manhattan</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(l1, 2)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#93C5FD]">L2 Straight</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(l2, 2)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#6EE7B7]">Normalized len</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {l2 > 0.05 ? '1.00' : '0.00'}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'p', dims: [2], role: 'input' }]}
        operator="→"
        result={{ label: '‖p‖', dims: [1], role: 'output' }}
        caption="Compresses an arrow of any size into one length score"
      />
    </div>
  );

  return { narrative, sandbox };
}
