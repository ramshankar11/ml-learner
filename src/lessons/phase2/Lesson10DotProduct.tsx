import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import {
  angleDegrees,
  dotVec2,
  l2Norm,
  projectVec2,
  type Vec2,
} from '../../math/phase2Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { VectorCanvas2D, type VectorArrowDef } from '../../components/engine/VectorCanvas2D';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export function useLesson10Content(props: Phase1LessonProps) {
  const [movie, setMovie] = useState<Vec2>({ x: 3, y: 2 });
  const [viewer, setViewer] = useState<Vec2>({ x: 3.5, y: 0.5 });

  const dot = dotVec2(movie, viewer);
  const proj = projectVec2(movie, viewer);
  const ang = angleDegrees(movie, viewer);
  const signColor = dot > 0.2 ? '#34D399' : dot < -0.2 ? '#FB7185' : '#94A3B8';

  const arrows: VectorArrowDef[] = [
    {
      id: 'viewer',
      to: viewer,
      color: '#FBBF24',
      label: `viewer [${formatNum(viewer.x, 1)}, ${formatNum(viewer.y, 1)}]`,
      draggable: true,
      width: 2.8,
    },
    {
      id: 'movie',
      to: movie,
      color: '#60A5FA',
      label: `movie [${formatNum(movie.x, 1)}, ${formatNum(movie.y, 1)}]`,
      draggable: true,
      width: 2.8,
    },
  ];

  const unfoldSteps = [
    {
      label: 'Multiply matching slots side by side',
      latex: `\\textcolor{#60A5FA}{\\vec{m}} \\cdot \\textcolor{#FBBF24}{\\vec{u}} = (${formatNum(movie.x, 1)} \\times ${formatNum(viewer.x, 1)}) + (${formatNum(movie.y, 1)} \\times ${formatNum(viewer.y, 1)})`,
      explanation: 'Action matches action; comedy matches comedy.',
      symbols: ['dot'],
    },
    {
      label: 'Add those products into one alignment score',
      latex: `= ${formatNum(movie.x * viewer.x, 2)} + (${formatNum(movie.y * viewer.y, 2)}) = \\textcolor{${signColor}}{${formatNum(dot, 2)}}`,
      explanation:
        dot > 0.2
          ? `Positive (${formatNum(dot, 2)}): they lean the same direction (${formatNum(ang, 0)}° apart) — good match!`
          : dot < -0.2
          ? `Negative (${formatNum(dot, 2)}): they oppose each other (${formatNum(ang, 0)}° apart) — poor match!`
          : `Right near zero (${formatNum(dot, 2)}): perpendicular (${formatNum(ang, 0)}°) — completely unrelated!`,
      symbols: ['dot'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine shining a flashlight straight down onto the amber arrow so the blue arrow casts a shadow. How long that shadow lands (times the amber arrow’s length) tells you whether both arrows are pulling together, ignoring each other, or pulling opposite ways.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That simple alignment score—computed by multiplying matching slots and adding them up—is called the{' '}
          <MathSymbol symbolId="dot" label="dot product (a · b)" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag either arrow until the dashed perpendicular shadow hits <strong className="text-[#E6EBF5]">[0, 0]</strong> (90° right angle). Watch the score flip cleanly between <strong className="text-[#6EE7B7]">positive</strong>, <strong className="text-[#CBD5E1]">zero</strong>, and <strong className="text-[#FDA4AF]">negative</strong>.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A streaming recommender scores a movie <span className="font-mono">[action, comedy]</span> against your viewer taste vector using a single dot product. High positive score → recommend it! Near zero → unrelated. Negative → hide it. Inside neural networks, every single neuron runs a dot product of inputs × weights!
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
          naiveWay="Comparing every feature one by one with brittle nested if-statements."
          whyItBreaks="Nested rules fail on continuous trade-offs like 'mostly action, a hint of comedy.' One dot product blends every matching trait smoothly into a single score."
          laterTopics="It is the single most repeated calculation in AI: matrix multiplication, linear regression, cosine similarity, and neural layer scoring."
        />
      </section>

      <PredictChallenge
        lessonId={10}
        prompt="Suppose movie A is [3, 0] (pure action) and viewer U is [0, 4] (pure comedy). What is their dot product A · U?"
        contextLine="Hint: Visually, the two arrows meet at a 90° right angle."
        correctId="zero"
        options={[
          {
            id: 'twelve',
            label: '12 — multiplying both nonzero numbers',
            detail: '3 × 4 = 12 regardless of which slot each sits in.',
          },
          {
            id: 'zero',
            label: '0 — zero overlap in traits',
            detail: 'Matching slots cancel to (3×0) + (0×4) = 0.',
          },
          {
            id: 'seven',
            label: '7 — adding the two scores together',
            detail: 'Combines 3 action + 4 comedy.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'zero';
          return {
            passed,
            headline: passed
              ? 'Spot on — perpendicular arrows score exactly 0!'
              : 'Remember: only matching slots multiply together.',
            explanation:
              '(3 × 0) + (0 × 4) = 0. Visually, a flashlight shining down onto pure comedy casts zero shadow from pure action. Whenever two arrows stand at 90°, their dot product is always 0.',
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
          Shadow & Alignment Lab
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setMovie({ x: 0, y: 3 });
              setViewer({ x: 3.5, y: 0 });
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#161E2E] border border-[#26354E] text-[#CBD5E1] hover:text-white transition-colors"
          >
            Snap 90°
          </button>
          <button
            type="button"
            onClick={() => {
              setMovie({ x: -3, y: -1 });
              setViewer({ x: 3.5, y: 1 });
            }}
            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-[#161E2E] border border-[#26354E] text-[#FDA4AF] hover:border-[#FB7185]/60 transition-colors"
          >
            Oppose
          </button>
          <button
            type="button"
            onClick={() => {
              setMovie({ x: 3, y: 2 });
              setViewer({ x: 3.5, y: 0.5 });
            }}
            aria-label="Reset dot product"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <VectorCanvas2D
        range={5}
        arrows={arrows}
        testId="lesson10-canvas"
        onDrag={(id, next) => {
          if (id === 'movie') setMovie(next);
          if (id === 'viewer') setViewer(next);
        }}
        onDrawExtra={(ctx, { tx, ty }) => {
          // Draw extended line along viewer arrow so shadow always has a track
          const vLen = l2Norm(viewer);
          if (vLen > 0.1) {
            const ux = viewer.x / vLen;
            const uy = viewer.y / vLen;
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.18)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(tx(-ux * 10), ty(-uy * 10));
            ctx.lineTo(tx(ux * 10), ty(uy * 10));
            ctx.stroke();

            // Perpendicular dashed drop line from movie tip to shadow tip
            ctx.strokeStyle = '#94A3B8';
            ctx.lineWidth = 1.4;
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.moveTo(tx(movie.x), ty(movie.y));
            ctx.lineTo(tx(proj.x), ty(proj.y));
            ctx.stroke();
            ctx.setLineDash([]);

            // Thick shadow segment from origin to projection
            ctx.strokeStyle = signColor;
            ctx.lineWidth = 6;
            ctx.globalAlpha = 0.65;
            ctx.beginPath();
            ctx.moveTo(tx(0), ty(0));
            ctx.lineTo(tx(proj.x), ty(proj.y));
            ctx.stroke();
            ctx.globalAlpha = 1;

            // Shadow tip dot
            ctx.fillStyle = signColor;
            ctx.beginPath();
            ctx.arc(tx(proj.x), ty(proj.y), 4.5, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.font = '600 11px "DM Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillStyle = signColor;
          ctx.fillText(
            dot > 0.2
              ? `Shadow lands forward · Strong match (${formatNum(ang, 0)}°)`
              : dot < -0.2
              ? `Shadow lands backward · Opposite (${formatNum(ang, 0)}°)`
              : `No shadow · Perpendicular / unrelated (${formatNum(ang, 0)}°)`,
            12,
            20
          );
        }}
      />

      <div className="grid grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Dot product</span>
          <span
            className="font-mono text-lg font-semibold tabular-nums"
            style={{ color: signColor }}
          >
            {formatNum(dot, 2)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Angle between</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(ang, 0)}°
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#94A3B8]">Shadow length</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(l2Norm(viewer) > 0.05 ? dot / l2Norm(viewer) : 0, 2)}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'movie', dims: [2], role: 'input' },
          { label: 'viewer', dims: [2], role: 'param' },
        ]}
        operator="·"
        result={{ label: 'score', dims: [1], role: dot < -0.2 ? 'error' : 'output' }}
        caption="Two matching lists collapse into one alignment number"
      />
    </div>
  );

  return { narrative, sandbox };
}
