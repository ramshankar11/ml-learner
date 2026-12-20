import { useEffect, useRef, useState } from 'react';
import { formatNum } from '../../math/phase1Math';
import type { Phase1LessonProps } from '../phase1/Lesson1Functions';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

type RuleKey = 'square' | 'sin' | 'exp' | 'ln';

const RULES: Record<
  RuleKey,
  {
    label: string;
    fn: (x: number) => number;
    df: (x: number) => number;
    formula: string;
    dFormula: string;
    visualNote: string;
    xMin: number;
    xMax: number;
    yMin: number;
    yMax: number;
  }
> = {
  square: {
    label: 'x²',
    fn: (x) => x * x,
    df: (x) => 2 * x,
    formula: 'f(x) = x^2',
    dFormula: "f'(x) = 2x",
    visualNote: 'A square of side x adds two thin strips (length x each) when nudged right!',
    xMin: -3,
    xMax: 3,
    yMin: -6,
    yMax: 9,
  },
  sin: {
    label: 'sin(x)',
    fn: Math.sin,
    df: Math.cos,
    formula: 'f(x) = \\sin(x)',
    dFormula: "f'(x) = \\cos(x)",
    visualNote: 'Whenever sin(x) hits a peak or valley, its slope cos(x) crosses right through 0!',
    xMin: -3.2,
    xMax: 6.4,
    yMin: -1.6,
    yMax: 1.6,
  },
  exp: {
    label: 'eˣ',
    fn: Math.exp,
    df: Math.exp,
    formula: 'f(x) = e^x',
    dFormula: "f'(x) = e^x",
    visualNote: 'Unique twin! The amber slope curve lands literally on top of the blue height curve.',
    xMin: -2,
    xMax: 2.5,
    yMin: -0.5,
    yMax: 12,
  },
  ln: {
    label: 'ln(x)',
    fn: (x) => Math.log(Math.max(0.15, x)),
    df: (x) => 1 / Math.max(0.15, x),
    formula: 'f(x) = \\ln(x)',
    dFormula: "f'(x) = 1/x",
    visualNote: 'Steep rocket near 0, then flattens gently toward zero slope as x gets large.',
    xMin: 0.2,
    xMax: 6,
    yMin: -2,
    yMax: 5.5,
  },
};

