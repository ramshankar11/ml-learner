import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { formatNum } from '../../math/phase1Math';
import {
  numDerivative,
  numSecondDerivative,
  taylorQuad,
} from '../../math/phase4Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

type CurveId = 'wave' | 'cubic';

const CURVES: Record<
  CurveId,
  {
    label: string;
    formula: string;
    fn: (x: number) => number;
    yMin: number;
    yMax: number;
    xMin: number;
    xMax: number;
  }
> = {
  wave: {
    label: 'Smooth wave (sin x)',
    formula: 'sin(x)',
    fn: (x) => Math.sin(x),
    yMin: -1.9,
    yMax: 1.9,
    xMin: -3.2,
    xMax: 3.2,
  },
  cubic: {
    label: 'S-bend hill & valley',
    formula: '0.15x³ − x',
    fn: (x) => 0.15 * x * x * x - x,
    yMin: -2.4,
    yMax: 2.4,
    xMin: -3.2,
    xMax: 3.2,
  },
};

export function useLesson24Content(props: Phase1LessonProps) {
  const [curveId, setCurveId] = useState<CurveId>('wave');
  const [x0, setX0] = useState(1.2);
  const [showLinear, setShowLinear] = useState(true);
  const [showQuad, setShowQuad] = useState(true);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const curve = CURVES[curveId];
  const y0 = curve.fn(x0);
  const d1 = numDerivative(curve.fn, x0);
  const d2 = numSecondDerivative(curve.fn, x0);

  const probeX = x0 + 0.9;
  const trueProbe = curve.fn(probeX);
  const linProbe = y0 + d1 * (probeX - x0);
  const quadProbe = taylorQuad(curve.fn, x0, probeX);

  const bendState =
    d2 > 0.15
      ? { label: 'Curving UP (bowl)', color: 'text-[#6EE7B7]', role: 'output' as const }
      : d2 < -0.15
      ? { label: 'Curving DOWN (hill)', color: 'text-[#FDA4AF]', role: 'error' as const }
      : { label: 'Almost flat inflection', color: 'text-[#FCD34D]', role: 'param' as const };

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

    const pad = { l: 42, r: 22, t: 26, b: 30 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const tx = (vx: number) => pad.l + ((vx - curve.xMin) / (curve.xMax - curve.xMin)) * pw;
    const ty = (vy: number) => pad.t + ph - ((vy - curve.yMin) / (curve.yMax - curve.yMin)) * ph;

    // Grid
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    for (let gx = -3; gx <= 3; gx += 1) {
      ctx.beginPath();
      ctx.moveTo(tx(gx), pad.t);
      ctx.lineTo(tx(gx), pad.t + ph);
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(String(gx), tx(gx), pad.t + ph + 16);
    }
    for (let gy = Math.ceil(curve.yMin); gy <= Math.floor(curve.yMax); gy += 1) {
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(gy));
      ctx.lineTo(pad.l + pw, ty(gy));
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(String(gy), pad.l - 7, ty(gy) + 3);
    }

    // Zero axes
    ctx.strokeStyle = '#2B3B55';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pad.l, ty(0));
    ctx.lineTo(pad.l + pw, ty(0));
    ctx.moveTo(tx(0), pad.t);
    ctx.lineTo(tx(0), pad.t + ph);
    ctx.stroke();

    // Clip to plot box so tangent/quadratic stay clean inside frame
    ctx.save();
    ctx.beginPath();
    ctx.rect(pad.l, pad.t, pw, ph);
    ctx.clip();

    // Straight linear tangent guess (coral dashed)
    if (showLinear) {
      ctx.strokeStyle = '#FB7185';
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (let i = 0; i <= 120; i++) {
        const vx = curve.xMin + (i / 120) * (curve.xMax - curve.xMin);
        const vy = y0 + d1 * (vx - x0);
        if (i === 0) ctx.moveTo(tx(vx), ty(vy));
        else ctx.lineTo(tx(vx), ty(vy));
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Bending quadratic Taylor guess (amber)
    if (showQuad) {
      ctx.strokeStyle = '#FBBF24';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 140; i++) {
        const vx = curve.xMin + (i / 140) * (curve.xMax - curve.xMin);
        const vy = taylorQuad(curve.fn, x0, vx);
        if (i === 0) ctx.moveTo(tx(vx), ty(vy));
        else ctx.lineTo(tx(vx), ty(vy));
      }
      ctx.stroke();
    }

    // True curve (blue)
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= 160; i++) {
      const vx = curve.xMin + (i / 160) * (curve.xMax - curve.xMin);
      const vy = curve.fn(vx);
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();

    // Center anchor dot
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(tx(x0), ty(y0), 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.restore();

    // Top-left legend (kept clear of plot center)
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#93C5FD';
    ctx.fillText(`True curve: ${curve.formula}`, pad.l + 8, pad.t + 14);
    ctx.fillStyle = '#FCD34D';
    ctx.fillText(`Amber parabola (matches slope + bend)`, pad.l + 8, pad.t + 30);
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText(`Coral line (slope only)`, pad.l + 8, pad.t + 46);
  }, [curve, x0, y0, d1, showLinear, showQuad]);

  const unfoldSteps = [
    {
      label: 'Read the slope and bend right at anchor x₀',
      latex: `f'(${formatNum(x0, 1)}) = \\textcolor{#FB7185}{${formatNum(d1, 2)}}, \\quad f''(${formatNum(x0, 1)}) = \\textcolor{#FBBF24}{${formatNum(d2, 2)}}`,
      explanation: `Positive bend (+) curves upward like a bowl; negative bend (−) curves downward like a hilltop.`,
      symbols: ['derivative', 'curvature'],
    },
    {
      label: 'Build the local bending guess (quadratic Taylor)',
      latex: `Q(x) = ${formatNum(y0, 2)} + \\textcolor{#FB7185}{${formatNum(d1, 2)}}(x - ${formatNum(x0, 1)}) + \\tfrac{1}{2}(\\textcolor{#FBBF24}{${formatNum(d2, 2)}})(x - ${formatNum(x0, 1)})^2`,
      explanation: `At x = ${formatNum(probeX, 1)}, true value is ${formatNum(trueProbe, 2)}: straight line guesses ${formatNum(linProbe, 2)}, while bending parabola hits ${formatNum(quadProbe, 2)}!`,
      symbols: ['curvature'],
    },
  ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          When you ride a roller coaster, speed alone doesn’t flip your stomach—<em>changing</em> speed does! On a graph, a curve’s first slope tells you whether you’re climbing or dropping. The{' '}
          <MathSymbol symbolId="curvature" label="2nd derivative (f''(x))" /> tells you how tightly the road itself is bending.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          If you feel pushed down into your seat, the track curves upward like a <strong>bowl (+ curvature)</strong>. If you feel briefly weightless over a crest, the track curves downward like a <strong>hill (− curvature)</strong>.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide <strong className="text-[#FCD34D]">anchor x₀</strong> across the blue wave and compare the dashed coral straight line with the bending amber parabola. Notice how adding just <em>one</em> bend term makes the amber curve hug the real wave dramatically farther out!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A narrow, steep error bowl (huge positive curvature) acts like a tight canyon—too big a learning step bounces wildly from wall to wall. A wide, gentle bowl (small curvature) lets training glide smoothly down.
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
          naiveWay="Trusting a straight tangent line far away from where you measured the slope."
          whyItBreaks="Curved error landscapes bend away quickly. Ignoring curvature causes optimizers to overshoot valleys and diverge."
          laterTopics="Unlocks valley vs. saddle classification (Lesson 27), learning rate choices, and momentum/Adam training (Phase 7)."
        />
      </section>

      <PredictChallenge
        lessonId={24}
        prompt="Suppose a smooth error curve is flat right here (slope f'(x) = 0), and its curvature f''(x) is strongly POSITIVE (+6). What spot are you standing on?"
        contextLine="Hint: Positive curvature means the slope swings from downhill (−) to uphill (+)."
        correctId="valley"
        options={[
          { id: 'hill', label: 'Top of a hill (maximum error)', detail: 'A hilltop curves downward, so f″(x) is negative.' },
          { id: 'valley', label: 'Bottom of a valley (minimum error)', detail: 'Curving upward on both sides forms a bowl bottom!' },
          { id: 'ramp', label: 'A straight flat ramp forever', detail: 'A flat line has f″(x) = 0, not +6.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'valley';
          return {
            passed,
            headline: passed
              ? 'Yes — flat slope + smiling upward bend = bowl bottom!'
              : 'Picture a smiley face (∪): both ends rise upward (+ curvature).',
            explanation:
              'If slope equals 0 right here and curves upward (+6), stepping left or right only climbs higher—so you found a local bottom!',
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
          Curvature & Local Guess Lab
        </h3>
        <div className="flex items-center gap-1.5">
          {(['wave', 'cubic'] as CurveId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setCurveId(id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${
                curveId === id
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-[#93C5FD]'
                  : 'bg-[#161E2E] border-[#26354E] text-[#CBD5E1] hover:text-white'
              }`}
            >
              {CURVES[id].label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setCurveId('wave');
              setX0(1.2);
              setShowLinear(true);
              setShowQuad(true);
            }}
            aria-label="Reset curvature lab"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas ref={canvasRef} data-testid="lesson24-canvas" className="w-full h-[300px] block" />
      </div>

      <div className="p-3 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-2 text-xs">
        <div className="flex justify-between items-center">
          <label htmlFor="l24-x0" className="text-[#FCD34D] font-medium">
            Anchor point (x₀)
          </label>
          <span className={`font-medium ${bendState.color}`}>
            {bendState.label} · f″ = {formatNum(d2, 2)}
          </span>
        </div>
        <input
          id="l24-x0"
          type="range"
          min={-2.4}
          max={2.4}
          step={0.1}
          value={x0}
          onChange={(e) => setX0(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
        <div className="flex flex-wrap gap-3 pt-1">
          <label className="inline-flex items-center gap-1.5 text-[#FDA4AF] cursor-pointer">
            <input
              type="checkbox"
              checked={showLinear}
              onChange={(e) => setShowLinear(e.target.checked)}
              className="accent-[#FB7185]"
            />
            Straight line guess
          </label>
          <label className="inline-flex items-center gap-1.5 text-[#FCD34D] cursor-pointer">
            <input
              type="checkbox"
              checked={showQuad}
              onChange={(e) => setShowQuad(e.target.checked)}
              className="accent-[#FBBF24]"
            />
            Bending parabola guess
          </label>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="text-[#94A3B8] block">True at x₀+0.9</span>
          <span className="font-mono text-[#93C5FD] text-sm tabular-nums">{formatNum(trueProbe, 2)}</span>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="text-[#94A3B8] block">Line error</span>
          <span className="font-mono text-[#FDA4AF] text-sm tabular-nums">
            {formatNum(Math.abs(linProbe - trueProbe), 2)}
          </span>
        </div>
        <div className="p-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <span className="text-[#94A3B8] block">Parabola error</span>
          <span className="font-mono text-[#FCD34D] text-sm tabular-nums">
            {formatNum(Math.abs(quadProbe - trueProbe), 2)}
          </span>
        </div>
      </div>

      <ShapeBadge
        tokens={[{ label: 'x₀', dims: [1], role: 'input' }]}
        operator="f''"
        result={{ label: bendState.label, dims: [1], role: bendState.role }}
        caption={`Curvature sign tells you bowl (+) vs hilltop (−)`}
      />
    </div>
  );

  return { narrative, sandbox };
}
