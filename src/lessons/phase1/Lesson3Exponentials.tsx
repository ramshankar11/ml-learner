import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  compareGrowth,
  findExponentialCrossoverStep,
  formatNum,
} from '../../math/phase1Math';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';
import type { Phase1LessonProps } from './Lesson1Functions';

export function useLesson3Content(props: Phase1LessonProps) {
  const [step, setStep] = useState(5);
  const [base, setBase] = useState(2.0);
  const [linearStart, setLinearStart] = useState(20);
  const [linearAdd, setLinearAdd] = useState(10);
  const [showEulerTangent, setShowEulerTangent] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const vals = useMemo(
    () => compareGrowth(step, linearStart, linearAdd, base),
    [step, linearStart, linearAdd, base]
  );
  const crossover = useMemo(
    () => findExponentialCrossoverStep(linearStart, linearAdd, base, 40),
    [linearStart, linearAdd, base]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(260, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 50, r: 22, t: 24, b: 36 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    if (showEulerTangent) {
      // Euler's miracle: curve y = e^x and tangent line at current x in [-2, 3]
      const xMin = -2;
      const xMax = 3.2;
      const yMin = 0;
      const yMax = Math.exp(3.2) + 2;
      const xNow = Math.max(-1.5, Math.min(2.8, (step / 10) * 4.3 - 1.5));
      const yNow = Math.exp(xNow);
      const slopeNow = yNow; // dy/dx e^x === e^x!

      const tx = (vx: number) => pad.l + ((vx - xMin) / (xMax - xMin)) * pw;
      const ty = (vy: number) => pad.t + ph - ((vy - yMin) / (yMax - yMin)) * ph;

      ctx.strokeStyle = '#182235';
      ctx.lineWidth = 1;
      for (let gx = -2; gx <= 3; gx++) {
        ctx.beginPath();
        ctx.moveTo(tx(gx), pad.t);
        ctx.lineTo(tx(gx), pad.t + ph);
        ctx.stroke();
        ctx.fillStyle = '#64748B';
        ctx.font = '11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(gx), tx(gx), pad.t + ph + 18);
      }
      for (let gy = 0; gy <= 25; gy += 5) {
        ctx.beginPath();
        ctx.moveTo(pad.l, ty(gy));
        ctx.lineTo(pad.l + pw, ty(gy));
        ctx.stroke();
        ctx.fillStyle = '#64748B';
        ctx.textAlign = 'right';
        ctx.fillText(String(gy), pad.l - 8, ty(gy) + 4);
      }

      // Curve e^x
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const vx = xMin + (i / 120) * (xMax - xMin);
        const vy = Math.exp(vx);
        if (i === 0) ctx.moveTo(tx(vx), ty(vy));
        else ctx.lineTo(tx(vx), ty(vy));
      }
      ctx.stroke();

      // Tangent line: y = yNow + slopeNow * (vx - xNow)
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 2.2;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      const tx1 = xNow - 1.1;
      const tx2 = xNow + 0.9;
      ctx.moveTo(tx(tx1), ty(Math.max(yMin, yNow + slopeNow * (tx1 - xNow))));
      ctx.lineTo(tx(tx2), ty(Math.min(yMax, yNow + slopeNow * (tx2 - xNow))));
      ctx.stroke();
      ctx.setLineDash([]);

      // Point
      ctx.fillStyle = '#0A0E16';
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tx(xNow), ty(yNow), 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#E6EBF5';
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`height eˣ = ${formatNum(yNow, 2)}`, pad.l + 10, pad.t + 16);
      ctx.fillStyle = '#FCD34D';
      ctx.fillText(`tangent slope = ${formatNum(slopeNow, 2)}`, pad.l + 10, pad.t + 34);
      ctx.fillStyle = '#94A3B8';
      ctx.font = '11px "DM Sans", sans-serif';
      ctx.fillText('Exact match everywhere — that is why e ≈ 2.718 is special.', pad.l + 10, pad.t + 52);
      return;
    }

    // Standard Race: Linear (+add) vs Exponential (×base)
    const xMax = Math.max(8, step + 2);
    const maxY = Math.max(
      linearStart + linearAdd * xMax,
      Math.pow(base, Math.min(xMax, step + 1)),
      30
    );
    const tx = (vx: number) => pad.l + (vx / xMax) * pw;
    const ty = (vy: number) => pad.t + ph - Math.min(1, vy / maxY) * ph;

    // Grid
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    const xStep = xMax > 10 ? 2 : 1;
    for (let gx = 0; gx <= xMax; gx += xStep) {
      ctx.beginPath();
      ctx.moveTo(tx(gx), pad.t);
      ctx.lineTo(tx(gx), pad.t + ph);
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(gx), tx(gx), pad.t + ph + 18);
    }
    for (let i = 0; i <= 4; i++) {
      const gy = (maxY * i) / 4;
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(gy));
      ctx.lineTo(pad.l + pw, ty(gy));
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.textAlign = 'right';
      ctx.fillText(formatNum(gy, 0), pad.l - 8, ty(gy) + 4);
    }

    // Linear curve (Blue)
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i <= xMax; i++) {
      const vy = linearStart + linearAdd * i;
      if (i === 0) ctx.moveTo(tx(i), ty(vy));
      else ctx.lineTo(tx(i), ty(vy));
    }
    ctx.stroke();

    // Exponential curve (Emerald)
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    const samples = 100;
    for (let i = 0; i <= samples; i++) {
      const vx = (i / samples) * xMax;
      const vy = Math.pow(base, vx);
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();

    // Active step marker
    ctx.strokeStyle = '#475569';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(tx(step), pad.t);
    ctx.lineTo(tx(step), pad.t + ph);
    ctx.stroke();
    ctx.setLineDash([]);

    // Points at current step
    ctx.fillStyle = '#60A5FA';
    ctx.beginPath();
    ctx.arc(tx(step), ty(vals.linearValue), 6, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#34D399';
    ctx.beginPath();
    ctx.arc(tx(step), ty(vals.expValue), 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Legend
    ctx.textAlign = 'left';
    ctx.font = '11px "DM Sans", sans-serif';
    ctx.fillStyle = '#93C5FD';
    ctx.fillText(`Steady add: ${linearStart} + ${linearAdd}·n`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = '#6EE7B7';
    ctx.fillText(`Repeated multiply: ${formatNum(base, 1)}ⁿ`, pad.l + 8, pad.t + 30);
  }, [step, base, linearStart, linearAdd, showEulerTangent, vals]);

  const unfoldSteps = [
    {
      label: 'Repeated multiplication writes compactly as a power',
      latex: `\\textcolor{#FBBF24}{${formatNum(base, 2)}}^{\\textcolor{#60A5FA}{${step}}} = ${
        step <= 5
          ? Array.from({ length: Math.max(1, step) }, () => formatNum(base, 1)).join(' \\cdot ')
          : `\\underbrace{${formatNum(base, 1)} \\cdots ${formatNum(base, 1)}}_{${step}\\text{ times}}`
      }`,
      explanation: `Instead of adding a fixed chunk, every step multiplies your current total by ${formatNum(base, 2)}.`,
      symbols: ['x'],
    },
    {
      label: 'Evaluate both racers at the same step',
      latex: `\\text{Steady: } ${formatNum(vals.linearValue, 1)} \\quad \\text{vs.} \\quad \\text{Power: } \\textcolor{#34D399}{${formatNum(vals.expValue, 2)}}`,
      explanation:
        vals.expValue > vals.linearValue
          ? 'The multiplying curve has already surged past the steady head start!'
          : 'The steady line is still ahead—slide n right a bit more to watch the takeover.',
    },
    {
      label: 'Why scientists love base e ≈ 2.718',
      latex: `\\textcolor{#34D399}{e}^{\\textcolor{#60A5FA}{x}} \\quad \\text{where height} = \\text{slope everywhere}`,
      explanation: 'Flip the "Show eˣ tangent" toggle above to see the yellow slope line stay locked to the exact height of the curve.',
      symbols: ['euler', 'exp'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine two savings jars. Jar A gets a flat $10 bill dropped in every day. Jar B doubles whatever is already inside every day. On day one Jar A looks way richer—but soon Jar B explodes upward so fast Jar A looks completely flat.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          That snowballing multiplication is called{' '}
          <MathSymbol symbolId="exp" label="exponential growth" />. When growth compounds smoothly every tiny fraction of a second, one magical growth number keeps showing up:{' '}
          <MathSymbol symbolId="euler" label="e ≈ 2.718" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the step slider <span className="font-mono text-[#93C5FD]">n</span> to race steady addition against repeated multiplication. Then click <strong className="text-[#E6EBF5]">Show eˣ tangent</strong> and slide to see why <span className="font-mono text-[#6EE7B7]">height = slope</span> makes <span className="font-mono text-[#FCD34D]">e</span> uniquely friendly.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> When an image model outputs raw scores <span className="font-mono">[1, 2, 4]</span>, applying <span className="font-mono">eˣ</span> turns them into <span className="font-mono">[2.7, 7.4, 54.6]</span>—making all values positive and sharply boosting the clear favorite.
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
          naiveWay="Leaving raw model scores (like −2, 0, +4) as plain numbers when trying to turn them into percentages."
          whyItBreaks="Negative scores cannot become percentages directly, and linear gaps don’t strongly separate a clear winner from a runner-up. Passing scores through eˣ makes every value strictly positive and amplifies winners."
          laterTopics="Bell curves (Phase 5), Softmax probability conversion (Phase 6), and smooth S-curve classifiers (Phase 7) are all built directly on eˣ."
        />
      </section>

      <PredictChallenge
        lessonId={3}
        prompt="The blue line starts at 100 and adds +10 every step (100 + 10n). The green curve starts at 1 and doubles every step (2ⁿ). At which step n does doubling overtake the steady line?"
        contextLine="Work out 2⁷ and 2⁸ mentally before checking!"
        correctId="n8"
        options={[
          { id: 'n5', label: 'Step n = 5', detail: '2⁵ = 32 vs 150.' },
          { id: 'n8', label: 'Step n = 8', detail: '2⁸ jumps past 100 + 80.' },
          { id: 'n12', label: 'Step n = 12', detail: 'Needs over ten doublings to catch a 100 head start.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'n8';
          return {
            passed,
            headline: passed
              ? 'Yes! Doubling crushes the head start at step 8.'
              : 'Not quite — check n = 7 vs n = 8.',
            explanation:
              'At step 7, the line is at 170 and 2⁷ = 128 (still behind). Just one step later at n = 8, the line hits 180 while 2⁸ shoots to 256!',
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
    <div className="p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-display text-base font-semibold text-[#F1F5F9]">
          {showEulerTangent ? "Euler's eˣ Slope Lab" : 'Addition vs. Multiplication Race'}
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEulerTangent((v) => !v)}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              showEulerTangent
                ? 'bg-[#FBBF24]/15 border-[#FBBF24]/45 text-[#FCD34D]'
                : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1] hover:text-white'
            }`}
          >
            {showEulerTangent ? 'Back to race' : 'Show eˣ tangent'}
          </button>
          <button
            type="button"
            onClick={() => {
              setStep(5);
              setBase(2.0);
              setLinearStart(20);
              setLinearAdd(10);
              setShowEulerTangent(false);
            }}
            aria-label="Reset growth lab"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#93C5FD]">Steady line</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(vals.linearValue, 1)}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#6EE7B7]">
            Power ({formatNum(base, 1)}ⁿ)
          </span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(vals.expValue, 1)}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#FCD34D]">Takeover step</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {crossover !== null ? `n = ${crossover}` : '—'}
          </span>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas
          ref={canvasRef}
          data-testid="lesson3-canvas"
          className="w-full h-[300px] sm:h-[340px] block"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l3-step" className="text-[#93C5FD] font-medium">
              {showEulerTangent ? 'Position along eˣ' : 'Step number (n)'}
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{step}</span>
          </div>
          <input
            id="l3-step"
            type="range"
            min={0}
            max={10}
            step={1}
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l3-base" className="text-[#FCD34D] font-medium">
              Growth multiplier (base)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(base, 2)}×</span>
          </div>
          <input
            id="l3-base"
            type="range"
            min={1.2}
            max={3.0}
            step={0.1}
            value={base}
            onChange={(e) => setBase(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l3-start" className="text-[#94A3B8]">
              Linear head start
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{linearStart}</span>
          </div>
          <input
            id="l3-start"
            type="range"
            min={0}
            max={100}
            step={10}
            value={linearStart}
            onChange={(e) => setLinearStart(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l3-add" className="text-[#94A3B8]">
              Steady add per step
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">+{linearAdd}</span>
          </div>
          <input
            id="l3-add"
            type="range"
            min={2}
            max={25}
            step={1}
            value={linearAdd}
            onChange={(e) => setLinearAdd(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: 'base', dims: [1], role: 'param' },
          { label: 'step', dims: [1], role: 'input' },
        ]}
        result={{ label: 'growth', dims: [1], role: 'output' }}
        caption="Tiny step inputs can produce massive outputs"
      />
    </div>
  );

  return { narrative, sandbox };
}