export function useLesson21Content(props: Phase1LessonProps) {
  const [rule, setRule] = useState<RuleKey>('square');
  const [x, setX] = useState(1.5);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const meta = RULES[rule];
  const safeX = Math.max(meta.xMin + 0.1, Math.min(meta.xMax - 0.1, x));
  const yVal = meta.fn(safeX);
  const slopeVal = meta.df(safeX);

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

    const tx = (vx: number) => pad.l + ((vx - meta.xMin) / (meta.xMax - meta.xMin)) * pw;
    const ty = (vy: number) => pad.t + ph - ((vy - meta.yMin) / (meta.yMax - meta.yMin)) * ph;

    // Grid & zero axis
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    const yZero = Math.max(meta.yMin, Math.min(meta.yMax, 0));
    if (0 >= meta.yMin && 0 <= meta.yMax) {
      ctx.strokeStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(yZero));
      ctx.lineTo(pad.l + pw, ty(yZero));
      ctx.stroke();
    }

    // f(x) curve (blue)
    ctx.strokeStyle = '#60A5FA';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const vx = meta.xMin + (i / 140) * (meta.xMax - meta.xMin);
      const vy = Math.max(meta.yMin - 1, Math.min(meta.yMax + 1, meta.fn(vx)));
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();

    // f'(x) slope curve (coral dashed)
    ctx.strokeStyle = '#FB7185';
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    for (let i = 0; i <= 140; i++) {
      const vx = meta.xMin + (i / 140) * (meta.xMax - meta.xMin);
      const vy = Math.max(meta.yMin - 1, Math.min(meta.yMax + 1, meta.df(vx)));
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Active tangent segment on f(x)
    const span = (meta.xMax - meta.xMin) * 0.14;
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(tx(safeX - span), ty(yVal - slopeVal * span));
    ctx.lineTo(tx(safeX + span), ty(yVal + slopeVal * span));
    ctx.stroke();

    // Guide vertical line linking height to slope curve
    ctx.strokeStyle = '#475569';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(tx(safeX), ty(yVal));
    ctx.lineTo(tx(safeX), ty(slopeVal));
    ctx.stroke();
    ctx.setLineDash([]);

    // Dots
    ctx.fillStyle = '#60A5FA';
    ctx.beginPath();
    ctx.arc(tx(safeX), ty(yVal), 5.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FB7185';
    ctx.beginPath();
    ctx.arc(tx(safeX), ty(slopeVal), 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Legend with subtle backing so the curve never overlaps text
    ctx.fillStyle = 'rgba(10, 14, 22, 0.84)';
    ctx.fillRect(pad.l + 4, pad.t + 1, 214, 38);
    ctx.font = '600 11px "DM Sans", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#93C5FD';
    ctx.fillText(`Blue: height f(${formatNum(safeX, 1)}) = ${formatNum(yVal, 2)}`, pad.l + 10, pad.t + 15);
    ctx.fillStyle = '#FDA4AF';
    ctx.fillText(`Dashed coral: slope f'(${formatNum(safeX, 1)}) = ${formatNum(slopeVal, 2)}`, pad.l + 10, pad.t + 31);
  }, [rule, safeX, meta, yVal, slopeVal]);

  const unfoldSteps = [
    {
      label: 'Pair the shape with its instant slope recipe',
      latex: `${meta.formula} \\quad \\xrightarrow{\\;d/dx\\;} \\quad \\textcolor{#FB7185}{${meta.dFormula}}`,
      explanation: meta.visualNote,
      symbols: ['derivative'],
    },
    {
      label: `Evaluate both at x = ${formatNum(safeX, 2)}`,
      latex: `\\textcolor{#60A5FA}{f(${formatNum(safeX, 2)}) = ${formatNum(yVal, 2)}}, \\qquad \\textcolor{#FB7185}{f'(${formatNum(safeX, 2)}) = ${formatNum(slopeVal, 2)}}`,
      explanation: 'Notice how the amber tangent bar tilted onto the blue curve has the exact steepness plotted by the coral dot!',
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
          Instead of zooming in from scratch every single time, you can picture four everyday slope patterns once and recognize them forever:
        </p>
        <ul className="space-y-1.5 text-[14px] leading-relaxed text-[#CBD5E1] list-disc pl-5">
          <li><strong>x² (growing square)</strong>: nudging the side adds two thin edges → slope <span className="font-mono text-[#FDA4AF]">2x</span>.</li>
          <li><strong>sin(x) (wave)</strong>: flat right at every peak/valley → slope <span className="font-mono text-[#FDA4AF]">cos(x)</span>.</li>
          <li><strong>eˣ (natural growth)</strong>: steepness always equals height → slope <span className="font-mono text-[#FDA4AF]">eˣ</span>.</li>
          <li><strong>ln(x) (log curve)</strong>: super steep near 0, then flattens → slope <span className="font-mono text-[#FDA4AF]">1/x</span>.</li>
        </ul>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Switch between <strong className="text-[#E6EBF5]">x², sin(x), eˣ, and ln(x)</strong>, then slide <span className="font-mono text-[#FCD34D]">x</span> across the graph. On <strong className="text-[#E6EBF5]">eˣ</strong>, notice the coral dashed curve lies <em>literally on top</em> of the blue curve!
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> Squaring an error (<span className="font-mono">x²</span>) gives slope <span className="font-mono">2x</span>—huge errors get massive corrections! And log-loss (<span className="font-mono">−ln p</span>) gives slope <span className="font-mono">−1/p</span>—screaming loudest when the model was confident and wrong.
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
          naiveWay="Memorizing derivative lookup tables blindly with zero picture of what they measure."
          whyItBreaks="When an AI error uses −ln(p) or eˣ, seeing the geometry makes it immediately obvious why confident mistakes trigger giant updates."
          laterTopics="These four slopes combine inside the Chain Rule (Lesson 22) and every loss function in Phases 6–8."
        />
      </section>

      <PredictChallenge
        lessonId={21}
        prompt="Why does an AI training loop using squared error (L = error²) take much bigger corrective steps when error = 10 than when error = 1?"
        contextLine="Hint: Check the slope recipe for x² (derivative = 2x)."
        correctId="slope-10x"
        options={[
          { id: 'flat', label: 'It takes the exact same step size both times', detail: 'Treats big and tiny errors identically.' },
          { id: 'slope-10x', label: 'Because slope 2x is 20 vs 2 — ten times steeper!', detail: 'Huge errors automatically pull much harder toward zero.' },
          { id: 'smaller', label: 'Smaller step size at error = 10 to play safe', detail: 'Only true if the curve flattened at large errors.' },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'slope-10x';
          return {
            passed,
            headline: passed
              ? 'Yes — quadratic bowls pull gently near 0 and hard far away!'
              : 'Plug error = 10 and error = 1 into slope = 2x.',
            explanation:
              'At error = 1, slope = 2. At error = 10, slope = 20—ten times stronger pull toward fixing big mistakes first, then gently easing into the bottom.',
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
          Slope Curve Twin Explorer
        </h3>
        <div className="flex items-center gap-1">
          {(['square', 'sin', 'exp', 'ln'] as RuleKey[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => {
                setRule(k);
                setX(k === 'ln' ? 1.5 : k === 'exp' ? 1 : 1.5);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-mono font-medium border transition-colors ${
                rule === k
                  ? 'bg-[#60A5FA]/18 border-[#60A5FA]/50 text-white'
                  : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
              }`}
            >
              {RULES[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas ref={canvasRef} data-testid="lesson21-canvas" className="w-full h-[290px] block" />
      </div>

      <div className="p-3.5 rounded-xl bg-[#0D131F] border border-[#1E293B] space-y-1.5">
        <div className="flex justify-between text-xs">
          <label htmlFor="l21-x" className="text-[#FCD34D] font-medium">
            Slide position x
          </label>
          <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(safeX, 2)}</span>
        </div>
        <input
          id="l21-x"
          type="range"
          min={meta.xMin + 0.15}
          max={meta.xMax - 0.15}
          step={0.05}
          value={safeX}
          onChange={(e) => setX(Number(e.target.value))}
          style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
          className="w-full atlas-slider"
        />
      </div>

      <p className="text-xs text-[#94A3B8] px-1">{meta.visualNote}</p>

      <ShapeBadge
        tokens={[{ label: meta.label, dims: [1], role: 'input' }]}
        operator="d/dx"
        result={{ label: 'slope', dims: [1], role: 'error' }}
        caption="Amber tangent bar matches dashed coral dot height"
      />
    </div>
  );

  return { narrative, sandbox };
}
