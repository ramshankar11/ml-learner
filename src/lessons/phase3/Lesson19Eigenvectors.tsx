import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { applyMat2, l2Norm, type Mat2, type Vec2 } from '../../math/phase2Math';
import { isOnSameSpanLine, realEigen2x2 } from '../../math/phase3Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const EIGEN_PRESETS: Array<{ label: string; mat: Mat2 }> = [
  { label: 'Diagonal (2, 0.5)', mat: [[2, 0], [0, 0.5]] },
  { label: 'Upper Mix', mat: [[2, 1], [0, 1]] },
  { label: 'Shear (1 line!)', mat: [[1, 1], [0, 1]] },
  { label: 'Rotate 90° (none!)', mat: [[0, -1], [1, 0]] },
];

export function useLesson19Content(props: Phase1LessonProps) {
  const [mat, setMat] = useState<Mat2>([[2, 1], [0, 1]]);
  const [probe, setProbe] = useState<Vec2>({ x: 1.5, y: 1 });
  const [showTracks, setShowTracks] = useState(true);

  const out = applyMat2(mat, probe);
  const eigenPairs = realEigen2x2(mat);
  const locked = isOnSameSpanLine(probe, out, 0.08);
  const estLambda = l2Norm(probe) > 0.05
    ? (probe.x * out.x + probe.y * out.y) / (probe.x * probe.x + probe.y * probe.y)
    : 0;

  const arrows: VectorArrowDef[] = [
    {
      id: 'out',
      to: out,
      color: locked ? '#34D399' : '#FBBF24',
      label: `M·v [${formatNum(out.x, 1)}, ${formatNum(out.y, 1)}]`,
      width: 2.8,
    },
    {
      id: 'probe',
      to: probe,
      color: '#60A5FA',
      label: `v [${formatNum(probe.x, 1)}, ${formatNum(probe.y, 1)}]`,
      draggable: true,
      width: 3,
    },
  ];

  const unfoldSteps = [
    {
      label: 'Look for arrows that refuse to spin off their line',
      latex: `M\\,\\textcolor{#60A5FA}{\\vec{v}} = \\textcolor{#FBBF24}{\\lambda}\\,\\textcolor{#60A5FA}{\\vec{v}}`,
      explanation: locked
        ? `Locked! Your arrow only stretched by λ = ${formatNum(estLambda, 2)} without spinning at all!`
        : 'Right now M knocked your arrow off its original line—try dragging v onto one of the emerald tracks!',
      symbols: ['eigen', 'matrix'],
    },
    {
      label: 'Exact special directions for this matrix',
      latex:
        eigenPairs.length === 0
          ? `\\text{No real eigenvectors (pure rotation spins EVERY arrow!)}`
          : eigenPairs
              .map(
                (e, i) =>
                  `\\lambda_${i + 1} = ${formatNum(e.value, 2)},\\; \\vec{v}_${i + 1} \\approx [${formatNum(e.vector.x, 2)}, ${formatNum(e.vector.y, 2)}]`
              )
              .join(' \\quad \\text{|} \\quad '),
      explanation:
        eigenPairs.length === 0
          ? 'A 90° spin swings every arrow off its starting track, so no real line stays put.'
          : 'Any point on those lines simply scales by its matching stretch factor λ.',
      symbols: ['eigen'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Spin a globe on your desk. Almost every city swings in a giant circle—except the solid steel rod running through the North and South Poles, which stays right on its own track!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          When a matrix warps space, most arrows get knocked sideways off their line. The rare special arrows that stay strictly on their own line—merely stretching, shrinking, or flipping backward—are called{' '}
          <MathSymbol symbolId="eigen" label="eigenvectors" />, and their stretch factor is the{' '}
          <strong className="text-[#FCD34D]">eigenvalue (λ)</strong>.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the blue <strong className="text-[#93C5FD]">v</strong> arrow around the grid until the amber <strong className="text-[#FCD34D]">M·v</strong> output snaps straight onto the same line and lights up emerald! Try <strong className="text-[#E6EBF5]">Rotate 90°</strong> to see a matrix with <em>zero</em> real eigenvectors.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> In Phase 7, <strong>Principal Component Analysis (PCA)</strong> finds the eigenvectors of your data’s spread matrix. The eigenvector with the biggest eigenvalue literally points along the direction with the largest projected variance (not necessarily the most predictive information).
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
          naiveWay="Computing M¹⁰⁰ by multiplying a messy matrix by itself a hundred times."
          whyItBreaks="Repeated multiplies get slow and hard to understand—if the matrix has a full eigenvector basis, powers simplify to λ¹⁰⁰ along each eigenvector."
          laterTopics="Completes Phase 3! Directly powers PCA compression (Phase 7) and explains exploding vs vanishing signals in repeated neural layers (Phase 8)."
        />
      </section>

      <PredictChallenge
        lessonId={19}
        prompt="Suppose a matrix rotates every single vector on the 2D plane by 90° counterclockwise (with zero stretching). How many real eigenvectors does it have?"
        contextLine="Hint: Does ANY arrow stay on its own starting line after turning 90°?"
        correctId="zero"
        options={[
          { id: 'two', label: 'Two — the x-axis and y-axis', detail: 'Actually both axes swing 90° onto each other.' },
          { id: 'zero', label: 'Zero — every single arrow spins off its track', detail: 'No non-zero arrow remains parallel to itself.' },
          { id: 'infinite', label: 'Infinitely many — since length stayed 1', detail: 'Preserving length is not enough; direction must stay on the line.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'zero';
          return {
            passed,
            headline: passed
              ? 'Nailed it — pure rotation knocks every arrow off track!'
              : 'Remember: eigenvectors must stay on their own span line.',
            explanation:
              'Every non-zero vector turns 90° perpendicular to where it started—so no nonzero vector satisfies M·v = λ·v with a real eigenvalue.',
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
          Eigenvector Hunter
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowTracks((s) => !s)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              showTracks
                ? 'bg-[#34D399]/14 border-[#34D399]/45 text-[#6EE7B7]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
            }`}
          >
            {showTracks ? 'Tracks shown' : 'Show tracks'}
          </button>
          <button
            type="button"
            onClick={() => {
              setMat([[2, 1], [0, 1]]);
              setProbe({ x: 1.5, y: 1 });
            }}
            aria-label="Reset eigenvector lab"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {EIGEN_PRESETS.map((pr) => (
          <button
            key={pr.label}
            type="button"
            onClick={() => setMat(pr.mat)}
            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#161E2E] border border-[#26354E] text-[#CBD5E1] hover:text-white hover:border-[#60A5FA]/60 transition-colors"
          >
            {pr.label}
          </button>
        ))}
      </div>

      <VectorCanvas2D
        range={4.5}
        arrows={arrows}
        testId="lesson19-canvas"
        onDrag={(id, next) => {
          if (id === 'probe') setProbe(next);
        }}
        onDrawExtra={(ctx, { tx, ty }) => {
          // Probe's own extended span line
          const lp = l2Norm(probe);
          if (lp > 0.05) {
            const ux = probe.x / lp;
            const uy = probe.y / lp;
            ctx.strokeStyle = locked ? 'rgba(52, 211, 153, 0.45)' : 'rgba(96, 165, 250, 0.22)';
            ctx.lineWidth = locked ? 3 : 1.5;
            ctx.setLineDash([6, 4]);
            ctx.beginPath();
            ctx.moveTo(tx(-ux * 10), ty(-uy * 10));
            ctx.lineTo(tx(ux * 10), ty(uy * 10));
            ctx.stroke();
            ctx.setLineDash([]);
          }

          // Optional revealed eigenvector tracks
          if (showTracks) {
            for (const ep of eigenPairs) {
              ctx.strokeStyle = 'rgba(52, 211, 153, 0.28)';
              ctx.lineWidth = 4;
              ctx.beginPath();
              ctx.moveTo(tx(-ep.vector.x * 10), ty(-ep.vector.y * 10));
              ctx.lineTo(tx(ep.vector.x * 10), ty(ep.vector.y * 10));
              ctx.stroke();
            }
          }

          ctx.font = '600 11px "DM Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillStyle = locked ? '#6EE7B7' : '#FCD34D';
          ctx.fillText(
            locked
              ? `LOCKED ON EIGENVECTOR! Stretch λ = ${formatNum(estLambda, 2)} (zero spin)`
              : eigenPairs.length === 0
              ? 'Pure rotation — zero real tracks exist!'
              : 'Knocked off track — drag blue arrow onto an emerald track',
            12,
            20
          );
        }}
      />

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Status</span>
          <span className={`text-sm font-semibold ${locked ? 'text-[#6EE7B7]' : 'text-[#FCD34D]'}`}>
            {locked ? 'On eigenvector line!' : 'Spun off line'}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Real eigen-tracks found</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {eigenPairs.length}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'M', dims: [2, 2], role: 'param' },
          { label: 'v', dims: [2], role: 'input' },
        ]}
        operator="→"
        result={{ label: locked ? 'λ·v' : 'M·v', dims: [2], role: locked ? 'output' : 'param' }}
        compatible
        caption={
          locked
            ? 'Same line before & after — eigenvector locked!'
            : 'Different line right now — keep dragging v'
        }
      />
    </div>
  );

  return { narrative, sandbox };
}
