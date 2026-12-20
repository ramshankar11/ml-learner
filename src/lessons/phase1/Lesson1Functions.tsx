import { useEffect, useRef, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import {
  applyAffineMachine,
  composeAffineMachines,
  formatNum,
} from '../../math/phase1Math';
import { EquationUnfolder } from '../../components/engine/EquationUnfolder';
import { MathSymbol } from '../../components/engine/MathSymbol';
import { PredictChallenge } from '../../components/engine/PredictChallenge';
import { ShapeBadge } from '../../components/engine/ShapeBadge';
import { WhyAndLaterCard } from '../../components/engine/WhyAndLaterCard';

export interface Phase1LessonProps {
  isPassed: boolean;
  onPass: () => void;
  onNextLesson?: () => void;
  nextLessonTitle?: string;
}

export function useLesson1Content(props: Phase1LessonProps) {
  const [x, setX] = useState(3);
  const [a1, setA1] = useState(2);
  const [b1, setB1] = useState(1);
  const [chainOn, setChainOn] = useState(true);
  const [a2, setA2] = useState(3);
  const [b2, setB2] = useState(-4);
  const [swapOrder, setSwapOrder] = useState(false);

  const first = swapOrder ? { gain: a2, offset: b2 } : { gain: a1, offset: b1 };
  const second = swapOrder ? { gain: a1, offset: b1 } : { gain: a2, offset: b2 };
  const comp = composeAffineMachines(x, first, second);
  const singleOut = applyAffineMachine(x, { gain: a1, offset: b1 });
  const finalOut = chainOn ? comp.output : singleOut;

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(220, Math.floor(rect.height));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const pad = { l: 42, r: 22, t: 20, b: 32 };
    const pw = w - pad.l - pad.r;
    const ph = h - pad.t - pad.b;

    const xMin = -5;
    const xMax = 6;
    const sampleYs: number[] = [];
    for (let sx = xMin; sx <= xMax; sx += 0.5) {
      sampleYs.push(applyAffineMachine(sx, { gain: a1, offset: b1 }));
      if (chainOn) {
        sampleYs.push(composeAffineMachines(sx, first, second).output);
      }
    }
    const rawMin = Math.min(-10, ...sampleYs);
    const rawMax = Math.max(12, ...sampleYs);
    const yMin = Math.max(-45, Math.floor(rawMin / 5) * 5 - 2);
    const yMax = Math.min(60, Math.ceil(rawMax / 5) * 5 + 2);

    const tx = (vx: number) => pad.l + ((vx - xMin) / (xMax - xMin)) * pw;
    const ty = (vy: number) => pad.t + ph - ((vy - yMin) / (yMax - yMin)) * ph;

    // Grid
    ctx.strokeStyle = '#182235';
    ctx.lineWidth = 1;
    for (let gx = Math.ceil(xMin); gx <= Math.floor(xMax); gx++) {
      ctx.beginPath();
      ctx.moveTo(tx(gx), pad.t);
      ctx.lineTo(tx(gx), pad.t + ph);
      ctx.stroke();
    }
    const yStep = yMax - yMin > 40 ? 15 : 5;
    for (let gy = Math.ceil(yMin / yStep) * yStep; gy <= yMax; gy += yStep) {
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(gy));
      ctx.lineTo(pad.l + pw, ty(gy));
      ctx.stroke();
      ctx.fillStyle = '#64748B';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(String(gy), pad.l - 8, ty(gy) + 4);
    }

    // Zero axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.4;
    if (0 >= xMin && 0 <= xMax) {
      ctx.beginPath();
      ctx.moveTo(tx(0), pad.t);
      ctx.lineTo(tx(0), pad.t + ph);
      ctx.stroke();
    }
    if (0 >= yMin && 0 <= yMax) {
      ctx.beginPath();
      ctx.moveTo(pad.l, ty(0));
      ctx.lineTo(pad.l + pw, ty(0));
      ctx.stroke();
    }

    // X ticks
    ctx.fillStyle = '#64748B';
    ctx.textAlign = 'center';
    for (let gx = -4; gx <= 6; gx += 2) {
      ctx.fillText(String(gx), tx(gx), pad.t + ph + 18);
    }

    // Curve for Machine f alone
    ctx.strokeStyle = chainOn ? '#60A5FA88' : '#34D399';
    ctx.lineWidth = chainOn ? 2 : 2.8;
    ctx.setLineDash(chainOn ? [6, 5] : []);
    ctx.beginPath();
    for (let i = 0; i <= 100; i++) {
      const vx = xMin + (i / 100) * (xMax - xMin);
      const vy = applyAffineMachine(vx, { gain: a1, offset: b1 });
      if (i === 0) ctx.moveTo(tx(vx), ty(vy));
      else ctx.lineTo(tx(vx), ty(vy));
    }
    ctx.stroke();
    ctx.setLineDash([]);

    // Combined curve when chained
    if (chainOn) {
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 2.8;
      ctx.beginPath();
      for (let i = 0; i <= 100; i++) {
        const vx = xMin + (i / 100) * (xMax - xMin);
        const vy = composeAffineMachines(vx, first, second).output;
        if (i === 0) ctx.moveTo(tx(vx), ty(vy));
        else ctx.lineTo(tx(vx), ty(vy));
      }
      ctx.stroke();
    }

    // Guide lines for current input x
    const clampedY = Math.max(yMin, Math.min(yMax, finalOut));
    ctx.strokeStyle = '#60A5FA88';
    ctx.lineWidth = 1.3;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(tx(x), pad.t + ph);
    ctx.lineTo(tx(x), ty(clampedY));
    ctx.lineTo(pad.l, ty(clampedY));
    ctx.stroke();
    ctx.setLineDash([]);

    // Active dot on curve
    ctx.fillStyle = '#0A0E16';
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(tx(x), ty(clampedY), 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Label
    ctx.fillStyle = '#E6EBF5';
    ctx.font = '600 12px "JetBrains Mono", monospace';
    ctx.textAlign = x > 3 ? 'right' : 'left';
    const lx = x > 3 ? tx(x) - 12 : tx(x) + 12;
    ctx.fillText(`(${formatNum(x, 1)}, ${formatNum(finalOut, 1)})`, lx, ty(clampedY) - 10);

    // Legend top-left inside plot
    ctx.textAlign = 'left';
    ctx.font = '11px "DM Sans", sans-serif';
    ctx.fillStyle = '#93C5FD';
    ctx.fillText(chainOn ? 'Dashed: Machine f only' : 'Green: Machine f output', pad.l + 8, pad.t + 14);
    if (chainOn) {
      ctx.fillStyle = '#6EE7B7';
      ctx.fillText(
        swapOrder ? 'Solid: f(g(x)) — g runs first' : 'Solid: g(f(x)) — f runs first',
        pad.l + 8,
        pad.t + 30
      );
    }
  }, [x, a1, b1, a2, b2, chainOn, swapOrder, finalOut, first, second]);

  const unfoldSteps = chainOn
    ? [
        {
          label: 'Start with the raw input',
          latex: `\\textcolor{#60A5FA}{x} = ${formatNum(x, 1)}`,
          explanation: 'We drop this single number into the first machine.',
          symbols: ['x'],
        },
        {
          label: `Run the first machine (${swapOrder ? 'g' : 'f'})`,
          latex: `${swapOrder ? 'g' : 'f'}(\\textcolor{#60A5FA}{${formatNum(x, 1)}}) = \\textcolor{#FBBF24}{${formatNum(first.gain, 1)}} \\cdot \\textcolor{#60A5FA}{${formatNum(x, 1)}} + (\\textcolor{#FBBF24}{${formatNum(first.offset, 1)}}) = ${formatNum(comp.middle, 2)}`,
          explanation: 'Multiply by the stretch knob, then add the shift knob. This middle number gets handed off.',
          symbols: ['fx'],
        },
        {
          label: `Feed that middle number into the second machine (${swapOrder ? 'f' : 'g'})`,
          latex: `${swapOrder ? 'f' : 'g'}(${formatNum(comp.middle, 2)}) = \\textcolor{#FBBF24}{${formatNum(second.gain, 1)}} \\cdot ${formatNum(comp.middle, 2)} + (\\textcolor{#FBBF24}{${formatNum(second.offset, 1)}}) = \\textcolor{#34D399}{${formatNum(comp.output, 2)}}`,
          explanation: 'Notice both machines collapsed into one clean rule: multiply by ' + formatNum(comp.combinedGain, 2) + ', then add ' + formatNum(comp.combinedOffset, 2) + '.',
          symbols: ['compose'],
        },
      ]
    : [
        {
          label: 'Pick your input number',
          latex: `\\textcolor{#60A5FA}{x} = ${formatNum(x, 1)}`,
          explanation: 'Think of x as the raw reading entering the pipe.',
          symbols: ['x'],
        },
        {
          label: 'Scale and shift inside machine f',
          latex: `f(\\textcolor{#60A5FA}{${formatNum(x, 1)}}) = \\textcolor{#FBBF24}{${formatNum(a1, 1)}} \\cdot \\textcolor{#60A5FA}{${formatNum(x, 1)}} + (\\textcolor{#FBBF24}{${formatNum(b1, 1)}}) = \\textcolor{#34D399}{${formatNum(singleOut, 2)}}`,
          explanation: 'The recipe multiplies by the amber gain knob and adds the amber offset knob to produce the green output.',
          symbols: ['fx', 'y'],
        },
      ];

  const narrative = (
    <>
      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          1. Everyday intuition
        </h2>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          Before any letters or Greek symbols, think of a tiny kitchen machine. You drop a number in on the left, turn two adjustment knobs inside (one that stretches, one that shifts), and a transformed number rolls out on the right.
        </p>
        <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
          The nickname mathematicians gave to that reliable input–output machine is a{' '}
          <MathSymbol symbolId="fx" label="function f(x)" />. Even better: you can bolt a second machine onto the exit chute so the first machine’s answer becomes the second machine’s ingredient—nicknamed{' '}
          <MathSymbol symbolId="compose" label="composition" />.
        </p>
      </section>

      <section className="space-y-2.5">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          2. Try it in the lab
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Slide the blue input <MathSymbol symbolId="x" /> and watch the number travel through both boxes on the right. Then toggle <strong className="text-[#E6EBF5]">Swap order</strong>—do <span className="font-mono text-[#E6EBF5]">f then g</span> and <span className="font-mono text-[#E6EBF5]">g then f</span> give the same answer?
        </p>
        <p className="text-xs leading-relaxed text-[#CBD5E1] px-3.5 py-2.5 rounded-lg bg-[#0D131F] border border-[#1E293B]">
          <strong className="text-[#6EE7B7]">Real-world AI example:</strong> A spam filter takes a message score into Machine <span className="font-mono">f</span> (weighs suspicious words), passes that middle score into Machine <span className="font-mono">g</span> (shifts sensitivity threshold), and outputs a final spam alarm.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          3. Under the hood
        </h2>
        <p className="text-sm leading-relaxed text-[#94A3B8]">
          Hover or tap any dashed symbol to decode it in plain English. Step through the live numbers below:
        </p>
        <EquationUnfolder steps={unfoldSteps} />
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl font-semibold text-[#F1F5F9]">
          4. Why it matters
        </h2>
        <WhyAndLaterCard
          naiveWay="Hardcoding a separate lookup table for every possible input number."
          whyItBreaks="Real inputs are endless (1.02, 1.021, 98.4...). A knob-controlled rule works smoothly on numbers you have never seen before—and chaining simple rules lets you build surprisingly rich behavior."
          laterTopics="Every layer of an AI model is literally a machine that takes numbers in, transforms them with tunable knobs, and hands the output to the next machine in the chain."
        />
      </section>

      <PredictChallenge
        lessonId={1}
        prompt="Suppose Machine f doubles the input and adds 1 (2x + 1), and Machine g triples the input and subtracts 4 (3x − 4). If you feed in x = 2, predict what happens when you swap the order from f→g to g→f."
        contextLine="Hint: Work out 2 → f → g versus 2 → g → f in your head before clicking."
        correctId="g-then-f-smaller"
        options={[
          {
            id: 'same',
            label: 'Both orders output the exact same number (11)',
            detail: 'Like adding 1 and then adding 4 gives 5 either way.',
          },
          {
            id: 'g-then-f-smaller',
            label: 'f → g outputs 11, while g → f outputs 5',
            detail: 'The order in which machines act changes the final answer.',
          },
          {
            id: 'f-then-g-smaller',
            label: 'f → g outputs 5, while g → f outputs 11',
            detail: 'Running the larger multiply first makes it smaller.',
          },
        ]}
        onVerifyReveal={(selectedId) => {
          const passed = selectedId === 'g-then-f-smaller';
          return {
            passed,
            headline: passed
              ? 'Spot on — order matters!'
              : 'Not quite — try walking x = 2 through both orders.',
            explanation:
              'f(2) = 2(2)+1 = 5, then g(5) = 3(5)−4 = 11. Reversing them: g(2) = 3(2)−4 = 2, then f(2) = 2(2)+1 = 5. Putting on socks then shoes is very different from shoes then socks—same rule for chaining math machines!',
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
          Machine Pipe Sandbox
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setChainOn((v) => !v)}
            className={`px-3 py-1 rounded-lg text-xs font-medium border transition-colors ${
              chainOn
                ? 'bg-[#34D399]/14 border-[#34D399]/45 text-[#6EE7B7]'
                : 'bg-[#161E2E] border-[#26354E] text-[#94A3B8] hover:text-white'
            }`}
          >
            {chainOn ? '2 machines chained' : 'Chain 2nd machine'}
          </button>
          {chainOn && (
            <button
              type="button"
              onClick={() => setSwapOrder((v) => !v)}
              className="px-3 py-1 rounded-lg text-xs font-medium bg-[#161E2E] border border-[#26354E] text-[#E6EBF5] hover:border-[#FBBF24]/60 transition-colors"
            >
              {swapOrder ? 'Order: g → f' : 'Order: f → g'}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setX(3);
              setA1(2);
              setB1(1);
              setA2(3);
              setB2(-4);
              setChainOn(true);
              setSwapOrder(false);
            }}
            aria-label="Reset sandbox"
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#161E2E] transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Live Pipe Flow Diagram */}
      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 p-4 rounded-xl bg-[#0B101A] border border-[#1E293B]">
        <div className="min-w-[68px] text-center px-3 py-2.5 rounded-lg bg-[#60A5FA]/12 border border-[#60A5FA]/40">
          <span className="block text-[10px] text-[#93C5FD]">Input x</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(x, 1)}
          </span>
        </div>

        <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" />

        <div className="flex-1 min-w-[120px] text-center px-3 py-2.5 rounded-lg bg-[#FBBF24]/10 border border-[#FBBF24]/35">
          <span className="block text-[10px] text-[#FCD34D]">
            Machine {chainOn && swapOrder ? 'g' : 'f'}
          </span>
          <span className="font-mono text-xs text-[#F1F5F9] tabular-nums">
            × {formatNum(first.gain, 1)} {first.offset >= 0 ? '+' : '−'}{' '}
            {formatNum(Math.abs(first.offset), 1)}
          </span>
        </div>

        {chainOn && (
          <>
            <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" />
            <div className="text-center px-2.5 py-1.5 rounded-md bg-[#161E2E] border border-[#2A3852]">
              <span className="block text-[10px] text-[#94A3B8]">Middle</span>
              <span className="font-mono text-sm font-medium text-[#E6EBF5] tabular-nums">
                {formatNum(comp.middle, 1)}
              </span>
            </div>
            <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" />
            <div className="flex-1 min-w-[120px] text-center px-3 py-2.5 rounded-lg bg-[#FBBF24]/10 border border-[#FBBF24]/35">
              <span className="block text-[10px] text-[#FCD34D]">
                Machine {swapOrder ? 'f' : 'g'}
              </span>
              <span className="font-mono text-xs text-[#F1F5F9] tabular-nums">
                × {formatNum(second.gain, 1)} {second.offset >= 0 ? '+' : '−'}{' '}
                {formatNum(Math.abs(second.offset), 1)}
              </span>
            </div>
          </>
        )}

        <ArrowRight className="w-4 h-4 text-[#475569] shrink-0" />

        <div className="min-w-[78px] text-center px-3 py-2.5 rounded-lg bg-[#34D399]/12 border border-[#34D399]/40">
          <span className="block text-[10px] text-[#6EE7B7]">Output</span>
          <span className="font-mono text-lg font-semibold text-white tabular-nums">
            {formatNum(finalOut, 1)}
          </span>
        </div>
      </div>

      {/* Live Canvas Graph */}
      <div className="rounded-xl bg-[#0A0E16] border border-[#1E293B] overflow-hidden">
        <canvas
          ref={canvasRef}
          data-testid="lesson1-canvas"
          className="w-full h-[270px] sm:h-[310px] block"
        />
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5 sm:col-span-2">
          <div className="flex justify-between text-xs">
            <label htmlFor="l1-x" className="text-[#93C5FD] font-medium">
              Input number (x)
            </label>
            <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(x, 1)}</span>
          </div>
          <input
            id="l1-x"
            type="range"
            min={-4}
            max={5}
            step={0.5}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
            style={{ '--slider-accent': '#60A5FA' } as React.CSSProperties}
            className="w-full atlas-slider"
          />
        </div>

        <div className="space-y-3 p-3.5 rounded-xl bg-[#0D131F] border border-[#1E293B]">
          <p className="text-xs font-medium text-[#FCD34D]">Machine f knobs</p>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#94A3B8]">
              <label htmlFor="l1-a1">Stretch (multiply by)</label>
              <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(a1, 1)}</span>
            </div>
            <input
              id="l1-a1"
              type="range"
              min={-3}
              max={4}
              step={0.5}
              value={a1}
              onChange={(e) => setA1(Number(e.target.value))}
              style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#94A3B8]">
              <label htmlFor="l1-b1">Shift (add)</label>
              <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(b1, 1)}</span>
            </div>
            <input
              id="l1-b1"
              type="range"
              min={-6}
              max={6}
              step={1}
              value={b1}
              onChange={(e) => setB1(Number(e.target.value))}
              style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        </div>

        <div
          className={`space-y-3 p-3.5 rounded-xl bg-[#0D131F] border border-[#1E293B] transition-opacity ${
            chainOn ? 'opacity-100' : 'opacity-40 pointer-events-none'
          }`}
        >
          <p className="text-xs font-medium text-[#FCD34D]">Machine g knobs</p>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#94A3B8]">
              <label htmlFor="l1-a2">Stretch (multiply by)</label>
              <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(a2, 1)}</span>
            </div>
            <input
              id="l1-a2"
              type="range"
              min={-3}
              max={4}
              step={0.5}
              value={a2}
              onChange={(e) => setA2(Number(e.target.value))}
              style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-[#94A3B8]">
              <label htmlFor="l1-b2">Shift (add)</label>
              <span className="font-mono text-[#E6EBF5] tabular-nums">{formatNum(b2, 1)}</span>
            </div>
            <input
              id="l1-b2"
              type="range"
              min={-6}
              max={6}
              step={1}
              value={b2}
              onChange={(e) => setB2(Number(e.target.value))}
              style={{ '--slider-accent': '#FBBF24' } as React.CSSProperties}
              className="w-full atlas-slider"
            />
          </div>
        </div>
      </div>

      <ShapeBadge
        tokens={
          chainOn
            ? [
                { label: 'x', dims: [1], role: 'input' },
                { label: swapOrder ? 'g' : 'f', dims: [1], role: 'param' },
                { label: swapOrder ? 'f' : 'g', dims: [1], role: 'param' },
              ]
            : [{ label: 'x', dims: [1], role: 'input' }]
        }
        result={{ label: 'y', dims: [1], role: 'output' }}
        caption="One number in, one number out"
      />
    </div>
  );

  return { narrative, sandbox };
}
