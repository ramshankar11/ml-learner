import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { evalLine, formatNum, lineError } from '../../math/phase1Math';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';
import type { Phase1LessonProps } from './Lesson1Functions';

const SAMPLE_POINTS = [
  { x: 1, y: 3.0 },
  { x: 2, y: 4.4 },
  { x: 3, y: 6.2 },
  { x: 4, y: 7.4 },
  { x: 5, y: 9.0 },
];

export function useLesson2Content(props: Phase1LessonProps) {
  const [m, setM] = useState(1.0);
  const [b, setB] = useState(2.0);
  const [showErrors, setShowErrors] = useState(true);
  const [showTriangle, setShowTriangle] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const err = useMemo(() => lineError(SAMPLE_POINTS, m, b), [m, b]);
  const sampleX = 3;
  const predAt3 = evalLine(sampleX, m, b);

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

    const pad = { l: 42, r: 24, t: 22, b: 36 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const xMin = -0.5;
    const xMax = 6;
    const yMin = -1;
    const yMax = 12;

    const tx = (vx: number) => pad.l + ((vx - xMin) / (xMax - xMin)) * pw;
    const ty = (vy: number) => pad.t + ph - ((vy - yMin) / (yMax - yMin)) * ph;

    // Grid
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    for (let gx = 0; gx <= 6; gx++) {
      ctx.beginPath();
      ctx.moveTo(tx(gx), pad.t);
      ctx.lineTo(tx(gx), pad.t + ph);
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(gx), tx(gx), pad.t + ph + 18);
    }
    for (let gy = 0; gy <= 12; gy += 2) {
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(gy));
      ctx.lineTo(pad.l + pw, ty(gy));
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.textAlign = 'right';
      ctx.fillText(String(gy), pad.l - 8, ty(gy) + 4);
    }

    // Zero axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(tx(0), pad.t);
    ctx.lineTo(tx(0), pad.t + ph);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pad.l, ty(0));
    ctx.lineTo(pad.l + pw, ty(0));
    ctx.stroke();

    // Error bars (residuals)
    if (showErrors) {
      SAMPLE_POINTS.forEach((pt, idx) => {
        const py = evalLine(pt.x, m, b);
        const clampedPy = Math.max(yMin, Math.min(yMax, py));
        ctx.strokeStyle = '#FB7185';
        ctx.lineWidth = 2.4;
        ctx.setLineDash([4, 3]);
        ctx.beginPath();
        ctx.moveTo(tx(pt.x), ty(pt.y));
        ctx.lineTo(tx(pt.x), ty(clampedPy));
        ctx.stroke();
        ctx.setLineDash([]);

        if (Math.abs(err.residuals[idx]) > 0.25) {
          // Draw residual labels after main line below so they stay crisp
        }
      });
    }

    // Rise / Run triangle from x=1 to x=2
    if (showTriangle) {
      const x1 = 1;
      const y1 = evalLine(x1, m, b);
      const x2 = 2;
      const y2 = evalLine(x2, m, b);
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx(x1), ty(y1));
      ctx.lineTo(tx(x2), ty(y1));
      ctx.lineTo(tx(x2), ty(y2));
      ctx.stroke();

      ctx.font = '10px "JetBrains Mono", monospace';
      const runTxt = 'run=1';
      const runW = ctx.measureText(runTxt).width;
      const rx = (tx(x1) + tx(x2)) / 2;
      ctx.fillStyle = 'rgba(10, 14, 22, 0.88)';
      ctx.fillRect(rx - runW / 2 - 2, ty(y1) + 5, runW + 4, 13);
      ctx.fillStyle = '#FCD34D';
      ctx.textAlign = 'center';
      ctx.fillText(runTxt, rx, ty(y1) + 15);

      const riseTxt = `rise=${formatNum(m, 1)}`;
      const riseW = ctx.measureText(riseTxt).width;
      ctx.fillStyle = 'rgba(10, 14, 22, 0.88)';
      ctx.fillRect(tx(x2) + 4, (ty(y1) + ty(y2)) / 2 - 6, riseW + 4, 13);
      ctx.fillStyle = '#FCD34D';
      ctx.textAlign = 'left';
      ctx.fillText(riseTxt, tx(x2) + 6, (ty(y1) + ty(y2)) / 2 + 4);
    }

    // Main line
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tx(xMin), ty(evalLine(xMin, m, b)));
    ctx.lineTo(tx(xMax), ty(evalLine(xMax, m, b)));
    ctx.stroke();

    // Residual labels on top of line
    if (showErrors) {
      SAMPLE_POINTS.forEach((pt, idx) => {
        if (Math.abs(err.residuals[idx]) <= 0.25) return;
        const py = Math.max(yMin, Math.min(yMax, evalLine(pt.x, m, b)));
        const txt = `${err.residuals[idx] > 0 ? '+' : ''}${formatNum(err.residuals[idx], 1)}`;
        ctx.font = '10px "JetBrains Mono", monospace';
        const tw = ctx.measureText(txt).width;
        const lx = tx(pt.x) + (Math.abs(err.residuals[idx]) < 0.7 ? 10 : 6);
        const ly = (ty(pt.y) + ty(py)) / 2 - (Math.abs(err.residuals[idx]) < 0.7 ? 6 : 0);
        ctx.fillStyle = 'rgba(10, 14, 22, 0.94)';
        ctx.fillRect(lx - 2, ly - 7, tw + 4, 13);
        ctx.fillStyle = '#FDA4AF';
        ctx.textAlign = 'left';
        ctx.fillText(txt, lx, ly + 3);
      });
    }

    // Intercept marker at (0, b)
    const bY = ty(Math.max(yMin, Math.min(yMax, b)));
    ctx.fillStyle = '#FBBF24';
    ctx.strokeStyle = '#0A0E16';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(tx(0), bY, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.font = '10px "JetBrains Mono", monospace';
    const bTxt = `b=${formatNum(b, 1)}`;
    const bW = ctx.measureText(bTxt).width;
    ctx.fillStyle = 'rgba(10, 14, 22, 0.9)';
    ctx.fillRect(tx(0) - 2, bY - 22, bW + 6, 13);
    ctx.fillStyle = '#FCD34D';
    ctx.textAlign = 'left';
    ctx.fillText(bTxt, tx(0) + 1, bY - 12);

    // Data points
    SAMPLE_POINTS.forEach((pt) => {
      ctx.fillStyle = '#60A5FA';
      ctx.strokeStyle = '#0A0E16';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(tx(pt.x), ty(pt.y), 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  }, [m, b, showErrors, showTriangle, err.residuals]);

  const unfoldSteps = [
    {
      label: 'Line blueprint with slope and starting height',
      latex: `\\textcolor{#34D399}{\\hat{y}} = \\textcolor{#FBBF24}{m}\\,\\textcolor{#60A5FA}{x} + \\textcolor{#FBBF24}{b}`,
      explanation: 'Every straight line needs just two knobs: how fast it tilts (m) and where it crosses x = 0 (b).',
      symbols: ['slope', 'intercept'],
    },
    {
      label: `Plug in your current knobs at x = ${sampleX}`,
      latex: `\\textcolor{#34D399}{\\hat{y}} = \\textcolor{#FBBF24}{${formatNum(m, 1)}} \\cdot \\textcolor{#60A5FA}{${sampleX}} + (\\textcolor{#FBBF24}{${formatNum(b, 1)}}) = \\textcolor{#34D399}{${formatNum(predAt3, 2)}}`,
      explanation: `Taking ${sampleX} steps right adds ${sampleX} × ${formatNum(m, 1)} = ${formatNum(sampleX * m, 1)} onto starting height ${formatNum(b, 1)}.`,
      symbols: ['x', 'y'],
    },
    {
      label: 'Measure the vertical mismatch (coral line)',
      latex: `\\textcolor{#FB7185}{r_3} = \\textcolor{#34D399}{${formatNum(predAt3, 2)}} - 6.2 = \\textcolor{#FB7185}{${formatNum(predAt3 - 6.2, 2)}}`,
      explanation: `The real blue dot at x = 3 sits at 6.2. The average gap across all 5 dots right now is ${formatNum(err.meanAbsError, 2)}.`,
      symbols: ['residual'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Imagine a taxi ride: you pay a flat pickup fee before the wheels even roll, then add the same fare for every single mile driven. That gives you a dead-straight ramp on a chart.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          The flat starting fee is called the{' '}
          <MathSymbol symbolId="intercept" label="intercept (b)" />, and the per-mile steepness is called the{' '}
          <MathSymbol symbolId="slope" label="slope (m)" />. Those two numbers completely freeze where the line sits in space.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Drag the amber sliders to steer the green line through the five blue dots. Watch the coral gap lines shrink—and notice how the yellow triangle shows that stepping right by 1 always lifts the line by exactly <span className="font-mono text-[#FCD34D]">m</span>.
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Predicting delivery minutes (<span className="font-mono">y</span>) from miles driven (<span className="font-mono">x</span>). Slope <span className="font-mono">m</span> is minutes per mile; intercept <span className="font-mono">b</span> is kitchen prep time before the bike leaves.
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
          naiveWay="Memorizing only the dot positions (connect-the-dots zigzag)."
          whyItBreaks="Noisy real measurements wobble slightly above and below the true trend. A straight line ignores static wiggle and captures the steady rule underneath—plus lets you predict new x values cleanly."
          laterTopics="Linear regression (Phase 7) automatically discovers the best m and b, and inside every neural layer each weight behaves like a slope knob controlling how strongly an input pushes the score."
        />
      </section>

      <PredictChallenge
        lessonId={2}
        prompt="A line passes through the point (0, 2) and climbs by 1.5 for every step right. Without moving the sliders yet, predict its height at x = 4."
        contextLine="After checking, try dialing m = 1.5 and b = 2.0 on the lab to verify visually."
        correctId="8"
        options={[
          { id: '6', label: 'Height = 6.0', detail: '4 × 1.5 = 6 (forgetting the starting fee).' },
          { id: '8', label: 'Height = 8.0', detail: 'Start at 2, then climb 4 steps of 1.5.' },
          { id: '9.5', label: 'Height = 9.5', detail: '2 × 4 + 1.5 = 9.5.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === '8';
          return {
            passed,
            headline: passed
              ? 'Exact match — height is 8.0!'
              : 'Close! Remember both the starting offset and the 4 steps of slope.',
            explanation:
              'Start at b = 2 when x = 0. Moving 4 steps right climbs 4 × 1.5 = 6 units upward. So y = 2 + 6 = 8. On the live graph, that brings the green line right through (4, 8), almost grazing the dot at (4, 7.4)!',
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
          Slope & Error Line Explorer
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTriangle((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              showTriangle
                ? 'bg-[#FBBF24]/14 border-[#FBBF24]/45 text-[#FCD34D]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8]'
            }`}
          >
            Rise/Run
          </button>
          <button
            type="button"
            onClick={() => setShowErrors((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
              showErrors
                ? 'bg-[#FB7185]/14 border-[#FB7185]/45 text-[#FDA4AF]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8]'
            }`}
          >
            Error bars
          </button>
          <button
            type="button"
            onClick={() => {
              setM(1.0);
              setB(2.0);
            }}
            aria-label="Reset line sliders"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live readout strip */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#FCD34D]">Slope (m)</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(m, 2)}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#FCD34D]">Start (b)</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(b, 2)}
          </span>
        </div>
        <div className="p-3 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="block text-[11px] text-[#FDA4AF]">Avg miss</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(err.meanAbsError, 2)}
          </span>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas
          ref={canvasRef}
          data-testid="lesson2-canvas"
          className="w-full h-[300px] sm:h-[340px] block"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l2-m" className="text-[#FCD34D] font-medium">
              Steepness / slope (m)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(m, 2)}</span>
          </div>
          <input
            id="l2-m"
            type="range"
            min={-1}
            max={3}
            step={0.1}
            value={m}
            onChange={(e) => setM(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs">
            <label htmlFor="l2-b" className="text-[#FCD34D] font-medium">
              Starting height (b)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(b, 2)}</span>
          </div>
          <input
            id="l2-b"
            type="range"
            min={-1}
            max={5}
            step={0.1}
            value={b}
            onChange={(e) => setB(Number(e.target.value))}
            style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>
      </div>

      <ShapeBadge
        tokens={[
          { label: '5 pts x', dims: [5], role: 'input' },
          { label: 'm,b', dims: [2], role: 'param' },
        ]}
        result={{ label: 'errors', dims: [5], role: 'error' }}
        caption="One prediction & gap per dot"
      />
    </div>
  );

  return { narrative, sandbox };
}
