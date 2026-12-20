import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import { numDerivative, secantSlope } from '../../math/phase4Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

const CURVE = (x: number) => 0.35 * x * x - 0.3 * x + 0.8;

export function useLesson20Content(props: Phase1LessonProps) {
  const [x0, setX0] = useState(2);
  const [dx, setDx] = useState(1.6);
  const [zoomIn, setZoomIn] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const y0 = CURVE(x0);
  const y1 = CURVE(x0 + dx);
  const avgSlope = secantSlope(CURVE, x0, dx);
  const exactSlope = numDerivative(CURVE, x0);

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

    const pad = { l: 42, r: 22, t: 24, b: 32 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const spanX = zoomIn ? 1.4 : 6;
    const xMin = zoomIn ? x0 - spanX / 2 : -1.5;
    const xMax = zoomIn ? x0 + spanX / 2 : 4.8;
    const midY = CURVE((xMin + xMax) / 2);
    const yMin = zoomIn ? y0 - 1.2 : -0.5;
    const yMax = zoomIn ? y0 + 1.2 : Math.max(7.5, midY + 4.5);

    const tx = (vx: number) => pad.l + ((vx - xMin) / (xMax - xMin)) * pw;
    const ty = (vy: number) => pad.t + ph - ((vy - yMin) / (yMax - yMin)) * ph;

    // Grid
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    const stepX = zoomIn ? 0.25 : 1;
    for (let gx = Math.ceil(xMin / stepX) * stepX; gx <= xMax; gx += stepX) {
      ctx.beginPath();
      ctx.moveTo(tx(gx), pad.t);
      ctx.lineTo(tx(gx), pad.t + ph);
      ctx.stroke();
    }
    const stepY = zoomIn ? 0.5 : 2;
    for (let gy = Math.ceil(yMin / stepY) * stepY; gy <= yMax; gy += stepY) {
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(gy));
      ctx.lineTo(pad.l + pw, ty(gy));
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(formatNum(gy, zoomIn ? 1 : 0), pad.l - 7, ty(gy) + 3);
    }

    // Main curve
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const vx = xMin + (i / 140) * (xMax - xMin);
      const vy = CURVE(vx);
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();

    // True tangent line (coral)
    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(tx(xMin), ty(y0 + exactSlope * (xMin - x0)));
    ctx.lineTo(tx(xMax), ty(y0 + exactSlope * (xMax - x0)));
    ctx.stroke();
    ctx.setLineDash([]);

    // Secant line through (x0, y0) and (x0+dx, y1) (amber)
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(tx(xMin), ty(y0 + avgSlope * (xMin - x0)));
    ctx.lineTo(tx(xMax), ty(y0 + avgSlope * (xMax - x0)));
    ctx.stroke();

    // Rise / run right triangle
    ctx.strokeStyle = '#FBBF2488';
    ctx.lineWidth = 1.4;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(tx(x0), ty(y0));
    ctx.lineTo(tx(x0 + dx), ty(y0));
    ctx.lineTo(tx(x0 + dx), ty(y1));
    ctx.stroke();
    ctx.setLineDash([]);

    // Anchor dots
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(tx(x0), ty(y0), 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(tx(x0 + dx), ty(y1), 5, 0, Math.PI * 2);
    ctx.fill();

    // Legend
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`Amber secant (dx = ${formatNum(dx, 2)}): slope = ${formatNum(avgSlope, 2)}`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText(`Coral tangent (dx → 0): exact = ${formatNum(exactSlope, 2)}`, pad.l + 8, pad.t + 30);
  }, [x0, dx, zoomIn, y0, y1, avgSlope, exactSlope]);

  const unfoldSteps = [
    {
      label: 'Measure average steepness across a small step dx',
      latex: `\\frac{f(${formatNum(x0, 1)} + \\textcolor{#FBBF24}{${formatNum(dx, 2)}}) - f(${formatNum(x0, 1)})}{\\textcolor{#FBBF24}{${formatNum(dx, 2)}}} = \\frac{${formatNum(y1 - y0, 3)}}{${formatNum(dx, 2)}} = \\textcolor{#FBBF24}{${formatNum(avgSlope, 3)}}`,
      explanation: 'Plain old rise ÷ run between two points on the curve.',
      symbols: ['derivative'],
    },
    {
      label: 'Shrink step dx toward zero (limit)',
      latex: `\\lim_{dx \\to 0} \\frac{\\Delta y}{\\Delta x} = \\textcolor{#FB7185}{\\frac{df}{dx}\\Big|_{x=${formatNum(x0, 1)}} = ${formatNum(exactSlope, 3)}}`,
      explanation: 'As the second dot slides into the first, the amber bridge locks smoothly onto the coral tangent line!',
      symbols: ['derivative'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Drive 60 miles in 1 hour and your <em>average</em> speed was 60 mph—even if you stopped at red lights and sped up on the highway. What tells you how fast you’re moving <strong>right at this exact second</strong>? Your car’s speedometer!
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Zoom in close enough on <em>any</em> smooth curve and it starts looking like a straight ramp. Measuring the steepness of that tiny straight line is called a{' '}
          <MathSymbol symbolId="derivative" label="derivative (df/dx)" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the <strong className="text-[#FCD34D]">step gap (dx)</strong> slider down toward <span className="font-mono">0.05</span> and watch the amber line snap onto the coral tangent. Then click <strong className="text-[#93C5FD]">Zoom in 4×</strong>—watch the curved parabola straighten right out!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> While training, an AI asks one question constantly: <em>“If I nudge this weight slightly higher, does my mistake score shoot up or drop down?”</em> The derivative answers both direction and steepness instantly.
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
          naiveWay="Trying random guesses for weights until the error accidentally drops."
          whyItBreaks="A modern AI model has millions of weights. Random guessing takes longer than the age of the universe—derivatives act like a compass pointing straight downhill."
          laterTopics="Drives Slope Rules (Lesson 21), the Chain Rule (Lesson 22), Gradients (Lesson 26), and Gradient Descent (Phase 7)."
        />
      </section>

      <PredictChallenge
        lessonId={20}
        prompt="If the derivative of an AI model’s error with respect to weight w is +8.5 (strongly positive), which way should we nudge w to shrink the error?"
        contextLine="Hint: Positive slope means increasing w pushes error UP."
        correctId="down"
        options={[
          { id: 'up', label: 'Increase w — climb with the positive slope', detail: 'Actually raises the error further!' },
          { id: 'down', label: 'Decrease w — step opposite the uphill slope', detail: 'Moving left slides downhill toward lower error.' },
          { id: 'stay', label: 'Leave w frozen — it is already at the bottom', detail: 'At the bottom, slope equals 0, not +8.5.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'down';
          return {
            passed,
            headline: passed
              ? 'Exactly — walk opposite the uphill slope!'
              : 'Remember: positive slope means right = uphill.',
            explanation:
              'If stepping right (+Δw) makes error go UP by 8.5×, stepping left (−Δw) makes error go DOWN. Subtracting a tiny slice of the derivative is literally the core rule of learning!',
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
          Microscope Slope Lab
        </h3>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setZoomIn((z) => !z)}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              zoomIn
                ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]'
                : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1] hover:text-white'
            }`}
          >
            {zoomIn ? 'Zoomed 4× (flat!)' : 'Zoom in 4×'}
          </button>
          <button
            type="button"
            onClick={() => {
              setX0(2);
              setDx(1.6);
              setZoomIn(false);
            }}
            aria-label="Reset microscope"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas ref={canvasRef} data-testid="lesson20-canvas" className="w-full h-[300px] block" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l20-x0" className="text-[#FDA4AF] font-medium">Spot on curve (x)</label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(x0, 1)}</span>
          </div>
          <input
            id="l20-x0"
            type="range"
            min={0}
            max={3.5}
            step={0.1}
            value={x0}
            onChange={(e) => setX0(Number(e.target.value))}
            style={{ '--slider-accent': '#FB7185' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
          <div className="flex justify-between">
            <label htmlFor="l20-dx" className="text-[#FCD34D] font-medium">Step gap (dx → 0)</label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(dx, 2)}</span>
          </div>
          <input
            id="l20-dx"
            type="range"
            min={0.02}
            max={2.0}
            step={0.02}
            value={dx}
            onChange={(e) => setDx(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'x', dims: [1], role: 'input' }]}
        operator="df/dx"
        result={{ label: 'slope', dims: [1], role: 'error' }}
        caption={`Gap between secant and exact: ${formatNum(Math.abs(avgSlope - exactSlope), 3)}`}
      />
    </div>
  );

  return { narrative, sandbox };
}
