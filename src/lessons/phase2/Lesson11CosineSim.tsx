import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import {
  angleDegrees,
  cosineSimilarity,
  dotVec2,
  l2Norm,
  normalizeVec2,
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

export function useLesson11Content(props: Phase1LessonProps) {
  const [queryBase, setQueryBase] = useState<Vec2>({ x: 2.5, y: 0.5 });
  const [docBase, setDocBase] = useState<Vec2>({ x: 1, y: 1.5 });
  const [docScale, setDocScale] = useState(2.2);

  const scaledDoc = scaleVec2(docBase, docScale);
  const dot = dotVec2(queryBase, scaledDoc);
  const cos = cosineSimilarity(queryBase, scaledDoc);
  const ang = angleDegrees(queryBase, scaledDoc);
  const unitQ = normalizeVec2(queryBase);
  const unitD = normalizeVec2(scaledDoc);
  const qLen = l2Norm(queryBase);
  const dLen = l2Norm(scaledDoc);

  const arrows: VectorArrowDef[] = [
    {
      id: 'doc',
      to: {
        x: Math.max(-4.8, Math.min(4.8, scaledDoc.x)),
        y: Math.max(-4.8, Math.min(4.8, scaledDoc.y)),
      },
      color: '#FBBF2466',
      dashed: true,
      width: 2.2,
      label: `article (×${formatNum(docScale, 1)})`,
    },
    {
      id: 'docBase',
      to: docBase,
      color: '#FBBF24',
      label: `article base`,
      draggable: true,
      width: 2.8,
    },
    {
      id: 'query',
      to: queryBase,
      color: '#60A5FA',
      label: `query`,
      draggable: true,
      width: 2.8,
    },
    ...(qLen > 0.05
      ? [{ id: 'uq', to: unitQ, color: '#34D399', width: 2.4 }]
      : []),
    ...(dLen > 0.05
      ? [{ id: 'ud', to: unitD, color: '#6EE7B7', width: 2.4 }]
      : []),
  ];

  const unfoldSteps = [
    {
      label: 'Raw dot product grows with document length',
      latex: `\\textcolor{#60A5FA}{\\vec{q}} \\cdot \\textcolor{#FBBF24}{\\vec{d}} = ${formatNum(dot, 2)} \\quad (\\|\\vec{q}\\|_2 = ${formatNum(qLen, 2)},\\; \\|\\vec{d}\\|_2 = ${formatNum(dLen, 2)})`,
      explanation: 'Notice that sliding Article length scale multiplies this dot product directly—even though the topic never changed!',
      symbols: ['dot', 'l1l2'],
    },
    {
      label: 'Divide out both arrow lengths to isolate pure angle',
      latex: `\\textcolor{#34D399}{\\cos(\\theta)} = \\frac{\\vec{q} \\cdot \\vec{d}}{\\|\\vec{q}\\|_2 \\cdot \\|\\vec{d}\\|_2} = \\frac{${formatNum(dot, 2)}}{${formatNum(qLen, 2)} \\times ${formatNum(dLen, 2)}} = \\textcolor{#34D399}{${formatNum(cos, 3)}}`,
      explanation: `Locked at angle ${formatNum(ang, 1)}°! Ranges strictly from −1 (opposite topic) to 0 (unrelated) to +1 (identical topic blend).`,
      symbols: ['cosine'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine checking whether a 10-word search query and a 2,000-word article talk about the same mix of topics (say, <em>“AI”</em> and <em>“cooking”</em>). A plain dot product unfairly favors the long article simply because it repeats every word 100 times more!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          The fix is wonderfully simple: divide both arrows by their own lengths first so only the <em>angle</em> between them matters. That length-proof similarity score from <span className="font-mono text-[#E6EBF5]">−1</span> to <span className="font-mono text-[#E6EBF5]">+1</span> is called{' '}
          <MathSymbol symbolId="cosine" label="cosine similarity" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#FCD34D]">article length scale</strong> slider left and right. Watch the raw dot product swing wildly—while <strong className="text-[#6EE7B7]">Cosine Similarity</strong> stays frozen to three decimal places!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Every semantic search engine and document-retrieval assistant (RAG) compares your short typed question against giant encyclopedia pages using cosine similarity on meaning vectors—so a crisp 2-sentence answer beats a bloated 10-page ramble when its topic angle matches closer.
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
          naiveWay="Ranking search results with raw dot product or plain straight-line (L2) distance."
          whyItBreaks="A huge article filled with filler words looks 'far away' from a short query even when both discuss the exact same proportions of topics."
          laterTopics="Cosine similarity is the backbone of vector databases, recommendation matching, and comparing word/sentence meanings."
        />
      </section>

      <PredictChallenge
        lessonId={11}
        prompt="Suppose document A mentions [1 'AI', 1 'recipe'] and document B is copy-pasted 50 times so it mentions [50 'AI', 50 'recipe']. What is the cosine similarity between A and B?"
        contextLine="Hint: Do A and B point in different directions, or the exact same direction?"
        correctId="one"
        options={[
          {
            id: 'fifty',
            label: '50 — because B is 50 times longer',
            detail: 'Scales linearly with how many times words repeat.',
          },
          {
            id: 'one',
            label: '+1.0 — exact same topic proportions (0° angle)',
            detail: 'Dividing out both lengths leaves the angle at zero.',
          },
          {
            id: 'half',
            label: '0.5 — halfway between short and long',
            detail: 'Penalizes length mismatch by half.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'one';
          return {
            passed,
            headline: passed
              ? 'Nailed it — copy-pasting leaves the angle at 0°!'
              : 'Remember: cosine divides out length completely.',
            explanation:
              'A = [1, 1] and B = [50, 50] lie on the exact same 45° diagonal line. Dot product explodes to 100, yet dividing by (√2 · 50√2) = 100 gives exactly +1.0.',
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
          Length-Proof Angle Match
        </h3>
        <button
          type="button"
          onClick={() => {
            setQueryBase({ x: 2.5, y: 0.5 });
            setDocBase({ x: 1, y: 1.5 });
            setDocScale(2.2);
          }}
          aria-label="Reset cosine similarity"
          className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <VectorCanvas2D
        range={5}
        arrows={arrows}
        testId="lesson11-canvas"
        onDrag={(id, next) => {
          if (id === 'query') setQueryBase(next);
          if (id === 'docBase') setDocBase(next);
        }}
        onDrawExtra={(ctx, { tx, ty, scale }) => {
          // Unit circle
          ctx.strokeStyle = 'rgba(52, 211, 153, 0.35)';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(tx(0), ty(0), scale, 0, Math.PI * 2);
          ctx.stroke();

          // Angle wedge between unit arrows
          if (qLen > 0.05 && dLen > 0.05) {
            const a1 = Math.atan2(-unitQ.y, unitQ.x);
            const a2 = Math.atan2(-unitD.y, unitD.x);
            let diff = a2 - a1;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            ctx.fillStyle = 'rgba(52, 211, 153, 0.16)';
            ctx.beginPath();
            ctx.moveTo(tx(0), ty(0));
            ctx.arc(tx(0), ty(0), scale * 0.72, a1, a1 + diff, diff < 0);
            ctx.closePath();
            ctx.fill();
          }

          ctx.font = '600 11px "DM Sans", sans-serif';
          ctx.textAlign = 'left';
          ctx.fillStyle = '#6EE7B7';
          ctx.fillText(`Angle locked at ${formatNum(ang, 1)}° on unit circle`, 12, 20);
        }}
      />

      <div className="space-y-1.5 p-3.5 rounded-xl bg-[#0D131F] border border-[#1E293B]">
        <div className="flex justify-between text-xs">
          <label htmlFor="l11-scale" className="text-[#FCD34D] font-medium">
            Article length scale (repeat words ×{formatNum(docScale, 1)})
          </label>
          <span className="font-mono text-[#E6EBF5] tabular-nums">
            {formatNum(docScale, 1)}×
          </span>
        </div>
        <input
          id="l11-scale"
          type="range"
          min={0.5}
          max={4}
          step={0.1}
          value={docScale}
          onChange={(e) => setDocScale(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#FDA4AF]">Raw dot product (changes!)</span>
          <span className="font-mono text-xl font-semibold text-white tabular-nums">
            {formatNum(dot, 2)}
          </span>
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#34D399]/35">
          <span className="block text-[11px] text-[#6EE7B7]">Cosine similarity (locked!)</span>
          <span className="font-mono text-xl font-semibold text-[#6EE7B7] tabular-nums">
            {formatNum(cos, 3)}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'query', dims: [2], role: 'input' },
          { label: 'article', dims: [2], role: 'param' },
        ]}
        operator="cos"
        result={{ label: 'match', dims: [1], role: 'output' }}
        caption="Always between −1 and +1 regardless of vector size"
      />
    </div>
  );

  return { narrative, sandbox };
}
