import { useEffect, useRef, useState } from 'react';
import { formatNum } from '../../math/phase1Math';
import { riemannMidpointSum } from '../../math/phase4Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const FN = (x: number) => 0.35 * x * x + 0.5;
const EXACT_AREA = (b: number) => (0.35 * Math.pow(b, 3)) / 3 + 0.5 * b;

export function useLesson23Content(props: Phase1LessonProps) {
  const [slices, setSlices] = useState(6);
  const [upper, setUpper] = useState(3);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const approx = riemannMidpointSum(FN, 0, upper, slices);
  const exact = EXACT_AREA(upper);
  const gap = Math.abs(exact - approx);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(240, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 42, r: 22, t: 24, b: 30 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const xMin = 0;
    const xMax = 4.2;
    const yMin = 0;
    const yMax = 7;

    const tx = (vx: number) => pad.l + ((vx - xMin) / (xMax - xMin)) * pw;
    const ty = (vy: number) => pad.t + ph - ((vy - yMin) / (yMax - yMin)) * ph;

    // Grid
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= 4; gx++) {
      ctx.beginPath();
      ctx.moveTo(tx(gx), pad.t);
      ctx.lineTo(tx(gx), pad.t + ph);
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(gx), tx(gx), pad.t + ph + 16);
    }

    // Draw Riemann midpoint rectangles
    const rectW = upper / slices;
    for (let i = 0; i < slices; i++) {
      const xl = i * rectW;
      const mid = xl + rectW / 2;
      const hVal = FN(mid);
      ctx.fillStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.65)';
      ctx.lineWidth = slices > 25 ? 0.5 : 1.1;
      const px = tx(xl);
      const pwRect = tx(xl + rectW) - px;
      const pyTop = ty(hVal);
      const pyBot = ty(0);
      ctx.fillRect(px, pyTop, pwRect, pyBot - pyTop);
      ctx.strokeRect(px, pyTop, pwRect, pyBot - pyTop);
    }

    // True curve on top
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const vx = xMin + (i / 140) * (xMax - xMin);
      const vy = FN(vx);
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();

    // Right edge boundary
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(tx(upper), pad.t);
    ctx.lineTo(tx(upper), ty(0));
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(`Exact area = ${formatNum(exact, 3)}`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`${slices} slices sum = ${formatNum(approx, 3)}`, pad.l + 8, pad.t + 30);
  }, [slices, upper, approx, exact]);

  const unfoldSteps = [
    {
      label: 'Add up narrow rectangle areas (height × width)',
      latex: `\\sum_{i=1}^{${slices}} f(x_i)\\,\\Delta x \\approx \\textcolor{#FBBF24}{${formatNum(approx, 3)}} \\quad (\\Delta x = ${formatNum(upper / slices, 3)})`,
      explanation: 'Each thin amber bar approximates a sliver of the green curve.',
      symbols: ['integral', 'sigma'],
    },
    {
      label: 'Make slices infinitely thin (exact integral)',
      latex: `\\int_{0}^{${formatNum(upper, 1)}} f(x)\\,dx = \\textcolor{#34D399}{${formatNum(exact, 3)}}`,
      explanation: 'Notice derivatives measure speed from total distance—integrals run the exact movie backward, rebuilding total distance from speed!',
      symbols: ['integral'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          How do you measure the area under a curvy hill when you only know the area formula for a plain rectangle (<em>height × width</em>)? You chop the hill into skinny vertical toast slices, add up every rectangle’s area, and make the slices thinner and thinner until zero jagged corners remain!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That stretched-out S symbol (<strong className="text-[#6EE7B7]">∫</strong>) is literally a smooth version of ∑ (sum), nicknamed an{' '}
          <MathSymbol symbolId="integral" label="integral" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag <strong className="text-[#FCD34D]">Slice count (n)</strong> from <span className="font-mono">2</span> up to <span className="font-mono">60</span> and watch the jagged amber sum hug the exact emerald curve area!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> In Phase 5, probability bell curves only become actual percentages (like <em>“what chance is someone between 5′8″ and 6′0″?”</em>) by computing the <strong>area (integral)</strong> beneath that slice of the curve!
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
          naiveWay="Trying to measure smooth probability curves by reading just one point’s height."
          whyItBreaks="On a smooth continuous curve, the chance of hitting one EXACT number like 5.839102... feet is zero! Real odds always come from the area of a range."
          laterTopics="Powers bell-curve probabilities (Phase 5), Expected Values, and Area Under the Curve (ROC/AUC) evaluation scores (Phase 7)."
        />
      </section>

      <PredictChallenge
        lessonId={23}
        prompt="Suppose you slice a curvy area into 4 wide rectangles vs 400 paper-thin rectangles. What happens to the gap between the rectangle sum and the true smooth area?"
        contextLine="Hint: Think about how much overhang sticks out past the curve."
        correctId="shrinks"
        options={[
          { id: 'grows', label: 'Grows larger because there are more corners', detail: 'Actually each corner shrinks much faster than count grows.' },
          { id: 'shrinks', label: 'Shrinks right toward zero', detail: 'Paper-thin bars hug the curve almost invisibly close.' },
          { id: 'same', label: 'Stays constant no matter the width', detail: 'Wider bars always miss more curve curvature.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'shrinks';
          return {
            passed,
            headline: passed
              ? 'Yes — thinner slices hug the curve to zero error!'
              : 'Look at the amber bars in the canvas as you slide n → 60.',
            explanation:
              'As slice width Δx shrinks toward zero, the staircase overhang vanishes completely—and the discrete sum ∑ becomes the smooth integral ∫.',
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
          Riemann Slice Builder
        </h3>
        <span className="font-mono text-xs text-[#6EE7B7] tabular-nums">
          Error gap: {formatNum(gap, 4)}
        </span>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas ref={canvasRef} data-testid="lesson23-canvas" className="w-full h-[290px] block" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l23-n" className="text-[#FCD34D] font-medium">Slice count (n)</label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{slices}</span>
          </div>
          <input id="l23-n" type="range" min={2} max={60} step={1} value={slices} onChange={(e) => setSlices(Number(e.target.value))} style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties} className="w-full atlas-slider" />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l23-b" className="text-[#93C5FD] font-medium">Right edge (b)</label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(upper, 1)}</span>
          </div>
          <input id="l23-b" type="range" min={1} max={4} step={0.2} value={upper} onChange={(e) => setUpper(Number(e.target.value))} style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties} className="w-full atlas-slider" />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: `${slices} slices`, dims: [slices], role: 'input' }]}
        operator="∫"
        result={{ label: 'total area', dims: [1], role: 'output' }}
        caption="Adds every thin slice into one total area"
      />
    </div>
  );

  return { narrative, sandbox };
}
